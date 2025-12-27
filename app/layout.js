import "./globals.css";
import { Vazirmatn, Markazi_Text } from "next/font/google";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"]
});

const markazi = Markazi_Text({
  subsets: ["arabic"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"]
});

export const metadata = {
  title: "رستوران آتریا | تجربه مدیترانه‌ای مدرن",
  description:
    "دموی حرفه‌ای وب‌سایت رستوران آتریا با منوی کامل، رزرو آنلاین، گالری، و معرفی تجربه آشپزی مدیترانه‌ای معاصر.",
  keywords: [
    "رستوران",
    "منو",
    "رزرو آنلاین",
    "مدیترانه‌ای",
    "دمو وب‌سایت",
    "طراحی رستوران"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${markazi.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
