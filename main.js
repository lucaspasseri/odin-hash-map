const HashMap = require("./HashMap");

// const dic = new HashMap();

// dic.set("pri", 123);
// dic.set("sec", 456);

// const pri = dic.get("pri");
// const sec = dic.get("sec");
// const size = dic.length();

// console.log({ pri, sec, size });

// dic.remove("pri");
// dic.remove("sec");
// dic.clear();

// console.log({ s: dic.length() });

const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");

test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");

test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.log({ test });

test.set("apple", "green");
test.set("grape", "green");
console.log({ test });

console.log(test.get("apple"));
console.log(test.get("grape"));

test.set("moon", "silver");
console.log({ test });

test.set("apple", "red");
test.set("grape", "red");

console.log(test.get("apple"));
console.log(test.get("grape"));

console.log({ test });
test.clear();

console.log(test);
