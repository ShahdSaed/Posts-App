import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Input() valueFromSearchComponent!: string;
  @Output() outputValueFromButtonComponent: EventEmitter<string> =
    new EventEmitter<string>();

  searchValueFromSearchComponent() {
    if (this.valueFromSearchComponent != '') {
      this.outputValueFromButtonComponent.emit(this.valueFromSearchComponent);
    } else {
      alert('Please enter a search term.');
    }
  }
}
