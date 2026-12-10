"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { profile } from "@/lib/portfolio";

export function PortfolioContact() {
  const [status,setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if(status==="sending") return;
    const data = new FormData(form);
    const payload = {name:String(data.get("name")||"").trim(),email:String(data.get("email")||"").trim(),message:String(data.get("message")||"").trim()};
    if(payload.name.length<3 || payload.message.length<10){setStatus("error");return;}
    setStatus("sending");
    try {
      const response = await fetch("/api/send-email",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      if(!response.ok) throw new Error("Unable to send");
      form.reset();setStatus("success");
    } catch {setStatus("error");}
  }
  const field = "mt-2 w-full rounded-xl border border-[#dcd8cf] bg-white px-3.5 py-3 text-sm text-[#242522] placeholder:text-[#77776d] focus:border-[#242522]";
  return <section id="contact" className="scroll-mt-32 rounded-[28px] border border-[#e2ded5] bg-[#efede6] p-6 sm:p-9 lg:p-12">
    <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#6a6a60]">04 / Contact</p><h2 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-.06em] sm:text-6xl">Let’s build something meaningful.</h2><p className="mt-4 max-w-lg text-sm leading-6 text-[#5b5b52] sm:text-base">Have a project, a role, or an idea in mind? I’d love to hear from you.</p>
    <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="min-w-0"><a href={"mailto:"+profile.email} className="inline-flex max-w-full items-center gap-2 break-all text-sm font-semibold underline decoration-[#aaa79c] underline-offset-4">{profile.email}<ArrowUpRight size={15} className="shrink-0"/></a><a href={"tel:"+profile.phone.replace(/\s/g,"")} className="mt-4 block text-sm font-medium text-[#5b5b52]">{profile.phone}</a><div className="mt-6 flex flex-wrap gap-4 text-sm font-medium"><a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1">GitHub <ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1">LinkedIn <ArrowUpRight size={14}/></a></div></div>
      <form onSubmit={submit} className="grid min-w-0 gap-4">
        <label className="text-xs font-semibold">Name<input className={field} name="name" autoComplete="name" required minLength={3} maxLength={100} placeholder="Your name"/></label>
        <label className="text-xs font-semibold">Email<input className={field} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label>
        <label className="text-xs font-semibold">Message<textarea className={field+" min-h-28 resize-y"} name="message" required minLength={10} maxLength={2000} placeholder="Tell me a little about your project."/></label>
        <button disabled={status==="sending"} type="submit" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#242522] px-4 text-sm font-semibold text-white transition hover:bg-[#41423b] disabled:cursor-wait disabled:opacity-60">{status==="sending"?"Sending…":"Send message"}<Send size={15}/></button>
        <div role="status" aria-live="polite" className="text-sm">{status==="success"&&<p className="text-[#23583b]">Thanks! Your message has been sent.</p>}{status==="error"&&<p className="text-[#9b2929]">Could not send your message. Check your details, try again, or <a className="underline" href={"mailto:"+profile.email}>email me directly</a>.</p>}</div>
      </form>
    </div>
  </section>;
}
