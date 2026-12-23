// @ts-check
// Environment: drill-22-32
// RAM-mode: ACTIVE

console.log('Environment initialized from scratch in RAM!');

const user = {
  name: 'Bob',
  greet() {
    return this.name;
  },
};

const fn = user.greet;

console.log(fn());
