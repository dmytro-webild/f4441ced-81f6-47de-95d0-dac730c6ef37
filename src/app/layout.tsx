import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Figtree } from "next/font/google";



export const metadata: Metadata = {
  title: 'All Mobile Store - Latest Phones, Accessories & Repair in Chhatral',
  description: 'Your go-to mobile store in Chhatral, Gujarat for the latest smartphones, quality accessories, and expert repair services. Visit us today!',
  keywords: ["mobile store, Chhatral, Gujarat, mobile phone, smartphone, accessories, repair, phone cases, screen protectors, mobile service, latest phones"],
  openGraph: {
    "title": "All Mobile Store - Latest Phones, Accessories & Repair in Chhatral",
    "description": "Your go-to mobile store in Chhatral, Gujarat for the latest smartphones, quality accessories, and expert repair services. Visit us today!",
    "url": "https://www.allmobilestore.com",
    "siteName": "All Mobile Store",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/transport-vehicle-telephone-light-bulb-spectacle-camera-pink-background_23-2148084242.jpg",
        "alt": "Modern mobile store interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "All Mobile Store - Latest Phones, Accessories & Repair in Chhatral",
    "description": "Your go-to mobile store in Chhatral, Gujarat for the latest smartphones, quality accessories, and expert repair services. Visit us today!",
    "images": [
      "http://img.b2bpic.net/free-photo/transport-vehicle-telephone-light-bulb-spectacle-camera-pink-background_23-2148084242.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${figtree.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
