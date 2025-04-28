import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'signalColor'
})
export class SignalColorPipe implements PipeTransform {

  transform(rssi: number | undefined): string {
    if (rssi === undefined) {
      return "grey";
    } else if (rssi > -50) {
      return "green";
    } else if (rssi > -70) {
      return "orange";
    } else {
      return "red";
    }
  }
}
