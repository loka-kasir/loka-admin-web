import { create } from 'zustand'

interface ConfirmOptions {
  /** Tulisan tombol setuju: sebut tindakannya ("Hapus"), bukan "OK". */
  confirmLabel: string
  /** Tindakan yang menghapus atau memutus sesuatu: tombolnya merah. */
  danger?: boolean
}

interface ConfirmState {
  request: (ConfirmOptions & { title: string; body?: string }) | null
  settle: (answer: boolean) => void
}

let resolvePending: ((answer: boolean) => void) | null = null

export const useConfirmStore = create<ConfirmState>((set) => ({
  request: null,
  settle: (answer) => {
    const resolve = resolvePending
    resolvePending = null
    set({ request: null })
    resolve?.(answer)
  },
}))

/** Pertanyaannya menjadi judul, penjelasan sesudahnya menjadi isi. */
export function splitQuestion(message: string): { title: string; body?: string } {
  const at = message.indexOf('? ')
  return at < 0 ? { title: message } : { title: message.slice(0, at + 1), body: message.slice(at + 2).trim() }
}

/** Pengganti `window.confirm`: dialog bergaya panel. Ditampilkan oleh ConfirmHost. */
export function confirmDialog(message: string, options: ConfirmOptions): Promise<boolean> {
  useConfirmStore.getState().settle(false)
  return new Promise((resolve) => {
    resolvePending = resolve
    useConfirmStore.setState({ request: { ...splitQuestion(message), ...options } })
  })
}
