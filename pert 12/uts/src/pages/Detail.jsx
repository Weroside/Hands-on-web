import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import FormItem from '../components/FormItem.jsx'
import './Tambah.css'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, kategori, loading, error, hapus, ubah } = useKoleksi()
  const [edit, setEdit] = useState(false)
  const [galat, setGalat] = useState('')
  const [menghapus, setMenghapus] = useState(false)
  const item = items.find((data) => String(data.id) === id)
  if (loading) return <p>Memuat data...</p>
  if (error) return <p role="alert">Gagal memuat: {error}</p>
  if (!item) return (
    <section><h1>Tontonan tidak ditemukan</h1><Link to="/koleksi">Kembali ke koleksi</Link></section>
  )
  const konfirmasiHapus = async () => {
    if (window.confirm(`Hapus "${item.judul}" dari koleksi?`)) {
      setGalat('')
      setMenghapus(true)
      try {
        await hapus(item.id)
        navigate('/koleksi')
      } catch (error) {
        setGalat(error.message)
      } finally {
        setMenghapus(false)
      }
    }
  }
  if (edit) return (
    <section>
      <h1>Ubah Tontonan</h1>
      <FormItem item={item} kategori={kategori} onSimpan={async (data) => {
        await ubah(item.id, data)
        setEdit(false)
      }} />
      <button type="button" onClick={() => setEdit(false)}>Batal</button>
    </section>
  )
  return (
    <section>
      <h1>{item.judul}</h1>
      <dl>
        <dt>ID</dt><dd>{item.id}</dd>
        <dt>Kategori</dt><dd>{item.kategori}</dd>
        <dt>Sutradara</dt><dd>{item.sutradara}</dd>
        <dt>Tahun Rilis</dt><dd>{item.tahunRilis}</dd>
        <dt>Rating</dt><dd>{item.rating}/10</dd>
      </dl>
      <div className="aksi">
        <button type="button" onClick={() => setEdit(true)}>Ubah</button>
        <button type="button" onClick={konfirmasiHapus} disabled={menghapus}>Hapus</button>
        <Link to="/koleksi">Kembali ke koleksi</Link>
      </div>
      {galat && <p role="alert">{galat}</p>}
    </section>
  )
}
