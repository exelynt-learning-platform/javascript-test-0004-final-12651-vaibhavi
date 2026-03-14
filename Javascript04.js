let n = 4;
for (let i = 0; i < 2 * n - 1; i++) {
let row = "";
for (let j = 0; j < 2 * n - 1; j++) {
let top = i;
let left = j;
let bottom = 2 * n - 2 - i;
let right = 2 * n - 2 - j;
let min = Math.min(top, bottom, left, right);
row += (n - min) + " ";
}
console.log(row);
}