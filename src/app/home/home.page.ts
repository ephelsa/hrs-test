import { ChangeDetectorRef, Component, OnDestroy, OnInit, signal } from '@angular/core';
import { BluetoothService } from './services/ble/bluetooth.service';
import { HomeState } from './models/home-state';
import { interval, Subscription } from 'rxjs';
import { BleService, ScanResult } from '@capacitor-community/bluetooth-le';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit, OnDestroy {
  state: HomeState = "loading";
  errorMsg: string | undefined = undefined;
  data: Set<ScanResult> = new Set();
  devicesIdConnected: string[] = [];
  availableServices = new Map<string, BleService[]>();
  currentParsedChar: string = "";

  checkDevicesConnectedSub!: Subscription;
  scanningDevicesSub!: Subscription | undefined;
  connectSub!: Subscription | undefined;
  charSub!: Subscription | undefined;

  constructor(
    private changeDetector: ChangeDetectorRef,
    private bluetoothService: BluetoothService,
  ) { }

  ngOnInit() {
    this.bluetoothService.initBluetooth()
      .then(() => {
        console.debug("BleClient intialized.");
        this.startScanning();
        this.checkDevicesConnected();
      })
      .catch((e) => {
        this.state = "error";
        this.errorMsg = "Error initializing bluetooth services.";
        console.error("An error initializing BleClient.", e);
      });
  }

  ngOnDestroy(): void {
    this.scanningDevicesSub?.unsubscribe?.();
    this.checkDevicesConnectedSub.unsubscribe();
    this.connectSub?.unsubscribe();
    this.charSub?.unsubscribe();
  }

  toggleConnection(deviceId: string) {
    if (this.isDeviceConnected(deviceId)) {
      this.disconnectDevice(deviceId);
      this.availableServices.delete(deviceId);
      return;
    }

    this.connectDevice(deviceId);
  }

  isDeviceConnected(deviceId: string): boolean {
    // return deviceId in this.devicesIdConnected; // This is not working... lol. Perhaps `in` checks type too. Idk, skipping to save time.
    return this.devicesIdConnected.find((e) => e == deviceId) !== undefined;
  }

  readCharacteristic(deviceId: string, service: string, characteristic: string) {
    this.bluetoothService.readCharacteristic(deviceId, service, characteristic).success?.subscribe({
      next: (value) => {
        this.currentParsedChar = value ?? "";
      }
    });
  }

  private connectDevice(deviceId: string) {
    const result = this.bluetoothService.connectDevice(deviceId);

    this.connectSub = result.success?.subscribe({
      next: (value) => {
        this.availableServices.set(deviceId, value?.services ?? []);
        this.changeDetector.detectChanges();
      }
    });
  }

  private disconnectDevice(deviceId: string) {
    this.bluetoothService.disconnectDevice(deviceId);
  }

  private startScanning() {
    const result = this.bluetoothService.scanDevices();
    this.scanningDevicesSub = result?.success?.subscribe({
      next: (newDevice) => {
        if (newDevice) {
          this.data = new Set([...this.data, newDevice]);
          this.changeDetector.detectChanges();
        }
      },
      error: (err) => this.errorMsg = err,
      complete: () => this.state = "completed",
    });
  }

  private checkDevicesConnected() {
    this.checkDevicesConnectedSub = interval(3_000).subscribe(() =>
      this.bluetoothService.devicesConnected().subscribe({
        next: (devicesId) => {
          this.devicesIdConnected = devicesId;
          this.changeDetector.detectChanges();
        },
        error: (err) => this.errorMsg = err,
      })
    );
  }
}
