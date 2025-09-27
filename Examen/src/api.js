const BASE = 'https://dummyjson.com'

async function handleRes(res) {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return res.json()
}

export async function fetchProducts({ limit, skip } = {}) {
  const q = []
  if (limit != null) q.push(`limit=${limit}`)
  if (skip != null) q.push(`skip=${skip}`)
  const url = `${BASE}/products${q.length ? '?' + q.join('&') : ''}`
  const res = await fetch(url)
  return handleRes(res)
}

export async function addProduct(payload) {
  const res = await fetch(`${BASE}/products/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return handleRes(res)
}

export async function updateProduct(id, payload) {
  const res = await fetch(`${BASE}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return handleRes(res)
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`, {
    method: 'DELETE',
  })
  return handleRes(res)
}
