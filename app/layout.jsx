import { Cairo, Jost } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata = {
  title: "طراز | TIRAZ — أزياء بسيطة بفخامة هادئة",
  description:
    "طراز: متجر أزياء مصري بتصميم هادئ وخامات فاخرة. تيشيرتات، هوديز، أطقم كاملة وإكسسوارات بشحن مجاني للطلبات فوق 1500 جنيه.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${jost.variable}`}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
