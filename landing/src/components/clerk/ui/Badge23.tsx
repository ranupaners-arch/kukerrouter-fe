// Pola berulang dari clerk.com (dipakai 4x)
export default function Badge23() {
  return (<span className={"flex h-8.5 items-center rounded-full text-xs/4 font-medium whitespace-nowrap lg:text-sm/5 [--px:1em] [--py:calc(var(--r)-0.5lh)] [--r:1.0625rem] pr-[calc(var(--px)+var(--r)*(1-pi/4))] pl-[calc(var(--r)-0.25rem)] gap-2 supports-[height:1cap]:gap-[max(var(--py),calc(var(--px)-(1lh-1cap)/2))] transition-colors text-gray-950"}><span aria-hidden={"true"} className={"relative inline-block size-2 shrink-0 rounded-full border border-black/20 group-hover:border-black/50 after:absolute after:rounded-full transition-[border] after:transition-[inset] motion-reduce:after:-inset-px motion-reduce:after:transition-colors after:-inset-px after:bg-purple-500"}></span>Sign In & Sign Up</span>)
}
