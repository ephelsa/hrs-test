import { Inject, Injectable } from '@angular/core';
import { BleClientInterface, ScanMode, ScanResult } from '@capacitor-community/bluetooth-le';
import { BLE_CLIENT } from './ble-client.token';
import { BehaviorSubject, Observable } from 'rxjs';
import { AppResult } from 'src/app/core/models/app-result';

const MAX_SCAN_TIME_IN_MILLIS = 60_000; // 60 seconds

@Injectable({
  providedIn: 'root'
})
export class BluetoothService {

  constructor(@Inject(BLE_CLIENT) private bleClient: BleClientInterface) { }

  initBluetooth() {
    return this.bleClient.initialize({ androidNeverForLocation: true });
  }

  scanDevices(): AppResult<Observable<ScanResult | undefined>> {
    const device$ = new BehaviorSubject<ScanResult | undefined>(undefined);

    try {
      this.bleClient.requestLEScan(
        { scanMode: ScanMode.SCAN_MODE_LOW_LATENCY, },
        (result) => {
          if (result.device.name) {
            device$.next(result);
          }
        },
      );

      setTimeout(async () => {
        await this.bleClient.stopLEScan();
        device$.complete();
      }, MAX_SCAN_TIME_IN_MILLIS);
    } catch (e) {
      return { error: e };
    }

    return { success: device$ };
  }

  connectDevice(deviceId: string): AppResult<Observable<boolean>> {
    const isConnected$ = new BehaviorSubject<boolean>(false);
    const error$ = new BehaviorSubject<any | undefined>(undefined);

    this.bleClient.connect(deviceId)
      .then(() => isConnected$.next(true))
      .catch((e) => {
        isConnected$.next(false);
        error$.next(e);
      });

    return { success: isConnected$, error: error$ };
  }

  devicesConnected(): Observable<string[]> {
    const connections$ = new BehaviorSubject<string[]>([]);

    this.bleClient.getConnectedDevices([])
      .then((value) => connections$.next(value.map((e) => e.deviceId)))
      .catch((reason) => console.error("Error retrieving connected devices:", reason));

    return connections$;
  }

}
