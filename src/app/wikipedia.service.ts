import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {map, Observable} from "rxjs";

interface Car {
  year: number;
  color: string;
  running: boolean; // Describes whether the car still works
  make: {
    name: string;
    dateCreated: number;
  }
}

// We claim that the Observable emits a Car object
const observable = new Observable<Car>(observer => {
  observer.next(
    {
      year: 2000,
      color: 'red',
      running: true,
      make: {
        name: 'Chevrolet',
        dateCreated: 1950
      }
    }
  );
}).pipe(
  map(event => event.make.name)
)

observable.subscribe(value => {
  console.log(value)
})

@Injectable({
  providedIn: 'root'
})
export class WikipediaService {

  constructor(private http: HttpClient) { }

  search(term: string) {
    // ?action=query&format=json&list=search&utf8=1&srsearch=space
    return this.http.get("https://en.wikipedia.org/w/api.php", {
      params: {
        action: 'query',
        format: 'json',
        list: 'search',
        utf8: '1',
        srsearch: term,
        origin: '*' // necessary for Javascript (in contract to the browser)
      }
    })
  }
}
