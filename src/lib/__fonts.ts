import localFont from "next/font/local";

export const __sf_pro_display = localFont({
  src: "../../public/fonts/sf_pro_archive/SF-Pro-Display-Bold.woff2",
  display: "swap",
  variable: "--font-sf-pro-display",
  weight: "700",
});

export const __sf_pro_rounded = localFont({
  src: [
    {
      path: "../../public/fonts/sf_pro_rounded/regular.woff2",
      weight: "400",
    },
    {
      path: "../../public/fonts/sf_pro_archive/SF-Pro-Rounded-Medium.woff2",
      weight: "500",
    },
  ],
  display: "swap",
  variable: "--font-sf-pro-rounded",
});

export const __sf_pro_text = localFont({
  src: "../../public/fonts/sf_pro_archive/SF-Pro-Text-Regular.woff2",
  display: "swap",
  variable: "--font-sf-pro-text",
  weight: "400",
});
