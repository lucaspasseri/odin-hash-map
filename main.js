const HashMap = require("./HashMap");
const HashSet = require("./HashSet");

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

console.log({ keys: test.keys() });

test.set("apple", "green");
test.set("grape", "green");
console.log({ values: test.values() });

console.log(test.get("apple"));
console.log(test.get("grape"));

test.set("moon", "silver");
console.log({ test });

test.set("apple", "red");
test.set("grape", "red");

console.log(test.get("apple"));
console.log(test.get("grape"));

console.log(test.has("apple"));
console.log(test.has("pen"));

test.remove("grape");
test.remove("watermelon");
console.log({ entries: test.entries() });

test.clear();

console.log(test);

const test2 = new HashSet();

test2.set("123");
test2.set(1234);
console.log(test2.keys());
test2.set("abc");
console.log(test2.has("abc"), test2.has("abcd"));
