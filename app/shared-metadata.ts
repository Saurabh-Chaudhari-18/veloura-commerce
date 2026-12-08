import { env } from "env.mjs"

export const sharedMetadata = {
  metadataBase: new URL(env.LIVE_URL || "https://veloura-commerce.vercel.app"),
  openGraph: {
    title: "Véloura — Modern Editorial Commerce",
    description: "High-speed headless commerce storefront built with Next.js, Tailwind CSS, and faceted search.",
    images: ["/opengraph-image.jpg"],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Véloura — Modern Editorial Commerce",
    description: "High-speed headless commerce storefront built with Next.js, Tailwind CSS, and faceted search.",
    images: ["/opengraph-image.jpg"],
  },
}
