"use client";

import { useRef, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8013";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState(null);
  const [status, setStatus] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const permintaan = useRef(null);

  async function kirim(event) {
    event.preventDefault();
    const kontrol = new AbortController();
    permintaan.current = kontrol;
    setMemuat(true);
    setStatus("");
    setGalat("");
    setHasil(null);
    try {
      const respons = await fetch(`${API}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: kontrol.signal,
      });
      if (respons.status === 422) throw new Error("Teks harus berisi 50 sampai 4400 karakter.");
      if (respons.status === 502) throw new Error("Layanan AI gagal memberi ringkasan. Coba lagi.");
      if (!respons.ok) throw new Error("Ringkasan gagal diproses.");
      setHasil(await respons.json());
    } catch (error) {
      if (kontrol.signal.aborted) setStatus("Permintaan dibatalkan.");
      else setGalat(error instanceof TypeError ? "Tidak bisa terhubung ke server FastAPI." : error.message);
    } finally {
      permintaan.current = null;
      setMemuat(false);
    }
  }

  return (
    <main>
      <h1>Ringkas pengumuman</h1>
      <form onSubmit={kirim}>
        <label htmlFor="teks">Teks pengumuman</label>
        <textarea id="teks" rows={8} style={{ width: "100%" }} value={teks} onChange={(e) => setTeks(e.target.value)} />
        <button disabled={memuat}>Ringkas</button>{" "}
        {memuat && <button type="button" onClick={() => permintaan.current?.abort()}>Batal</button>}
      </form>
      {memuat && <p role="status">Sedang meringkas. Tunggu beberapa detik, hingga 30 detik.</p>}
      {status && <p role="status">{status}</p>}
      {galat && <p role="alert">{galat}</p>}
      {hasil && (
        <section>
          <h2>Dibuat AI</h2>
          <p>Kategori {hasil.kategori}</p>
          <label htmlFor="hasil">Poin ringkasan (bisa diedit)</label>
          <textarea id="hasil" rows={5} style={{ width: "100%" }} defaultValue={hasil.poin.join("\n")} />
        </section>
      )}
    </main>
  );
}
