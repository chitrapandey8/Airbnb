
console.log(+"123" + 2);

let obj = {
    a:"chitra",
    b:4
}

obj2 = {...obj}
console.log(obj2);
console.log(obj2.b = "heool");
console.log(obj2);

let s1 = Symbol('key')
let s2 = Symbol('key')
console.log(s1 === s2);

let objj = {};
objj[s2]= "value";
console.log(objj);

console.log(Object.keys(obj));


const name = "chitra"
const msg = `hello ${name}`
console.log(msg);

function shtup(strings, value1, value2){
    console.log(strings);
    console.log(value1);
    console.log(value2);
    
    
    
}

const value1 = "chitranshi";
const value2= "pandey";
shtup`Hello ${value1} ${value2}`