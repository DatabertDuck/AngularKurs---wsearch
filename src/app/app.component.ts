import { Component } from '@angular/core';
import {WikipediaService} from "./wikipedia.service";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'wsearch';

  constructor(private wikipedia: WikipediaService) {
  }

  onTerm(term: string) {
    console.log('I am the app and here is the term:', term);
    // From here we want to call the
    // (wikipedia) service's search method
    const results = this.wikipedia.search(term);
    console.log(`Wikipedia API response: ${results}`);
  }
}
