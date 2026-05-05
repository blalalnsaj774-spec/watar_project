import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/link'; 
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "منصة الموارد المائية التعليمية",
  description: "الموارد المائية في مصر للصف الخامس الابتدائي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl"> 
      {/* تم تصحيح طريقة كتابة الـ className هنا باستخدام باك-تيكس */}
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col antialiased bg-slate-50`}>
        
        {/* شريط التنقل العلوي */}
        <nav className="bg-blue-700 text-white p-4 shadow-lg flex justify-around items-center">
          <Link href="/" className="hover:text-blue-200 transition-colors font-bold">الرئيسية</Link>
          <Link href="/about" className="hover:text-blue-200 transition-colors font-bold">حول المنصة</Link>
          <Link href="/topics" className="hover:text-blue-200 transition-colors font-bold">الموضوعات</Link>
          <Link href="/exam" className="hover:text-blue-200 transition-colors font-bold">الامتحان</Link>
        </nav>

        {/* محتوى الصفحات */}
        <main className="flex-grow p-6 container mx-auto">
          {children}
        </main>

        <footer className="bg-white text-center p-4 text-sm text-gray-600 border-t">
          © 2026 منصة الموارد المائية - مادة الدراسات الاجتماعية
        </footer>

      </body>
    </html>
  );
}