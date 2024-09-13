const { Observable } = Rx;

// We are creating an observable by making a network request.
const observable = new Observable((subscriber) => {
  // At some point in time, there will be a response from the wikipedia API,
  // which is the event our observable emits into the pipe.
  // And to the observers for consumption.
  subscriber.next(1);
});
// We have no pipe, not really.
observable.subscribe((value) => {
  console.log('From observer', value);
})
