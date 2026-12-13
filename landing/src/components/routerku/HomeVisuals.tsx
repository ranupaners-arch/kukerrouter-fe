import { useEffect, useLayoutEffect, useRef, useState, type ReactElement } from "react";

// Kelas tombol primer dari src/components/clerk/ui/Button8.tsx
const BUTTON_CLASS =
  "group relative isolate inline-flex items-center justify-center overflow-hidden text-left font-medium transition duration-300 ease-[cubic-bezier(0.4,0.36,0,1)] before:duration-300 before:ease-[cubic-bezier(0.4,0.36,0,1)] before:transition-opacity rounded-md shadow-[0_1px_--theme(--color-white/0.07)_inset,0_1px_3px_--theme(--color-gray-900/0.2)] before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-md before:bg-linear-to-b before:from-white/20 before:opacity-50 hover:before:opacity-100 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-md after:bg-linear-to-b after:from-white/10 after:from-46% after:to-54% after:mix-blend-overlay text-sm h-[1.875rem] px-3 ring-[0.5px] bg-gray-700 text-white ring-gray-700";

type Tok = { t: string; c?: string };

const CMD = "text-purple-300";
const FLAG = "text-sky-300";
const KEY = "text-sky-200";
const STR = "text-emerald-400";

const CODE_LINES: Tok[][] = [
  [
    { t: "curl", c: CMD },
    { t: " " },
    { t: "https://api.kukerjain.dev/v1/chat/completions", c: STR },
    { t: " \\" },
  ],
  [
    { t: "  " },
    { t: "-H", c: FLAG },
    { t: " " },
    { t: '"Authorization: Bearer sk-..."', c: STR },
    { t: " \\" },
  ],
  [
    { t: "  " },
    { t: "-H", c: FLAG },
    { t: " " },
    { t: '"Content-Type: application/json"', c: STR },
    { t: " \\" },
  ],
  [{ t: "  " }, { t: "-d", c: FLAG }, { t: " " }, { t: "'{", c: STR }],
  [
    { t: "    " },
    { t: '"model"', c: KEY },
    { t: ": " },
    { t: '"claude-sonnet-5-5"', c: STR },
    { t: "," },
  ],
  [
    { t: "    " },
    { t: '"messages"', c: KEY },
    { t: ": [{" },
    { t: '"role"', c: KEY },
    { t: ": " },
    { t: '"user"', c: STR },
    { t: ", " },
    { t: '"content"', c: KEY },
    { t: ": " },
    { t: '"Halo, routerKu!"', c: STR },
    { t: "}]" },
  ],
  [{ t: "  }'", c: STR }],
];

const CODE_TEXT = CODE_LINES.map((line) => line.map((tok) => tok.t).join("")).join("\n");

const CODE_TOTAL = CODE_TEXT.length;
const TYPE_MS = 2600;

// Kode mengetik sendiri saat terlihat. SSR dan reduced-motion menampilkan kode penuh.
function useTyping() {
  const ref = useRef<HTMLPreElement>(null);
  const [shown, setShown] = useState(CODE_TOTAL);

  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / TYPE_MS);
          setShown(Math.round(CODE_TOTAL * k));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return { ref, shown };
}

export function HeroCode() {
  const [copied, setCopied] = useState(false);
  const { ref, shown } = useTyping();

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function salin() {
    try {
      await navigator.clipboard.writeText(CODE_TEXT);
      setCopied(true);
    } catch {
      // Clipboard ditolak browser; tidak ada yang perlu diubah di UI.
    }
  }

  // Karakter yang belum diketik tetap memakan ruang (transparan), jadi tinggi blok tidak melompat.
  let offset = 0;
  const lines = CODE_LINES.map((line, i) => {
    const row = line.map((tok, j) => {
      const start = offset;
      offset += tok.t.length;
      const visible = Math.max(0, Math.min(tok.t.length, shown - start));
      return (
        <span key={j} className={tok.c}>
          {tok.t.slice(0, visible)}
          {visible < tok.t.length && <span className="opacity-0">{tok.t.slice(visible)}</span>}
        </span>
      );
    });
    offset += 1; // newline
    return (
      <div key={i} className="whitespace-pre">
        {row}
      </div>
    );
  });

  return (
    <div className="m-1 rounded-3xl bg-gray-950/4 p-1">
      <div className="overflow-hidden rounded-2xl bg-gray-950 shadow-xl ring-1 ring-white/10">
        <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
          <span className="size-2.5 rounded-full bg-gray-700" />
          <span className="size-2.5 rounded-full bg-gray-700" />
          <span className="size-2.5 rounded-full bg-gray-700" />
          <span className="ml-2 font-mono text-xs text-gray-500">terminal</span>
          <button
            type="button"
            aria-label="Salin"
            onClick={salin}
            className={BUTTON_CLASS + " ml-auto"}
          >
            {copied ? "Tersalin" : "Salin"}
          </button>
        </div>
        <pre ref={ref} className="overflow-x-auto p-4 font-mono text-[13px]/6 text-gray-300 sm:text-sm/7">
          <code>{lines}</code>
        </pre>
      </div>
    </div>
  );
}

