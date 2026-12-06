// let data = document.getElementById('first').innerHTML="Santosh";

//conCat Method
// let x = 'santosh';
// let y = 'kumar';
// console.log(x.concat(" ").concat(y));

//concat Method
// let x = '100';
// let y = 100;
// console.log(x.concat(y));

//endsWith Method
// let x = 'santosh';
// console.log(x.endsWith("tosh"));

//startsWith Method
// let x = 'santosh';
// console.log(x.startsWith("san"));

//includes
// let x = 'santosh';
// console.log(x.includes("to"));

//indexOf
// let x = 'santosh';
// console.log(x.lastIndexOf("s"));

//lenth
// let x = 'santosh';
// console.log(x.length);

// let x = 8541819289;
// console.log(x.toString().length);

//padend
// let x = "santosh";
// console.log(x.padEnd(10, "x"));
// console.log(x.padStart(8, "y"));

//lastIndexOf
// let me = 'santosh';
// console.log(me.lastIndexOf('s'));

// repeat
// let x = 'santosh';
// console.log(x.repeat(5));

//slice(number,number(not including))
// let x = 'santosh';
// console.log(x.slice(3,5));

//slice(number,variable.length)
// let y = 'ravishastry';
// console.log(y.slice(4,y.length));

//slice(number)
// let z = 'santoshkumar';
// console.log(z.slice(7));

//substring
// let x = 'santosh';
// console.log(x.substring(3,6));

// let x = 'santosh';
// console.log(x.toUpperCase());

// let y = 'SANTOSH';
// console.log(y.toLowerCase());

//tostring
// let x = 100;
// console.log(x.toString());

//trimEnd
// let x = 'santosh      ';
// console.log(x.trimEnd().length);

//trimStart
// let x = '      santosh';
// console.log(x.trimStart());

// //trim
// let me = '    santosh     ';
// console.log(me.trim());

// let me = "ravishastry";
// let company = "dheecodinglab";
// let address = "bangalore";

// let fi_h = me.slice(0, 5);
// let se_h = me.slice(5);
// let co_h = company.slice(0, 7);
// let co_e_h = company.slice(7);

// let result = fi_h + co_h + address + co_e_h + se_h;
// let fresult = result.repeat(5);

// let f2result = fresult.slice(0, fresult.length / 2);

// let f3result = f2result + me.toUpperCase() + f2result;
// console.log(f3result);
// console.log(f3result.length);

//toFixed

// let x = 100.1;
// console.log(x);
// console.log(x.toFixed());
// console.log(typeof(x.toFixed()));

// let x = 100.5;
// console.log(x.toFixed());

// let x = 100.115233;
// console.log(x.toFixed(4));

// let x = 100;
// console.log(x.toFixed(2));

//toPrecision

// let x = 100;
// console.log(x.toPrecision(5));

// let x1 = 100.11223344;
// console.log(x1.toPrecision(5));

// let x2 = 1;
// console.log(x2.toPrecision(3));

// let x3 = 0.5;
// console.log(x3.toPrecision(3));

//absolute
// console.log(Math.abs(-100));
// console.log(Math.abs(100.112366));
// console.log(Math.abs(-100.6723767));

//cuberoot
// console.log(Math.cbrt(3));

//squareroot
// console.log(Math.sqrt(2));

//ceil
// console.log(Math.ceil(1.1256677));

//floor
// console.log(Math.floor(-99.9));

//max
// console.log(Math.max(1,2,3,6,44,9));

// min
// console.log(Math.min(1,2,3,6,44,9));

//random
// console.log(Math.random()*10); // 0 to 9 exclude 10
// console.log(Math.ceil(Math.random()*100)); // 1 t0 100

//random dice number
// console.log(Math.ceil(Math.random()*6));

//OTP number
// let a = Math.floor(Math.random()*10);
// let b = Math.floor(Math.random()*10);
// let c = Math.floor(Math.random()*10);
// let d = Math.floor(Math.random()*10);
// let e = Math.floor(Math.random()*10);

// console.log(a,b,c,d,e);

//array

// let arr = [1,'a', true,null,undefined,BigInt(10000),];
// console.log(arr);

// console.log(Math.round(7.4));

// console.log(Math.round(7.5));

// console.log(Math.round(-7.4));

// console.log(Math.floor(7.1));
// console.log(Math.floor(-7.1));
// console.log(Math.floor(-6.9));

// console.log(Math.random());

// console.log(Math.trunc(8.1));
// console.log(Math.trunc(-3.1));
// console.log(Math.trunc(5.954));

// console.log(Math.sign(-50.65656));
// console.log(Math.sign(23));
// console.log(Math.sign(0.675656));

// console.log(Math.ceil(Math.random() * 10)*2-1);

// let a = Math.floor(Math.random()*10);
// let b = Math.floor(Math.random()*10);
// let c = Math.floor(Math.random()*10);
// let d = Math.floor(Math.random()*10);

// console.log(a,b,c,d);

//Array
// let fruits = ['apple','mango','banana','grapes','pineapple'];

// console.log(fruits.length); //Length Of Array
// console.log(fruits[4]); // Access Element At Specific Index

// let me = ['Santosh',22,'Male','Bihar','MBA','IKGPTU',];
// console.log(`my name is ${me[0]} \nAge is ${me[1]} \nGender is ${me[2]} \nFrom ${me[3]}`);

