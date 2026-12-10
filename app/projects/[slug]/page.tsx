import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/portfolio";
import { PortfolioShell } from "@/components/portfolio-shell";
import { ProjectCover } from "@/components/project-cover";

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;const p=projects.find(item=>item.slug===slug);
  return p?{title:p.name+" – "+p.title,description:p.description,openGraph:{title:p.name+" | Piyush Yadav",description:p.description}}:{title:"Project not found"};
}
export default async function ProjectPage({params}:Props) {
  const {slug}=await params;const index=projects.findIndex(p=>p.slug===slug);
  const p=projects[index];if(!p) notFound();
  const next=projects[(index+1)%projects.length];
  return <PortfolioShell>
    <Link href="/#projects" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#65645d] hover:text-black"><ArrowLeft size={16}/> All work</Link>
    <div className="mt-7"><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#77766b]">Project {String(index+1).padStart(2,"0")} / {p.type==="mobile"?"Mobile application":"Web platform"}</p><h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-[-.07em] sm:text-7xl">{p.name}<span className="text-[#77766b]">.</span></h1><p className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">{p.headline}</p><p className="mt-4 max-w-xl text-base leading-7 text-[#5b5b52]">{p.description}</p></div>
    <div className="mt-8"><ProjectCover project={p} large/></div>
    <div className="mt-7 grid gap-5 border-y border-[#e6e2db] py-6 sm:grid-cols-[1fr_1.5fr_1fr]"><div><p className="text-[11px] font-semibold uppercase tracking-[.15em] text-[#77766b]">Discipline</p><p className="mt-2 text-sm font-medium">{p.type==="mobile"?"Mobile development":"Frontend development"}</p></div><div><p className="text-[11px] font-semibold uppercase tracking-[.15em] text-[#77766b]">Tech stack</p><p className="mt-2 text-sm leading-6">{p.tags.join(" · ")}</p></div><div><p className="text-[11px] font-semibold uppercase tracking-[.15em] text-[#77766b]">Explore</p><a href={p.link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">{p.type==="mobile"?"Google Play":"Visit website"} <ArrowUpRight size={15}/></a></div></div>
    <div className="mt-10 space-y-12 sm:mt-14 sm:space-y-16">
      <section><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#77766b]">01 / Context</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">The problem space</h2><p className="mt-4 max-w-2xl text-base leading-8 text-[#5b5b52]">{p.challenge}</p></section>
      <section><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#77766b]">02 / Product approach</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">How the experience comes together</h2><p className="mt-4 max-w-2xl text-base leading-8 text-[#5b5b52]">{p.approach}</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{p.features.map((f,i)=><div key={f} className="rounded-2xl border border-[#e6e2db] bg-white/70 p-5 sm:p-6"><span className="text-xs font-semibold text-[#77766b]">0{i+1} /</span><h3 className="mt-5 text-lg font-semibold tracking-tight">{f}</h3></div>)}</div></section>
      <section className="rounded-[26px] bg-[#242522] p-7 text-white sm:p-10"><p className="text-xs font-semibold uppercase tracking-[.18em] text-white/65">03 / See the product</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Explore {p.name}.</h2><p className="mt-3 max-w-lg text-sm leading-6 text-white/75">View the original product listing or website to see the experience in context.</p><a href={p.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#242522] hover:bg-[#e9e6dd]">{p.type==="mobile"?"View on Google Play":"Open website"} <ArrowUpRight size={16}/></a></section>
    </div>
    <div className="mt-12 border-t border-[#e6e2db] pt-7"><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#77766b]">Up next</p><Link href={"/projects/"+next.slug} className="group mt-3 flex items-center justify-between gap-4 text-3xl font-semibold tracking-tight hover:underline sm:text-4xl">{next.name}<ArrowUpRight size={28} className="shrink-0"/></Link><p className="mt-2 text-sm text-[#65645d]">{next.title}</p></div>
  </PortfolioShell>;
}
