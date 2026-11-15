
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductDetail } from '../api/aggregate'
import { addToCart } from '../api/cartApi'
import AsyncView from '../components/AsyncView'
import ReviewForm from '../components/ReviewForm'
import StarRating from '../components/StarRating'
import { useAsync } from '../hooks/useAsync'
import { describeError, formatRupiah } from '../utils/format'

export default function ProductDetailPage({ userId }) {
  const { id } = useParams()

  const { loading, data, error, reload } = useAsync(
    () => getProductDetail(id),
    [id]
  )

  const [quantity, setQuantity] = useState('1')
  const [cartMessage, setCartMessage] = useState(null)

  async function handleAddToCart() {
    const amount = Math.max(1, Number(quantity) || 1)

    try {
      await addToCart(userId, Number(id), amount)
      setCartMessage({
        type: 'success',
        text: 'Produk berhasil ditambahkan ke keranjang!'
      })
    } catch (err) {
      setCartMessage({
        type: 'error',
        text: describeError(err)
      })
    }
  }

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        ← Kembali ke daftar produk
      </Link>

      <AsyncView loading={loading} error={error} onRetry={reload}>
        {data && (
          <>
            <div className="detail-layout">
              <div className="detail-image">
                <div className="detail-badge">PRODUCT DETAIL</div>
                <div className="detail-placeholder">🎧</div>
                <p className="image-caption">
                  Temukan produk favoritmu
                </p>
              </div>

              <div className="detail-info">
                <span className="section-tag">PRODUK PILIHAN</span>

                <h1>{data.product.name}</h1>

                <div className="detail-rating">
                  {data.reviews && (
                    <StarRating
                      average={data.reviews.summary.average_rating}
                      total={data.reviews.summary.total_reviews}
                    />
                  )}
                </div>

                <p className="detail-description">
                  {data.product.description}
                </p>

                <div className="detail-price-box">
                  <span>Harga produk</span>
                  <strong>
                    {formatRupiah(data.product.price)}
                  </strong>
                </div>

                <div className="detail-stock">
                  <span>📦 Ketersediaan stok</span>
                  <strong>{data.product.stock} unit</strong>
                </div>

                <div className="detail-buy">
                  <label htmlFor="product-quantity">
                    Jumlah produk
                  </label>

                  <div className="detail-actions">
                    <input
                      id="product-quantity"
                      type="number"
                      min="1"
                      value={quantity}
                      aria-label="Jumlah"
                      onChange={(e) => setQuantity(e.target.value)}
                    />

                    <button
                      type="button"
                      onClick={handleAddToCart}
                    >
                      🛒 Masukkan ke Keranjang
                    </button>
                  </div>
                </div>

                {cartMessage && (
                  <div className={`alert alert-${cartMessage.type}`}>
                    {cartMessage.text}
                  </div>
                )}

                <div className="detail-benefits">
                  <div>
                    <span>✨</span>
                    <p>Produk pilihan</p>
                  </div>
                  <div>
                    <span>🚀</span>
                    <p>Belanja mudah</p>
                  </div>
                  <div>
                    <span>💜</span>
                    <p>Nyaman digunakan</p>
                  </div>
                </div>
              </div>
            </div>

            <section className="detail-reviews">
              <div className="review-heading">
                <div>
                  <span className="section-tag">CUSTOMER FEEDBACK</span>
                  <h2>Review Pelanggan</h2>
                  <p>
                    Lihat pengalaman pengguna lain terhadap produk ini.
                  </p>
                </div>
              </div>

              {data.reviews ? (
                <ul className="reviews">
                  {data.reviews.reviews.map((review) => (
                    <li key={review.id}>
                      <StarRating
                        average={review.rating}
                        total={1}
                        compact
                      />

                      <p>
                        {review.comment || (
                          <em className="muted">Tanpa komentar</em>
                        )}
                      </p>

                      <small className="muted">
                        User {review.user_id},{' '}
                        {new Date(review.created_at).toLocaleDateString(
                          'id-ID'
                        )}
                      </small>
                    </li>
                  ))}

                  {data.reviews.reviews.length === 0 && (
                    <li className="muted">
                      Belum ada review. Jadilah yang pertama memberikan review!
                    </li>
                  )}
                </ul>
              ) : (
                <p className="alert alert-error">
                  Review tidak dapat dimuat saat ini.
                </p>
              )}

              <div className="review-form-wrapper">
                <h3>Bagikan Pengalamanmu</h3>
                <p>Berikan penilaian dan komentar untuk produk ini.</p>

                <ReviewForm
                  productId={Number(id)}
                  userId={userId}
                  onCreated={reload}
                />
              </div>
            </section>
          </>
        )}
      </AsyncView>
    </main>
  )
}