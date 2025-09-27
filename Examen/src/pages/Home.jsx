import React, { useMemo, useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductTable from '../components/ProductTable'
import Modal from '../components/Modal'

export default function Home() {
  const { state, remove } = useProducts()
  const { items, loading, error } = state
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 10
  const [toDelete, setToDelete] = useState(null)

  const filtered = useMemo(() => {
    if (!q) return items
    return items.filter(p => (p.title || '').toLowerCase().includes(q.toLowerCase()))
  }, [items, q])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage)

  async function confirmDelete(id) {
    try {
      await remove(id)
      setToDelete(null)
    } catch (err) {
      alert('Error al eliminar: ' + err.message)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4">
        <input value={q} onChange={e => { setQ(e.target.value); setPage(1) }} placeholder="Buscar por título" className="border p-2 rounded flex-1" />
      </div>

      <section className="mt-4">
        {loading && <div>Loading...</div>}
        {error && <div className="text-red-600">{error}</div>}
        <ProductTable items={pageItems} onDelete={(id)=>setToDelete(id)} />
        <div className="flex gap-2 items-center mt-4">
          <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="px-3 py-1 border rounded">Prev</button>
          <div>Pagina {page} / {totalPages}</div>
          <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="px-3 py-1 border rounded">Next</button>
        </div>
      </section>

      {toDelete && (
        <Modal onClose={()=>setToDelete(null)} title="Confirmar eliminación">
          <p>¿Seguro que desea eliminar el producto {toDelete}?</p>
          <div className="flex gap-2 mt-4">
            <button className="px-3 py-1 border rounded" onClick={()=>setToDelete(null)}>Cancelar</button>
            <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={()=>confirmDelete(toDelete)}>Eliminar</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
