import { useRef, useState } from 'react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8013'

export default function SaranKategori({ judul, kategori, onPilih }) {
  const [sinopsis, setSinopsis] = useState('')
  const [menunggu, setMenunggu] = useState(false)
  const [saran, setSaran] = useState('')
  const [pesan, setPesan] = useState('')
  const [galat, setGalat] = useState('')
  const permintaan = useRef(null)

  async function mintaSaran() {
    setPesan('')
    setGalat('')
    setSaran('')
    if (!judul.trim() || sinopsis.trim().length < 10) {
      setGalat('Isi judul dan sinopsis minimal 10 karakter.')
      return
    }
    const kontrol = new AbortController()
    permintaan.current = kontrol
    setMenunggu(true)
    try {
      const respons = await fetch(`${API}/saran-kategori`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul: judul.trim(), sinopsis: sinopsis.trim() }),
        signal: kontrol.signal,
      })
      if (!respons.ok) throw new Error('Saran kategori gagal. Kamu masih bisa memilih kategori sendiri.')
      const data = await respons.json()
      if (data.kategori_id === null) setPesan('AI belum yakin. Silakan pilih kategori sendiri.')
      else setSaran(String(data.kategori_id))
    } catch (error) {
      if (kontrol.signal.aborted) setPesan('Permintaan dibatalkan.')
      else setGalat(error instanceof TypeError ? 'Server tidak bisa dihubungi.' : error.message)
    } finally {
      permintaan.current = null
      setMenunggu(false)
    }
  }

  return (
    <fieldset className="saran-kategori">
      <legend>Saran kategori AI</legend>
      <label htmlFor="sinopsis-ai">Sinopsis singkat</label>
      <textarea id="sinopsis-ai" rows={3} maxLength={2000} value={sinopsis} onChange={(e) => setSinopsis(e.target.value)} />
      <button type="button" onClick={mintaSaran} disabled={menunggu}>Minta saran</button>{' '}
      {menunggu && <button type="button" onClick={() => permintaan.current?.abort()}>Batal</button>}
      {menunggu && <p role="status">AI sedang mencari kategori…</p>}
      {pesan && <p role="status">{pesan}</p>}
      {galat && <p role="alert">{galat}</p>}
      {saran && (
        <div>
          <label htmlFor="saran-ai">Dibuat AI · saran bisa diubah</label>
          <select id="saran-ai" value={saran} onChange={(e) => setSaran(e.target.value)}>
            {kategori.map(({ id, nama }) => <option key={id} value={id}>{nama}</option>)}
          </select>
          <button type="button" onClick={() => onPilih(saran)}>Pakai kategori ini</button>
        </div>
      )}
    </fieldset>
  )
}
