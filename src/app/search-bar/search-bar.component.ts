import {Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
  @Output() submitted = new EventEmitter<string>();
  term = '';

  onFormSubmit(event: SubmitEvent) {
    event.preventDefault(); // prevents flashing and automatic clearing of the console.
    this.submitted.emit(this.term);
    console.log(`Term: ${this.term} emitted to parent`);
  }
}
