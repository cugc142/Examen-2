import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import ProductForm from '../components/ProductForm'

export default function NewProduct() {
  const { add } = useProducts()
  const nav = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function onSubmit(values) {
    setError(null)
    try {
      setSubmitting(true)
      await add(values) // optimistic UI inside hook
      nav('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Nuevo producto</h2>
      {error && <div className="text-red-600">{error}</div>}
      <ProductForm onSubmit={onSubmit} submitting={submitting} />
    </div>
  )
}