// let movies = ['kgf','kantara','drishyam','jawan','premalu'];
// let heros = ['yash','rishab','ranvir','allu arjun','punith'];
// let heroines = ['shridevi','srinidhi','sapathmi','janvi','pallavi'];
// let yor = [2004,2009,2017,2015,2011];

// let list1 = (`Movie name: ${movies[0]} \nHero name: ${heros[0]} \nHeroine name: ${heroines[0]} \nYor is: ${yor[0]}`);
// let list2 = (`Movie name: ${movies[1]} \nHero name: ${heros[1]} \nHeroine name: ${heroines[1]} \nYor is: ${yor[1]}`);
// let list3 = (`Movie name: ${movies[2]} \nHero name: ${heros[2]} \nHeroine name: ${heroines[2]} \nYor is: ${yor[2]}`);
// let list4 = (`Movie name: ${movies[3]} \nHero name: ${heros[3]} \nHeroine name: ${heroines[3]} \nYor is: ${yor[3]}`);
// console.log();

//Array Methods

// let fruits = ['apple','mango','banana','grapes','pineapple'];

//console.log(fruits.length);
//console.log(typeof(fruits));

// conact
// let fruits = ['apple','mango','banana','grapes','pineapple'];
// let num = [1,2,3,4,5];

// console.log(fruits.concat(num));
// console.log(fruits);
// console.log(num);

//flat
// let arr = [2,[2,[5]],8];
// console.log(arr.flat(Infinity));

// let fruits = ['apple','mango','banana','grapes','pineapple','apple'];
// console.log(fruits.lastIndexOf('apple'));
// console.log(fruits.push('santosh'));
// console.log(fruits);

// let fruits = ['apple','mango','banana','grapes','pineapple','apple'];
// let num = [1,2,3,4];

// console.log(fruits.push(num));
// console.log(fruits);

// let fruits = ['apple','mango','banana','grapes','pineapple'];
// console.log(fruits.reverse());
// console.log(fruits);

// let fruits = ['apple','mango','banana','grapes','pineapple'];

// console.log(fruits.shift());
// console.log(fruits);
// console.log(fruits.push('apple'));

// let fruits = ['apple','mango','banana','grapes','pineapple','apple'];
// console.log(fruits.unshift('orange'));
// console.log(fruits);

//join method - 1. join() is an array method (in JavaScript) that combines all elements into a single string, with a separator between each element.
//            - 2. It returns a new string and does not modify the original array.

// let fruits = ['apple','mango','banana','grapes','pineapple'];

// console.log(fruits.join());
// console.log(fruits.join(''));
// console.log(fruits.join(' - '));

//slice - dont return new array
// let fruits = ['apple', 'mango','banana','grapes'];
// console.log(fruits.slice(3,4));
// console.log(fruits);

//pop for empty array
// let name = ['ravi','marunal','raj'];
// console.log(name.pop());
// console.log(name.pop());
// console.log(name.pop());
// console.log(name.pop());

// console.log(name);

// splice (removing) - returns new array
// let names = ['santosh','ravi','raj','marunal'];
// console.log(names.splice(2,2));
// console.log(names);

// splice - adding - returns new array
// let names = ['santosh','ravi','raj','rohan'];
// console.log(names.splice(2,1,'kumar'));
// console.log(names);

//practise
// let fruits = ['apple','mango','banana','grapes','pineapple'];
// // console.log(fruits.reverse());

// let new_arr = [];

// let apple = fruits.shift().toUpperCase();
// let mango = fruits.shift().toUpperCase();
// let banana = fruits.shift().toUpperCase();
// let grapes = fruits.shift().toUpperCase();
// let pineapple = fruits.shift().toUpperCase();

//  let fruits = ['apple','mango','banana','grapes','pineapple'];

//  console.log(fruits.splice(2,0,'santosh'));

// let names = ['santosh','ravi','raj','marunal'];
// console.log(names.includes('ravi'));
// let ravi = names.splice(1,1);
// let ravistr = ravi.toString();
// let raviuprcase = ravistr.toUpperCase();
// let raviarr = raviuprcase.split("");
// let ravireverse = raviarr.reverse();
// let ravijoin = ravireverse.join("");
// console.log(names.splice(1,0,ravijoin));
// console.log(names);

// let fruits = ['apple','mango','ravi','shastry','banana','grapes','pineapple'];

// let ravi = fruits.splice(2,1).toString().toUpperCase();
// let shastry = fruits.splice()

// let fruits = ['apple','mango','ravi','shastry','banana','grapes','pineapple'];
// let str = (fruits.reverse().toString());

// let fruits = ['apple','mango','banana','grapes'];
// let res = [];

// let fruit1 = fruits[0][0].toUpperCase() + fruits[0][3] + fruits[0][2] + fruits[0][1]  + fruits[0][4].toUpperCase();
// let fruit2 = fruits[1][0].toUpperCase() + fruits[1][3] + fruits[1][2] + fruits[1][1]  + fruits[1][4].toUpperCase();
// let fruit3 = fruits[2][0].toUpperCase() + fruits[2][4] + fruits[2][3] + fruits[2][2]  + fruits[2][1] + fruits[2][5].toUpperCase();;
// let fruit4 = fruits[3][0].toUpperCase() + fruits[3][4] + fruits[3][3] + fruits[3][2]  + fruits[3][1] + fruits[3][5].toUpperCase();

