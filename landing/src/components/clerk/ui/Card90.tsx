// Pola berulang dari clerk.com (dipakai 3x)
export default function Card90() {
  return (<div className={"flex items-center gap-3"}><span className={"flex size-8 shrink-0 items-center justify-center rounded-md bg-white shadow-[0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_0_0_1px_#ececee]"}><svg className={"size-[1.125rem]"} viewBox={"0 0 18 18"} fill={"none"} aria-hidden={"true"}><path d={"M5.25 13.5a3 3 0 0 1-.4-5.97 4.25 4.25 0 0 1 8.2-.78A3.38 3.38 0 0 1 12.75 13.5h-7.5Z"} stroke={"#5F5F6F"} strokeWidth={"1.5"} strokeLinejoin={"round"}></path></svg></span><div className={"flex flex-col gap-0.5"}><span className={"ceramic-label-2 text-[#2B2B34]"}>Acme Corp</span><span className={"ceramic-body-2 text-[#5F5F6F]"}>JumpCloud</span></div></div>)
}
