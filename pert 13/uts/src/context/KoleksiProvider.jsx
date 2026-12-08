import { useEffect, useState } from 'react'
import { KoleksiContext } from './koleksiContext.js'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8013'

async function minta(path, method = 'GET', data) {
  const opsi = { method }
  if (data) {
    opsi.headers = { 'Content-Type': 'application/json' }
    opsi.body = JSON.stringify(data)
  }
  const respons = await fetch(`${API}${path}`, opsi)
  if (!respons.ok) {
    const galat = await respons.json()
    const detail = Array.isArray(galat.detail) ? galat.detail[0]?.msg : galat.detail
    throw new Error(detail || `Permintaan gagal (HTTP ${respons.status}).`)
  }
  if (respons.status !== 204) return respons.json()
}

export function KoleksiProvider({ children }) {
  const [items, setItems] = useState([])
  const [kategori, setKategori] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let aktif = true
    Promise.all([minta('/item'), minta('/kategori')])
      .then(([data, pilihan]) => {
        if (!aktif) return
        setItems(data)
        setKategori(pilihan)
      })
      .catch((err) => { if (aktif) setError(err.message) })
      .finally(() => { if (aktif) setLoading(false) })
    return () => { aktif = false }
  }, [])

  async function tambah(data) {
    const baru = await minta('/item', 'POST', data)
    setItems((lama) => [...lama, baru])
  }

  async function ubah(id, data) {
    const baru = await minta(`/item/${id}`, 'PUT', data)
    setItems((lama) => lama.map((item) => item.id === id ? baru : item))
  }

  async function hapus(id) {
    await minta(`/item/${id}`, 'DELETE')
    setItems((lama) => lama.filter((item) => item.id !== id))
  }

  return (
    <KoleksiContext.Provider value={{ items, kategori, loading, error, tambah, ubah, hapus }}>
      {children}
    </KoleksiContext.Provider>
  )
}
