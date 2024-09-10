import {Component, Output} from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
  term = '';

  onFormSubmit(event: SubmitEvent) {
    event.preventDefault(); // prevents flashing and automatic clearing of the console.
    console.log(this.term);
  }
}
