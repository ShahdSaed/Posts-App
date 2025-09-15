import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [FormsModule],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class Input {
  valueToSearchComponent: string = '';
  @Output() outputValueToSearchComponent: EventEmitter<string> =
    new EventEmitter<string>();

  onChange(event: string) {
    this.valueToSearchComponent = event;
    this.outputValueToSearchComponent.emit(this.valueToSearchComponent);
  }
}
