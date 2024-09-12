// This is plain JavaScript with imports from Rx
// This is not going to work from Angular.
// But from here: https://out.stegrider.vercel.app/

// RUN FROM SAFARI!!! NOT CHROME

const { fromEvent } = Rx;
const { map } = RxOperators;

const input = document.createElement("input");
const container = document.querySelector(".container");
container.appendChild(input);

// First argument is the html element, second argument is the event to watch for: 'input'
const observable = fromEvent(input, 'input')
  .pipe(
    map(event => event.target.value), // From the full Event object, pull the target.value (the input in this case)
    map(value => console.log(value)) // See that only the input key is displayed
  )

observable;
