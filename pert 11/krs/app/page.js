"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

const API = "http://localhost:8000/matkul";
const FORM_KOSONG = { kode: "", nama: "", sks: "" };
const KOLOM = { kode: "Kode", nama: "Nama", sks: "SKS" };

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [pilihan, setPilihan] = useState([]);
  const [form, setForm] = useState(FORM_KOSONG);
  const [kesalahan, setKesalahan] = useState({});
  const [pesan, setPesan] = useState("");
  const [gagal, setGagal] = useState("");
  const [memuat, setMemuat] = useState(true);
  const [menyimpan, setMenyimpan] = useState(false);
  const total = pilihan.reduce((jumlah, item) => jumlah + item.sks, 0);

  useEffect(() => {
    fetch(API)
      .then((respons) => {
        if (!respons.ok) throw new Error("Gagal memuat mata kuliah");
        return respons.json();
      })
      .then(setMatkul)
      .catch((error) => {
        console.error(error);
        setGagal("Gagal memuat mata kuliah. Periksa server API.");
      })
      .finally(() => setMemuat(false));
  }, []);

  async function tambahMatkul(event) {
    event.preventDefault();
    setKesalahan({});
    setPesan("");
    setGagal("");
    setMenyimpan(true);

    try {
      const respons = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await respons.json();

      if (respons.status === 422) {
        const { loc, msg } = data.detail[0];
        const kolom = loc[1];
        if (loc[0] === "body" && Object.hasOwn(KOLOM, kolom)) {
          setKesalahan({ [kolom]: msg });
        } else {
          setGagal(msg);
        }
      } else if (respons.status === 201) {
        setMatkul((daftar) => [...daftar, data]);
        setForm(FORM_KOSONG);
        setPesan("Mata kuliah berhasil ditambahkan.");
      } else {
        setGagal(data.detail || "Gagal menambahkan mata kuliah.");
      }
    } catch (error) {
      console.error(error);
      setGagal("Gagal menghubungi server API.");
    } finally {
      setMenyimpan(false);
    }
  }

  return (
    <main>
      <h1>KRS</h1>
      <p>Total SKS diambil {total} dari 28</p>
      {memuat && <p>Memuat mata kuliah…</p>}
      {matkul.map((item) => {
        const diambil = pilihan.some(({ kode }) => kode === item.kode);
        return (
          <KartuMatkul key={item.id} {...item}>
            <button
              type="button"
              disabled={!diambil && total + item.sks > 28}
              onClick={() => setPilihan(diambil
                ? pilihan.filter(({ kode }) => kode !== item.kode)
                : [...pilihan, item])}
            >
              {diambil ? "Batalkan" : "Ambil"}
            </button>
          </KartuMatkul>
        );
      })}
      <h2>Tambah mata kuliah</h2>
      <form onSubmit={tambahMatkul}>
        {Object.entries(KOLOM).map(([kolom, label]) => (
          <div className="kolom-form" key={kolom}>
            <label htmlFor={kolom}>{label}</label>
            <input
              id={kolom}
              name={kolom}
              value={form[kolom]}
              onChange={(event) => setForm({ ...form, [kolom]: event.target.value })}
              aria-invalid={Boolean(kesalahan[kolom])}
              aria-describedby={kesalahan[kolom] ? `pesan-${kolom}` : undefined}
            />
            {kesalahan[kolom] && (
              <small id={`pesan-${kolom}`} role="alert">{kesalahan[kolom]}</small>
            )}
          </div>
        ))}
        <button disabled={memuat || menyimpan} type="submit">Simpan</button>
      </form>
      {gagal && <p role="alert">{gagal}</p>}
      {pesan && <p role="status">{pesan}</p>}
    </main>
  );
}
