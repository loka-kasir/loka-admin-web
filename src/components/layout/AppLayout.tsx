import { useEffect, useRef, useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar, { BrandMark } from './Sidebar'
import { useAuthStore } from '../../store/authStore'
import { useMediaQuery } from '../../hooks/useMediaQuery'

export default function AppLayout() {
  const token = useAuthStore((s) => s.activeToken())
  const desktop = useMediaQuery('(min-width: 1024px)')
  const [menuRequested, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  // Di desktop sidebar selalu tampil, jadi laci HP tidak pernah "terbuka".
  const menuOpen = menuRequested && !desktop

  useEffect(() => {
    if (!menuOpen) return
    const opener = menuButton.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      // Dialog di atas laci (konfirmasi keluar) menutup dirinya sendiri dulu.
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      opener?.focus()
    }
  }, [menuOpen])

  if (!token) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-slate-50">
      <a href="#konten" inert={menuOpen} className="skip-link">Langsung ke konten</a>
      <header inert={menuOpen} className="lg:hidden fixed inset-x-0 top-0 z-30 h-16 bg-white/90 backdrop-blur border-b border-slate-200 flex items-center justify-between px-4">
        <BrandMark />
        <button
          ref={menuButton}
          type="button"
          onClick={() => setMenuOpen(true)}
          className="w-11 h-11 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Buka menu navigasi"
          aria-expanded={menuOpen}
        >
          <Menu size={22} aria-hidden />
        </button>
      </header>

      {menuOpen && (
        <button
          type="button"
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/50 dark:bg-black/60 backdrop-blur-[1px]"
          onClick={() => setMenuOpen(false)}
          tabIndex={-1}
          aria-hidden
        />
      )}

      <Sidebar open={menuOpen} hidden={!desktop && !menuOpen} onClose={() => setMenuOpen(false)} />
      <main id="konten" tabIndex={-1} inert={menuOpen} className="outline-none min-w-0 min-h-screen pt-20 px-4 pb-6 sm:px-6 lg:ml-64 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}
