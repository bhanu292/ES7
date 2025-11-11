//program using both features together;

const scores = [50,60,80,100];
if(scores.includes(100)) {
    console.log("score found!");
}

const base = 5;
const power = 3;
console.log(`${base} raised to ${power} is ${base**power}`);

//practice task 1;

const number =[1,5,4,8,2,9];
const searchNumber = 9;
if (number.includes(searchNumber)) {
    console.log("number exist");
}else{
    console.log("number not exist");
}

//practice task 2;

const fruits = ['apple','banana','orange'];
const fruitfound = 'grapes';
if (fruits.includes(fruitfound)) {
    console.log("available");
}else{
    console.log("not available");
}

//practice task 3;

const arr = [10, 30, NaN, 40];
console.log(arr.includes(NaN));

//practice task 4;

let bases = 4;
let powers = 5;
console.log(`${bases**powers}`);

//practice task 5;

const num = [1,2,3,4,5];
const sqr = num.map(num => num**2);
console.log(sqr);

//practice task 6;

const no =[2,3,4,5];
const notofind = 3;
if (no.includes(notofind)) {
    console.log("number found");
}else{
    console.log("number not found");
}

//practice task 7;

const lang = ['javascript','python','c++','c'];
console.log(lang.includes('javascript'));
console.log(lang.includes('C'));