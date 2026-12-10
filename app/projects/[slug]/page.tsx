import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/portfolio";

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
  return <main id="main-content" className="mx-auto min-h-screen max-w-[1440px] px-5 pb-20 pt-6 sm:px-10 sm:pt-10 lg:px-16">
    <Link href="/#projects" aria-label="Back to all projects" className="inline-grid size-12 place-items-center rounded-full border border-[#333333] bg-gradient-to-b from-[#171717] to-[#232323] text-[#cccccc] transition hover:bg-[#333333] sm:size-14"><ArrowLeft size={20}/></Link>
    <header className="mx-auto mt-10 max-w-[1120px] text-center sm:mt-14 lg:mt-16">
      <h1 className="font-display text-[clamp(2.5rem,5.3vw,5rem)] font-normal leading-[1.1] tracking-[-.025em] text-[#f6f6f6]">{p.headline.replace(/\.$/,"")}</h1>
      <p className="mt-5 text-sm font-normal uppercase tracking-normal text-[#808080] sm:text-lg lg:text-xl">{p.name} · {p.type==="mobile"?"Mobile application":"Web platform"}</p>
    </header>
    <div className="mt-9 sm:mt-14 lg:mt-16"><ProjectCover project={p} large/></div>
    <p className="mx-auto mt-8 max-w-3xl text-base leading-7 text-[#b0b0b0] sm:text-lg">{p.description}</p>
    <div className="mt-7 grid gap-5 border-y border-[#242424] py-6 sm:grid-cols-[1fr_1.5fr_1fr]"><div><p className="text-[11px] font-semibold uppercase tracking-[.15em] text-[#9a9a9a]">Discipline</p><p className="mt-2 text-sm font-medium">{p.type==="mobile"?"Mobile development":"Frontend development"}</p></div><div><p className="text-[11px] font-semibold uppercase tracking-[.15em] text-[#9a9a9a]">Tech stack</p><p className="mt-2 text-sm leading-6">{p.tags.join(" · ")}</p></div><div><p className="text-[11px] font-semibold uppercase tracking-[.15em] text-[#9a9a9a]">Explore</p><a href={p.link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">{p.type==="mobile"?"Google Play":"Visit website"} <ArrowUpRight size={15}/></a></div></div>
    <div className="mt-10 space-y-12 sm:mt-14 sm:space-y-16">
      <section><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9a9a9a]">01 / Context</p><h2 className="mt-3 text-3xl font-normal tracking-[-.025em] sm:text-4xl">The problem space</h2><p className="mt-4 max-w-2xl text-base leading-8 text-[#b0b0b0]">{p.challenge}</p></section>
      <section><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9a9a9a]">02 / Product approach</p><h2 className="mt-3 text-3xl font-normal tracking-[-.025em] sm:text-4xl">How the experience comes together</h2><p className="mt-4 max-w-2xl text-base leading-8 text-[#b0b0b0]">{p.approach}</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{p.features.map((f,i)=><div key={f} className="rounded-2xl border border-[#242424] bg-[#101010] p-5 sm:p-6"><span className="text-xs font-semibold text-[#9a9a9a]">0{i+1} /</span><h3 className="mt-5 text-lg font-semibold tracking-tight">{f}</h3></div>)}</div></section>
      <section className="rounded-[26px] bg-[#202020] p-7 text-white sm:p-10"><p className="text-xs font-semibold uppercase tracking-[.18em] text-white/65">03 / See the product</p><h2 className="mt-4 text-3xl font-normal tracking-[-.025em] sm:text-4xl">Explore {p.name}.</h2><p className="mt-3 max-w-lg text-sm leading-6 text-white/75">View the original product listing or website to see the experience in context.</p><a href={p.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#181818] px-5 text-sm font-semibold text-[#f6f6f6] hover:bg-[#303030]">{p.type==="mobile"?"View on Google Play":"Open website"} <ArrowUpRight size={16}/></a></section>
    </div>
    <div className="mt-12 border-t border-[#242424] pt-7"><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#9a9a9a]">Up next</p><Link href={"/projects/"+next.slug} className="group mt-3 flex items-center justify-between gap-4 text-3xl font-semibold tracking-tight hover:underline sm:text-4xl">{next.name}<ArrowUpRight size={28} className="shrink-0"/></Link><p className="mt-2 text-sm text-[#a0a0a0]">{next.title}</p></div>
  </main>;
}
