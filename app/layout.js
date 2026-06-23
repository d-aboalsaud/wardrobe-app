import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Wardrobe",
  description: "Personal wardrobe tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="border-b border-gray-200 px-6 py-4 flex gap-6">
          <Link href="/wardrobe" className="font-semibold">
            Wardrobe
          </Link>
          <Link href="/add" className="text-gray-600 hover:text-black">
            Add item
          </Link>
          <Link href="/today" className="text-gray-600 hover:text-black">
            Today
          </Link>
        </nav>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
