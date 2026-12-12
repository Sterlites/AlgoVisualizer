import { Algorithm } from '../types';
import { algorithmInfo } from '../algorithms';
import { cn } from '../utils/cn';

interface InfoPanelProps {
  algorithm: Algorithm;
  currentDescription: string;
  comparisons?: number;
  swaps?: number;
  arrayAccesses?: number;
  activeLine?: number;
}

export function InfoPanel({
  algorithm,
  currentDescription,
  comparisons,
  swaps,
  arrayAccesses,
  activeLine,
}: InfoPanelProps) {
  const info = algorithmInfo[algorithm];

  return (
    <div className="space-y-4">
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Current Step</h3>
        <p className="text-white text-sm font-medium">{currentDescription}</p>
      </div>

      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3">Live Telemetry</h3>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-slate-700/40 rounded-lg p-2">
            <p className="text-[11px] text-slate-400">Comparisons</p>
            <p className="text-yellow-400 font-mono font-bold text-sm">{comparisons ?? 'â€”'}</p>
          </div>
          <div className="bg-slate-700/40 rounded-lg p-2">
            <p className="text-[11px] text-slate-400">Swaps</p>
            <p className="text-red-400 font-mono font-bold text-sm">{swaps ?? 'â€”'}</p>
          </div>
          <div className="bg-slate-700/40 rounded-lg p-2">
            <p className="text-[11px] text-slate-400">Accesses</p>
            <p className="text-indigo-400 font-mono font-bold text-sm">{arrayAccesses ?? 'â€”'}</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Pseudocode Trace</h3>
        <div className="font-mono text-xs space-y-1">
          {info.pseudocode.map((line, idx) => (
            <div
              key={idx}
              className={cn(
                'px-2 py-1 rounded transition-colors',
                activeLine === idx
                  ? 'bg-indigo-500/30 text-indigo-200 border-l-2 border-indigo-400'
                  : 'text-slate-400'
              )}
            >
              {line}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-white">{info.name}</h3>
          <span
            className={cn(
              'text-xs px-2 py-0.5 rounded-full font-medium',
              info.stable ? 'bg-green-500/20 text-green-300' : 'bg-amber-500/20 text-amber-300'
            )}
          >
            {info.stable ? 'Stable' : 'Unstable'}
          </span>
        </div>
        <p className="text-slate-300 text-xs mb-3 leading-relaxed">{info.description}</p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-700/50 rounded-lg p-2.5">
            <p className="text-slate-400 mb-0.5">Best / Avg</p>
            <p className="text-indigo-400 font-mono font-bold">{info.bestTime} / {info.timeComplexity}</p>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-2.5">
            <p className="text-slate-400 mb-0.5">Worst / Space</p>
            <p className="text-purple-400 font-mono font-bold">{info.worstTime} / {info.spaceComplexity}</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <h3 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3">Legend</h3>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded bg-indigo-500" /><span className="text-xs text-slate-300">Default</span></div>
          <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded bg-yellow-400" /><span className="text-xs text-slate-300">Comparing</span></div>
          <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded bg-red-500" /><span className="text-xs text-slate-300">Swapping</span></div>
          <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded bg-green-500" /><span className="text-xs text-slate-300">Sorted</span></div>
          <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded bg-purple-500" /><span className="text-xs text-slate-300">Pivot</span></div>
          <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded bg-blue-400" /><span className="text-xs text-slate-300">Selected</span></div>
        </div>
      </div>
    </div>
  );
}