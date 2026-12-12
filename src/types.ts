export type BarState = 'default' | 'comparing' | 'swapping' | 'sorted' | 'pivot' | 'selected';

export interface ArrayBar {
  value: number;
  state: BarState;
}

export interface Step {
  array: ArrayBar[];
  description: string;
  comparing?: number[];
  swapping?: number[];
  pivot?: number;
  comparisons?: number;
  swaps?: number;
  arrayAccesses?: number;
  activeLine?: number;
}

export type Algorithm = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick' | 'heap';

export interface AlgorithmInfo {
  name: string;
  timeComplexity: string;
  bestTime: string;
  worstTime: string;
  spaceComplexity: string;
  stable: boolean;
  description: string;
  pseudocode: string[];
}