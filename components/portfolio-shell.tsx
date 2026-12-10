import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/lib/portfolio";
import type { ReactNode } from "react";

export function SiteHeader() {
  return <header className="sticky top-0 z-30 border-b border-[#e6e2db] bg-[#fbfaf7]/95 backdrop-blur-md">
    <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-3.5 sm:px-8 lg:px-12">
      <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight"><span className="grid size-9 place-items-center rounded-full bg-[#242522] text-xs font-bold text-white">PY.</span><span>Piyush Yadav</span></Link>
      <nav aria-label="Main navigation" className="order-3 flex w-full items-center justify-between gap-4 text-[13px] font-medium text-[#5b5b53] sm:order-none sm:w-auto sm:justify-center sm:gap-7">
        <Link className="hover:text-black" href="/#projects">Work</Link><Link className="hover:text-black" href="/#about">About</Link><Link className="hover:text-black" href="/#skills">Skills</Link><Link className="hover:text-black" href="/#contact">Contact</Link>
      </nav>
      <a href={profile.resume} download="Piyush-Yadav-Resume.pdf" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dedad1] px-3.5 text-xs font-semibold transition hover:bg-[#efede6]"><Download size={14}/> Resume</a>
    </div>
  </header>;
}

export function ProfileRail() {
  return <aside className="hidden lg:block">
    <div className="sticky top-28 rounded-3xl border border-[#e6e2db] bg-white/70 p-5">
      <Image src="/profile.jpg" alt="Piyush Yadav" width={96} height={96} className="size-24 rounded-2xl object-cover object-center" />
      <h2 className="mt-5 text-xl font-semibold tracking-tight">{profile.name}</h2>
      <p className="mt-1 text-sm leading-relaxed text-[#65645d]">{profile.role}</p>
      <div className="mt-5 border-t border-[#e6e2db] pt-5 text-sm leading-6 text-[#65645d]">Building mobile and web products with a focus on usability, performance and maintainable code.</div>
      <div className="mt-5 grid gap-2">
        <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-[#e6e2db] px-3 py-2.5 text-sm font-medium hover:bg-[#f3f1eb]">GitHub <ArrowUpRight size={15}/></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-[#e6e2db] px-3 py-2.5 text-sm font-medium hover:bg-[#f3f1eb]">LinkedIn <ArrowUpRight size={15}/></a>
        <Link href="/#contact" className="mt-1 rounded-xl bg-[#242522] px-3 py-3 text-center text-sm font-semibold text-white hover:bg-[#41423b]">Get in touch</Link>
      </div>
    </div>
  </aside>;
}

export function PortfolioShell({children}: {children: ReactNode}) {
  return <><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-3">Skip to content</a><SiteHeader/><div className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:grid-cols-[228px_minmax(0,1fr)] lg:px-12"><ProfileRail/><main id="main-content" className="min-w-0">{children}</main></div><footer className="border-t border-[#e6e2db]"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-[#65645d] sm:px-8 lg:px-12"><span>© {new Date().getFullYear()} Piyush Yadav</span><div className="flex gap-5"><a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-black">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-black">LinkedIn</a><a href={"mailto:"+profile.email} className="hover:text-black">Email</a></div><Link href="/" className="hover:text-black">Back to home ↑</Link></div></footer></>;
}
