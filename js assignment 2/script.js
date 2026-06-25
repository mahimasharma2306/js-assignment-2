// Q1. find grades

// let M = 1;

// switch (true) {
//     case (M <= 10):
//         console.log("E");
//         break;

//     case (M <= 20):
//         console.log("D");
//         break;

//     case (M <= 30):
//         console.log("C");
//         break;

//     case (M <= 40):
//         console.log("B");
//         break;

//     case (M <= 50):
//         console.log("A");
//         break;

//     default:
//         console.log("Invalid Marks");
// }
// Q2. get value

// let C = 'E';

// switch (C) {
//     case 'P':
//     case 'p':
//         console.log("PrepBytes");
//         break;

//     case 'Z':
//     case 'z':
//         console.log("Zenith");
//         break;

//     case 'E':
//     case 'e':
//         console.log("Expert Coder");
//         break;

//     case 'D':
//     case 'd':
//         console.log("Data Structure");
//         break;
// }

// //Q3. find maximum out of three numbers 
// let A = 2;
// let B = 5;
// let C = 4;

// if (A === B && B === C) {
//     console.log(-1);
// } else if (A >= B && A >= C) {
//     console.log(A);
// } else if (B >= A && B >= C) {
//     console.log(B);
// } else {
//     console.log(C);
// }

// //Q4. second smallest

// let X = 2;
// let Y = 9;
// let Z = 23;

// if ((X > Y && X < Z) || (X < Y && X > Z)) {
//     console.log(X);
// } else if ((Y > X && Y < Z) || (Y < X && Y > Z)) {
//     console.log(Y);
// } else {
//     console.log(Z);
// }

//Q5. check whether the triangle is acute or obtuse

let A = 60;
let B = 100;
let C = 20;

if (A > 90 || B > 90 || C > 90) {
    console.log("obtuse");
} else {
    console.log("acute");
}