// res.push(fruit1,fruit2,fruit3,fruit4);
// console.log(res);

//Reverse The Array

// let fruits = ['mango','apple','banana','orange','grapes'];
// let rev = [];
// for(let i = fruits.length-1; i>=0; i--){
//     rev.push(fruits[i]);
// }
// console.log(rev);

//Reverse The String

// let name = 'santosh';
// let rev = '';
// for(let i = name.length-1; i>=0; i--){
//     rev+= name[i];
// }
// console.log(rev);

//Arithmetic Operator

// let x = 20;
// let y = 10;

// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// console.log(10 % 5);
// console.log(2 ** 3);

//Example 1

// let x = 20;
// let y = '10';

// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// console.log(10 % 5);
// console.log(2 ** 3);

//Example 2

// let x = '20';
// let y = '10';

// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// console.log(10 % 5);
// console.log(2 ** 3);

//Example 3

// let x = 20;
// let y = 'ravi';

// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// console.log(10 % 5);
// console.log(2 ** 3);

// Example 4

// let x = 20;
// let y = 'true';

// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// console.log(10 % 5);
// console.log(2 ** 3);

// Example 5

// let x = 10;
// let y = true;

// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// // console.log(10 % 5);
// // console.log(2 ** 3);

// Inrement

// let a = 10;
// console.log(a);
// console.log(a--);
// console.log(a);
// console.log(a--);
// console.log(--a);
// console.log(a);

//const
// const a = 100;
// console.log+a);  not possible

//Assignment Operator

// let a = 10;
// let b = 5;

// console.log(b += a); //  b = b + 10 = 15
// console.log(a -= b); //  a = a - 15 = -5
// console.log(b *= a); //  b = b * -5 = -75

// Comparison Operator

// let a = '10';
// let b = '5';

// console.log(b > a);

// console.log(NaN == NaN); false

// console.log(NaN == NaN);
// console.log(null == 0);
// console.log(undefined === undefined);
// console.log(null === null);
// console.log(null >= 0);
// console.log(null == undefined);
// console.log(null === undefined);

// Conditional Statements

// let age = prompt("Enter Age: ");

// if(age >= 18){
//     console.log('You Can Drive A Car');
// }
// else{
//     console.log("You Cann't Drive A Car");
// }

// Prompt

// let a = prompt("Enter  Number a: ");
// let b = prompt("Enter Number b: ");

// console.log(a);

// Eligible For Vote Or Note

// let age = prompt("Enter Age: ");

// if(age >= 18){
//     console.log('You Can Vote');
// }
// else{
//     console.log("You Cann't Vote");
// }

// Eligible For Driving Or Not

// let age2 = prompt("Enter Age: ");

// if(age2 >= 18){
//     console.log('You Can Drive A Car');
// }
// else{
//     console.log("You Cann't Drive A Car");
// }

// Check Even Or Odd

// let num = prompt("Enter Num: ");

// if(num % 2 == 0){
//     console.log('Even Number');
// }
// else{
//     console.log("Odd Number");
// }

//  Check divisible by 3 and 5

// let num = prompt("Enter Num: ");

// if (num % 3 == 0 && num % 5 == 0) {
//   console.log("Divisible");
// } else {
//   console.log("Not");
// }

// Phone Number

// let mob = prompt("Enter Mob Number: ");

// if (mob.length === 10) {
//   console.log("Number");
// } else {
//   console.log("Not");
// }

// Divisible By 3

// let num = prompt("Enter Num: ");

// if (num % 3 == 0) {
//   console.log("Divisible");
// } else {
//   console.log("Not");
// }

// Divisible By 5

// let num = prompt("Enter Num: ");

// if (num % 5 == 0) {
//   console.log("Divisible");
// } else {
//   console.log("Not");
// }

// String Or Number

// let user = prompt("Enter data: ");

// if (isNaN(user)) {
//   console.log("String");
// } else {
//   console.log("Not string");
// }

// Object
// let user = {
//     name: 'santosh',
//     age: 22,
//     gender: 'male'
// }
// console.log(user.age);

//Switch Statement

// let day = 5

// switch (day) {
//   case 5:
//     console.log("Monday");
//     break;

//   case 2:
//     console.log("Tuesday");

//   case 3:
//     console.log("Wednesday");
//     break;

//   default:
//     console.log("Invalid day");

// Object Of Myself

// let me = {
//     name: 'santosh',
//     contact: 8541819289,
//     age: 22,
//     gender: 'male',
//     course: 'MERN Stack',
//     YOP: 2026,
//     Address: 'Bihar',
// }
// console.log(me);

// Object Of College

// let college = {
//     C_Name: 'BGIET',
//     C_Address: 'Sangrur,Punjab',
//     C_Have_Course: 'B.tech,M.tech,B.pharma,D.pharma,polytechnic',
//     C_Fees: '42000-/ Per Sem' ,
// }
// console.log(college);

// Oject Of Employee

// let emp = {
//     emp_id: 847308,
//     emp_name: 'john doe',
//     salary: 22000,
// }

// let key = Object.values(emp);
// console.log(key);

// WAP To Print 10 Properties of Students

