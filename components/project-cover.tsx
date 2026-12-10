import Image from "next/image";
import { ArrowUpRight, Globe, Smartphone } from "lucide-react";
import type { Project } from "@/lib/portfolio";

export function ProjectCover({project, large = false}: {project: Project; large?: boolean}) {
  const Icon = project.type === "mobile" ? Smartphone : Globe;
  return <div className={project.palette + " relative isolate flex min-w-0 overflow-hidden rounded-[22px] p-5 sm:p-7 " + (large ? "min-h-[310px] sm:min-h-[420px]" : "min-h-[220px] sm:min-h-[250px]")}>
    <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full border border-black/10 sm:size-96"/><div aria-hidden="true" className="absolute -bottom-32 right-10 size-80 rounded-full border border-black/10"/>
    <div className="relative z-10 flex w-full flex-col justify-between gap-8">
      <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.13em] text-[#34352f]"><span className="flex items-center gap-2"><Icon size={15}/>{project.type === "mobile" ? "Mobile app" : "Web platform"}</span><ArrowUpRight size={18}/></div>
      <div className="flex flex-col items-start justify-between gap-6 min-[440px]:flex-row min-[440px]:items-center">
        <div className="max-w-[70%] min-w-0"><p className={"break-words font-semibold leading-[1.04] tracking-[-0.06em] " + (large ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl")}>{project.name}<span className="text-[#77776c]">.</span></p><p className="mt-3 max-w-52 text-xs leading-relaxed text-[#4e4f47] sm:text-sm">{project.title}</p></div>
        <div className={"relative shrink-0 overflow-hidden rounded-[23%] border border-white/70 bg-white shadow-[0_12px_35px_rgba(0,0,0,.11)] " + (large ? "size-28 sm:size-40" : "size-[76px] sm:size-[88px]")}><Image src={project.image} alt={project.name+" project logo"} fill sizes={large ? "(min-width: 640px) 160px, 112px" : "(min-width: 640px) 88px, 76px"} className="object-contain p-2"/></div>
      </div>
      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4e4f47]"><span className="h-px w-7 bg-black/30"/> Project overview / {project.type === "mobile" ? "App development" : "Frontend"}</div>
    </div>
  </div>;
}
