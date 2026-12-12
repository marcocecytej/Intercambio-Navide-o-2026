import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Christmas Wishlist 2026', description: 'Catálogo familiar de deseos navideños' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html>; }