// let students = [
//   {
//     name: "John Doe",
//     Age: 25,
//     Salary: 25000,
//   },
//   {
//     name:'Rohan Deer',
//     Age: 23,
//     Salary: 23000,
//   }
// ];

// console.log("Emp Name:",students[0].name);
// console.log("Emp Age:",students[0].Age);
// console.log("Emp Salary:",students[0].Salary);

// let { name,Age,Salary} = students[0];   // Destructring Of Object
// console.log(name);

// let person = {
//     name: 'santosh',
//     age: 22,
//     Address: 'Bihar',
//     Company: 'DCL',
//     Designation:'Software Engineer',
//     laptop:{
//         Comp: 'ASUS',
//         model: 'Vivobook 15',
//         price: 56000,
//         color: 'black',
//     },
//     languages: ['html','css','js'],
// }

// let {name,age,Address,Company,Designation} = person;
// console.log(Address);

// let {Comp,model,price,color} = person.laptop;

// let person = [
//   {
//     name: "santosh",
//     address: "Bihar",
//     education: "B.tech",
//   },
//   {
//     name: "shivraj",
//     address: "Bihar",
//     education: "B.com",
//   },
//   {
//     name: "rizwan",
//     address: "Bangalore",
//     education: "B.tech",
//   },
// ];

// let { name, address, education } = person[0];
// console.log(name);
// console.log(address);
// console.log(education);

// // console.log("----------------------------------------");

// ({ name, address, education } = person[1]);
// console.log(name);
// console.log(address);
// console.log(education);

// console.log("----------------------------------------");

// ({ name, address, education } = person[2]);
// console.log(name);
// console.log(address);
// console.log(education);

//Function

// Function Without Parameter

// function wedding() {
//   console.log("Wedding is ongoing");
// }
// wedding();

// Function With Parameter // add(a,b) || add(a = 1, b = 2)

// function add(a, b) {
//   console.log(a + b);
// }
// add(2, 4);

// Function  With Local Variable

// function fullName() {
//   let a = "santosh";
//   let b = "kumar";
//   console.log(a + b);
// }
// fullName();
// function add() {
//   let a = 5;
//   let b = 10;
//   console.log(a + b);
// }
// add();

// Function  With Global Variable

// let a = 20;
// let b = 10;

// function add() {
//   console.log(a + b);
// }
// add();

// function sub() {
//   console.log(a - b);
// }
// sub();

// function firstName() {
//   let a = "Santosh";
//   return a;
// }
// x = firstName();

// function lastName() {
//   let b = "Kumar";
//   return b;
// }
// Y = lastName();

// function fullName() {
//   console.log(x + Y);
// }
// fullName();

// Add

// function add(a,b){
//     console.log(a + b);
// }
// add(5,5);

// Sub

// function sub(a, b) {
//   console.log(a - b);
// }
// sub(30, 10);

// Mul

// function mul(a, b) {
//   console.log(a * b);
// }
// mul(3, 4);

// Div

// function div(a,b){
//     console.log(a / b);
// }
// div(10,5);

//Mod

// function mod(a,b){
//     console.log(a % b);

// }
// mod(10,4);

// Exp

// function exp(a,b){
//     console.log(a ** b);
// }
// exp(2,3);

// +=

// function assign(a,b){
//     console.log(a += b);
// }
// assign(2,5);

// -=

// function assign(a,b){
//     console.log(b -= a);
// }
// assign(10,7);

// *=

// function assign(a,b){
//     console.log(a *= b);
// }
// assign(2,4);

// /=

// function assign(a, b) {
//   console.log((a /= b));
// }
// assign(3, 6);

// CharAt
// function charAt(){
//     let str = 'santosh';
//    let res = str.charAt(3);
//    return res;
// }
// x =  charAt();

// LowCase

// function lowCase(){
//     let str = 'SANTOSH';
//     let res = str.toLowerCase();
//     return res;
// }
//  x = lowCase();

// Replace

// function replace(){
//     let str = 'santosh kumar';
//     let res = str.replace('kumar','prajapati');
//     return res;
// }
// x = replace();
// console.log(x);

// Replace All

// function replaceAll(){
//     let str = 'santosh Kumar, Raunak Kumar';
//     let res = str.replaceAll('Kumar','Bihar');
//     return res;
// }
// x = replaceAll();
// console.log(x);

// Concat

// function concat(){
//     let str1 = 'santosh';
//     let str2 = 'kumar';
//     let res = str1.concat(str2);
//     return res;
// }
// x = concat();
// console.log(x);

// indexOf

// function indexOf(){
//     let str = 'kumar';
//     let res = str.indexOf('m');
//     return res;
// }
// x = indexOf();
// console.log(x);

// last indexof

// function lastIndexOf(){
//     let str = 'santosh';
//     let res = str.lastIndexOf('s');
//     return res;
// }
// x = lastIndexOf();
// console.log(x);

// includes

// function includes(){
//     let str = 'santosh';
//     let res = str.includes('r');
//     return res;
// }
// x = includes();
// console.log(x);

// padstart

// function padStart(){
//     let str = 'santosh';
//     let res = str.padStart(10,'x');
//     return res;
// }
// x = padStart();
// console.log(x);

//Arrow Function =>

// let add = () => {
//     console.log('santosh kp');
// }
// add();

