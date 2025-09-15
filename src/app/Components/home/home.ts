import { Component } from '@angular/core';
import { Postlist } from '../postlist/postlist';
import { Search } from '../search/search';

@Component({
  selector: 'app-home',
  imports: [Postlist, Search],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  valueFromSearchComponent!: string;

  valueFromSearchComponentToPostlistComponent(event: string) {
    this.valueFromSearchComponent = event;
  }
}
