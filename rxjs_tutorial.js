// This is plain JavaScript with imports from Rx
// This is not going to work from Angular.
// But from here: https://out.stegrider.vercel.app/

// RUN FROM SAFARI!!! NOT CHROME

const { fromEvent } = Rx;
const { map, pluck } = RxOperators;

const input = document.createElement("input");
const container = document.querySelector(".container");
container.appendChild(input);

// First argument is the html element, second argument is the event to watch for: 'input'
const observable = fromEvent(input, 'input')
  .pipe(
    // pluck('target', 'value'),
    map(event => event?.target?.value), // since pluck is officially deprecated
    map(value => parseInt(value)),
    map(parsedValue => {
      if (isNaN(parsedValue)) {
        throw new Error("Enter a number!");
      }
      return parsedValue;
    })
  )

observable.subscribe({
  next(val) { // "val is a chosen variable name"
    console.log(`Your number is ${val}`)
  },
  error(someError) { // "someError is a chosen variable name"
    console.error("BAD THANG HAPPENG!!!", someError.message);
  },
});

observable;
