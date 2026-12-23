// const list = ['a', 'b', 'c', 'd'];
//
// console.log(list);
//
// const sliceRes = list.slice(1, 3);
//
// console.log(sliceRes);
//
// const spliceRes = list.splice(1, 2);
//
// console.log(spliceRes);

// @ts-check

const list = ['a', 'b', 'c', 'd'];

// Non-mutating copy: end index 3 is exclusive
const sliceRes = list.slice(1, 3);
console.log('after slice -> sliceRes:', sliceRes, '| list:', list);

// Mutating removal in place (second argument is deleteCount, not end index)
const spliceRes = list.splice(1, 2);
console.log('after splice -> spliceRes:', spliceRes, '| list:', list);
