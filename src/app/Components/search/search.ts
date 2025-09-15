import { Component, EventEmitter, Output } from '@angular/core';
import { Input } from '../input/input';
import { Button } from '../button/button';

@Component({
  selector: 'app-search',
  imports: [Input, Button],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  valueFromInputComponent!: string;
  valueFromButtonComponent!: string;

  @Output()
  outputValueFromSearchComponentToHomeComponent: EventEmitter<string> =
    new EventEmitter<string>();

  valueFromInputComponentToSearchComponent(event: string) {
    this.valueFromInputComponent = event;
  }

  valueFromButtonComponentToSearchComponent(event: string) {
    this.valueFromButtonComponent = event;
    this.outputValueFromSearchComponentToHomeComponent.emit(
      this.valueFromButtonComponent
    );
  }
}
