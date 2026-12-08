INSERT INTO mahasiswa (nim, nama)
VALUES ('124140084', 'Richard Halim')
ON CONFLICT (nim) DO NOTHING;

INSERT INTO krs (mahasiswa_id, matkul_id, semester)
SELECT mahasiswa.id, matkul.id, 3
FROM mahasiswa
CROSS JOIN matkul
WHERE mahasiswa.nim = '124140084'
  AND matkul.kode IN ('IF25-22014', 'IF25-22017', 'IF25-21012')
ON CONFLICT DO NOTHING;

SELECT mahasiswa.nim, mahasiswa.nama AS mahasiswa,
       matkul.kode, matkul.nama AS mata_kuliah, matkul.sks
FROM krs
JOIN mahasiswa ON mahasiswa.id = krs.mahasiswa_id
JOIN matkul ON matkul.id = krs.matkul_id
WHERE krs.semester = 3
ORDER BY mahasiswa.nama, matkul.nama;

SELECT mahasiswa.nim, mahasiswa.nama, SUM(matkul.sks) AS total_sks
FROM mahasiswa
JOIN krs ON krs.mahasiswa_id = mahasiswa.id
JOIN matkul ON matkul.id = krs.matkul_id
GROUP BY mahasiswa.id, mahasiswa.nim, mahasiswa.nama
HAVING SUM(matkul.sks) > 6
ORDER BY total_sks DESC, mahasiswa.nama;
