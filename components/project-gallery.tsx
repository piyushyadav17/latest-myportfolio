"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/portfolio";
import { ProjectCover } from "./project-cover";

const filters = [{key:"all",label:"All work"},{key:"mobile",label:"Mobile apps"},{key:"web",label:"Web platforms"}] as const;

export function ProjectGallery() {
  const [filter,setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const visible = projects.filter(p=>filter==="all" || p.type===filter);
  return <section id="projects" className="scroll-mt-32 border-t border-[#242424] pt-9 sm:pt-12">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9a9a9a]">01 / Selected work</p><h2 className="mt-3 text-4xl font-normal tracking-[-.025em] sm:text-5xl">Made for real life.</h2><p className="mt-3 max-w-lg text-sm leading-6 text-[#a0a0a0] sm:text-base">A collection of mobile and web products across renting, social experiences, market data and media.</p></div><span className="text-sm font-medium text-[#a0a0a0]">{projects.length} projects</span></div>
    <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">{filters.map(f=><button key={f.key} type="button" aria-pressed={filter===f.key} onClick={()=>setFilter(f.key)} className={"min-h-10 rounded-full border px-4 text-xs font-medium transition "+(filter===f.key?"border-[#202020] bg-[#202020] text-white":"border-[#333333] bg-[#101010] text-[#b0b0b0] hover:bg-[#202020]")}>{f.label} <span className="ml-1 opacity-70">{f.key==="all"?projects.length:projects.filter(p=>p.type===f.key).length}</span></button>)}</div>
    <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
    <div className="mt-7 grid gap-x-5 gap-y-10 sm:grid-cols-2">{visible.map(p=><article key={p.slug} className="min-w-0">
      <Link href={"/projects/"+p.slug} aria-label={"Read project overview for "+p.name} className="group block rounded-[22px]"><div className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1"><ProjectCover project={p}/></div><div className="mt-4 flex items-start justify-between gap-3"><h3 className="text-xl font-semibold leading-tight tracking-[-.035em] group-hover:underline group-hover:underline-offset-4">{p.name} <span className="font-normal text-[#a0a0a0]">— {p.title}</span></h3><ArrowUpRight size={19} className="mt-1 shrink-0"/></div></Link>
      <p className="mt-2 text-sm leading-6 text-[#a0a0a0]">{p.description}</p><p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-[#a0a0a0]">{p.tags.slice(0,3).join(" · ")}</p>
    </article>)}</div>
  </section>;
}
