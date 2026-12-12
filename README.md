# Algorithm Visualizer

An interactive, state-of-the-art sorting algorithm visualizer built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS 4**—designed for exploring algorithm behavior through step-by-step animation, live operation telemetry, pseudocode tracing, Web Audio sonification, and side-by-side race comparisons.

**Live Demo:** [View Live Deployment](https://019c0b39-5674-70e9-b9d8-117a86b0c5b3.arena.site/)

---

## Features

- **6 Sorting Algorithms:** Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, and Heap Sort.
- **Side-by-Side Compare Mode:** Race two algorithms simultaneously on the exact same input array with synchronized playback.
- **Live Telemetry:** Real-time counters for comparisons, swaps/writes, and array accesses across all 6 algorithms.
- **Interactive Pseudocode Trace:** Highlights the active line of pseudocode at every step of execution.
- **Web Audio Sonification:** Zero-dependency pitch-mapped audio synthesis for comparisons and swaps with an instant mute toggle.
- **Interactive Timeline & Playback:** Drag-to-seek scrubber, `0.5x`–`8x` playback speeds, step forward/backward, and keyboard shortcuts (`Space` Play/Pause, `←`/`→` Step, `R` Reset, `M` Mute).
- **Flexible Input Generation:** Random, Reversed, Nearly Sorted, Few Unique presets, plus custom comma-separated array input (`5–30` elements, values `5–100`).

## Algorithm Complexity & Stability

| Algorithm | Best | Average | Worst | Space | Stable |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Bubble Sort** | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | Yes |
| **Selection Sort** | `O(n²)` | `O(n²)` | `O(n²)` | `O(1)` | No |
| **Insertion Sort** | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | Yes |
| **Merge Sort** | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | Yes |
| **Quick Sort** | `O(n log n)` | `O(n log n)` | `O(n²)` | `O(log n)` | No |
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
├── .gitignore
├── LICENSE
├── README.md
├── index.html
├── package-lock.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── algorithms/
    │   ├── additionalSorts.ts
    │   ├── bubbleSort.ts
    │   ├── index.ts
    │   ├── mergeSort.ts
    │   └── quickSort.ts
    ├── components/
    │   ├── AlgorithmSelector.tsx
    │   ├── ArrayBars.tsx
    │   ├── ArrayControls.tsx
    │   ├── Controls.tsx
    │   └── InfoPanel.tsx
    └── utils/
        ├── cn.ts
        └── sound.ts
```

## Credits & Author

- **Project Attribution:** Credited to **[Sterlites.com](https://sterlites.com)**
- **Repository Owner:** **[Rohit Dwivedi (RDx) (@Sterlites)](https://github.com/Sterlites)**

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.