// let add = a => a+a;
// console.log(add(5));

// function user(a) {
//   let x = prompt(`Enter ${a}: `);
//   return x;
// }

// if (user("age") >= 18) console.log("Eligible For Vote");
// else console.log("Not Eligible For Vote");

// if(user('num') % 3  === 0 && user('num') % 5 === 0) console.log("Divisible By 3 and 5");
// else console.log("Not Divisible  By 3 And 5");

// if(user('num') > 0) console.log("positive");
// else if (user('num') == 0) console.log("Zero");
// else console.log('Negative');

// let g = prompt('Enter Your gender: ').toLowerCase();
// if(g == 'm' || g == "male") console.log("male");
// else console.log('female');

// 2. wap to whether student is distinction , pass or fail

// let marks = Number(user('Your Marks'))

// if (marks >= 75&&console.log("Distinction");
// else if (marks >= 50 && marks < 75) console.log("First Division");
// else if (marks >= 35 && marks < 50) console.log("Passed");
// else console.log('failed');

//3.  wap to check whether user is eligible for vote or not

// let age = user('Your Age');

// if(age >= 18) console.log('Eligible For Vote');
// else console.log('Not Eligible For Vote');

//4. to check whether is selected balance,withdrawal or deposit

// let user = prompt(
//   "Select Options: \n1. Balance \n2. Deposit \n3. Withdraw",
// ).toLowerCase();

// if (user === "b" || user === "balance" || user == 1) {
//   console.log("You Have Selected Balance");
// } else if (user === "d" || user === "deposit" || user == 2) {
//   console.log("You Have Selected deposit");
// } else if (user === "w" || user === "withdraw" || user == 3) {
//   console.log("You Have Selected withdraw");
// } else {
//   console.log("invalid input");
// }

//5. to check the greatest among three number

// let a = 10, b = 2, c = 19;
// let greatest = a;
// if(b > a) console.log("B is Greatest");
// else if (c > a ) console.log('c is greatest');
// else console.log('a greatest');

// wap to calculate total amount after discount

// let amount = Number(prompt('Enter Total Amount: '));
// let discount = 0;

// if(amount >= 10000){
//      console.log('Total Amount: ', amount);
//      discount = 10;
// }
// else if (amount >= 9000){
//     console.log('Total Amount: ', amount);
//     discount = 9;
// }
// else if (amount >= 8000){
//     console.log('Total Amount: ', amount);
//     discount = 8;
// }

// wap to check whether user is eligible to vote or not if the user is eligible to vote make them stand according to gender

// let age = prompt("Enter Age: ");
// if (isNaN(age)) {
//   console.log("Enter valid age");
// } else {
//   if (age < 0 || age > 100);
//   alert("Not Prefer For Vote");

//   if (age >= 18) console.log("Eligible For Vote");
//   else console.log("Not Eligible For Vote");

//   let gen = prompt("Enter Gender: ").toLowerCase();
//   if (gen === "M" || gen === "m" || gen === "Male") console.log("Male");
//   else if (gen === "F" || gen === "f" || gen === "female") console.log("Male");
//   else if (gen === "o" || gen === "O" || gen === "other") console.log("Male");
//   else console.log("Please Enter Valid Gender");
// }

// wap to check whether user has obtained distinction, first, pass or fail by collecting 5 subjects name

// let marks = prompt("Enter Your Marks:  ");
// if (marks < 0 || marks > 100){
// alert("Please Enter Valid Marks ");
// }

// else {
//     if(marks >= 75 ) console.log("Distinction");
//     else if (marks >= 50 && marks < 75) console.log("First");
//     else if (marks >= 30 && marks < 50 ) console.log("Pass");
//     else console.log("fail");
// }

// calculate Amount Of Consumed Bill

// let unit = prompt("Enter Consumed Unit: ");
// let amount = 0;

// if (isNaN(unit)) {
//   console.log("Please Enter Valid Input");
// } else {
//   if (unit < 0) {
//     alert("Please enter valid Unit in Positive");
//   } else {
//     if (unit > 400) {
//       amount += (unit - 400) * 10;
//       unit = 400;
//     }
//     if (unit > 200) {
//       amount += (unit - 200) * 8;
//       unit = 200;
//     }
//     if (unit > 100) {
//       amount += (unit - 100) * 6;
//       unit = 100;
//     }
//     if (unit > 0) {
//       amount += (unit - 0) * 4;
//       unit = 0;
//     }
//   }
// }
// console.log(amount);

// wap to print notes of given amount accordingly

// let amount = prompt("Enter Amount: ");
// let final_amount = amount;

