export default function ErrorPage({ status }: { status: number }) {
  const message = status === 404 ? 'Page not found.' : 'Something went wrong.';
  return (
    <main style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', margin: 0 }}>{status}</h1>
        <p>{message}</p>
        <a href="/">Go home</a>
      </div>
    </main>
  );
}
