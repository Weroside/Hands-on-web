export default function Layout({ children }) {
  return (
    <html lang="id">
      <body style={{ fontFamily: "system-ui", maxWidth: 720, margin: "32px auto", padding: 16 }}>
        {children}
      </body>
    </html>
  );
}
