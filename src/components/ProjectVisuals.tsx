import { useRef, useState, MouseEvent as ReactMouseEvent } from 'react';
import { QrCode, MapPin, GitPullRequest } from 'lucide-react';

/* ---------------------------------------------------------
   01 — Urban Heat & Energy Intelligence Engine
   Interactive heat-grid: move the cursor to re-run the
   simulated prediction and watch temperature / risk update.
--------------------------------------------------------- */

const HEAT_BASE = [
  0.22, 0.3, 0.35, 0.28, 0.4, 0.52, 0.6, 0.5, 0.33, 0.25,
  0.3, 0.4, 0.55, 0.62, 0.7, 0.78, 0.8, 0.66, 0.44, 0.3,
  0.35, 0.5, 0.68, 0.82, 0.9, 0.92, 0.84, 0.7, 0.5, 0.34,
  0.28, 0.38, 0.58, 0.74, 0.86, 0.88, 0.76, 0.6, 0.4, 0.26,
  0.2, 0.28, 0.4, 0.5, 0.6, 0.64, 0.54, 0.42, 0.3, 0.2,
];
const COLS = 10;

function riskFromTemp(t: number) {
  if (t < 27.5) return 'LOW';
  if (t < 29.2) return 'MODERATE';
  return 'HIGH';
}

export function UheiVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [temp, setTemp] = useState(28.4);

  const handleMove = (e: ReactMouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const col = Math.min(COLS - 1, Math.max(0, Math.floor((x / rect.width) * COLS)));
    const row = Math.min(4, Math.max(0, Math.floor((y / rect.height) * 5)));
    const idx = row * COLS + col;
    setActive(idx);
    const base = HEAT_BASE[idx] ?? 0.4;
    setTemp(24 + base * 8);
  };

  const risk = riskFromTemp(temp);

  return (
    <div className="w-full h-full flex flex-col" onMouseLeave={() => setActive(null)}>
      <div
        ref={ref}
        onMouseMove={handleMove}
        className="grid flex-1"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: '2px', minHeight: '180px' }}
      >
        {HEAT_BASE.map((v, i) => {
          const isActive = active === i;
          const alpha = 0.08 + v * (isActive ? 0.85 : 0.5);
          return (
            <div
              key={i}
              style={{
                background: `rgba(226, 102, 58, ${alpha})`,
                outline: isActive ? '1px solid var(--accent-bright)' : 'none',
                transition: 'background 0.15s ease',
              }}
            />
          );
        })}
      </div>
      <div className="flex items-center justify-between px-3 py-2.5 font-mono text-[11px]" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-dim)' }}>
        <span>Temperature: <span className="tabular" style={{ color: 'var(--text)' }}>{temp.toFixed(1)}°C</span></span>
        <span>Risk: <span style={{ color: risk === 'HIGH' ? 'var(--accent-bright)' : 'var(--text)' }}>{risk}</span></span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   02 — CodeReview.ai — PR diff with inline review comment
--------------------------------------------------------- */

const DIFF_LINES = [
  { t: ' ', code: 'async function reviewPullRequest(job) {' },
  { t: '-', code: '  const diff = await octokit.pulls.get(job.pr);' },
  { t: '+', code: '  const diff = await withRetry(() => octokit.pulls.get(job.pr));' },
  { t: '+', code: '  const cached = await redis.get(cacheKey(job));' },
  { t: ' ', code: '  const findings = await reviewDiff(diff, MODEL);' },
  { t: '-', code: '  return postComment(findings);' },
  { t: '+', code: '  return postReview(findings, { anchored: true });' },
];

