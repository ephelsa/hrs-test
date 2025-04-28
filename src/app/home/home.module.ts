import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, IonToast } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { HomePage } from './home.page';
import { BleClient } from "@capacitor-community/bluetooth-le";

import { HomePageRoutingModule } from './home-routing.module';
import { BLE_CLIENT } from './services/ble/ble-client.token';
import { BluetoothService } from './services/ble/bluetooth.service';
import { SignalColorPipe } from './pipes/signal-color.pipe';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule
  ],
  declarations: [HomePage, SignalColorPipe],
  providers: [
    { provide: BLE_CLIENT, useValue: BleClient },
    BluetoothService,
  ]
})
export class HomePageModule { }
