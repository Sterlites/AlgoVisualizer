import { ArrayBar, Step } from '../types';

export function generateQuickSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const arr: ArrayBar[] = initialArray.map((value) => ({ value, state: 'default' }));
  let comparisons = 0;
  let swaps = 0;
  let arrayAccesses = 0;

  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Starting Quick Sort — partition array around a pivot element',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 0,
  });

  function partition(low: number, high: number): number {
    const pivotVal = arr[high].value;
    arrayAccesses++;
    arr[high].state = 'pivot';
    steps.push({
      array: arr.map((b) => ({ ...b })),
      description: `Chosen pivot ${pivotVal} at index ${high}`,
      pivot: high,
      comparisons,
      swaps,
      arrayAccesses,
      activeLine: 2,
    });

    let i = low - 1;
    for (let j = low; j < high; j++) {
      arr[j].state = 'comparing';
      comparisons++;
      arrayAccesses++;
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Comparing ${arr[j].value} with pivot ${pivotVal}`,
        comparing: [j, high],
        pivot: high,
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 2,
      });

      if (arr[j].value < pivotVal) {
        i++;
        if (i !== j) {
          arr[i].state = 'swapping';
          arr[j].state = 'swapping';
          swaps++;
          arrayAccesses += 4;
          steps.push({
            array: arr.map((b) => ({ ...b })),
            description: `Swapping ${arr[i].value} and ${arr[j].value}`,
            swapping: [i, j],
            pivot: high,
            comparisons,
            swaps,
            arrayAccesses,
            activeLine: 2,
          });
          const tmp = arr[i];
          arr[i] = arr[j];
          arr[j] = tmp;
          arr[i].state = 'default';
        }
      }
      arr[j].state = 'default';
    }

    const pivotIdx = i + 1;
    if (pivotIdx !== high) {
      arr[pivotIdx].state = 'swapping';
      arr[high].state = 'swapping';
      swaps++;
      arrayAccesses += 4;
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Placing pivot ${pivotVal} at index ${pivotIdx}`,
        swapping: [pivotIdx, high],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 2,
      });
      const tmp = arr[pivotIdx];
      arr[pivotIdx] = arr[high];
      arr[high] = tmp;
      arr[high].state = 'default';
    }
    arr[pivotIdx].state = 'sorted';
    return pivotIdx;
  }

  function quickSort(low: number, high: number) {
    if (low < high) {
      const p = partition(low, high);
      quickSort(low, p - 1);
      quickSort(p + 1, high);
    } else if (low === high && low >= 0 && low < arr.length) {
      arr[low].state = 'sorted';
    }
  }

  quickSort(0, arr.length - 1);
  arr.forEach((b) => {
    b.state = 'sorted';
  });
  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Quick Sort complete! Array is sorted.',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 4,
  });

  return steps;
}