import Image from "next/image";
import localFont from "next/font/local";
import "./globals.css";
const title = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  variable: "--title",
  weight: "200 800",
});
const body = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  variable: "--body",
  weight: "200 800",
});
const accent = localFont({
  src: "./fonts/bodoni-moda.woff2",
  variable: "--accent",
  weight: "400 900",
  style: "italic",
});
export const metadata = {
  title: "Doceria da Geo | Cardápio digital",
  description:
    "Doces personalizados e doces finos. Monte seu pedido e envie pelo WhatsApp.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={[title.variable, body.variable, accent.variable].join(" ")}
    >
      <body>
        <div className="intro" aria-hidden>
          <Image
            src="/images/logo.webp"
            priority
            alt=""
            width={112}
            height={114}
          />
        </div>
        {children}
      </body>
    </html>
  );
}
