var num1 = 20;
var num2 = 10;
var num3;
var num4 = '10';
var num5 = true;
num3 = num1 + num2;
console.log("num1 +num2 =", num3); // 30
num3 = num1 - num2;
console.log("num1 - num2 =", num3); // 10
num3 = num1 * num2;
console.log("num1 * num2 =", num3); // 200
num3 = num1 / num2;
console.log("num1 / num2 =", num3); // 2
// Thử cộng chuỗi với boolean
var result = num4 + num5;
console.log("num4 + num5 =", result); // "10true"
// Giải thích:
// Khi cộng một chuỗi với một giá trị boolean, JavaScript/TypeScript sẽ tự động chuyển giá trị boolean thành chuỗi (true -> "true", false -> "false") và thực hiện phép nối chuỗi. Kết quả là một chuỗi mới.
