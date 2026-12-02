import { useEffect, useMemo, useRef, useState } from 'react';
import { Github, Play, RotateCcw, Search, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type AlgorithmType = 'bubble' | 'insertion' | 'selection' | 'merge' | 'binary' | 'linear';

function generateRandomArray(len = 12): number[] {
  return Array.from({ length: len }, () => Math.floor(Math.random() * 78) + 16);
}

function DsaDemoPanel() {
  const [algorithm, setAlgorithm] = useState<AlgorithmType>('merge');
  const [array, setArray] = useState<number[]>(() => [52, 24, 71, 38, 86, 19, 63, 45, 29, 78]);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [foundIndex, setFoundIndex] = useState<number | null>(null);
  const [searchTarget, setSearchTarget] = useState<number>(45);
  const [speedMs, setSpeedMs] = useState<number>(220);
  const [isRunning, setIsRunning] = useState(false);
  const [statusText, setStatusText] = useState('Select an algorithm and press Run to step through comparisons.');
  const [mergeSteps, setMergeSteps] = useState<string[]>([]);
  const cancelRef = useRef(false);

  useEffect(() => {
    return () => {
      cancelRef.current = true;
    };
  }, []);

  const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const resetArray = (forSearch = algorithm === 'binary' || algorithm === 'linear') => {
    cancelRef.current = true;
    setIsRunning(false);
    setActiveIndices([]);
    setSortedIndices([]);
    setFoundIndex(null);
    setMergeSteps([]);
    const next = generateRandomArray(10);
    if (algorithm === 'binary' || forSearch) {
      const sorted = [...next].sort((a, b) => a - b);
      setArray(sorted);
      setSearchTarget(sorted[Math.floor(Math.random() * sorted.length)]);
    } else {
      setArray(next);
    }
    setStatusText('Generated fresh array. Ready to run.');
  };

  const runAlgorithm = async () => {
    cancelRef.current = false;
    setIsRunning(true);
    setActiveIndices([]);
    setSortedIndices([]);
    setFoundIndex(null);
    setMergeSteps([]);

    const arr = [...array];

    if (algorithm === 'bubble') {
      const done: number[] = [];
      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
          if (cancelRef.current) return;
          setActiveIndices([j, j + 1]);
          setStatusText(`Comparing index ${j} (${arr[j]}) and ${j + 1} (${arr[j + 1]})`);
          await sleep(speedMs);
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            setArray([...arr]);
            setStatusText(`Swapped ${arr[j + 1]} and ${arr[j]}`);
            await sleep(speedMs);
          }
        }
        done.push(arr.length - i - 1);
        setSortedIndices([...done]);
      }
      setStatusText('Bubble Sort complete.');
    } else if (algorithm === 'selection') {
      const done: number[] = [];
      for (let i = 0; i < arr.length; i++) {
        let minIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
          if (cancelRef.current) return;
          setActiveIndices([minIdx, j]);
          setStatusText(`Scanning minimum: comparing ${arr[minIdx]} and ${arr[j]}`);
          await sleep(speedMs);
          if (arr[j] < arr[minIdx]) {
            minIdx = j;
          }
        }
        if (minIdx !== i) {
          [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
          setArray([...arr]);
        }
        done.push(i);
        setSortedIndices([...done]);
      }
      setStatusText('Selection Sort complete.');
    } else if (algorithm === 'insertion') {
      const done = [0];
      setSortedIndices([0]);
      for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
          if (cancelRef.current) return;
          setActiveIndices([j, j + 1]);
          setStatusText(`Shifting ${arr[j]} right to place ${key}`);
          arr[j + 1] = arr[j];
          setArray([...arr]);
          await sleep(speedMs);
          j--;
        }
        arr[j + 1] = key;
        setArray([...arr]);
        done.push(i);
        setSortedIndices([...done]);
      }
      setStatusText('Insertion Sort complete.');
    } else if (algorithm === 'merge') {
      const treeLog: string[] = [];
      const mergeSortRec = async (left: number, right: number, depth: number) => {
        if (left >= right || cancelRef.current) return;
        const mid = Math.floor((left + right) / 2);
        const sliceStr = arr.slice(left, right + 1).join(', ');
        treeLog.push(`${'  '.repeat(depth)}Split [${left}..${right}] -> [${sliceStr}]`);
        setMergeSteps([...treeLog.slice(-6)]);
        setActiveIndices([left, right]);
        await sleep(speedMs);

        await mergeSortRec(left, mid, depth + 1);
        await mergeSortRec(mid + 1, right, depth + 1);

        const leftPart = arr.slice(left, mid + 1);
        const rightPart = arr.slice(mid + 1, right + 1);
        let i = 0;
        let j = 0;
        let k = left;

        while (i < leftPart.length && j < rightPart.length) {
          if (cancelRef.current) return;
          setActiveIndices([k]);
          if (leftPart[i] <= rightPart[j]) {
            arr[k++] = leftPart[i++];
          } else {
            arr[k++] = rightPart[j++];
          }
          setArray([...arr]);
          setStatusText(`Merging subarray [${left}..${right}] at position ${k - 1}`);
          await sleep(speedMs);
        }
        while (i < leftPart.length) {
          arr[k++] = leftPart[i++];
          setArray([...arr]);
          await sleep(speedMs * 0.7);
        }
        while (j < rightPart.length) {
          arr[k++] = rightPart[j++];
          setArray([...arr]);
          await sleep(speedMs * 0.7);
        }
        treeLog.push(`${'  '.repeat(depth)}Merged [${left}..${right}] -> [${arr.slice(left, right + 1).join(', ')}]`);
        setMergeSteps([...treeLog.slice(-6)]);
      };

      await mergeSortRec(0, arr.length - 1, 0);
      if (!cancelRef.current) {
        setSortedIndices(arr.map((_, idx) => idx));
        setStatusText('Merge Sort complete with recursive tree trace.');
      }
    } else if (algorithm === 'linear') {
      let located: number | null = null;
      for (let i = 0; i < arr.length; i++) {
        if (cancelRef.current) return;
        setActiveIndices([i]);
        setStatusText(`Checking index ${i} (${arr[i]}) against target ${searchTarget}`);
        await sleep(speedMs);
        if (arr[i] === searchTarget) {
          located = i;
          break;
        }
      }
      setFoundIndex(located);
      setStatusText(
        located !== null
          ? `Linear Search found ${searchTarget} at index ${located}.`
          : `Target ${searchTarget} not present in array.`
      );
    } else if (algorithm === 'binary') {
      const sorted = [...arr].sort((a, b) => a - b);
      setArray(sorted);
      let low = 0;
      let high = sorted.length - 1;
      let located: number | null = null;
      while (low <= high) {
        if (cancelRef.current) return;
        const mid = Math.floor((low + high) / 2);
        setActiveIndices([low, mid, high]);
        setStatusText(`Binary search window [${low}..${high}], midpoint index ${mid} (${sorted[mid]})`);
        await sleep(speedMs * 1.4);
        if (sorted[mid] === searchTarget) {
          located = mid;
          break;
        } else if (sorted[mid] < searchTarget) {
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }
      setFoundIndex(located);
      setStatusText(
        located !== null
          ? `Binary Search found ${searchTarget} at index ${located}.`
          : `Target ${searchTarget} not present in sorted array.`
      );
    }

    setActiveIndices([]);
    setIsRunning(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0a192f] border border-[#233554]">
          {(
            [
              { id: 'merge', label: 'Merge Sort' },
              { id: 'bubble', label: 'Bubble Sort' },
              { id: 'insertion', label: 'Insertion Sort' },
              { id: 'selection', label: 'Selection Sort' },
              { id: 'binary', label: 'Binary Search' },
              { id: 'linear', label: 'Linear Search' },
            ] as const
          ).map((alg) => (
            <button
              key={alg.id}
              type="button"
              disabled={isRunning}
              onClick={() => {
                setAlgorithm(alg.id);
                if (alg.id === 'binary') {
                  const sorted = [...array].sort((a, b) => a - b);
                  setArray(sorted);
                  setSearchTarget(sorted[Math.floor(sorted.length / 2)]);
                }
                setSortedIndices([]);
                setFoundIndex(null);
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${
                algorithm === alg.id
                  ? 'bg-[#112240] text-[#64ffda]'
                  : 'text-[#8892b0] hover:text-[#ccd6f6]'
              }`}
            >
              {alg.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {(algorithm === 'binary' || algorithm === 'linear') && (
            <label className="flex items-center gap-2 text-xs text-[#a8b2d1]">
              Target
              <input
                type="number"
                value={searchTarget}
                disabled={isRunning}
                onChange={(e) => setSearchTarget(Number(e.target.value))}
                className="w-16 px-2 py-1 rounded bg-[#0a192f] border border-[#233554] text-[#ccd6f6] font-mono-code text-xs"
              />
            </label>
          )}
          <label className="flex items-center gap-2 text-xs text-[#a8b2d1]">
            Delay
            <input
              type="range"
              min={60}
              max={420}
              step={20}
              value={speedMs}
              onChange={(e) => setSpeedMs(Number(e.target.value))}
              className="w-20 accent-[#64ffda] cursor-pointer"
            />
            <span className="font-mono-code text-[#64ffda] w-11">{speedMs}ms</span>
          </label>
        </div>
      </div>

      {/* Bar visualization canvas */}
      <div className="rounded-lg bg-[#0a192f] border border-[#233554] p-5">
        <div className="h-44 flex items-end justify-center gap-2">
          {array.map((val, idx) => {
            const isActive = activeIndices.includes(idx);
            const isFound = foundIndex === idx;
            const isSorted = sortedIndices.includes(idx);

            let barColor = 'bg-[#233554] border-[#334b73]';
            if (isFound || isSorted) {
              barColor = 'bg-[#64ffda] border-[#64ffda]';
            } else if (isActive) {
              barColor = 'bg-[#a8b2d1] border-[#ccd6f6]';
            }

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="font-mono-code text-[11px] text-[#a8b2d1] tabular-nums">
                  {val}
                </span>
                <div
                  className={`w-full max-w-[38px] rounded-t border transition-all duration-150 ${barColor}`}
                  style={{ height: `${Math.max(14, val)}%` }}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-[#233554] flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono-code text-xs text-[#a8b2d1]">{statusText}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => resetArray()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#233554] text-xs text-[#ccd6f6] hover:border-[#64ffda]/60 hover:text-[#64ffda] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Randomize
            </button>
            <button
              type="button"
              disabled={isRunning}
              onClick={runAlgorithm}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-[#64ffda] text-[#0a192f] text-xs font-semibold hover:bg-[#64ffda]/90 transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              {isRunning ? 'Running...' : 'Run'}
            </button>
          </div>
        </div>
      </div>

      {/* Recursive tree breakdown trace for Merge Sort */}
      {mergeSteps.length > 0 && (
        <div className="rounded-lg bg-[#0a192f] border border-[#233554] p-4">
          <p className="text-xs font-medium text-[#64ffda] mb-2">
            Recursive Tree Breakdown
          </p>
          <pre className="font-mono-code text-xs text-[#a8b2d1] overflow-x-auto leading-relaxed">
            {mergeSteps.join('\n')}
          </pre>
        </div>
      )}
    </div>
  );
}

interface SampleJob {
  id: number;
  title: string;
  company: string;
  domain: 'AI & NLP' | 'Full-Stack' | 'Backend';
  location: 'Pune' | 'Bengaluru' | 'Remote';
  postedHoursAgo: number;
  skills: string[];
}

const SAMPLE_JOBS: SampleJob[] = [
  {
    id: 1,
    title: 'NLP & Generative AI Intern',
    company: 'Applied Language Labs',
    domain: 'AI & NLP',
    location: 'Pune',
    postedHoursAgo: 2,
    skills: ['Python', 'NLP', 'Generative AI', 'Pandas'],
  },
  {
    id: 2,
    title: 'Backend Software Engineer (Java / Spring)',
    company: 'FinStack Systems',
    domain: 'Backend',
    location: 'Bengaluru',
    postedHoursAgo: 5,
    skills: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
  },
  {
    id: 3,
    title: 'Full-Stack Developer (Node & React)',
    company: 'CloudPulse Studio',
    domain: 'Full-Stack',
    location: 'Remote',
    postedHoursAgo: 9,
    skills: ['JavaScript', 'Node.js', 'Tailwind CSS', 'SQLite'],
  },
  {
    id: 4,
    title: 'Data Augmentation & ML Engineer',
    company: 'IndicAI Research',
    domain: 'AI & NLP',
    location: 'Remote',
    postedHoursAgo: 14,
    skills: ['Python', 'SQLite', 'NLP', 'Pandas'],
  },
];

function JobRadarDemoPanel() {
  const [selectedDomain, setSelectedDomain] = useState<'All' | SampleJob['domain']>('AI & NLP');
  const [selectedLocation, setSelectedLocation] = useState<'Any' | SampleJob['location']>('Pune');
  const [alertFreq, setAlertFreq] = useState<'Every 3 hours' | 'Daily' | 'Weekly'>('Every 3 hours');
  const [query, setQuery] = useState('');

  const scoredJobs = useMemo(() => {
    return SAMPLE_JOBS.filter((job) =>
      query.trim()
        ? job.title.toLowerCase().includes(query.toLowerCase()) ||
          job.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()))
        : true
    )
      .map((job) => {
        let score = 45;
        if (selectedDomain === 'All' || job.domain === selectedDomain) score += 32;
        if (selectedLocation === 'Any' || job.location === selectedLocation) score += 18;
        if (job.postedHoursAgo <= 6) score += 5;
        return { ...job, relevanceScore: Math.min(100, score) };
      })
      .sort((a, b) => b.relevanceScore - a.relevanceScore || a.postedHoursAgo - b.postedHoursAgo);
  }, [selectedDomain, selectedLocation, query]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <label className="sm:col-span-2 flex items-center gap-2 px-3 py-2 rounded-md bg-[#0a192f] border border-[#233554] text-xs text-[#ccd6f6]">
          <Search className="w-3.5 h-3.5 text-[#8892b0] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by role or skill (e.g. Python, Spring)..."
            className="w-full bg-transparent outline-none placeholder:text-[#8892b0]"
          />
        </label>

        <select
          aria-label="Preferred domain"
          value={selectedDomain}
          onChange={(e) => setSelectedDomain(e.target.value as 'All' | SampleJob['domain'])}
          className="px-3 py-2 rounded-md bg-[#0a192f] border border-[#233554] text-xs text-[#ccd6f6] cursor-pointer"
        >
          <option value="All">Domain: All</option>
          <option value="AI & NLP">Domain: AI &amp; NLP</option>
          <option value="Backend">Domain: Backend</option>
          <option value="Full-Stack">Domain: Full-Stack</option>
        </select>

        <select
          aria-label="Preferred location"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value as 'Any' | SampleJob['location'])}
          className="px-3 py-2 rounded-md bg-[#0a192f] border border-[#233554] text-xs text-[#ccd6f6] cursor-pointer"
        >
          <option value="Any">Location: Any</option>
          <option value="Pune">Location: Pune</option>
          <option value="Bengaluru">Location: Bengaluru</option>
          <option value="Remote">Location: Remote</option>
        </select>
      </div>

      <div className="divide-y divide-[#233554] rounded-lg bg-[#0a192f] border border-[#233554]">
        {scoredJobs.map((job) => (
          <div key={job.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-semibold text-[#ccd6f6]">{job.title}</h4>
              <p className="text-xs text-[#8892b0] mt-0.5">
                {job.company} · {job.location} · {job.postedHoursAgo}h ago
              </p>
              <p className="font-mono-code text-[11px] text-[#a8b2d1] mt-1.5">
                {job.skills.join(' · ')}
              </p>
            </div>

            <div className="text-right shrink-0">
              <p className="font-mono-code text-base font-semibold text-[#64ffda] tabular-nums">
                {job.relevanceScore} / 100
              </p>
              <p className="text-[11px] text-[#8892b0]">Rule match score</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#a8b2d1]">
        <span>Alert delivery cadence:</span>
        <div className="flex items-center gap-1 p-1 rounded-md bg-[#0a192f] border border-[#233554]">
          {(['Every 3 hours', 'Daily', 'Weekly'] as const).map((freq) => (
            <button
              key={freq}
              type="button"
              onClick={() => setAlertFreq(freq)}
              className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                alertFreq === freq
                  ? 'bg-[#112240] text-[#64ffda]'
                  : 'text-[#8892b0] hover:text-[#ccd6f6]'
              }`}
            >
              {freq}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#020c1b]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#112240] border border-[#233554] p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#233554]">
          <div>
            <p className="text-xs font-medium text-[#64ffda] mb-1">
              {project.category} · {project.subtitle}
            </p>
            <h3 id="project-modal-title" className="font-display text-2xl font-semibold text-[#ccd6f6]">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-md text-[#a8b2d1] hover:text-[#64ffda] hover:bg-[#0a192f] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          {project.demoMode === 'dsa' && <DsaDemoPanel />}
          {project.demoMode === 'jobradar' && <JobRadarDemoPanel />}
          {project.demoMode === 'architecture' && project.architectureSteps && (
            <div className="space-y-3">
              {project.architectureSteps.map((step) => (
                <div
                  key={step.stage}
                  className="p-4 rounded-lg bg-[#0a192f] border border-[#233554]"
                >
                  <h4 className="font-display text-sm font-semibold text-[#64ffda] mb-1">
                    {step.stage}
                  </h4>
                  <p className="text-sm text-[#a8b2d1] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          )}

          <div>
            <h4 className="text-xs font-medium text-[#ccd6f6] mb-3">
              Key Implementation Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#8892b0] leading-relaxed">
                  <span className="text-[#64ffda] mt-0.5 shrink-0" aria-hidden="true">▹</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 border-t border-[#233554] flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono-code text-xs text-[#a8b2d1]">
            {project.techStack.join(' · ')}
          </div>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#64ffda]/60 text-xs font-medium text-[#64ffda] hover:bg-[#64ffda]/10 transition-colors"
          >
            <Github className="w-4 h-4" />
            View GitHub Profile
          </a>
        </div>
      </div>
    </div>
  );
}
