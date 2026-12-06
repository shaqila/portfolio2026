import type { Metadata, Viewport } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Newsreader: editorial serif for headlines, suits long-form case studies.
// IBM Plex Sans: engineered but warm, readable body text.
// IBM Plex Mono: only for pipeline/data labels, never headlines.
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const description =
  "AI engineer building production agents for operations teams, with a strong frontend background in Next.js, React and Angular.";

export const metadata: Metadata = {
  title: {
    default: "Shaqila Erbeliza, AI Engineer",
    template: "%s | Shaqila Erbeliza",
  },
  description,
  authors: [{ name: "Shaqila Erbeliza" }],
  creator: "Shaqila Erbeliza",
  openGraph: {
    title: "Shaqila Erbeliza, AI Engineer",
    description,
    url: "/",
    siteName: "Shaqila Erbeliza",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Shaqila Erbeliza, AI Engineer",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Applies the saved theme before paint so there is no flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
