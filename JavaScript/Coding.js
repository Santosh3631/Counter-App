// 1. Print Numbers From 1 To 10

// for(let i = 1; i <= 10; i++){
//     console.log(i);
// }

// 2. Print Numbers From 10 To 1

// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// 3. Print Even Numbers From 2 To 50

// for (let i = 2; i <= 50; i += 2) {
//   console.log(i);
// }

// 4. Print Odd Numbers From 1 To 49

// for (let i = 1; i <= 50; i++) {
//   if (i % 2 !== 0) {
//     console.log(i);
//   }
// }

// 5. Find Sum Of Numbers From 1 To n

// let n = 5;
// let sum = 0;

// for(let i = 1; i<=n; i++){
//     sum += i;
// }
// console.log(sum);

// 6. Find The Sum Of Even Numbers From 1 To n

// let n = 5;
// let sum = 0;

// for(let i = 2; i<=n; i += 2 ){
//     sum += i;
// }
// console.log(sum);

// 7. Print The Multiplication Table Of a Number

// let n = 7;

// for(let i = 1; i<=10; i++){
//     console.log(n + ' x ' + i + ' = ' + (n * i));
// }

// 8. Count From 1 To n Using While Loop

// let n = 10;
// let i = 1;

// while(i <=n ){
//     console.log(i);
//     i++;
// }

// 9. Find The Factorial Of a Number

// let n = 5;
// let fact = 1;

// for(let i = 1; i <= n; i++){
//     fact *= i;
// }
// console.log(fact);

// 10. Calculate The Power Of a^b

// let a = 2, b = 3;

// let result = 1;

// for(let i = 1; i <= b; i++){
//     result *= a;
// }
// console.log(result);

// 11. Check Whether a Number Is Positive , Negative Or Zero

// let n =  0;

// if(n > 0) console.log('Positive');
// else if (n < 0) console.log('Negative');
// else console.log('Zero');

// 12. Check Whether a Number Is Even Or Odd

// let n = 0;

// if(n % 2 === 0) console.log('Even');
// else  console.log('Odd');

// 13. Find The Largest Of Three Numbers

// let a = 2; b = 5; c = 1;
// let largest = a;

// if (b > largest) largest = b;
// if (c > largest) largest = c;
// console.log(largest);

// 14. Find The Smallest Of Three Numbers

// let a = 5, b = 3, c = 1;
// let smallest = a;

// if(b < smallest) smallest = b;
// if(c < smallest) smallest = c;
// console.log(smallest);

// 15. Swap Two Numbers Using Temp Variable

// let a = 10, b = 20;
// let temp = a;
// a = b;
// b = temp;
// console.log(a,b);

// 16. Swap Two Numbers Without Temp Variable

// let a = 10, b = 20;

// a = a + b;
// b = a - b;
// a = a - b;
// console.log(a,b);

// 17. Count The Digits In a Positive Integer

// let n = 773434;
// let count = 0;

// if (n === 0 ) count = 1;
// while(n > 0){
//     count++;
//     n = (n - (n % 10)) / 10;
// }
// console.log(count);

// 18. Find The Sum Of Digits

// let n = 234;
// let sum = 0;
// while (n > 0){
//     sum += n % 10;
//     n = (n - (n % 10))/ 10;     //  (234 - 4) / 10;
// }
// console.log(sum);

// 19. Reverse a Number

// let n = 676243;
// let rev = 0;
// while(n > 0){
//     let digit = n % 10;  // 3
//     rev = rev * 10 + digit;  // 0 * 10 + 3
//     n = (n - digit) / 10;  // ( 676243 - 3 ) / 10 = 67624
// }
// console.log(rev);

// 20. Check Whether a Number Is a Palindrome

// let num = 12321;
// let original = num;
// let rev = 0;

// while(num > 0){
//     let last_dgt = num % 10;
//     rev = rev * 10 + last_dgt;
//     num = (num - last_dgt) / 10;
// }
// console.log(original === rev);

// 21. Check Whether a Number Is Prime Or Not

// let n = 5;
// let prime = n > 1;

// for (let i = 2; i * i <= n; i++) {
//   if (n % i === 0) {
//     prime = false;
//     break;
//   }
// }
// console.log(prime);

// 22. Print Prime Numbers From 1 To n

// let n = 30;

// for (let i = 2; i <= n; i++) {
//   let isPrime = true;

//   for (let j = 2; j < i; j++) {
//     if (i % j === 0) {
//       isPrime = false;
//       break;
//     }
//   }

//   if (isPrime) console.log(i);
// }

// 23. Check An Armstrong Number (3-Digit Example)

// let n = 153, // (1 ^ 3) + (5 ^ 3) + (3 ^ 3) = 153 // 270
//   temp = n,
//   sum = 0;
// while (temp > 0) {
//   let d = temp % 10;
//   sum += d * d * d;
//   temp = (temp - d) / 10;
// }
// if (sum === n) {
//   console.log("It's Armstrong Number");
// }

// 24. Print The Fibonacci Series

// let n = 8;
// let a = 0,
//     b = 1;
// for (let i = 1; i <= n; i++) {
//   let next = a + b;
//   a = b;
//   b = next;
//   console.log(a);
// }

// 25. Find GCD Of Two Numbers

// let a = 48, b = 18;
// while(b !== 0){
//     let r = a % b; // 12 // 6 // 0
//     a = b; // 18 // 12 // 6
//     b = r; // 12 // 6 // 0
// }
// console.log(a);

// 26. Reverse a String Without Reverse()

// let str = "santosh";
// let res = "";

// for (let i = str.length - 1; i >= 0; i--) {
//   res += str[i];
// }
// console.log(res);

// 27. Count Characters In a String Without Length()

// let str = "santosh";
// let count = 0;
// for (let ch of str) {
//   count++;
// }
// console.log(count);

// 28. Count Vowels In a String

// let str = 'santosh';
// let vowels = 0;
// for(let char of str){
//     if ('aeiou'.includes(char)){
//         vowels++;
//         console.log(char);
//     }
// }
// console.log(vowels);

// 29. Count Consonants In a String

// let str = "santosh";
// let count = 0;
// for (let char of str) {
//   if (!"aeiou".includes(char)) {
//     count++;
//   }
// }
// console.log(count);

// 30. Check Whether a String Is Palindrome

// let str = "nitin";
// let res = "";

// for (let i = str.length - 1; i >= 0; i--) {
//   res += str[i];
// }
// if (str === res) console.log("Palindrome String");

// 31. Count Words Separated By Single Spaces

// let str = 'learn javascript daily';
// let words = 0;

