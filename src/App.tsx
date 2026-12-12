import { useState, useEffect, useCallback, useRef } from 'react';
import { Algorithm, Step } from './types';
import { algorithmInfo, generateSteps } from './algorithms';
import { ArrayBars } from './components/ArrayBars';
import { Controls } from './components/Controls';
import { AlgorithmSelector } from './components/AlgorithmSelector';
import { InfoPanel } from './components/InfoPanel';
import { ArrayControls } from './components/ArrayControls';
import { playStepTone } from './utils/sound';

function generateRandomArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 95) + 5);
}

function generateReversedArray(size: number): number[] {
  return Array.from({ length: size }, (_, i) => Math.floor(((size - i) / size) * 90) + 10);
}

function generateNearlySortedArray(size: number): number[] {
  const arr = Array.from({ length: size }, (_, i) => Math.floor((i / size) * 90) + 10);
  for (let i = 0; i < Math.floor(size / 5); i++) {
    const idx1 = Math.floor(Math.random() * size);
    const idx2 = Math.floor(Math.random() * size);
    [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
  }
  return arr;
}

function generateFewUniqueArray(size: number): number[] {
  const buckets = [18, 36, 54, 72, 90];
  return Array.from({ length: size }, () => buckets[Math.floor(Math.random() * buckets.length)]);
}

export function App() {
  const [algorithm, setAlgorithm] = useState<Algorithm>('bubble');
  const [compareMode, setCompareMode] = useState(false);
  const [compareAlgorithm, setCompareAlgorithm] = useState<Algorithm>('quick');
  const [arraySize, setArraySize] = useState(15);
  const [originalArray, setOriginalArray] = useState<number[]>(() => generateRandomArray(15));
  const [customInput, setCustomInput] = useState('');
  const [steps, setSteps] = useState<Step[]>([]);
  const [compareSteps, setCompareSteps] = useState<Step[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const intervalRef = useRef<number | null>(null);
  const maxSteps = compareMode ? Math.max(steps.length, compareSteps.length) : steps.length;

  useEffect(() => {
    setSteps(generateSteps(algorithm, originalArray));
    setCompareSteps(generateSteps(compareAlgorithm, originalArray));
    setCurrentStep(0);
    setIsPlaying(false);
  }, [algorithm, compareAlgorithm, originalArray]);

  useEffect(() => {
    if (isPlaying && maxSteps > 0) {
      intervalRef.current = window.setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= maxSteps - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 500 / speed);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, speed, maxSteps]);

  useEffect(() => {
    if (!soundEnabled || steps.length === 0) return;
    const step = steps[Math.min(currentStep, steps.length - 1)];
    if (!step) return;
    if (step.swapping && step.swapping.length > 0) {
      playStepTone(step.array[step.swapping[0]]?.value ?? 50, 'swap');
    } else if (step.comparing && step.comparing.length > 0) {
      playStepTone(step.array[step.comparing[0]]?.value ?? 50, 'compare');
    }
  }, [currentStep, soundEnabled, steps]);

  const handlePlay = useCallback(() => {
    if (currentStep >= maxSteps - 1) setCurrentStep(0);
    setIsPlaying(true);
  }, [currentStep, maxSteps]);

  const handlePause = useCallback(() => setIsPlaying(false), []);

  const handleStepForward = useCallback(() => {
    setCurrentStep((prev) => (prev < maxSteps - 1 ? prev + 1 : prev));
  }, [maxSteps]);

  const handleStepBackward = useCallback(() => {
    setCurrentStep((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const handleReset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        isPlaying ? handlePause() : handlePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleStepForward();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handleStepBackward();
      } else if (e.key.toLowerCase() === 'r') {
        handleReset();
      } else if (e.key.toLowerCase() === 'm') {
        setSoundEnabled((s) => !s);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPlaying, handlePlay, handlePause, handleStepForward, handleStepBackward, handleReset]);

  const handleApplyCustomArray = () => {
    const parsed = customInput
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n >= 5 && n <= 100);
    if (parsed.length >= 5 && parsed.length <= 30) {
      setArraySize(parsed.length);
      setOriginalArray(parsed);
    }
  };

  const currentStepData = steps[Math.min(currentStep, Math.max(0, steps.length - 1))];
  const compareStepData = compareSteps[Math.min(currentStep, Math.max(0, compareSteps.length - 1))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            Algorithm Visualizer
          </h1>
          <p className="text-slate-400">
            Interactive sorting visualizer with live telemetry, pseudocode tracing, audio sonification &amp; side-by-side race mode
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-700/50 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <AlgorithmSelector
                  selected={algorithm}
                  onSelect={(algo) => {
                    setAlgorithm(algo);
                    setIsPlaying(false);
                  }}
                />
                <button
                  onClick={() => setCompareMode((m) => !m)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                    compareMode
                      ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                      : 'bg-slate-700/50 border-slate-600/50 text-slate-300 hover:text-white'
                  }`}
                >
                  {compareMode ? 'Exit Compare Mode' : 'Compare Mode'}
                </button>
              </div>

              {compareMode && (
                <div className="pt-2 border-t border-slate-700/50 flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-slate-400">Opponent:</span>
                  <AlgorithmSelector
                    selected={compareAlgorithm}
                    onSelect={(algo) => {
                      setCompareAlgorithm(algo);
                      setIsPlaying(false);
                    }}
                  />
                </div>
              )}

              <div className="pt-2 border-t border-slate-700/50 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                <ArrayControls
                  arraySize={arraySize}
                  onArraySizeChange={(size) => {
                    setArraySize(size);
                    setOriginalArray(generateRandomArray(size));
                  }}
                  onGenerateRandom={() => setOriginalArray(generateRandomArray(arraySize))}
                  onGenerateReversed={() => setOriginalArray(generateReversedArray(arraySize))}
                  onGenerateNearlySorted={() => setOriginalArray(generateNearlySortedArray(arraySize))}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setOriginalArray(generateFewUniqueArray(arraySize))}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-700/60 hover:bg-slate-600/60 text-slate-300"
                  >
                    Few Unique
                  </button>
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="Custom (e.g. 42,15,88,23,60)"
                    className="px-3 py-1.5 rounded-lg text-xs bg-slate-900/60 border border-slate-700 text-slate-200 placeholder-slate-500 w-48"
                  />
                  <button
                    onClick={handleApplyCustomArray}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-500/80 hover:bg-indigo-500 text-white"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>

            <div className={compareMode ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : ''}>
              <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
                {compareMode && (
                  <div className="flex justify-between items-center mb-3 text-xs text-slate-300">
                    <span className="font-semibold text-indigo-300">{algorithmInfo[algorithm].name}</span>
                    <span>Step {Math.min(currentStep + 1, steps.length)} / {steps.length}</span>
                  </div>
                )}
                {currentStepData && <ArrayBars array={currentStepData.array} />}
              </div>

              {compareMode && (
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
                  <div className="flex justify-between items-center mb-3 text-xs text-slate-300">
                    <span className="font-semibold text-purple-300">{algorithmInfo[compareAlgorithm].name}</span>
                    <span>Step {Math.min(currentStep + 1, compareSteps.length)} / {compareSteps.length}</span>
                  </div>
                  {compareStepData && <ArrayBars array={compareStepData.array} />}
                </div>
              )}
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-700/50">
              <Controls
                isPlaying={isPlaying}
                currentStep={currentStep}
                totalSteps={maxSteps}
                speed={speed}
                soundEnabled={soundEnabled}
                onPlay={handlePlay}
                onPause={handlePause}
                onStepForward={handleStepForward}
                onStepBackward={handleStepBackward}
                onReset={handleReset}
                onSpeedChange={setSpeed}
                onSeek={(step) => {
                  setIsPlaying(false);
                  setCurrentStep(step);
                }}
                onToggleSound={() => setSoundEnabled((s) => !s)}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <InfoPanel
              algorithm={algorithm}
              currentDescription={currentStepData?.description || 'Loading...'}
              comparisons={currentStepData?.comparisons}
              swaps={currentStepData?.swaps}
              arrayAccesses={currentStepData?.arrayAccesses}
              activeLine={currentStepData?.activeLine}
            />
          </div>
        </div>

        <footer className="mt-8 text-center text-slate-500 text-sm">
          <p>
            Built by{' '}
            <a href="https://sterlites.com" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">
              Sterlites.com
            </a>{' '}
            Â·{' '}
            <a href="https://github.com/Sterlites" target="_blank" rel="noreferrer" className="text-slate-400 hover:underline">
              @Sterlites
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}