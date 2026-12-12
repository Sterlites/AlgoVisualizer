import { ArrayBar, Step } from '../types';

export function generateBubbleSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = [];
  const arr: ArrayBar[] = initialArray.map((value) => ({ value, state: 'default' }));
  let comparisons = 0;
  let swaps = 0;
  let arrayAccesses = 0;

  steps.push({
    array: arr.map((bar) => ({ ...bar })),
    description: 'Starting Bubble Sort — compare adjacent elements and swap if needed',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 0,
  });

  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      arr.forEach((bar) => {
        if (bar.state !== 'sorted') bar.state = 'default';
      });

      arr[j].state = 'comparing';
      arr[j + 1].state = 'comparing';
      comparisons++;
      arrayAccesses += 2;
      steps.push({
        array: arr.map((bar) => ({ ...bar })),
        description: `Comparing ${arr[j].value} and ${arr[j + 1].value}`,
        comparing: [j, j + 1],
        comparisons,
        swaps,
        arrayAccesses,
        activeLine: 2,
      });

      if (arr[j].value > arr[j + 1].value) {
        arr[j].state = 'swapping';
        arr[j + 1].state = 'swapping';
        swaps++;
        arrayAccesses += 4;
        steps.push({
          array: arr.map((bar) => ({ ...bar })),
          description: `Swapping ${arr[j].value} and ${arr[j + 1].value} because ${arr[j].value} > ${arr[j + 1].value}`,
          swapping: [j, j + 1],
          comparisons,
          swaps,
          arrayAccesses,
          activeLine: 3,
        });

        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        steps.push({
          array: arr.map((bar) => ({ ...bar })),
          description: 'Swapped! Array updated',
          swapping: [j, j + 1],
          comparisons,
          swaps,
          arrayAccesses,
          activeLine: 3,
        });
      }
    }

    arr[n - i - 1].state = 'sorted';
    steps.push({
      array: arr.map((bar) => ({ ...bar })),
      description: `${arr[n - i - 1].value} is now in its final sorted position`,
      comparisons,
      swaps,
      arrayAccesses,
      activeLine: 4,
    });
  }

  arr[0].state = 'sorted';
  steps.push({
    array: arr.map((bar) => ({ ...bar })),
    description: 'Bubble Sort complete! Array is sorted.',
    comparisons,
    swaps,
    arrayAccesses,
    activeLine: 4,
  });

  return steps;
}