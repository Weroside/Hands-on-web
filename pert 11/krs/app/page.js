"use client";

import { useEffect, useState } from "react";

export default function Beranda() {
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/")
      .then((respons) => respons.json())
      .then((data) => setPesan(data.pesan))
      .catch((error) => {
        console.error(error);
        setPesan("Gagal menghubungi server API.");
      });
  }, []);

  return (
    <main>
      <h1>KRS</h1>
      <p>{pesan}</p>
    </main>
  );
}