export function CodeReviewVisual() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center gap-2 px-3 py-2 font-mono text-[11px]" style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-dim)' }}>
        <GitPullRequest size={13} style={{ color: 'var(--text-dim)' }} />
        <span>PR #128 · worker/review-queue.ts</span>
      </div>
      <div className="flex-1 font-mono text-[11.5px] leading-[1.7] px-3 py-2.5" style={{ minHeight: '160px' }}>
        {DIFF_LINES.map((l, i) => (
          <div
            key={i}
            className="relative"
            style={{
              color: l.t === '+' ? '#9db98b' : l.t === '-' ? '#c97b6c' : 'var(--text-muted)',
              background: l.t === '+' ? 'rgba(157,185,139,0.06)' : l.t === '-' ? 'rgba(201,123,108,0.06)' : 'transparent',
              paddingLeft: '0.4rem',
            }}
          >
            <span style={{ color: 'var(--text-dim)', marginRight: '0.5rem' }}>{l.t}</span>
            {l.code}
          </div>
        ))}
        <div className="mt-2 p-2 text-[10.5px]" style={{ border: '1px dashed var(--border-strong)', color: 'var(--text-muted)' }}>
          <span style={{ color: 'var(--accent-bright)' }}>Major · Bug —</span> retry lacks a backoff cap; a stuck upstream will spin this job indefinitely.
        </div>
      </div>
      <div className="flex items-center gap-3 px-3 py-2 font-mono text-[10px]" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-dim)' }}>
        <span>Blocker <span className="tabular" style={{ color: 'var(--text)' }}>1</span></span>
        <span>Major <span className="tabular" style={{ color: 'var(--text)' }}>2</span></span>
        <span>Minor <span className="tabular" style={{ color: 'var(--text)' }}>4</span></span>
        <span>Nit <span className="tabular" style={{ color: 'var(--text)' }}>3</span></span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   03 — EventHub — event + ticket breakdown
--------------------------------------------------------- */

const EVENTS = [
  { name: 'Backend Systems Meetup', date: 'OCT 14', venue: 'Hall B · 220 cap' },
  { name: 'Design Systems Workshop', date: 'OCT 22', venue: 'Studio 3 · 60 cap' },
  { name: 'Founders Demo Night', date: 'NOV 02', venue: 'Main Hall · 400 cap' },
];

export function EventHubVisual() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 px-3 py-2.5 space-y-2">
        {EVENTS.map((e) => (
          <div key={e.name} className="flex items-center justify-between font-mono text-[11px]" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            <div>
              <div style={{ color: 'var(--text)' }}>{e.name}</div>
              <div style={{ color: 'var(--text-dim)' }}>{e.venue}</div>
            </div>
            <span className="tabular" style={{ color: 'var(--text-dim)' }}>{e.date}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between px-3 py-2.5" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex items-end gap-1.5">
          <div style={{ width: 5, height: 22, background: 'var(--accent)' }} />
          <div style={{ width: 5, height: 14, background: 'var(--border-strong)' }} />
          <div style={{ width: 5, height: 30, background: 'var(--accent)' }} />
          <div style={{ width: 5, height: 10, background: 'var(--border-strong)' }} />
          <span className="font-mono text-[10px] ml-1.5" style={{ color: 'var(--text-dim)' }}>General / VIP</span>
        </div>
        <QrCode size={20} style={{ color: 'var(--text-dim)' }} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   04 — EmergencyLink — request / volunteer matching
--------------------------------------------------------- */

const REQUESTS = [
  { skill: 'First Aid', district: 'Patna · Ward 12', status: 'MATCHED' },
  { skill: 'Water Rescue', district: 'Muzaffarpur', status: 'PENDING' },
  { skill: 'Logistics', district: 'Gaya · Ward 4', status: 'MATCHED' },
];

export function EmergencyLinkVisual() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 px-3 py-2.5 space-y-2">
        {REQUESTS.map((r) => (
          <div key={r.skill} className="flex items-center justify-between font-mono text-[11px]" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            <div className="flex items-center gap-2">
              <MapPin size={12} style={{ color: 'var(--text-dim)' }} />
              <div>
                <div style={{ color: 'var(--text)' }}>{r.skill}</div>
                <div style={{ color: 'var(--text-dim)' }}>{r.district}</div>
              </div>
            </div>
            <span style={{ color: r.status === 'MATCHED' ? 'var(--accent-bright)' : 'var(--text-dim)' }}>{r.status}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 px-3 py-2.5 font-mono text-[10px]" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-dim)' }}>
        <span className="status-dot" />
        <span>Live coordination · role-based access</span>
      </div>
    </div>
  );
}
