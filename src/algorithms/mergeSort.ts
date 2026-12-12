import { ArrayBar, Step } from '../types';

export function generateMergeSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const arr: ArrayBar[] = initialArray.map((value) => ({ value, state: 'default' }));
  let comparisons = 0;
  let swaps = 0;
  let arrayAccesses = 0;

  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Starting Merge Sort — recursively divide and merge sorted halves',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 0,
  });

  function merge(left: number, mid: number, right: number) {
    const leftArr = arr.slice(left, mid + 1).map((b) => b.value);
    const rightArr = arr.slice(mid + 1, right + 1).map((b) => b.value);
    arrayAccesses += right - left + 1;

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++;
      arrayAccesses += 2;
      arr[k].state = 'comparing';
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Merging: comparing ${leftArr[i]} and ${rightArr[j]}`,
        comparing: [k],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 5,
      });

      if (leftArr[i] <= rightArr[j]) {
        arr[k].value = leftArr[i];
        i++;
      } else {
        arr[k].value = rightArr[j];
        j++;
      }
      swaps++;
      arrayAccesses++;
      arr[k].state = 'swapping';
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Placed ${arr[k].value} at index ${k}`,
        swapping: [k],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 5,
      });
      arr[k].state = left === 0 && right === arr.length - 1 ? 'sorted' : 'default';
      k++;
    }

    while (i < leftArr.length) {
      arr[k].value = leftArr[i];
      swaps++;
      arrayAccesses += 2;
      arr[k].state = 'swapping';
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Copying remaining ${leftArr[i]} to index ${k}`,
        swapping: [k],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 5,
      });
      arr[k].state = left === 0 && right === arr.length - 1 ? 'sorted' : 'default';
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k].value = rightArr[j];
      swaps++;
      arrayAccesses += 2;
      arr[k].state = 'swapping';
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Copying remaining ${rightArr[j]} to index ${k}`,
        swapping: [k],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 5,
      });
      arr[k].state = left === 0 && right === arr.length - 1 ? 'sorted' : 'default';
      j++;
      k++;
    }
  }

  function mergeSort(left: number, right: number) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    mergeSort(left, mid);
    mergeSort(mid + 1, right);
    merge(left, mid, right);
  }

  mergeSort(0, arr.length - 1);
  arr.forEach((b) => {
    b.state = 'sorted';
  });
  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Merge Sort complete! Array is sorted.',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 5,
  });

  return steps;
}