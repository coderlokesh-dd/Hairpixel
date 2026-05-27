import { Oswald, Inter } from "next/font/google";
import { SiteProvider } from "@/context/SiteContext";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Hair Pixel | Premium Salon & Barbershop",
  description:
    "Hair Pixel offers premium haircut, trimming, grooming, hair colouring and styling services. Experience luxury grooming with our team of expert stylists.",
  keywords:
    "salon, barbershop, haircut, trimming, grooming, hair colouring, hair styling, premium salon",
  openGraph: {
    title: "Hair Pixel | Premium Salon & Barbershop",
    description:
      "Experience luxury grooming with our team of expert stylists at Hair Pixel.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${oswald.variable} ${inter.variable}`}>
        <SiteProvider>
          {children}
        </SiteProvider>
      </body>
    </html>
  );
}
