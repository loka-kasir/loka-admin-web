import { Component, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { isChunkLoadError, reloadForStaleChunk } from '../../lib/staleChunk'

/** Menahan galat di satu bagian supaya panel tidak berubah jadi layar putih. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, { error: unknown; reloading: boolean }> {
  state = { error: null as unknown, reloading: false }

  static getDerivedStateFromError(error: unknown) {
    return { error: error ?? new Error('Galat tidak dikenal') }
  }

  componentDidCatch(error: unknown) {
    if (isChunkLoadError(error) && reloadForStaleChunk()) this.setState({ reloading: true })
  }

  render() {
    if (!this.state.error) return this.props.children
    if (this.state.reloading) return <p role="status" className="p-6 text-sm text-slate-500">Memuat versi terbaru…</p>
    const stale = isChunkLoadError(this.state.error)
    return (
      <div role="alert" className="mx-auto my-10 max-w-md card p-6 text-center">
        <AlertTriangle size={28} className="mx-auto text-amber-700" aria-hidden />
        <h1 className="mt-3 text-base font-semibold text-slate-900">Halaman ini gagal ditampilkan</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          {stale
            ? 'Berkas halaman tidak bisa dimuat. Periksa koneksi internet, lalu muat ulang.'
            : 'Terjadi galat di halaman ini. Muat ulang, atau buka menu lain.'}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 h-10 px-4 rounded-lg bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Muat ulang
        </button>
      </div>
    )
  }
}
