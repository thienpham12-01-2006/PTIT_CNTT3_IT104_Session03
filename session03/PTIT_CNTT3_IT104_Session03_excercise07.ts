const removeString = (str: string): string => {
    let result = "";
    for (const char of str) {
        if (!result.includes(char)) {
            result += char;
        }
    }
    return result;
}
console.log(removeString("hello world")); // "helo wrd"