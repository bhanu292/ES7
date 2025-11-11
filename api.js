//Before ES7,we used;

const fruits = ['apple','banana','mango'];
console.log(fruits.indexOf('mango') !== -1);

//now with ES7;

const fruit = ['apple','banana','mango'];
console.log(fruit.includes('banana'));
console.log(fruit.includes('grapes'));

//Example with NaN;

const numbers = [1,2,NaN];
console.log(numbers.includes(NaN));