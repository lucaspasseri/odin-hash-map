const LinkedList = require("./LinkedList");

class HashMap {
	loadFactor = 0.75;
	capacity;
	buckets;
	size = 0;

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

	resize() {
		this.capacity *= 2;
		const newBuckets = new Array(this.capacity);

		this.buckets.forEach(bucket => {
			if (bucket === undefined) return;

			let currNode = bucket.head;

			while (currNode !== null) {
				const hash = this.hash(currNode.key);
				if (newBuckets[hash] === undefined) {
					newBuckets[hash] = new LinkedList();
				}

				const list = newBuckets[hash];
				const index = list.find(currNode.key);

				if (index === null) {
					list.append(currNode.key, currNode.value);
				} else {
					list.at(index).value = currNode.value;
				}

				currNode = currNode.next;
			}
		});

		this.buckets = newBuckets;
	}

	set(key, value) {
		const hash = this.hash(key);

		if (hash < 0 || hash >= this.buckets.length) {
			throw new Error("Trying to access index out of bounds");
		}

		if (this.buckets[hash] === undefined) {
			this.buckets[hash] = new LinkedList();
			this.buckets[hash].append(key, value);
			this.size += 1;

			if (this.size > this.loadFactor * this.capacity) {
				this.resize();
			}
			return;
		}
		const list = this.buckets[hash];
		const index = list.find(key);

		if (index === null) {
			list.append(key, value);
			this.size += 1;
			if (this.size > this.loadFactor * this.capacity) {
				this.resize();
			}
			return;
		}

		list.at(index).value = value;
	}

	get(key) {
		const hash = this.hash(key);
		if (hash < 0 || hash >= this.buckets.length) {
			throw new Error("Trying to access index out of bounds");
		}

		const list = this.buckets[hash];

		if (list === undefined) return null;

		const targetIndex = list.find(key);

		if (targetIndex === null) return null;

		return list.at(targetIndex).value;
	}

	has(key) {
		return this.buckets.some(bucket => {
			let currNode = bucket.head;
			while (currNode !== null) {
				if (currNode.key === key) {
					return true;
				}
				currNode = currNode.next;
			}
			return false;
		});
	}

	remove(key) {
		const hash = this.hash(key);
		if (hash < 0 || hash >= this.buckets.length) {
			throw new Error("Trying to access index out of bounds");
		}

		const list = this.buckets[hash];

		if (list === undefined) return null;

		const targetIndex = list.find(key);

		if (targetIndex === null) return null;

		const removedValue = list.removeAt(targetIndex);
		if (removedValue !== null) {
			this.size -= 1;
			return removedValue;
		}
		return null;
	}

	length() {
		return this.size;
	}

	clear() {
		this.buckets = new Array(this.capacity);
		this.size = 0;
	}

	keys() {
		const keys = [];

		this.buckets.forEach(bucket => {
			let currNode = bucket.head;

			while (currNode !== null) {
				keys.push(currNode.key);
				currNode = currNode.next;
			}
		});

		return keys;
	}

	values() {
		const values = [];

		this.buckets.forEach(bucket => {
			let currNode = bucket.head;

			while (currNode !== null) {
				values.push(currNode.value);
				currNode = currNode.next;
			}
		});

		return values;
	}

	entries() {
		const entries = [];

		this.buckets.forEach(bucket => {
			let currNode = bucket.head;

			while (currNode !== null) {
				entries.push([currNode.key, currNode.value]);
				currNode = currNode.next;
			}
		});

		return entries;
	}
}

module.exports = HashMap;
