import { Component, Input } from '@angular/core';
import { post } from '../../Models/post';
import { posts } from '../../../../public/posts.json';
import { Card } from '../card/card';

@Component({
  selector: 'app-postlist',
  imports: [Card],
  templateUrl: './postlist.html',
  styleUrl: './postlist.css',
})
export class Postlist {
  allPosts: post[] = posts;

  @Input() valueFromSearchComponent!: string;

  get filteredPosts(): post[] {
    if (!this.valueFromSearchComponent) {
      return this.allPosts;
    }
    return this.allPosts.filter(
      (post) =>
        post.title
          .toLowerCase()
          .includes(this.valueFromSearchComponent.toLowerCase()) ||
        post.body
          .toLowerCase()
          .includes(this.valueFromSearchComponent.toLowerCase()) ||
        post.tags.some((tag) =>
          tag
            .toLowerCase()
            .includes(this.valueFromSearchComponent.toLowerCase())
        )
    );
  }
}
