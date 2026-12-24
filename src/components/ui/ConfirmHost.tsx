import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Modal from './Modal'
import { useConfirmStore } from '../../lib/confirm'

/** Satu-satunya tempat `confirmDialog()` digambar. */
export default function ConfirmHost() {
  const { request, settle } = useConfirmStore()
  const { pathname } = useLocation()

  // Pindah halaman berarti pertanyaannya sudah tidak berlaku.
  useEffect(() => () => settle(false), [pathname, settle])

  if (!request) return null
  return (
    <Modal title={request.title} open onClose={() => settle(false)} role="alertdialog">
      {request.body && <p className="mb-5 text-sm text-slate-600">{request.body}</p>}
      <Actions confirmLabel={request.confirmLabel} danger={request.danger} settle={settle} />
    </Modal>
  )
}

function Actions({ confirmLabel, danger, settle }: { confirmLabel: string; danger?: boolean; settle: (answer: boolean) => void }) {
  const cancelRef = useRef<HTMLButtonElement>(null)
  const confirmRef = useRef<HTMLButtonElement>(null)

  // Tindakan berbahaya dimulai dari tombol batal, jadi Enter yang terlanjur
  // ditekan tidak langsung menghapus sesuatu. `autoFocus` tidak cukup: dialog
  // bawaan memindahkan fokus ke tombol tutup saat dibuka.
  useEffect(() => {
    (danger ? cancelRef : confirmRef).current?.focus()
  }, [danger])

  return (
    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      <button type="button" ref={cancelRef} onClick={() => settle(false)}
        className="min-h-11 rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50">
        Batal
      </button>
      <button type="button" ref={confirmRef} onClick={() => settle(true)}
        className={`min-h-11 rounded-lg px-4 text-sm font-semibold text-white ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
        {confirmLabel}
      </button>
    </div>
  )
}