/* ---------- Kartu gelap ---------- */

export type FeatureName =
  | "streaming"
  | "usage-log"
  | "zdr"
  | "caching"
  | "sdk"
  | "free"
  | "qris"
  | "keys"
  | "billing"
  | "endpoint"
  | "swap";

const STREAM_TOKENS = ["Halo", "dari", "routerKu", "siap", "membantu"];

function StreamingVisual() {
  return (
    <div className="flex max-w-full flex-wrap justify-center gap-1.5 font-mono text-[11px]">
      {STREAM_TOKENS.map((token, i) => {
        const last = i === STREAM_TOKENS.length - 1;
        return (
          <span
            key={token}
            className={`max-w-full truncate rounded-md border border-white/10 bg-white/5 px-2 py-1 ${
              last ? "animate-pulse text-emerald-400" : "text-gray-300"
            }`}
          >
            {token}
          </span>
        );
      })}
    </div>
  );
}

const LOG_ROWS = [
  { model: "gpt-5.4", status: 200, time: "1.2s" },
  { model: "claude-sonnet-5-5", status: 200, time: "0.9s" },
  { model: "gemini-3.1-pro", status: 200, time: "2.4s" },
  { model: "deepseek-v4", status: 200, time: "0.8s" },
];

function UsageLogVisual() {
  return (
    <div className="w-full max-w-full overflow-hidden rounded-xl border border-white/10 bg-gray-950/60 font-mono text-[11px] text-gray-400">
      <div className="divide-y divide-white/5">
        {LOG_ROWS.map((row) => (
          <div key={row.model} className="flex items-center gap-2 px-3 py-1">
            <span className="size-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span className="shrink-0 text-gray-500">POST</span>
            <span className="min-w-0 flex-1 truncate text-gray-200">{row.model}</span>
            <span className="shrink-0 text-emerald-400">{row.status}</span>
            <span className="w-8 shrink-0 text-right text-gray-500">{row.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ZdrVisual() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex size-16 items-center justify-center rounded-full bg-emerald-400/5 ring-1 ring-emerald-400/30">
        <svg
          viewBox="0 0 24 24"
          className="size-7 text-emerald-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
          <rect x="9" y="11" width="6" height="5" rx="1" />
          <path d="M10 11V9.5a2 2 0 0 1 4 0V11" />
        </svg>
      </div>
      <p className="font-mono text-[11px] tracking-wider text-gray-400 uppercase">
        zero data retention
      </p>
    </div>
  );
}

function CachingVisual() {
  return (
    <div className="flex w-full max-w-full flex-col gap-3 font-mono text-[11px]">
      <div>
        <p className="mb-1 text-gray-400">tanpa cache</p>
        <div className="h-2 w-full rounded-full bg-gray-700" />
      </div>
      <div>
        <p className="mb-1 text-gray-400">dengan cache</p>
        <div className="h-2 w-[10%] rounded-full bg-emerald-500" />
      </div>
      <p className="pt-1 text-center font-sans text-xs font-medium text-emerald-400">
        hemat hingga 90%
      </p>
    </div>
  );
}

function SdkVisual() {
  return (
    <div className="relative h-28 w-full max-w-72 font-mono text-[11px]">
      <svg
        className="absolute inset-0 size-full text-gray-600"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <path vectorEffect="non-scaling-stroke" d="M46 25 H56 V50 H66" />
        <path vectorEffect="non-scaling-stroke" d="M46 75 H56 V50" />
      </svg>
      <span className="absolute top-[25%] left-0 w-[46%] -translate-y-1/2 truncate rounded-full border border-white/10 bg-white/5 px-3 py-1 text-center text-gray-300">
        OpenAI SDK
      </span>
      <span className="absolute bottom-[25%] left-0 w-[46%] translate-y-1/2 truncate rounded-full border border-white/10 bg-white/5 px-3 py-1 text-center text-gray-300">
        Anthropic SDK
      </span>
      <span className="absolute top-1/2 right-0 w-[34%] -translate-y-1/2 truncate rounded-full bg-gray-100 px-3 py-1 text-center font-medium text-gray-950">
        routerKu
      </span>
    </div>
  );
}

const FREE_MODELS = ["kukerouter-free", "model gratis #2", "model gratis #3"];

function FreeVisual() {
  return (
    <div className="flex w-full max-w-full flex-col gap-2 font-mono text-[11px]">
      {FREE_MODELS.map((name) => (
        <div
          key={name}
          className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5"
        >
          <span className="min-w-0 truncate text-gray-300">{name}</span>
          <span className="shrink-0 rounded bg-emerald-400/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
            GRATIS
          </span>
        </div>
      ))}
    </div>
  );
}

function isFinderCell(r: number, c: number): boolean {
  const corners: [number, number][] = [
    [0, 0],
    [0, 6],
    [6, 0],
  ];
  return corners.some(([R, C]) => r >= R && r < R + 3 && c >= C && c < C + 3);
}

function qrCellOn(index: number): boolean {
  const r = Math.floor(index / 9);
  const c = index % 9;
  if (isFinderCell(r, c)) return true;
  return (r * 7 + c * 5 + r * c) % 3 === 0;
}

const QR_CELLS = Array.from({ length: 81 }, (_, i) => qrCellOn(i));

function QrisVisual() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="grid w-20 grid-cols-9 gap-px rounded-lg bg-white p-1.5">
        {QR_CELLS.map((on, i) => (
          <span key={i} className={`aspect-square ${on ? "bg-gray-950" : "bg-white"}`} />
        ))}
      </div>
      <p className="font-mono text-[11px] tracking-wider text-gray-400 uppercase">QRIS</p>
    </div>
  );
}

function ToggleSwitch({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full ${
        on ? "bg-emerald-500" : "bg-gray-700"
      }`}
    >
      <span
        className={`absolute size-3 rounded-full bg-white transition-all ${
          on ? "left-3.5" : "left-0.5"
        }`}
      />
    </span>
  );
}

const KEY_TOGGLES: { label: string; on: boolean }[] = [
  { label: "Limit kredit", on: true },
  { label: "IP allowlist", on: false },
  { label: "Kedaluwarsa", on: true },
];

function KeysVisual() {
  return (
    <div className="w-full max-w-full rounded-xl border border-white/10 bg-gray-950/60 p-3 font-mono text-[11px] text-gray-400">
      <p className="truncate text-gray-200">sk-••••••••a91f</p>
      <div className="mt-2 flex flex-col gap-1.5">
        {KEY_TOGGLES.map((toggle) => (
          <div key={toggle.label} className="flex h-4 items-center justify-between gap-2">
            <span className="truncate">{toggle.label}</span>
            <ToggleSwitch on={toggle.on} />
          </div>
        ))}
      </div>
    </div>
  );
}

const BILLING_PROVIDERS = ["OpenAI", "Anthropic", "Google"];

function BillingVisual() {
  return (
    <div className="flex w-full max-w-full flex-col items-center gap-3 font-mono text-[11px]">
      <div className="flex w-full items-center justify-center gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          {BILLING_PROVIDERS.map((name) => (
            <div
              key={name}
              className="flex w-36 max-w-full justify-between gap-3 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-gray-300"
            >
              <span className="truncate">{name}</span>
              <span className="text-emerald-400">✓</span>
            </div>
          ))}
        </div>
        <svg
          viewBox="0 0 24 24"
          className="size-4 shrink-0 text-gray-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M4 12h15M14 6l6 6-6 6" />
        </svg>
        <span className="shrink-0 rounded-md bg-gray-100 px-2.5 py-1 font-medium text-gray-950">
          1 top-up
        </span>
      </div>
      <p className="text-center font-sans text-xs text-gray-400">
        tanpa verifikasi billing berulang
      </p>
    </div>
  );
}

const ENDPOINT_PROVIDERS = ["OpenAI", "Anthropic", "Google", "DeepSeek", "Qwen"];
const FAN_Y = [10, 30, 50, 70, 90];

function EndpointVisual() {
  return (
    <div className="flex w-full max-w-full flex-col items-center gap-4 font-mono text-[11px] md:flex-row md:gap-0">
      <div className="min-w-0 max-w-full truncate rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-gray-200">
        POST /v1/chat/completions
      </div>
      <div className="h-4 w-px bg-gray-600 md:hidden" />
      <div className="relative hidden h-28 w-16 shrink-0 md:block">
        <svg
          className="absolute inset-0 size-full text-gray-600"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
        >
          {FAN_Y.map((y) => (
            <path key={y} vectorEffect="non-scaling-stroke" d={`M0 50 C40 50 40 ${y} 100 ${y}`} />
          ))}
        </svg>
      </div>
      <div className="grid w-full grid-cols-3 gap-1.5 md:h-28 md:w-28 md:flex md:flex-col md:justify-between">
        {ENDPOINT_PROVIDERS.map((name) => (
          <span
            key={name}
            className="truncate rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-center text-gray-300"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

function SwapVisual() {
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div className="w-full overflow-hidden rounded-lg border border-white/10 bg-gray-950/60 font-mono text-[11px]">
        <div className="truncate border-l-2 border-rose-400 bg-rose-400/10 px-3 py-1.5 text-rose-300">
          - model: &quot;gpt-5.4&quot;
        </div>
        <div className="truncate border-l-2 border-emerald-400 bg-emerald-400/10 px-3 py-1.5 text-emerald-300">
          + model: &quot;claude-sonnet-5.5&quot;
        </div>
      </div>
      <p className="text-center font-sans text-xs text-gray-400">ganti satu string, kode tetap</p>
    </div>
  );
}

const FEATURE_VIEWS: Record<FeatureName, () => ReactElement> = {
  streaming: StreamingVisual,
  "usage-log": UsageLogVisual,
  zdr: ZdrVisual,
  caching: CachingVisual,
  sdk: SdkVisual,
  free: FreeVisual,
  qris: QrisVisual,
  keys: KeysVisual,
  billing: BillingVisual,
  endpoint: EndpointVisual,
  swap: SwapVisual,
};

export function FeatureVisual({ name }: { name: FeatureName }) {
  const View = FEATURE_VIEWS[name];
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <View />
    </div>
  );
}

/* ---------- Kartu terang ---------- */

export type TenancyName = "credit" | "models" | "ip" | "rpm";

function CreditVisual() {
  return (
    <div className="w-full max-w-full rounded-xl border border-gray-200 bg-white p-3 text-gray-950">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-xs font-medium">Limit kredit</span>
        <span className="shrink-0 rounded-md border border-gray-200 px-1.5 py-0.5 text-[10px] text-gray-600">
          Kedaluwarsa 30 hari
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] text-gray-600">
        <span className="min-w-0 truncate">Rp 50.000 / Rp 100.000</span>
        <button
          type="button"
          className="shrink-0 rounded-md px-2 py-0.5 font-sans text-xs font-medium text-gray-700 hover:bg-gray-100"
        >
          Regenerate
        </button>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-gray-100">
        <div className="h-full w-1/2 rounded-full bg-purple-500" />
      </div>
    </div>
  );
}

const MODEL_CHIPS = ["gpt-5.4", "claude-sonnet-5-5", "gemini-3.1-pro"];

function ModelsVisual() {
  return (
    <div className="flex w-full max-w-full flex-wrap justify-center gap-1.5 font-mono text-[11px]">
      {MODEL_CHIPS.map((name) => (
        <span
          key={name}
          className="flex max-w-full items-center gap-1.5 rounded-full border border-gray-200 bg-white px-2.5 py-1 text-gray-950"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-3 shrink-0 text-emerald-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path d="M5 12l4 4 10-10" />
          </svg>
          <span className="truncate">{name}</span>
        </span>
      ))}
      <span className="flex max-w-full items-center gap-1.5 rounded-full border border-gray-200 bg-gray-100 px-2.5 py-1 text-gray-400">
        <svg
          viewBox="0 0 24 24"
          className="size-3 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        <span className="truncate">deepseek-v4</span>
      </span>
    </div>
  );
}

const IP_ROWS = ["203.0.113.10", "198.51.100.0/24", "10.0.0.5"];

function IpVisual() {
  return (
    <div className="flex w-full max-w-full flex-col gap-1 font-mono text-[11px]">
      {IP_ROWS.map((ip) => (
        <div
          key={ip}
          className="flex h-5.5 items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-2"
        >
          <span className="min-w-0 truncate text-gray-950">{ip}</span>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2 text-[10px] leading-4 text-emerald-600">
            diizinkan
          </span>
        </div>
      ))}
      <div className="flex h-5.5 items-center justify-center rounded-lg border border-dashed border-gray-300 text-gray-500">
        + tambah IP
      </div>
    </div>
  );
}

const METERS = [
  { label: "RPM", value: "60/120", width: "w-1/2" },
  { label: "Paralel", value: "2/5", width: "w-2/5" },
];

function RpmVisual() {
  return (
    <div className="flex w-full max-w-full flex-col gap-3 font-mono text-[11px] text-gray-600">
      {METERS.map((meter) => (
        <div key={meter.label}>
          <div className="mb-1.5 flex justify-between gap-2">
            <span>{meter.label}</span>
            <span className="text-gray-950">{meter.value}</span>
          </div>
          <div className="h-1 w-full rounded-full bg-gray-100">
            <div className={`h-full rounded-full bg-sky-300 ${meter.width}`} />
          </div>
        </div>
      ))}
    </div>
  );
}

const TENANCY_VIEWS: Record<TenancyName, () => ReactElement> = {
  credit: CreditVisual,
  models: ModelsVisual,
  ip: IpVisual,
  rpm: RpmVisual,
};

export function TenancyVisual({ name }: { name: TenancyName }) {
  const View = TENANCY_VIEWS[name];
  return (
    <div className="flex h-full w-full items-center justify-center p-6 text-gray-600">
      <View />
    </div>
  );
}
