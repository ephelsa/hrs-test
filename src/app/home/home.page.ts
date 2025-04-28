import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { BluetoothService } from './services/ble/bluetooth.service';
import { HomeState } from './models/home-state';
import { ScanResult } from '@capacitor-community/bluetooth-le';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {
  state: HomeState = "loading";
  errorMsg: string | undefined = undefined;
  data: Set<ScanResult> = new Set();

  constructor(
    private changeDetector: ChangeDetectorRef,
    private bluetoothService: BluetoothService,
  ) { }

  ngOnInit() {
    this.bluetoothService.initBluetooth()
      .then(() => {
        console.debug("BleClient intialized.");
        this.startScanning();
      })
      .catch((e) => {
        this.state = "error";
        this.errorMsg = "Error initializing bluetooth services.";
        console.error("An error initializing BleClient.", e);
      });
  }

  private startScanning() {
    const result = this.bluetoothService.scanDevices();
    result?.success?.subscribe({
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
}
