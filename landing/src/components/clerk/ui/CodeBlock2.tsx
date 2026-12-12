// @ts-nocheck
// Pola berulang dari clerk.com (dipakai 4x)
export default function CodeBlock2() {
  return (<div className={"overflow-hidden rounded-xl shadow-[0_1.5px_2px_0_--theme(--color-black/32%),0_0_0_1px_--theme(--color-white/10%),0_-1px_0_0_--theme(--color-white/4%)]"}><pre className={"dark bg-gray-900 p-4 text-sm/5 font-medium whitespace-pre-wrap text-white lg:p-5"}><code><span className={"line"}><span style={{"color":"var(--shiki-token-keyword)"}}>import</span><span style={{"color":"var(--shiki-foreground)"}}> {'{'}</span></span>
<span className={"line"}><span style={{"color":"var(--shiki-foreground)"}}>  clerkMiddleware</span><span style={{"color":"var(--shiki-token-punctuation)"}}>,</span></span>
<span className={"line"}><span style={{"color":"var(--shiki-foreground)"}}>  createRouteMatcher</span></span>
<span className={"line"}><span style={{"color":"var(--shiki-foreground)"}}>{'}'} </span><span style={{"color":"var(--shiki-token-keyword)"}}>from</span><span style={{"color":"var(--shiki-token-string-expression)"}}> '@clerk/nextjs/server'</span></span>
<span className={"line"}></span>
<span className={"line"}><span style={{"color":"var(--shiki-token-keyword)"}}>const</span><span style={{"color":"var(--shiki-token-constant)"}}> isProtectedRoute</span><span style={{"color":"var(--shiki-token-keyword)"}}> =</span><span style={{"color":"var(--shiki-token-function)"}}> createRouteMatcher</span><span style={{"color":"var(--shiki-foreground)"}}>([</span></span>
<span className={"line"}><span style={{"color":"var(--shiki-token-string-expression)"}}>  '/dashboard(.*)'</span><span style={{"color":"var(--shiki-token-punctuation)"}}>,</span></span>
<span className={"line"}><span style={{"color":"var(--shiki-token-string-expression)"}}>  '/forum(.*)'</span></span>
<span className={"line"}><span style={{"color":"var(--shiki-foreground)"}}>])</span></span>
<span className={"line"}></span>
<span className={"line"}><span style={{"color":"var(--shiki-token-keyword)"}}>export</span><span style={{"color":"var(--shiki-token-keyword)"}}> default</span><span style={{"color":"var(--shiki-token-function)"}}> clerkMiddleware</span><span style={{"color":"var(--shiki-foreground)"}}>(</span><span style={{"color":"var(--shiki-token-keyword)"}}>async</span><span style={{"color":"var(--shiki-foreground)"}}> (auth</span><span style={{"color":"var(--shiki-token-punctuation)"}}>,</span><span style={{"color":"var(--shiki-foreground)"}}> req) </span><span style={{"color":"var(--shiki-token-keyword)"}}>={'>'}</span><span style={{"color":"var(--shiki-foreground)"}}> {'{'}</span></span>
<span className={"line"}><span style={{"color":"var(--shiki-token-keyword)"}}>  if</span><span style={{"color":"var(--shiki-foreground)"}}> (</span><span style={{"color":"var(--shiki-token-function)"}}>isProtectedRoute</span><span style={{"color":"var(--shiki-foreground)"}}>(req)) </span><span style={{"color":"var(--shiki-token-keyword)"}}>await</span><span style={{"color":"var(--shiki-token-constant)"}}> auth</span><span style={{"color":"var(--shiki-token-function)"}}>.protect</span><span style={{"color":"var(--shiki-foreground)"}}>()</span></span>
<span className={"line"}><span style={{"color":"var(--shiki-foreground)"}}>{'}'})</span></span></code></pre></div>)
}
