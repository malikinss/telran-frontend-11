// ./src/utils/array_funcs.js

/**
 * Ensures the input is an array.
 *
 * @param {*} arr - Value to check.
 * @throws {TypeError} If the input is not an array.
 */
function assertArray(arr) {
	if (!Array.isArray(arr)) {
		throw new TypeError("Input must be an array");
	}
}

/**
 * Ensures that the index is valid for the given array.
 *
 * @param {Array<*>} arr - The array.
 * @param {number} index - Index to check.
 * @throws {RangeError} If index is out of bounds.
 */
function assertIndex(arr, index) {
	assertArray(arr);
	if (typeof index !== "number" || index < 0 || index >= arr.length) {
		throw new RangeError("Index out of bounds");
	}
}

/**
 * Prints an array to the console with a frame.
 *
 * @param {Array<*>} arr - Array to print.
 * @param {boolean} [inLine=false] - Whether to print all elements in one line.
 */
function printArray(arr, inLine = false) {
	assertArray(arr);

	const frame = "=".repeat(20);
	console.log(frame);

	if (inLine) {
		console.log(arr.join(" "));
	} else {
		for (const item of arr) {
			console.log(item);
		}
	}

	console.log(frame);
}

/**
 * Swaps two elements in an array.
 *
 * @param {Array<*>} arr - The array containing elements.
 * @param {number} index1 - First index.
 * @param {number} index2 - Second index.
 */
function swapElements(arr, index1, index2) {
	assertIndex(arr, index1);
	assertIndex(arr, index2);

	[arr[index1], arr[index2]] = [arr[index2], arr[index1]];
}

export { printArray, swapElements, assertIndex };
