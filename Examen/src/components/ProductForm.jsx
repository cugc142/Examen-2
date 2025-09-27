import React, { useState } from 'react'

export default function ProductForm({ onSubmit, submitting = false, initial = { title: '', price: '' } }) {
  const [form, setForm] = useState(initial)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function submit(e) {
    e.preventDefault()
    if (!form.title || !form.title.trim()) return alert('Title requerido')
    const price = Number(form.price)
    if (!price) return alert('Price debe ser distinto de 0')
    onSubmit({ title: form.title.trim(), price })
  }

  return (
    <form onSubmit={submit} className="space-y-3 mt-3">
      <div>
        <label className="block">Title</label>
        <input name="title" value={form.title} onChange={handleChange} required className="border p-2 rounded w-full" />
      </div>
      <div>
        <label className="block">Price</label>
        <input name="price" value={form.price} onChange={handleChange} type="number" required className="border p-2 rounded w-full" />
      </div>
      <div>
        <button type="submit" disabled={submitting} className="px-4 py-2 bg-blue-600 text-white rounded">{submitting ? 'Guardando...' : 'Guardar'}</button>
      </div>
    </form>
  )
}
