const { Observable } = Rx;
const { tap, share } = RxOperators; // Used for console logging the different values that are flowing through the Pipe!
const observable = new Observable((subscriber) => {
  console.log('Onto First')
  subscriber.next(1);
  console.log('Onto second')
  subscriber.next(2);
  console.log('Onto Third')
  subscriber.next(3);

  setTimeout(() => {
    subscriber.next(4);
  }, 500); // half a second

  // subscriber.complete();
  //
  // subscriber.error(new Error('something went wrong'));
}).pipe(
  tap(value => console.log('From tap:', value)),
  share()
);

observable.subscribe(
  (value) => console.log('Next value:', value), // next (used mostly)
  (err) => console.log('BAD THING!!', err.message), // error (seldom used)
  () => console.log('COMPLETE') // complete (seldom used)
);

observable.subscribe((value) => {
  console.log('From second observer', value);
})

// Add some necessary change (only concerns the visualisation tool)
new Observable((subscriber) => {})
