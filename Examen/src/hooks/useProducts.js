import { useEffect, useReducer } from 'react'
import * as api from '../api'

const initialState = { items: [], loading: false, error: null }

function reducer(state, action) {
  switch (action.type) {
    case 'loading': return { ...state, loading: true, error: null }
    case 'set': return { ...state, loading: false, items: action.payload }
    case 'error': return { ...state, loading: false, error: action.payload }
    case 'add': return { ...state, items: [action.payload, ...state.items] }
    case 'update': return { ...state, items: state.items.map(i => i.id === action.payload.id ? action.payload : i) }
    case 'delete': return { ...state, items: state.items.filter(i => i.id !== action.payload) }
    default: return state
  }
}

export function useProducts() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      dispatch({ type: 'loading' })
      try {
        const data = await api.fetchProducts()
        if (!mounted) return
        dispatch({ type: 'set', payload: data.products || [] })
      } catch (err) {
        if (!mounted) return
        dispatch({ type: 'error', payload: err.message })
      }
    })()
    return () => (mounted = false)
  }, [])

  const add = async (payload) => {
    const tempId = Date.now()
    const optimistic = { id: tempId, ...payload }
    dispatch({ type: 'add', payload: optimistic })
    try {
      const saved = await api.addProduct(payload)
      // if API returns id, replace, otherwise keep optimistic
      if (saved && saved.id) dispatch({ type: 'update', payload: { ...saved } })
    } catch (err) {
      // rollback
      dispatch({ type: 'delete', payload: tempId })
      throw err
    }
  }

  const update = async (id, payload) => {
    const original = state.items.find(i => i.id === id)
    dispatch({ type: 'update', payload: { ...original, ...payload } })
    try {
      const saved = await api.updateProduct(id, payload)
      dispatch({ type: 'update', payload: saved })
    } catch (err) {
      dispatch({ type: 'update', payload: original })
      throw err
    }
  }

  const remove = async (id) => {
    const snapshot = state.items
    dispatch({ type: 'delete', payload: id })
    try {
      await api.deleteProduct(id)
    } catch (err) {
      dispatch({ type: 'set', payload: snapshot })
      throw err
    }
  }

  return { state, add, update, remove }
}
