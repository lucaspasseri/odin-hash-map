const Node = require("./Node");

class LinkedList {
	head;
	tail;
	size;

	constructor() {
		this.head = null;
		this.tail = null;
		this.size = 0;
	}

	append(key, value) {
		const node = new Node(key, value);

		if (this.tail === null) {
			this.head = node;
			this.tail = node;
			this.size += 1;
			return;
		}

		this.tail.next = node;
		this.tail = node;
		this.size += 1;
	}

	prepend(key, value) {
		const node = new Node(key, value);

		if (this.size === 0) {
			this.head = node;
			this.tail = node;
		} else {
			node.next = this.head;
			this.head = node;
		}
		this.size += 1;
	}

	at(index) {
		if (index < 0 || index >= this.size) return null;
		let currNode = this.head;
		while (index > 0) {
			currNode = currNode.next;
			index -= 1;
		}
		return currNode;
	}

	pop() {
		if (this.size === 0) return null;

		if (this.size === 1) {
			const value = this.head.value;
			this.head = null;
			this.tail = null;
			this.size = 0;
			return value;
		}

		const penultimateNode = this.at(this.size - 2);
		const value = this.tail.value;
		penultimateNode.next = null;
		this.tail = penultimateNode;
		this.size -= 1;
		return value;
	}

	contains(value) {
		let currNode = this.head;

		while (currNode !== null) {
			if (currNode.value === value) return true;
			currNode = currNode.next;
		}

		return false;
	}

	find(key) {
		let currNode = this.head;
		let index = 0;
		while (currNode !== null) {
			if (currNode.key === key) return index;
			currNode = currNode.next;
			index += 1;
		}

		return null;
	}

	toString() {
		let currNode = this.head;
		let output = "";

		while (currNode !== null) {
			output += `( ${currNode.key}: ${currNode.value} ) -> `;
			currNode = currNode.next;
		}

		output += "null";
		return output;
	}

	insertAt(key, value, index) {
		if (index < 0 || index > this.size) return null;

		if (index === 0) {
			this.prepend(key, value);
			return this.head;
		}

		if (index === this.size) {
			this.append(key, value);
			return this.tail;
		}

		const node = new Node(key, value);
		const prev = this.at(index - 1);

		node.next = prev.next;
		prev.next = node;
		this.size += 1;

		return node;
	}

	removeAt(index) {
		if (index < 0 || index >= this.size) return null;

		if (index === 0) {
			const value = this.head.value;
			this.head = this.head.next;
			this.size -= 1;
			if (this.size === 0) this.tail = null;
			return value;
		}

		if (index === this.size - 1) return this.pop();

		const prev = this.at(index - 1);
		const value = prev.next.value;
		prev.next = prev.next.next;
		this.size -= 1;
		return value;
	}
}

module.exports = LinkedList;
