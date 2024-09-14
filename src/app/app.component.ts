import {Component, Output, EventEmitter} from '@angular/core';
import {WikipediaService} from "./wikipedia.service";
import { WikipediaResponse } from './consumables';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'wsearch';
  pages: WikipediaResponse['query']['search'] = [];

  constructor(private wikipedia: WikipediaService) {
  }

  onTerm(term: string) {
    // This part: "this.wikipedia.search(term)" returns an observable,
    // which starts to emit values, as soon as it retrieves some data from Wikipedia
    // that's why we can .subscribe to it an observer
    this.wikipedia.search(term).subscribe((pagesArray) => {
      console.log(pagesArray);
      this.pages = pagesArray
    });

  }
}
