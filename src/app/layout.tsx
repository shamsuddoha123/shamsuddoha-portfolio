import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/providers";
import Shell from "@/components/shell";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display-stack",
  display: "swap",
});
const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-stack",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-stack",
  display: "swap",
});
const bengali = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const SITE = "https://shamsuddoha-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Md. Shamsuddoha — Full Stack, Flutter & AI Developer",
  description:
    "Interactive 3D portfolio of Md. Shamsuddoha — Full Stack, Flutter & AI/ML developer from Bangladesh. Curated GitHub repositories, projects, awards, bilingual (English/বাংলা), with an AI assistant.",
  keywords: [
    "Md. Shamsuddoha",
    "Full Stack Developer",
    "Flutter Developer",
    "Next.js",
    "AI ML",
    "Bangladesh",
    "Portfolio",
    "React",
    "Three.js",
  ],
  authors: [{ name: "Md. Shamsuddoha" }],
  openGraph: {
    title: "Md. Shamsuddoha — Full Stack, Flutter & AI Developer",
    description: "Interactive 3D, AI-powered, bilingual developer portfolio.",
    type: "website",
    url: SITE,
  },
  twitter: { card: "summary_large_image", title: "Md. Shamsuddoha — Developer Portfolio" },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${display.variable} ${body.variable} ${mono.variable} ${bengali.variable} antialiased`}
    >
      <head>
        {/* Default to dark theme before paint; respect user choice if toggled */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var raw=localStorage.getItem('ms-theme-v3');var t=raw?JSON.parse(raw):'dark';if(t!=='light'&&t!=='dark')t='dark';document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.style.colorScheme=t;var lr=localStorage.getItem('ms-locale');var l=lr?JSON.parse(lr):'en';if(l!=='en'&&l!=='bn')l='en';document.documentElement.lang=l;document.documentElement.dataset.locale=l;}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <AppProvider>
          <Shell>{children}</Shell>
        </AppProvider>
      </body>
    </html>
  );
}
