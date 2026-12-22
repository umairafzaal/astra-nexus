import "@fontsource-variable/saira/wdth.css";
import "@fontsource-variable/public-sans";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: { default: "Astra Nexus", template: "%s | Astra Nexus" },
  description: "Space operations & orbital management system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <footer className="footer">Astra Nexus: Space operations &amp; orbital management system</footer>
      </body>
    </html>
  );
}
