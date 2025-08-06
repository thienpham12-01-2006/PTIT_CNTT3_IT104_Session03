var removeString = function (str) {
    var result = "";
    for (var _i = 0, str_1 = str; _i < str_1.length; _i++) {
        var char = str_1[_i];
        if (!result.includes(char)) {
            result += char;
        }
    }
    return result;
};
console.log(removeString("hello world")); // "helo wrd"
