var firstname = "nhat";
var lastname = "thien";
function upperfirstletter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
var fullname = upperfirstletter(firstname) + " " + upperfirstletter(lastname);
console.log(fullname);
