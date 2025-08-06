let num1: number = 20;
let num2: number = 10;
let num3: number;
let num4: string='10';
let num5: boolean = true;
num3 = num1 + num2;
console.log("num1 +num2 =", num3); // 30

num3 = num1 - num2;
console.log("num1 - num2 =", num3); // 10

num3 = num1 * num2;
console.log("num1 * num2 =", num3); // 200

num3 = num1 / num2;
console.log("num1 / num2 =", num3); // 2

// Thử cộng chuỗi với boolean
let result = num4 + num5;
console.log("num4 + num5 =", result); // "10true"

// Giải thích:
// Khi cộng một chuỗi với một giá trị boolean, JavaScript/TypeScript sẽ tự động chuyển giá trị boolean thành chuỗi (true -> "true", false -> "false") và thực hiện phép nối chuỗi. Kết quả là một chuỗi mới.
