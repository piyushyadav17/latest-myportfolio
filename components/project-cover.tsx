import Image from "next/image";
import { ArrowUpRight, Globe, Smartphone } from "lucide-react";
import type { Project } from "@/lib/portfolio";

export function ProjectCover({project, large = false}: {project: Project; large?: boolean}) {
  const Icon = project.type === "mobile" ? Smartphone : Globe;
  return <div className={project.palette + " relative isolate flex min-w-0 overflow-hidden border border-white/10 text-[#f6f6f6] " + (large ? "min-h-[300px] rounded-[24px] p-6 sm:min-h-[460px] sm:rounded-[36px] sm:p-10 lg:min-h-[540px]" : "min-h-[230px] rounded-[24px] p-5 sm:min-h-[260px] sm:p-7")}>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,.13),transparent_65%)]"/>
    <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:12px_12px]"/>
    <div className="relative flex w-full flex-col justify-between gap-8">
      <div className="flex items-center justify-between gap-2 text-xs font-normal uppercase tracking-[.12em] text-white/80"><span className="flex items-center gap-2"><Icon size={15}/>{project.type === "mobile" ? "Mobile app" : "Web platform"}</span><ArrowUpRight size={18}/></div>
      <div className={"flex flex-col items-start gap-5 min-[440px]:flex-row min-[440px]:items-center min-[440px]:justify-between "+(large?"sm:px-8 lg:px-16":"")}>
        <div className="min-w-0 max-w-full min-[440px]:max-w-[65%]"><p className={"break-words font-display font-normal leading-[1.04] tracking-[-.025em] " + (large ? "text-4xl sm:text-6xl lg:text-7xl" : "text-3xl sm:text-4xl")}>{project.name}</p><p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75 sm:text-base">{project.title}</p></div>
        <div className={"relative shrink-0 overflow-hidden rounded-[23%] border border-white/20 bg-white shadow-[0_12px_40px_rgba(0,0,0,.3)] "+(large?"size-28 sm:size-44 lg:size-52":"size-[76px] sm:size-[88px]")}><Image src={project.image} alt={project.name+" project logo"} fill sizes={large?"(min-width: 1024px) 208px, (min-width: 640px) 176px, 112px":"(min-width: 640px) 88px, 76px"} className="object-contain p-2"/></div>
      </div>
      <div className="flex items-center gap-2 text-[10px] font-normal uppercase tracking-[.15em] text-white/70"><span className="h-px w-7 bg-white/40"/> Project overview / {project.type==="mobile"?"App development":"Frontend"}</div>
    </div>
  </div>;
}
