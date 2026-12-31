import type { Metadata, Viewport } from "next";
import { BRAND } from "@/config/brand";
import { StoreProvider } from "@/context/StoreContext";
import { Ticker } from "@/components/Ticker";
import { MotionProvider } from "@/components/MotionProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { CartToast } from "@/components/CartToast";
import { SmoothScrollProvider } from "@/components/cinematic/SmoothScrollProvider";
import { EditorialCursor } from "@/components/cinematic/EditorialCursor";
import { ScrollProgressBar } from "@/components/cinematic/ScrollProgressBar";
import "./globals.css";

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description: BRAND.about,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: BRAND.background,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Space+Grotesk:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh antialiased selection:bg-[#111111] selection:text-[#FFFFFF]">
        <MotionProvider>
          <StoreProvider>
            <SmoothScrollProvider>
              <ScrollProgressBar />
              {children}
              <CartDrawer />
              <WishlistDrawer />
              <CartToast />
              <Ticker />
              <EditorialCursor />
              <div className="editorial-grain" aria-hidden="true" />
            </SmoothScrollProvider>
          </StoreProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