// if (isNaN(amount)) {
//   alert("Enter valid Input");
// }
// if (amount >= 500) {
//   let notes = Math.floor(amount / 500);
//   console.log("500 Notes: ", notes);
//   amount = amount % 500;
// }
// if (amount >= 200) {
//   let notes = Math.floor(amount / 200);
//   console.log("200 Notes: ", notes);
//   amount = amount % 200;
// }
// if (amount >= 100) {
//   let notes = Math.floor(amount / 100);
//   console.log("100 Notes: ", notes);
//   amount = amount % 100;
// }
// if (amount >= 50) {
//   let notes = Math.floor(amount / 50);
//   console.log("50 Notes: ", notes);
//   amount = amount % 50;
// }
// if (amount >= 10) {
//   let notes = Math.floor(amount / 10);
//   console.log("10 Notes: ", notes);
//   amount = amount % 10;
// }
// if (amount >= 5) {
//   let notes = Math.floor(amount / 5);
//   console.log("5 Notes: ", notes);
//   amount = amount % 5;
// }
// if (amount >= 2) {
//   let notes = Math.floor(amount / 2);
//   console.log("2 Notes: ", notes);
//   amount = amount % 2;
// }
// if (amount >= 1) {
//   let notes = Math.floor(amount / 1);
//   console.log("1 Notes: ", notes);
//   amount = amount % 1;
// }
// console.log("Final Amount: ", final_amount);

// Bank Application

// let again = true;
// while (again) {
//   let user = Number(prompt("1. Balance \n2. Deposit \n3. Withdraw"));
//   let balance = 0;

//   if (user === "B" || user === "Balance" || user === 1) {
//     console.log(`Your Current Balance is: ${balance}`);

//   } else if (user === "D" || user === "Deposit" || user === 2) {
//     let amount = Number(prompt("Enter Amount: "));
//     console.log(`Your Have Deposited: ${amount}`);
//     balance += amount;
//     console.log(`Your Updated Balance Is: ${balance}`);

//   } else if (user === "W" || user === "Withdraw" || user === 3) {
//     let withdraw = Number(prompt("Enter Amount: "));
//     balance -= withdraw;
//     console.log(`You Have Withdrawal: ${balance}`);
//     console.log(`Your Updated Balance Is: ${balance}`);

//   } else {
//     alert("Invalid Input...?");
//   }
//   again = confirm("Do You Want To Continue....?");
// }
// console.log("Thanks For Banking....");

// Again And Again Asking To User

// let again = true;

// while (again) {
//   let age = prompt("Enter Your Age: ");

//   if (age >= 18) {
//     console.log("Eligible For Vote");
//   } else {
//     console.log("Not Eligible For Vote");
//   }
//   again = confirm("Do You Want To Continue...?");
//   console.log("Thanks For Voting.....🙌");
// }

// Wap to print number range from 1 to 100

// for (let i = 1; i <= 100; i++) {
//   console.log(i);
// }
// wap to print number range from  0 to 100 multiples of 2

// for (let i = 0; i <= 100; i += 2) {
//   console.log(i);
// }

//wap to print number range from -10 to 10
// for (let i = -10; i <= 10; i++) {
//   console.log(i);
// }

// wap to print  number range from a to b . a and b given by the user

// let a = Number(prompt("Enter The Value Of a: "));
// let b = Number(prompt("Enter The Value Of b: "));

// if (a > b) {
//   alert("Invalid Input");
// } else {
//   for (let i = a; i <= b; i++) {
//     console.log(i);
//   }
// }

// wap to print 5's table

// for (let i = 5; i <= 50; i += 5) {
//   console.log(i);
// }

// wap tp print x value table range from a,b and input should be given by user

// let x = Number(prompt("Enter The Value Of X: "));
// let a = Number(prompt("Enter The Value Of a: "));
// let b = Number(prompt("Enter The Value Of b: "));

// if (a > b) {
//   alert("a should be less than b");
// } else {
//   for (let x = a; x <= b; x++) {
//     console.log(x*a);
//   }
// }

// for(let i = 10; i>=1; i--){
//   console.log(i);

// }

// wap to  check the given input is prime or not

// let x = 7;
// for (let i = 2; i <= x / 2; i++) {
//   if (x % i === 0) {
//     console.log(i);
//   }
// }

// wap to print prime number range from 1 to 100

// for(let i = 1; i <= 100; i++){
//   let prime = true;
//   for(let j = 2; j < i; j++){
//     if(i % j === 0){
//       prime = false;
//       break;
//     }
//   }
// }

// Table from 1 to 5

// for (let i = 1; i <= 5; i++) {
//   for (let j = 1; j <= 10; j++) {
//     console.log(`${i} * ${j} = ${i * j}`);
//   }
//   console.log("*------------------------*");
// }

// let user = prompt('Enter Letter: ');
// if(isNaN(user)){
//   for(let i = 0; i<fruits.length; i++){

//   }
// }

// let fruits = ["apple", "mango", "banana", "orange", "ravi", "rakesh"];

// for (let i = 0; i < fruits.length; i++) {
//   if (fruits[i].startsWith("r")) {
//     console.log(fruits[i]);
//   }
// }

// for (let i = 1; i <= 10; i++) {
//   for (let j = 1; j <= 10; j++) {
//     console.log(j);
//   }
// }

// wap to check whether name is present in array or not

