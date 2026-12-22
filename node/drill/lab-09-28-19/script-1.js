// @ts-check
// Environment: drill-22-32
// RAM-mode: ACTIVE

console.log('Environment initialized from scratch in RAM!');

const PORT = process.env.PORT
if (PORT) {
  console.log('port is set')
} else {
  console.log('default is used')
}
