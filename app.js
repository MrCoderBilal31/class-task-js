// // question no:1

// var age = prompt("enter your age");

//     if(age >= 18){
//         console.log("You are eligible");
//     }else {
//         console.log("You are not eligible");
//     }


//     // question no:2

//     var name = "muhammad hasan ashraf"

//     // option no: 1
// var uparCase = name.toUpperCase();
// console.log(uparCase);

// // optin no: 2
// var lenth = name;
// console.log(lenth.length);

// // question no: 3
// var cheak = "muhammad hasan ashraf";
// console.log(cheak.includes("hasan"));


//  // question no:3
// let number = -5; 

// if (number === 0) {
//     console.log("Zero");
// } else {
  
//     if (number > 0) {
//         console.log("Number positive hai");
//     } else {
//         console.log("Number negative hai");
//     }

//     if (number % 2 === 0) {
//         console.log("Number even hai");
//     } else {
//         console.log("Number odd hai");
//     }
// }

// // question no:4

// // var num = 1;
// for (var i = 0; i <= 5; i++){
//     console.log(i * 2);
// }

// // question no:5
// var ary = ["Ali", "Ahmed", "Sara", "Usman"];

// ary.push("bilal");
// ary.shift();
// console.log(ary.length);
// console.log(ary);

// // question no:6
// function calculateGrade() {
// if(80 <= 60){
//     console.log("A Grade");
// }else if(70 <= 40){
//     console.log("B Grade");
// }else if (60 <= 40){
//     console.log("C Grade");
// }else if(50 <= 30){
//     console.log("D Grade");
// }else{
//     console.log("fail");
// }
// }

// calculateGrade()

// question no: 7

var number = [10, 25, 30, 45, 50, 65, 70];

var num = 0;

for (var i = 0; i < number.length; i++){

    if (number[i] > 30){
        console.log("greter", number[i]);        
    }

    num = num + number[i];
}

var avrage = num / number.length;

console.log("total", num);
console.log("avrage", avrage);

// question no: 8 

let word = "javascript assigment";
let count = 0;

for (let i = 0; i < word.length; i++) {

    console.log(word[i]);

    if (word[i] === "a" || word[i] === "e" || word[i] === "i" ||
      word[i] === "o" ||word[i] === "u") {

        count++;
    }
}

console.log("total ", count);

// question no: 9

let numbers = [12, 45, 7, 89, 34, 2, 56];

let large = numbers[0];
let small = numbers[0];

for (let i = 1; i < numbers.length; i++) {

    if (numbers[i] > large) {
        large = numbers[i];
    }

    if (numbers[i] < small) {
        small = numbers[i];
    }
}

console.log("Large ", large);
console.log("Small ", small);
