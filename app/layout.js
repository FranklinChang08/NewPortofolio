import { Montserrat, Bebas_Neue } from "next/font/google";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import CustomCursor from "./component/CursorCustom";

import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // pilih sesuai kebutuhan
  variable: "--font-montserrat", // optional: kalau pakai CSS variable
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400", // hanya 400 yang tersedia
  variable: "--font-bebas-neue",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${bebasNeue.variable} antialiased max-w-[1600px] mx-auto`}
      >
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
