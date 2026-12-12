import { ArrayBar, Step } from '../types';

export function generateSelectionSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const arr: ArrayBar[] = initialArray.map((value) => ({ value, state: 'default' }));
  let comparisons = 0;
  let swaps = 0;
  let arrayAccesses = 0;

  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Starting Selection Sort â€” find the minimum element in each pass',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 0,
  });

  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    arr.forEach((b, idx) => {
      if (idx >= i) b.state = 'default';
    });
    arr[minIdx].state = 'selected';

    steps.push({
      array: arr.map((b) => ({ ...b })),
      description: `Pass ${i + 1}: assuming minimum is ${arr[minIdx].value} at index ${minIdx}`,
      comparisons,
      swaps,
      arrayAccesses,
      activeLine: 1,
    });

    for (let j = i + 1; j < n; j++) {
      arr.forEach((b, idx) => {
        if (idx >= i && idx !== minIdx) b.state = 'default';
      });
      arr[j].state = 'comparing';
      comparisons++;
      arrayAccesses += 2;

      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Comparing ${arr[j].value} with current minimum ${arr[minIdx].value}`,
        comparing: [j, minIdx],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 3,
      });

      if (arr[j].value < arr[minIdx].value) {
        arr[minIdx].state = 'default';
        minIdx = j;
        arr[minIdx].state = 'selected';
        steps.push({
          array: arr.map((b) => ({ ...b })),
          description: `New minimum found: ${arr[minIdx].value} at index ${minIdx}`,
          comparisons,
          swaps,
          arrayAccesses,
          activeLine: 4,
        });
      }
    }

    if (minIdx !== i) {
      arr[i].state = 'swapping';
      arr[minIdx].state = 'swapping';
      swaps++;
      arrayAccesses += 4;
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Swapping ${arr[i].value} and ${arr[minIdx].value}`,
        swapping: [i, minIdx],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 5,
      });

      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
    }

    arr[i].state = 'sorted';
    steps.push({
      array: arr.map((b) => ({ ...b })),
      description: `${arr[i].value} placed in sorted position ${i}`,
      comparisons,
      swaps,
      arrayAccesses,
      activeLine: 1,
    });
  }

  arr[n - 1].state = 'sorted';
  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Selection Sort complete! Array is sorted.',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 6,
  });

  return steps;
}

export function generateInsertionSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const arr: ArrayBar[] = initialArray.map((value) => ({ value, state: 'default' }));
  let comparisons = 0;
  let swaps = 0;
  let arrayAccesses = 0;

  arr[0].state = 'sorted';
  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Starting Insertion Sort â€” first element is trivially sorted',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 0,
  });

  const n = arr.length;
  for (let i = 1; i < n; i++) {
    const key = arr[i].value;
    arrayAccesses++;
    arr[i].state = 'pivot';
    steps.push({
      array: arr.map((b) => ({ ...b })),
      description: `Selecting key ${key} at index ${i} to insert into sorted prefix`,
      pivot: i,
      comparisons,
      swaps,
      arrayAccesses,
      activeLine: 1,
    });

    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      arrayAccesses++;
      arr[j].state = 'comparing';
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Comparing key ${key} with ${arr[j].value}`,
        comparing: [j, j + 1],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 3,
      });

      if (arr[j].value > key) {
        arr[j + 1].value = arr[j].value;
        arr[j + 1].state = 'swapping';
        arr[j].state = 'swapping';
        swaps++;
        arrayAccesses += 2;
        steps.push({
          array: arr.map((b) => ({ ...b })),
          description: `Shifting ${arr[j].value} right to index ${j + 1}`,
          swapping: [j, j + 1],
          comparisons,
          swaps,
          arrayAccesses,
          activeLine: 4,
        });
        arr[j + 1].state = 'sorted';
        j--;
      } else {
        arr[j].state = 'sorted';
        break;
      }
    }

    arr[j + 1].value = key;
    arrayAccesses++;
    for (let k = 0; k <= i; k++) arr[k].state = 'sorted';
    steps.push({
      array: arr.map((b) => ({ ...b })),
      description: `Inserted ${key} at index ${j + 1}`,
      comparisons,
      swaps,
      arrayAccesses,
      activeLine: 5,
    });
  }

  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Insertion Sort complete! Array is sorted.',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 6,
  });

  return steps;
}

export function generateHeapSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const arr: ArrayBar[] = initialArray.map((value) => ({ value, state: 'default' }));
  let comparisons = 0;
  let swaps = 0;
  let arrayAccesses = 0;
  const n = arr.length;

  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Starting Heap Sort â€” building max heap',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 0,
  });

  function heapify(size: number, root: number) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < size) {
      comparisons++;
      arrayAccesses += 2;
      arr[left].state = 'comparing';
      arr[largest].state = 'pivot';
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Heapify: comparing left child ${arr[left].value} with ${arr[largest].value}`,
        comparing: [left, largest],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 2,
      });
      if (arr[left].value > arr[largest].value) {
        arr[largest].state = 'default';
        largest = left;
      } else {
        arr[left].state = 'default';
      }
    }

    if (right < size) {
      comparisons++;
      arrayAccesses += 2;
      arr[right].state = 'comparing';
      arr[largest].state = 'pivot';
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Heapify: comparing right child ${arr[right].value} with ${arr[largest].value}`,
        comparing: [right, largest],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 3,
      });
      if (arr[right].value > arr[largest].value) {
        arr[largest].state = 'default';
        largest = right;
      } else {
        arr[right].state = 'default';
      }
    }

    if (largest !== root) {
      arr[root].state = 'swapping';
      arr[largest].state = 'swapping';
      swaps++;
      arrayAccesses += 4;
      steps.push({
        array: arr.map((b) => ({ ...b })),
        description: `Swapping ${arr[root].value} and ${arr[largest].value} to maintain max-heap`,
        swapping: [root, largest],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 4,
      });
      const tmp = arr[root];
      arr[root] = arr[largest];
      arr[largest] = tmp;
      arr[root].state = 'default';
      arr[largest].state = 'default';
      heapify(size, largest);
    } else {
      arr[root].state = 'default';
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    arr[0].state = 'swapping';
    arr[i].state = 'swapping';
    swaps++;
    arrayAccesses += 4;
    steps.push({
      array: arr.map((b) => ({ ...b })),
      description: `Moving max element ${arr[0].value} to sorted position ${i}`,
      swapping: [0, i],
      comparisons,
      swaps,
      arrayAccesses,
      activeLine: 5,
    });
    const tmp = arr[0];
    arr[0] = arr[i];
    arr[i] = tmp;
    arr[i].state = 'sorted';
    arr[0].state = 'default';
    heapify(i, 0);
  }

  arr[0].state = 'sorted';
  steps.push({
    array: arr.map((b) => ({ ...b })),
    description: 'Heap Sort complete! Array is sorted.',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 6,
  });

  return steps;
}