// let arr = ["santosh", "ravi", "raj"];
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === "ravi") {
//     console.log(arr[i]);
//   }
// }
// 1. wap to print a number range from 100 to 1

// for (let i = 100; i >= 1; i--) {
//   console.log(i);
// }

// 2. wap to print a number rangr from 1 to 100 in which the number is divisible by 3 and print as ravi

// for (let i = 1; i <= 100; i++) {
//   if (i % 3 === 0) {
//     console.log(i, "ravi");
//   }
// }

// 3. wap to print a number range from 1 to 100 in which number is divisible by 5 print as shastry

// for (let i = 1; i <= 100; i++) {
//   if (i % 5 === 0) {
//     console.log(i, "shastry");
//   }
// }
// 4. wap to print a number range from 1 to 100 in which if the number is divisible by 3 print as ravi,divisible by 5print as shastry and number is divisible by both print as ravishastry

// for (let i = 1; i <= 100; i++) {
//   if (i % 3 === 0) {
//     console.log(i, "ravi");
//   }
//   if (i % 5 === 0) {
//     console.log(i, "shastry");
//   }
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log(i, "ravishastry");
//   }
// }
// 5. write a array of fruits apple,mango,banana,grapes,pineapple and print the element indivisual

// let fruits = ["apple", "mango", "banana", "grapes", "pineapple"];

// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }

// 6. wap to print the elements from array in the reversing order

// let fruits = ["apple", "mango", "banana", "grapes", "pineapple"];

// for (let i = fruits.length - 1; i >= 0; i--) {
//   console.log(fruits[i]);
// }

//7. wap to print an array of 5 fruits in which if grapes is present inside the array make it to uppercase and place it to new array

// let fruits = ["apple", "mango", "banana", "grapes", "pineapple"];
// let arr = [];
// for (let i = 0; i < fruits.length; i++) {
//   if (fruits[i] == "grapes") {
//     let grapes = fruits[i].toUpperCase();
//     let narr = arr.push(grapes);
//   }
// }
// console.log(arr);

// 8. wap tp print an array of mango apple ravi banana shastry grapes pineapple if ravi and shastry is prsent inside array make it uppercase and push into new array

// let arr = ['mango','apple','ravi','banana','shastry','grapes','pineapple'];
// let new_arr = [];

// for(let i = 0; i < arr.length; i++){
//     if(arr[i] == 'ravi' || arr[i] == 'shastry'){
//         let upparr = (arr[i].toUpperCase());
//         new_arr.push(upparr);
//     }
// }
// console.log(new_arr);

//9. wap to print an array of mango apple ravi shastry grapes pineapple if ravi is present make it reverse.

// let arr = ["mango", "apple", "ravi", "banana", "grapes", "pineapple"];
// let res = [];
// for (let i = 0; i < arr.length; i++) {
//   let rev = "";
//   if (arr[i] == "ravi") {
//     for (let j = arr[i].length - 1; j >= 0; j--) {
//       rev += arr[i][j];
//     }
//   } else {
//     rev += arr[i];
//   }
//   res.push(rev);
// }
// console.log(res);

//10. wap to print an array apple,mango,banana,grapes,pineapple revrse the array and make the first letter of the element in uppercase

// let arr = ["mango", "apple", "ravi", "banana", "grapes", "pineapple"];
// let res = [];

// for (let i = arr.length - 1; i >= 0; i--) {
//   let x = "";
//   for (let j = 0; j < arr[i].length; j++) {
//     if (j === 0) {
//       x += arr[i][j].toUpperCase();
//     } else {
//       x += arr[i][j];
//     }
//   }
//   res.push(x);
// }
// console.log(res);

// 11. wap to print an array of  apple,mango,banana,grapes,pineapple reverse the array reverse the element.

// let arr = ["apple", "mango", "banana", "grapes", "pineapple"];
// let result = [];

// for (let i = arr.length - 1; i >= 0; i--) {
//   let x = "";

//   for (let j = arr[i].length - 1; j >= 0; j--) {
//     x += arr[i][j];

//   }
//   result.push(x);
// }
// console.log(result);

//12. wap tp print an array and reverse the array and reverse the element first and last small inbetween capital

// let arr = ["mango", "apple", "ravi", "banana", "grapes", "pineapple"];
// let result = [];
// for (let i = arr.length - 1; i >= 0; i--) {
//   let x = "";
//   for (let j = 0; j < arr[i].length; j++) {
//     if (j === 0 || j === arr[i].length - 1) {
//       x += arr[i][j].toLowerCase(); // first & last -> small
//     } else {
//       x += arr[i][j].toUpperCase(); // in between -> capital
//     }
//   }
//   result.push(x);
// }
// console.log(result);

//13. wap to print an array of in which element index in even should be reverse

// let arr = ["apple", "mango", "banana", "grapes", "pineapple"];

// let res = [];
// for (let i = 0; i < arr.length; i++) {
//   let x = "";

//   if (i % 2 === 0) {
//     for (let j = arr[i].length - 1; j >= 0; j--) {
//       x += arr[i][j];
//     }
//   } else {
//     x = arr[i];
//   }
//   res.push(x);
// }
// console.log(res);

//14. wap to print an array of reverse the array reverse the element first capital second small

// let arr = ["apple", "mango", "banana", "grapes", "pineapple"];
// let res = [];

// for (let i = arr.length - 1; i >= 0; i--) {
//   let x = "";

//   for (let j = arr[i].length - 1; j >= 0; j--) {
//     if (x.length % 2 === 0) {
//       x += arr[i][j].toUpperCase(); // 1st, 3rd, 5th... -> big
//     } else {
//       x += arr[i][j].toLowerCase(); // 2nd, 4th, 6th... -> small
//     }
//   }
//   res.push(x);
// }
// console.log(res);

// 1. wap to print fruits revrse the array whichever is even index first letter captal and second small

// let arr = ["apple", "mango", "banana", "grapes", "pineapple"];
// let res = [];

// for (let i = arr.length - 1; i >= 0; i--) {
//   let x = "";

//   for (let j = arr[i].length - 1; j >= 0; j--) {
//     if (i % 2 === 0) {
//       if (j % 2 === 0) {
//         x += arr[i][j].toUpperCase(); // 1st, 3rd, 5th... -> big
//       } else {
//         x += arr[i][j].toLowerCase(); // 2nd, 4th, 6th... -> small
//       }
//     } else {
//       x += arr[i][j].toLowerCase();
//     }
//   }
//   res.push(x);
// }
// console.log(res);

// let data = [
//   { id: 1, name: "Aarav Sharma", contact: "+91-9876543210", country: "India" },

//   { id: 2, name: "Emma Johnson", contact: "+1-202-555-0143", country: "USA" },
//   { id: 3, name: "Liam Smith", contact: "+44-7911-123456", country: "UK" },
//   { id: 4, name: "Sofia Garcia", contact: "+34-612-345-678", country: "Spain" },
//   {
//     id: 5,
//     name: "Hiroshi Tanaka",
//     contact: "+81-90-1234-5678",
//     country: "Japan",
//   },
//   {
//     id: 6,
//     name: "Olivia Brown",
//     contact: "+61-412-345-678",
//     country: "Australia",
//   },
//   {
//     id: 7,
//     name: "Lucas Müller",
//     contact: "+49-151-2345-6789",
//     country: "Germany",
//   },
//   {
//     id: 8,
//     name: "Amélie Dubois",
//     contact: "+33-6-12-34-56-78",
//     country: "France",
//   },
//   { id: 9, name: "Mateo Rossi", contact: "+39-312-345-6789", country: "Italy" },
//   { id: 10, name: "Priya Patel", contact: "+91-9123456780", country: "India" },
//   { id: 11, name: "Noah Wilson", contact: "+1-415-555-0172", country: "USA" },
//   {
//     id: 12,
//     name: "Chloe Taylor",
//     contact: "+1-604-555-0198",
//     country: "Canada",
//   },
//   { id: 13, name: "Wei Zhang", contact: "+86-138-0013-8000", country: "China" },
//   {
//     id: 14,
//     name: "Isabella Silva",
//     contact: "+55-11-91234-5678",
//     country: "Brazil",
//   },
//   {
//     id: 15,
//     name: "Ethan Davis",
//     contact: "+64-21-123-4567",
//     country: "New Zealand",
//   },
//   {
//     id: 16,
//     name: "Fatima Al-Farsi",
//     contact: "+971-50-123-4567",
//     country: "UAE",
//   },
//   {
//     id: 17,
//     name: "Jin Park",
//     contact: "+82-10-1234-5678",
//     country: "South Korea",
//   },
//   {
//     id: 18,
//     name: "Anna Kowalski",
//     contact: "+48-512-345-678",
//     country: "Poland",
//   },
//   {
//     id: 19,
//     name: "Diego Fernández",
//     contact: "+54-9-11-2345-6789",
//     country: "Argentina",
//   },
//   {
//     id: 20,
//     name: "Zara Khan",
//     contact: "+92-300-1234567",
//     country: "Pakistan",
//   },
//   {
//     id: 21,
//     name: "Oliver Andersson",
//     contact: "+46-70-123-4567",
//     country: "Sweden",
//   },
//   {
//     id: 22,
//     name: "Mia van Dijk",
//     contact: "+31-6-12345678",
//     country: "Netherlands",
//   },
//   {
//     id: 23,
//     name: "Thabo Nkosi",
//     contact: "+27-82-123-4567",
//     country: "South Africa",
//   },
//   {
//     id: 24,
//     name: "Elena Petrova",
//     contact: "+7-912-345-6789",
//     country: "Russia",
//   },
//   {
//     id: 25,
//     name: "Omar Hassan",
//     contact: "+20-100-123-4567",
//     country: "Egypt",
//   },
//   {
//     id: 26,
//     name: "Sakura Yamamoto",
//     contact: "+81-80-9876-5432",
//     country: "Japan",
//   },
//   { id: 27, name: "Rohan Mehta", contact: "+91-9988776655", country: "India" },
//   {
//     id: 28,
//     name: "Grace Murphy",
//     contact: "+353-85-123-4567",
//     country: "Ireland",
//   },
//   {
//     id: 29,
//     name: "Carlos Mendoza",
//     contact: "+52-55-1234-5678",
//     country: "Mexico",
//   },
//   { id: 30, name: "Nina Larsen", contact: "+47-912-34-567", country: "Norway" },
// ];

// data.forEach((element, index, array) => {
//   let { id, name, contact, country } = element;
//   if (country === "India") {
//     console.log(id);
//     console.log(name);
//     console.log(contact);
//     console.log(country);
//     console.log("---------------------------");
//   }
// });
// let india = [];
// for (let i = 0; i < data.length; i++) {
//   let { id, name, contact, country } = data[i];
//   if (country === "india" || country === "INDIA") {
//     india.push(data[i]);
//   }
// }
// console.log(india);

// forEach Loop

// let arr = ["apple", "mango", "banana", "grapes", "pineapple"];

// arr.forEach((elements, index, array) => {
//   console.log(array);
// });

