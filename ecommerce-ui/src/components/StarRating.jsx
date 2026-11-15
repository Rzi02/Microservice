
// Menampilkan rata-rata rating dalam bentuk bintang.

export default function StarRating({ average, total, compact = false }) {
  if (!total) {
    return <span className="muted">Belum ada ulasan</span>;
  }

  const rounded = Math.round(average);

  return (
    <span className="rating">
      <span aria-label={`${average} dari 5 bintang`}>
        {'★'.repeat(rounded)}
        {'☆'.repeat(5 - rounded)}
      </span>

      {!compact && (
        <span className="muted">
          {' '}
          {Number(average).toFixed(1)} ({total} ulasan)
        </span>
      )}
    </span>
  );
}