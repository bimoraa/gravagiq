import type { Metadata } from "next";

import { __sf_pro_display, __sf_pro_rounded, __sf_pro_text } from "@/lib/__fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: "Gravagiq",
  description: "A new space for the next idea.",
};

type __root_layout_props = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: __root_layout_props) {

  return (

    <html
      lang="en"
      className={`${__sf_pro_display.variable} ${__sf_pro_rounded.variable} ${__sf_pro_text.variable}`}
    >

      <body>{children}</body>

    </html>

  );
}
