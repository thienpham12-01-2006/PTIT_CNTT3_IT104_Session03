function toNumber(value: number | string): number | null {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '' && !isNaN(Number(value))) {
    return Number(value);
  }
  return null;
}
function culculate(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return 'Tham số không hợp lệ';
  }
  return numA + numB;
}

function minus(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return 'Tham số không hợp lệ';
  }
  return numA - numB;
}

function multiply(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return 'Tham số không hợp lệ';
  }
  return numA * numB;
}

function divide(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return 'Tham số không hợp lệ';
  }
  return numA / numB;
}
console.log(culculate(10, 20)); // 30
console.log(minus('10', '5')); // 5
console.log(multiply(5, '4')); // 20
console.log(divide('20', 4)); // 5
