import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {default:"Piyush Yadav | React Native & Frontend Developer",template:"%s | Piyush Yadav"},
  description:"Explore Piyush Yadav’s mobile and web development portfolio, selected projects and technical expertise.",
  authors:[{name:"Piyush Yadav"}],
  openGraph:{title:"Piyush Yadav — React Native & Frontend Developer",description:"Selected mobile and web development projects.",type:"website"},
  twitter:{card:"summary",title:"Piyush Yadav — Developer Portfolio",description:"Selected mobile and web development projects."},
};
export const viewport:Viewport={themeColor:"#fbfaf7",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:ReactNode}){
  return <html lang="en"><body className="font-sans antialiased bg-[#fbfaf7] text-[#242522]">{children}<Analytics/></body></html>;
}
