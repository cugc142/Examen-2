import React, { useEffect } from 'react'

export default function Modal({ children, onClose, title }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50" role="dialog" aria-modal="true">
      <div className="bg-white p-4 rounded shadow max-w-lg w-full">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onClose} aria-label="Cerrar">✕</button>
        </div>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  )
}
