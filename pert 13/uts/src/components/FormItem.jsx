import { useState } from 'react'
import SaranKategori from './SaranKategori.jsx'

const AWAL = { judul: '', sutradara: '', tahunRilis: '2026', rating: '0' }

export default function FormItem({ onSimpan, kategori, item }) {
  const [form, setForm] = useState(() => ({
    ...AWAL, ...item, kategori_id: item?.kategori_id ?? kategori[0]?.id ?? '',
  }))
  const [galat, setGalat] = useState('')
  const [menyimpan, setMenyimpan] = useState(false)
  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const simpan = async (e) => {
    e.preventDefault()
    if (!form.judul.trim()) {
      setGalat('Judul wajib diisi.')
      return
    }
    const tahunRilis = form.tahunRilis === '' ? 2026 : Number(form.tahunRilis)
    const rating = form.rating === '' ? 0 : Number(form.rating)
    if (!Number.isInteger(tahunRilis) || tahunRilis < 1888 || tahunRilis > 2100) {
      setGalat('Tahun rilis harus berupa angka antara 1888 dan 2100.')
      return
    }
    if (!Number.isFinite(rating) || rating < 0 || rating > 10) {
      setGalat('Rating harus berada di antara 0 dan 10.')
      return
    }
    if (!form.kategori_id) {
      setGalat('Pilih kategori terlebih dahulu.')
      return
    }
    setGalat('')
    setMenyimpan(true)
    try {
      await onSimpan({
        judul: form.judul.trim(), kategori_id: Number(form.kategori_id),
        sutradara: form.sutradara.trim() || 'Belum dicatat', tahunRilis, rating,
      })
    } catch (error) {
      setGalat(error.message)
    } finally {
      setMenyimpan(false)
    }
  }
  return (
    <form className="formulir" onSubmit={simpan} noValidate>
      <label htmlFor="judul">Judul</label>
      <input id="judul" name="judul" value={form.judul} onChange={ubah} />
      <SaranKategori judul={form.judul} kategori={kategori} onPilih={(id) => setForm((lama) => ({ ...lama, kategori_id: id }))} />
      {galat && <p role="alert">{galat}</p>}
      <label htmlFor="kategori">Kategori</label>
      <select id="kategori" name="kategori_id" value={form.kategori_id} onChange={ubah}>
        {kategori.map(({ id, nama }) => <option key={id} value={id}>{nama}</option>)}
      </select>
      <label htmlFor="sutradara">Sutradara</label>
      <input id="sutradara" name="sutradara" value={form.sutradara} onChange={ubah} />
      <label htmlFor="tahunRilis">Tahun Rilis</label>
      <input id="tahunRilis" name="tahunRilis" type="number" value={form.tahunRilis} onChange={ubah} />
      <label htmlFor="rating">Rating</label>
      <input id="rating" name="rating" type="number" step="0.1" value={form.rating} onChange={ubah} />
      <button type="submit" disabled={menyimpan}>Simpan</button>
    </form>
  )
}
