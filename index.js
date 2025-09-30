// For1
// let k = 5, n = 3;
// for (let i = 0; i < n; i++) {
//     console.log(k);
// }

// For2
// let a = 2, b = 6;
// for (let i = a; i <= b; i++) {
//     console.log(i);
// }

// For3
// a = 2; b = 6;
// for (let i = b - 1; i > a; i--) {
//     console.log(i);
// }

// For4
// let price = 20000;
// for (let i = 1; i <= 10; i++) {
//     console.log(i + " kg = " + price * i);
// }

// For5
// price = 20000;
// for (let i = 1; i <= 9; i++) {
//     console.log((i / 10) + " kg = " + price * (i / 10));
// }

// For6
// price = 20000;
// for (let i = 12; i <= 20; i += 2) {
//     console.log((i / 10) + " kg = " + price * (i / 10));
// }

// For7
// a = 2; b = 6;
// let sum = 0;
// for (let i = a; i <= b; i++) {
//     sum += i;
// }
// console.log("Yig'indi = " + sum);

// For8
// a = 2; b = 6;
// let mult = 1;
// for (let i = a; i <= b; i++) {
//     mult *= i;
// }
// console.log("Ko'paytma = " + mult);

// For9
// a = 2; b = 6;
// let sumSq = 0;
// for (let i = a; i <= b; i++) {
//     sumSq += i * i;
// }
// console.log("Kvadratlar yig'indisi = " + sumSq);

/////////////////////////////

//2-vazifaaa

// 1
// for (let i = 2; i <= 100; i++) {
//     let prime = true;
//     for (let j = 2; j < i; j++) {
//         if (i % j === 0) {
//             prime = false;
//             break;
//         }
//     }
//     if (prime) console.log(i);
// }

// 2
// for (let i = 1; i <= 50; i++) {
//     if (i % 3 === 0 && i % 5 !== 0) console.log(i);
// }

// 3
// let sumSq = 0;
// for (let i = 1; i <= 30; i++) {
//     sumSq += i * i;
// }
// console.log(sumSq);

// 4
// let mult = 1n;
// for (let i = 2; i <= 100; i += 2) {
//     mult *= BigInt(i);
// }
// console.log(mult.toString());

// 5
// for (let i = 1; i <= 200; i++) {
//     if (i % 7 === 0 && i % 2 !== 0) console.log(i);
// }

// 6
// for (let i = 1; i <= 50; i++) {
//     if (String(i).includes("3")) console.log(i);
// }

// 7
// let sum = 0, count = 0;
// for (let i = 1; i <= 100; i++) {
//     if (i % 2 !== 0) {
//         sum += i;
//         count++;
//     }
// }
// console.log(sum / count);

// 8
// let n = 37;
// let maxjuft = -1, mintoq = Infinity;
// for (let i = 1; i <= n; i++) {
//     if (i % 2 === 0 && i > maxjuft) maxjuft = i;
//     if (i % 2 !== 0 && i < mintoq) mintoq = i;
// }
// console.log("Eng katta juft:", maxjuft, "Eng kichik toq:", mintoq);

// 9
// let arr = [];
// for (let i = 2; i <= 50; i++) {
//     let prime = true;
//     for (let j = 2; j < i; j++) {
//         if (i % j === 0) {
//             prime = false;
//             break;
//         }
//     }
//     if (prime) arr.push(i);
// }
// console.log(arr);

// 10
// let cnt = 0;
// for (let i = 1; i <= 100; i++) {
//     if (i % 2 === 0 || i % 5 === 0) cnt++;
// }
// console.log(cnt);

//////////////


// 3-vazifa 


// 1
// for (let i = 0; i <= 10; i++) {
//     console.log(i);
// }

// 2
// for (let i = 1; i <= 50; i++) {
//     if (i % 2 === 0) console.log(i);
// }

// 3
// for (let i = 1; i <= 20; i++) {
//     if (i % 2 !== 0) console.log(i);
// }

// 4
// let sum = 0;
// for (let i = 1; i <= 50; i++) {
//     if (i % 2 === 0) sum += i;
// }
// console.log(sum);

// 5
// let n = 30;
// for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0) console.log(i);
// }

// 6
// n = 40;
// let count = 0;
// for (let i = 1; i <= n; i++) {
//     if (i % 5 === 0) count++;
// }
// console.log(count);