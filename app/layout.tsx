import { ThemeProvider } from "@/components/ThemeProvider";
import { LoaderProvider } from "@/components/providers/LoaderProvider";
import Preloader from "@/components/Preloader";
import { Toaster } from "sonner";
import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";

import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PrepWise",
  description: "An AI-powered platform for preparing for mock interviews",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${monaSans.className} antialiased pattern`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LoaderProvider>
            <Preloader />
            {children}
          </LoaderProvider>

          <Toaster 
            theme="dark"
            position="top-right"
            richColors={true}
            expand={false}
            closeButton={true}
            toastOptions={{
              duration: 4000,
              style: {
                background: "rgba(10, 10, 10, 0.8)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                borderRadius: "16px",
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
