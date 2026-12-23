import type { Metadata } from 'next';
import { Anuphan } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/AuthProvider';
import ResumeBar from '@/components/ResumeBar';

const anuphan = Anuphan({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-anuphan',
});

export const metadata: Metadata = {
  title: 'KorPor — ฝึกทำข้อสอบ ก.พ. ออนไลน์',
  description: 'ซ้อมข้อสอบ ก.พ. ภาค ก ในห้องสอบจำลองที่หน้าตาเหมือนสนามจริง',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={anuphan.variable}>
      <body className="font-sans">
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ResumeBar />
        </AuthProvider>
      </body>
    </html>
  );
}
