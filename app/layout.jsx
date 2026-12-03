import "./preview.css";

export const metadata = {
  title: "FPE | Design System",
  description:
    "Explore the FPE design system through its artwork, components, typography and motion.",
};

export const viewport = { colorScheme: "dark light", themeColor: "#101013" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <head>
        <link rel="stylesheet" href="/css/fpe-theme.css" />
        <link rel="stylesheet" href="/css/fpe-motion.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&amp;family=IBM+Plex+Sans:wght@400;500;600;700&amp;display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
