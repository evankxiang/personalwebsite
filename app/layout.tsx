import type { Metadata } from "next";
import Backdrop from "./components/Backdrop";
import Header from "./components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "ekx",
  description: "Personal website of Evan Xiang",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var font = new URLSearchParams(location.search).get("font");
                  if (font === "palatino" || font === "mono") {
                    document.documentElement.dataset.font = font;
                  }
                  var stored = localStorage.getItem("theme");
                  var theme = stored === "dark" || stored === "light"
                    ? stored
                    : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
                  document.documentElement.setAttribute("data-theme", theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <Backdrop />
        <div className="site-container">
          <Header />
          <main className="page-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
