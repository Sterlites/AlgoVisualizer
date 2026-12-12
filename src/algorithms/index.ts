import { Algorithm, AlgorithmInfo, Step } from '../types';
import { generateBubbleSortSteps } from './bubbleSort';
import { generateQuickSortSteps } from './quickSort';
import { generateMergeSortSteps } from './mergeSort';
import {
  generateSelectionSortSteps,
  generateInsertionSortSteps,
  generateHeapSortSteps,
} from './additionalSorts';

export function generateSteps(algorithm: Algorithm, array: number[]): Step[] {
  switch (algorithm) {
    case 'bubble':
      return generateBubbleSortSteps(array);
    case 'selection':
      return generateSelectionSortSteps(array);
    case 'insertion':
      return generateInsertionSortSteps(array);
    case 'merge':
      return generateMergeSortSteps(array);
    case 'quick':
      return generateQuickSortSteps(array);
    case 'heap':
      return generateHeapSortSteps(array);
    default:
      return generateBubbleSortSteps(array);
  }
}

export const algorithmInfo: Record<Algorithm, AlgorithmInfo> = {
  bubble: {
    name: 'Bubble Sort',
    timeComplexity: 'O(nÂ²)',
    bestTime: 'O(n)',
    worstTime: 'O(nÂ²)',
    spaceComplexity: 'O(1)',
    stable: true,
    description:
      'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    pseudocode: [
      'for i = 0 to n - 2:',
      '  for j = 0 to n - i - 2:',
      '    if arr[j] > arr[j + 1]:',
      '      swap(arr[j], arr[j + 1])',
      '  mark arr[n - i - 1] sorted',
    ],
  },
  selection: {
    name: 'Selection Sort',
    timeComplexity: 'O(nÂ²)',
    bestTime: 'O(nÂ²)',
    worstTime: 'O(nÂ²)',
    spaceComplexity: 'O(1)',
    stable: false,
    description:
      'Divides the array into a sorted prefix and unsorted suffix, repeatedly selecting the minimum element from the unsorted region.',
    pseudocode: [
      'for i = 0 to n - 2:',
      '  minIdx = i',
      '  for j = i + 1 to n - 1:',
      '    if arr[j] < arr[minIdx]:',
      '      minIdx = j',
      '  swap(arr[i], arr[minIdx])',
      'return arr',
    ],
  },
  insertion: {
    name: 'Insertion Sort',
    timeComplexity: 'O(nÂ²)',
    bestTime: 'O(n)',
    worstTime: 'O(nÂ²)',
    spaceComplexity: 'O(1)',
    stable: true,
    description:
      'Builds the final sorted array one element at a time by inserting each new key into its proper position within the sorted prefix.',
    pseudocode: [
      'mark arr[0] sorted',
      'for i = 1 to n - 1: key = arr[i]',
      '  j = i - 1',
      '  while j >= 0 and arr[j] > key:',
      '    arr[j + 1] = arr[j]; j--',
      '  arr[j + 1] = key',
      'return arr',
    ],
  },
  merge: {
    name: 'Merge Sort',
    timeComplexity: 'O(n log n)',
    bestTime: 'O(n log n)',
    worstTime: 'O(n log n)',
    spaceComplexity: 'O(n)',
    stable: true,
    description:
      'Divides the array into halves, recursively sorts them, then merges the sorted halves back together in linear time.',
    pseudocode: [
      'function mergeSort(arr, l, r):',
      '  if l >= r: return',
      '  mid = (l + r) / 2',
      '  mergeSort(arr, l, mid)',
      '  mergeSort(arr, mid + 1, r)',
      '  merge(arr, l, mid, r)',
    ],
  },
  quick: {
    name: 'Quick Sort',
    timeComplexity: 'O(n log n)',
    bestTime: 'O(n log n)',
    worstTime: 'O(nÂ²)',
    spaceComplexity: 'O(log n)',
    stable: false,
    description:
      'Picks a pivot element and partitions the array around it so smaller elements move left and larger elements move right.',
    pseudocode: [
      'function quickSort(arr, low, high):',
      '  if low < high:',
      '    p = partition(arr, low, high)',
      '    quickSort(arr, low, p - 1)',
      '    quickSort(arr, p + 1, high)',
    ],
  },
  heap: {
    name: 'Heap Sort',
    timeComplexity: 'O(n log n)',
    bestTime: 'O(n log n)',
    worstTime: 'O(n log n)',
    spaceComplexity: 'O(1)',
    stable: false,
    description:
      'Transforms the array into a max-heap binary tree, then repeatedly extracts the maximum element to build the sorted array in place.',
    pseudocode: [
      'buildMaxHeap(arr, n)',
      'function heapify(size, root):',
      '  compare left child with largest',
      '  compare right child with largest',
      '  if largest != root: swap & heapify',
      'for i = n - 1 down to 1: swap(0, i)',
      'return arr',
    ],
  },
};