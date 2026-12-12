# Algorithm Visualizer

An interactive, state-of-the-art sorting algorithm visualizer built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS 4**â€”designed for exploring algorithm behavior through step-by-step animation, live operation telemetry, pseudocode tracing, Web Audio sonification, and side-by-side race comparisons.

**Live Demo:** [View Live Deployment](https://019c0b39-5674-70e9-b9d8-117a86b0c5b3.arena.site/)

---

## Features

- **6 Sorting Algorithms:** Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, and Heap Sort.
- **Side-by-Side Compare Mode:** Race two algorithms simultaneously on the exact same input array with synchronized playback.
- **Live Telemetry:** Real-time counters for comparisons, swaps/writes, and array accesses.
- **Interactive Pseudocode Trace:** Highlights the active line of pseudocode at every step of execution.
- **Web Audio Sonification:** Zero-dependency pitch-mapped audio synthesis for comparisons and swaps with an instant mute toggle.
- **Interactive Timeline & Playback:** Drag-to-seek scrubber, `0.5x`â€“`8x` playback speeds, step forward/backward, and keyboard shortcuts (`Space` Play/Pause, `â†`/`â†’` Step, `R` Reset, `M` Mute).
- **Flexible Input Generation:** Random, Reversed, Nearly Sorted, Few Unique presets, plus custom comma-separated array input (`5â€“30` elements, values `5â€“100`).

## Algorithm Complexity & Stability

| Algorithm | Best | Average | Worst | Space | Stable |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Bubble Sort** | `O(n)` | `O(nÂ²)` | `O(nÂ²)` | `O(1)` | Yes |
| **Selection Sort** | `O(nÂ²)` | `O(nÂ²)` | `O(nÂ²)` | `O(1)` | No |
| **Insertion Sort** | `O(n)` | `O(nÂ²)` | `O(nÂ²)` | `O(1)` | Yes |
| **Merge Sort** | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | Yes |
| **Quick Sort** | `O(n log n)` | `O(n log n)` | `O(nÂ²)` | `O(log n)` | No |
| **Heap Sort** | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(1)` | No |

## Getting Started

### Prerequisites

- **Node.js** `18.x+`
- **npm** `9.x+`

### Installation & Local Development

```bash
git clone https://github.com/Sterlites/AlgoVisualizer.git
cd AlgoVisualizer
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```text
AlgoVisualizer/
â”œâ”€â”€ index.html
â”œâ”€â”€ package.json
â”œâ”€â”€ tsconfig.json
â”œâ”€â”€ vite.config.ts
â””â”€â”€ src/
    â”œâ”€â”€ App.tsx
    â”œâ”€â”€ types.ts
    â”œâ”€â”€ algorithms/
    â”‚   â”œâ”€â”€ additionalSorts.ts
    â”‚   â”œâ”€â”€ bubbleSort.ts
    â”‚   â”œâ”€â”€ index.ts
    â”‚   â”œâ”€â”€ mergeSort.ts
    â”‚   â””â”€â”€ quickSort.ts
    â”œâ”€â”€ components/
    â”‚   â”œâ”€â”€ AlgorithmSelector.tsx
    â”‚   â”œâ”€â”€ ArrayBars.tsx
    â”‚   â”œâ”€â”€ ArrayControls.tsx
    â”‚   â”œâ”€â”€ Controls.tsx
    â”‚   â””â”€â”€ InfoPanel.tsx
    â””â”€â”€ utils/
        â”œâ”€â”€ cn.ts
        â””â”€â”€ sound.ts
```

## Credits & Author

- **Project Attribution:** Credited to **[Sterlites.com](https://sterlites.com)**
- **Repository Owner:** **[Rohit Dwivedi (RDx) (@Sterlites)](https://github.com/Sterlites)**