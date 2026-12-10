import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download, Code2, Smartphone, Layers3 } from "lucide-react";
import { PortfolioShell } from "@/components/portfolio-shell";
import { ProjectGallery } from "@/components/project-gallery";
import { PortfolioContact } from "@/components/portfolio-contact";
import { profile, projects, skills } from "@/lib/portfolio";

export default function Home() {
  return <PortfolioShell>
    <section className="pb-12 sm:pb-16">
      <div className="flex items-center gap-3 lg:hidden"><Image src="/profile.jpg" alt="Piyush Yadav" width={64} height={64} className="size-16 rounded-2xl object-cover"/><div><p className="font-semibold">Piyush Yadav</p><p className="text-xs text-[#a0a0a0]">{profile.role}</p></div></div>
      <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.17em] text-[#a0a0a0] lg:mt-1"><span className="size-2 rounded-full bg-[#80a77b]"/> React Native / Frontend</div>
      <h1 className="mt-5 max-w-[850px] text-[clamp(2.85rem,6.3vw,5.6rem)] font-normal leading-[.99] tracking-[-.025em]">Building digital products <span className="text-[#9a9a9a]">people love to use.</span></h1>
      <p className="mt-6 max-w-[620px] text-base leading-[1.75] text-[#b0b0b0] sm:text-lg">Hey, I’m Piyush. I develop cross-platform mobile apps and responsive web experiences that bring thoughtful interfaces and reliable engineering together.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Link href="#projects" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#202020] px-5 text-sm font-semibold text-white transition hover:bg-[#333333]">Explore my work <ArrowDownRight size={17}/></Link><a href={profile.resume} download="Piyush-Yadav-Resume.pdf" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#363636] px-5 text-sm font-semibold transition hover:bg-[#151515]">Download CV <Download size={16}/></a></div>
      <div className="mt-10 grid grid-cols-3 divide-x divide-[#242424] border-t border-[#242424] pt-5 sm:mt-12">{[{value:projects.length,label:"Projects"},{value:projects.filter(p=>p.type==="mobile").length,label:"Mobile apps"},{value:projects.filter(p=>p.type==="web").length,label:"Web platforms"}].map((s,i)=><div key={s.label} className={i===0?"pr-3":"px-3 sm:px-6"}><p className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">{String(s.value).padStart(2,"0")}</p><p className="mt-1 text-xs text-[#a0a0a0] sm:text-sm">{s.label}</p></div>)}</div>
    </section>
    <ProjectGallery/>
    <section id="about" className="mt-16 scroll-mt-32 border-t border-[#242424] pt-10 sm:mt-24 sm:pt-14">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9a9a9a]">02 / About me</p><div className="mt-4 grid gap-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"><h2 className="text-4xl font-normal leading-[1.05] tracking-[-.025em] sm:text-5xl">A developer with an eye for detail.</h2><div className="space-y-4 text-base leading-7 text-[#b0b0b0]"><p>I’m a React Native developer focused on building scalable, user-friendly applications for Android and iOS. I also build responsive frontend experiences with React and Next.js.</p><p>My work brings together reusable components, predictable state management, REST API integration and thoughtful UI implementation. I enjoy making complex workflows feel simple.</p><a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#f6f6f6] underline underline-offset-4">More on LinkedIn <ArrowUpRight size={15}/></a></div></div>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">{[{Icon:Smartphone,title:"Mobile first",text:"Cross-platform interfaces for Android and iOS."},{Icon:Code2,title:"Clean engineering",text:"Maintainable components and predictable state."},{Icon:Layers3,title:"Connected experiences",text:"API integrations and responsive workflows."}].map(({Icon,title,text})=><div key={title} className="rounded-2xl border border-[#242424] bg-[#101010] p-5"><Icon size={23}/><h3 className="mt-5 font-semibold tracking-tight">{title}</h3><p className="mt-2 text-sm leading-6 text-[#a0a0a0]">{text}</p></div>)}</div>
    </section>
    <section id="skills" className="mt-16 scroll-mt-32 border-t border-[#242424] pt-10 sm:mt-24 sm:pt-14"><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9a9a9a]">03 / Toolkit</p><h2 className="mt-3 text-4xl font-normal tracking-[-.025em] sm:text-5xl">What I work with.</h2><div className="mt-7 grid gap-3 sm:grid-cols-3">{skills.map(s=><div key={s.title} className="rounded-2xl border border-[#242424] bg-[#101010] p-5"><h3 className="font-semibold tracking-tight">{s.title}</h3><div className="mt-4 flex flex-wrap gap-2">{s.items.map(item=><span key={item} className="rounded-full border border-[#333333] bg-[#000000] px-3 py-1.5 text-xs font-medium text-[#b0b0b0]">{item}</span>)}</div></div>)}</div></section>
    <div className="mt-16 sm:mt-24"><PortfolioContact/></div>
  </PortfolioShell>;
}
