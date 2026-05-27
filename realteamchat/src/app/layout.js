import localFont from "next/font/local";
import "./globals.css";



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="bg-[url('../assets/bg.jpg')] h-full w-full">
              
        {children}

      </body>
    </html>
  );
}
