// @ts-check
// Environment: drill-22-32
// RAM-mode: ACTIVE

console.log('Environment initialized from scratch in RAM!');

function createServer(host = 'localhost', port = 8080) {
  let varObject = { host, port }
  return varObject
}

console.log(createServer())
console.log(createServer(undefined, 3000));
console.log(createServer('0.0.0.0')); 
