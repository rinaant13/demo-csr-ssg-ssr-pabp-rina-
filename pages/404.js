import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', gap: 16, padding: 40 }}>
      <span style={{ fontSize: 80 }}>☕</span>
      <h1 style={{ fontSize: '3rem', color: 'var(--espresso)', fontFamily: 'Playfair Display, serif' }}>404</h1>
      <h2 style={{ fontSize: '1.4rem', color: 'var(--text-mid)' }}>Halaman tidak ditemukan</h2>
      <p style={{ color: 'var(--text-light)', maxWidth: 320 }}>Halaman yang Anda cari tidak ada atau telah dipindahkan.</p>
      <Link href="/" className="btn btn-primary">Kembali ke Beranda →</Link>
    </div>
  );
}
