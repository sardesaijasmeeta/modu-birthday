import FloatingHearts from "./components/FloatingHearts";
import "./globals.css";

export const metadata = {
  title: "For Moduuuu 💖",
  description: "A tiny corner of the internet made with love",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
       
  <FloatingHearts />
  <div className="relative z-10">
    {children}
  </div>
</body>

    </html>
  );
}
