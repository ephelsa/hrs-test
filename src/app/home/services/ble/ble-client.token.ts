import { InjectionToken } from "@angular/core";
import { BleClientInterface } from "@capacitor-community/bluetooth-le";


export const BLE_CLIENT = new InjectionToken<BleClientInterface>("ble-client-interface");