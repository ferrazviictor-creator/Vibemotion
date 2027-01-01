import type { Metadata } from "next";
import { AuthProvider } from "@/components/auth-provider";
import { MotionProvider } from "@/components/motion-provider";
import { PromptProvider } from "@/components/prompt-provider";
import { CustomCursor } from "@/components/ui/CustomCursor";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vibemotion.local"),
  title: "VIBE MOTION | Biblioteca visual para telões e shows",
  description:
    "Prompts prontos para gerar imagens e animações visuais para transformar telões de shows, eventos, igrejas e palcos.",
  openGraph: {
    title: "VIBE MOTION",
    description:
      "Biblioteca digital de prompts visuais prontos para telões, palcos e eventos.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "VIBE MOTION",
    description:
      "Centenas de visuais prontos para deixar seu show com estética profissional.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full" suppressHydrationWarning>
        <AuthProvider>
          <PromptProvider>
            <MotionProvider>{children}</MotionProvider>
          </PromptProvider>
          <CustomCursor />
        </AuthProvider>
      </body>
    </html>
  );
}


