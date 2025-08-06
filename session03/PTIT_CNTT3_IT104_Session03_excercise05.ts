let firstname = "nhat";
let lastname = "thien";
function upperfirstletter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
let fullname = upperfirstletter(firstname) + " " + upperfirstletter(lastname);
console.log(fullname); 