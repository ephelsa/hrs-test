import { Inject, Injectable } from '@angular/core';
import { BleClientInterface, BleService, ScanMode, ScanResult } from '@capacitor-community/bluetooth-le';
import { BLE_CLIENT } from './ble-client.token';
import { BehaviorSubject, Observable } from 'rxjs';
import { AppResult } from 'src/app/core/models/app-result';
import { ConnectDeviceResult } from '../../models/connect-device-result';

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

  connectDevice(deviceId: string): AppResult<Observable<ConnectDeviceResult | undefined>> {
    const isConnected$ = new BehaviorSubject<ConnectDeviceResult | undefined>(undefined);
    const error$ = new BehaviorSubject<any | undefined>(undefined);

    this.bleClient.connect(deviceId)
      .then(() => {
        this.getServices(deviceId).subscribe({
          next: (value) => isConnected$.next({
            isConnected: true,
            services: value.filter((e) => e.characteristics.filter(c => c.properties.read)),
          }),
        });
      })
      .catch((e) => {
        isConnected$.next({ isConnected: false, services: [] });
        error$.next(e);
      });

    return { success: isConnected$, error: error$ };
  }

  disconnectDevice(deviceId: string) {
    this.bleClient.disconnect(deviceId);
  }

  getServices(deviceId: string): BehaviorSubject<BleService[]> {
    const services$ = new BehaviorSubject<BleService[]>([]);

    const fetchServices = () => {
      this.bleClient.getServices(deviceId).then((result) => services$.next(result));
    }

    this.bleClient.discoverServices(deviceId).then(async () => fetchServices())

    return services$;
  }

  readCharacteristic(
    deviceId: string,
    service: string,
    characteristic: string,
  ): AppResult<Observable<string | undefined>> {
    const parsed$ = new BehaviorSubject<string | undefined>(undefined);
    const error$ = new BehaviorSubject<any | undefined>(undefined);

    const decoder = new TextDecoder('utf-8');

    this.bleClient.read(deviceId, service, characteristic).then((result) => {
      try {
        const text = decoder.decode(new Uint8Array(result.buffer));
        parsed$.next(text);
      } catch (e) {
        error$.next(e);
      }
    });

    return { success: parsed$, error: error$, };
  }

  devicesConnected(): Observable<string[]> {
    const connections$ = new BehaviorSubject<string[]>([]);

    this.bleClient.getConnectedDevices([])
      .then((value) => connections$.next(value.map((e) => e.deviceId)))
      .catch((reason) => console.error("Error retrieving connected devices:", reason));

    return connections$;
  }

}
