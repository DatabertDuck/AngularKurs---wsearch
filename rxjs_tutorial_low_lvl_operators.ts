// We can create observables on our own. (Don't necessarily need to use fromEvent for that)
const { Observable } = Rx;
// This observable is going to emit events

// The constructor of Observable takes in a function as an argument
// "subscriber" is a name that we can choose. Sometimes it's called "observer"
const observable = new Observable((subscriber) => {
  // Throw the value 1 into our pipeline. (But can be what ever: An array, a sring, whatnot)
  // This is like writing into the <input/> element which creates
  // a Dom-event object, which then flows into our pipeline (if there is one attached)
  subscriber.next(1);

  // Call complete, when we want our observable to STOP emiting new events.
  // Marks this observable as complete, no more values will come out.
  subscriber.complete();
  // This would not be executed
  //  subscriber.next(1);

  // This will emit an Error() object that will skip all the remaining Operators in the pipeline
  // and go directly down to the OBSERVER, where some function is going to handle it.
  // emit an error, no more values will come out
  subscriber.error(new Error('something went wrong')); // But don't """throw new Error('something went wrong')"""
});

observable.subscribe({
  next(value) {
    console.log('Got a value', value);
  },
  complete() {
    // The complete function is called without any arguments
    console.log('Observable is complete. Don\'t expect any more values');
  },
  error(err) {
    console.log('BAD THING !!!', err.message);
  }

});

// This last statement needs to be an observable (when using this visualizer tool),
// because it feeds the events to the visualizer.
// ONLY
observable;
