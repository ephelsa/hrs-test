import { BleService } from "@capacitor-community/bluetooth-le";

export type ConnectDeviceResult = {
    services: BleService[];
    isConnected: boolean;
}