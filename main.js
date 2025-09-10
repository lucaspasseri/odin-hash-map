const HashMap = require("./HashMap");

const dic = new HashMap();

dic.set("pri", 123);
dic.set("sec", 456);

const pri = dic.get("pri");
const sec = dic.get("sec");

console.log({ pri, sec });
