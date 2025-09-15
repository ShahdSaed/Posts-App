import { Component, Input } from '@angular/core';
import { post } from '../../Models/post';
import { LongTextPipe } from '../../Pipes/long-text-pipe';

@Component({
  selector: 'app-card',
  imports: [LongTextPipe],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() post!: post;
}
