const LinkedList = require("./LinkedList");

class HashMap {
	loadFactor = 0.75;
	capacity;
	buckets;

	constructor(capacity = 16) {
		this.capacity = capacity;
		this.buckets = new Array(this.capacity);
	}

	hash(key) {
		let hashCode = 0;

		const primeNumber = 31;
		for (let i = 0; i < key.length; i++) {
			hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
		}

		return hashCode;
	}

	set(key, value) {
		const hash = this.hash(key);

		if (hash < 0 || hash >= this.buckets.length) {
			throw new Error("Trying to access index out of bounds");
		}

		if (this.buckets[hash] === undefined) {
			this.buckets[hash] = new LinkedList();
			this.buckets[hash].append(key, value);
			return;
		}

		const list = this.buckets[hash];

		const index = list.find(key);

		if (index === null) {
			list.append(key, value);
			return;
		}

		list.at(index).value = value;
	}

	get(key) {
		const hash = this.hash(key);
		if (hash < 0 || hash >= this.buckets.length) {
			throw new Error("Trying to access index out of bounds");
		}

		if (this.buckets[hash] === undefined) return null;

		const list = this.buckets[hash];
		const targetIndex = list.find(key);

		if (targetIndex === null) return null;

		return list.at(targetIndex).value;
	}
	remove(key) {
		return false;
	}

	length() {
		return 0;
	}

	clear() {}

	keys() {}

	values() {}

	entries() {}
}

module.exports = HashMap;
