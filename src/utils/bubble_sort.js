// ./src/utils/bubble_sort.js

import { swapElements, assertArray } from "./array_funcs.js";

/**
 * Sorts an array in ascending order using bubble sort.
 *
 * Note: This function sorts the array in place.
 *
 * @param {Array<number>} arr - Array of numbers to sort.
 *
 * @example
 * const arr = [5, 2, 9];
 * bubbleSort(arr);
 * console.log(arr); // [2, 5, 9]
 */
function bubbleSort(arr) {
	assertArray(arr);

	const n = arr.length;
	if (n < 2) return;

	for (let i = 0; i < n - 1; i++) {
		let swapped = false;

		for (let j = 0; j < n - 1 - i; j++) {
			if (arr[j] > arr[j + 1]) {
				swapElements(arr, j, j + 1);
				swapped = true;
			}
		}

		// already sorted, no need to continue
		if (!swapped) break;
	}
}

export { bubbleSort };
