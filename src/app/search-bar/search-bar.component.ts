import {Component, Output} from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
  term = '';

  onInput(value: Event) {
    this.term = (value.target as HTMLInputElement).value;
    console.log("parsedValue: ", this.term);
  }
}
