import styles from "./kartu.module.css";

export default function KartuMatkul({ kode, nama, sks, children }) {
  return (
    <article className={styles.kartu}>
      <strong>{nama}</strong>
      <div>{kode} · {sks} SKS</div>
      {children}
    </article>
  );
}
