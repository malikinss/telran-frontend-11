// ./src/homework.js

import { printArray } from "./utils/print_array.js";
import { bubbleSort } from "./utils/bubble_sort.js";

/**
 * Demonstrates bubble sort on an array.
 */
function main() {
	const arr = [9, 2, 4, 1, 5, 2, 9, 1, 2, 0];

	console.log("Original array:");
	printArray(arr, true);

	bubbleSort(arr);

	console.log("Sorted array:");
	printArray(arr, true); // 0 1 1 2 2 2 4 5 9 9
}

main();
