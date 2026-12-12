import localFont from "next/font/local";
import "./globals.css";

const quicksand = localFont({
  src: [
    { path: "./fonts/quicksand-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/quicksand-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/quicksand-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/quicksand-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata = {
  title: {
    default: "L'Alternative Animale | Éducation canine",
    template: "%s | L'Alternative Animale",
  },
  description:
    "Éducation et accompagnement comportemental canin dans les Pyrénées-Orientales.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${quicksand.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
