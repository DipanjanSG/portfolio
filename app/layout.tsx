import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: { default: 'Dipanjan Sengupta | Staff Architect', template: '%s | Dipanjan Sengupta' },
  description: 'Portfolio of Dipanjan Sengupta, Staff Architect and Engineering Lead specializing in distributed systems, full-stack development, cloud, DevOps and security.'
};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>}
