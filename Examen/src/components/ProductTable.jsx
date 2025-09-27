import React from 'react'

export default function ProductTable({ items = [], onDelete }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          <th className="border px-2 py-1">ID</th>
          <th className="border px-2 py-1">Title</th>
          <th className="border px-2 py-1">Price</th>
          <th className="border px-2 py-1">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {items.map(it => (
          <tr key={it.id}>
            <td className="border px-2 py-1">{it.id}</td>
            <td className="border px-2 py-1">{it.title}</td>
            <td className="border px-2 py-1">{it.price}</td>
            <td className="border px-2 py-1">
              <button className="px-2 py-1 border rounded mr-2">Editar</button>
              <button className="px-2 py-1 border rounded text-red-600" onClick={() => onDelete(it.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
