import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {map, Observable} from "rxjs";
import { WikipediaResponse } from './consumables';

@Injectable({
  providedIn: 'root'
})
export class WikipediaService {

  constructor(private http: HttpClient) { }

  search(term: string) {
    // A manual observable that emits a specific type of consumable
    // would be annotated like so: new Observable<WikipediaResponse>()
    return this.http.get<WikipediaResponse>("https://en.wikipedia.org/w/api.php", {
      params: {
        action: 'query',
        format: 'json',
        list: 'search',
        utf8: '1',
        srsearch: term,
        origin: '*' // necessary for Javascript (in contract to the browser)
      }
    }).pipe(
      map(object => object.query.search),
    )
  }
}
