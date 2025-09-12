const HashMap = require("./HashMap");

class HashSet {
	constructor() {
		this.hashMap = new HashMap();
	}

	set(key) {
		return this.hashMap.set(key, true);
	}

	has(key) {
		return this.hashMap.has(key);
	}

	remove(key) {
		return this.hashMap.remove(key);
	}

	length() {
		return this.hashMap.length();
	}

	clear() {
		this.hashMap.clear();
	}

	keys() {
		return this.hashMap.keys();
	}
}

module.exports = HashSet;
