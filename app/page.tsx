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
      <div className="flex items-center gap-3 lg:hidden"><Image src="/profile.jpg" alt="Piyush Yadav" width={64} height={64} className="size-16 rounded-2xl object-cover"/><div><p className="font-semibold">Piyush Yadav</p><p className="text-xs text-[#65645d]">{profile.role}</p></div></div>
      <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.17em] text-[#6a6a60] lg:mt-1"><span className="size-2 rounded-full bg-[#587c53]"/> React Native / Frontend</div>
      <h1 className="mt-5 max-w-[850px] text-[clamp(2.85rem,6.3vw,5.6rem)] font-semibold leading-[.99] tracking-[-.07em]">Building digital products <span className="text-[#77766b]">people love to use.</span></h1>
      <p className="mt-6 max-w-[620px] text-base leading-[1.75] text-[#5b5b52] sm:text-lg">Hey, I’m Piyush. I develop cross-platform mobile apps and responsive web experiences that bring thoughtful interfaces and reliable engineering together.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Link href="#projects" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#242522] px-5 text-sm font-semibold text-white transition hover:bg-[#41423b]">Explore my work <ArrowDownRight size={17}/></Link><a href={profile.resume} download="Piyush-Yadav-Resume.pdf" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#dcd8cf] px-5 text-sm font-semibold transition hover:bg-[#efede6]">Download CV <Download size={16}/></a></div>
      <div className="mt-10 grid grid-cols-3 divide-x divide-[#e6e2db] border-t border-[#e6e2db] pt-5 sm:mt-12">{[{value:projects.length,label:"Projects"},{value:projects.filter(p=>p.type==="mobile").length,label:"Mobile apps"},{value:projects.filter(p=>p.type==="web").length,label:"Web platforms"}].map((s,i)=><div key={s.label} className={i===0?"pr-3":"px-3 sm:px-6"}><p className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">{String(s.value).padStart(2,"0")}</p><p className="mt-1 text-xs text-[#65645d] sm:text-sm">{s.label}</p></div>)}</div>
    </section>
    <ProjectGallery/>
    <section id="about" className="mt-16 scroll-mt-32 border-t border-[#e6e2db] pt-10 sm:mt-24 sm:pt-14">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#77766b]">02 / About me</p><div className="mt-4 grid gap-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-.06em] sm:text-5xl">A developer with an eye for detail.</h2><div className="space-y-4 text-base leading-7 text-[#5b5b52]"><p>I’m a React Native developer focused on building scalable, user-friendly applications for Android and iOS. I also build responsive frontend experiences with React and Next.js.</p><p>My work brings together reusable components, predictable state management, REST API integration and thoughtful UI implementation. I enjoy making complex workflows feel simple.</p><a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#242522] underline underline-offset-4">More on LinkedIn <ArrowUpRight size={15}/></a></div></div>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">{[{Icon:Smartphone,title:"Mobile first",text:"Cross-platform interfaces for Android and iOS."},{Icon:Code2,title:"Clean engineering",text:"Maintainable components and predictable state."},{Icon:Layers3,title:"Connected experiences",text:"API integrations and responsive workflows."}].map(({Icon,title,text})=><div key={title} className="rounded-2xl border border-[#e6e2db] bg-white/70 p-5"><Icon size={23}/><h3 className="mt-5 font-semibold tracking-tight">{title}</h3><p className="mt-2 text-sm leading-6 text-[#65645d]">{text}</p></div>)}</div>
    </section>
    <section id="skills" className="mt-16 scroll-mt-32 border-t border-[#e6e2db] pt-10 sm:mt-24 sm:pt-14"><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#77766b]">03 / Toolkit</p><h2 className="mt-3 text-4xl font-semibold tracking-[-.06em] sm:text-5xl">What I work with.</h2><div className="mt-7 grid gap-3 sm:grid-cols-3">{skills.map(s=><div key={s.title} className="rounded-2xl border border-[#e6e2db] bg-white/70 p-5"><h3 className="font-semibold tracking-tight">{s.title}</h3><div className="mt-4 flex flex-wrap gap-2">{s.items.map(item=><span key={item} className="rounded-full border border-[#e1ddd5] bg-[#fbfaf7] px-3 py-1.5 text-xs font-medium text-[#55554c]">{item}</span>)}</div></div>)}</div></section>
    <div className="mt-16 sm:mt-24"><PortfolioContact/></div>
  </PortfolioShell>;
}
