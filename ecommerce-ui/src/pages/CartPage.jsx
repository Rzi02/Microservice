
import { useState } from 'react'
import { getCartDetail } from '../api/aggregate'
import {
  clearCart,
  removeCartItem,
  updateCartItem,
} from '../api/cartApi'
import AsyncView from '../components/AsyncView'
import { useAsync } from '../hooks/useAsync'
import { describeError, formatRupiah } from '../utils/format'

export default function CartPage({ userId }) {
  const { loading, data, error, reload } = useAsync(
    () => getCartDetail(userId),
    [userId]
  )

  const [actionError, setActionError] = useState(null)

  async function run(action) {
    setActionError(null)

    try {
      await action()
      reload()
    } catch (err) {
      setActionError(err)
    }
  }

  const items = data?.items || []

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <span className="section-tag">SHOPPING CART</span>
        <h1>Keranjang Belanja</h1>
        <p>Periksa kembali produk pilihanmu sebelum melanjutkan.</p>
      </div>

      {actionError && (
        <div className="alert alert-error">
          {describeError(actionError)}
        </div>
      )}

      <AsyncView loading={loading} error={error} onRetry={reload}>
        {data && items.length === 0 && (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Keranjangmu masih kosong</h2>
            <p>Yuk, temukan produk menarik dan tambahkan ke keranjang!</p>
            <a href="/products" className="cart-shop-button">
              Mulai Belanja
            </a>
          </div>
        )}

        {data && items.length > 0 && (
          <div className="cart-layout">
            <section className="cart-products">
              <div className="cart-section-title">
                <h2>Produk Pilihan</h2>
                <span>{items.length} produk</span>
              </div>

              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item-image">
                    <span>📦</span>
                  </div>

                  <div className="cart-item-info">
                    <h3>
                      {item.product
                        ? item.product.name
                        : 'Produk tidak tersedia'}
                    </h3>

                    <p className="cart-item-price">
                      {item.product
                        ? formatRupiah(item.product.price)
                        : '-'}
                    </p>

                    <div className="cart-quantity">
                      <button
                        type="button"
                        aria-label="Kurangi jumlah"
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          run(() =>
                            updateCartItem(item.id, item.quantity - 1)
                          )
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        aria-label="Tambah jumlah"
                        onClick={() =>
                          run(() =>
                            updateCartItem(item.id, item.quantity + 1)
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <strong className="cart-item-subtotal">
                      {item.product
                        ? formatRupiah(
                            Number(item.product.price) * item.quantity
                          )
                        : '-'}
                    </strong>

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() =>
                        run(() => removeCartItem(item.id))
                      }
                    >
                      Hapus
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Ringkasan Belanja</h2>

              <div className="summary-row">
                <span>Total produk</span>
                <span>{items.length} produk</span>
              </div>

              <div className="summary-row summary-total">
                <strong>Total harga</strong>
                <strong>{formatRupiah(data.totalPrice)}</strong>
              </div>

              <button
                type="button"
                className="clear-cart-button"
                onClick={() => run(() => clearCart(userId))}
              >
                Kosongkan Keranjang
              </button>

              <p className="summary-note">
                ✨ Terima kasih sudah berbelanja!
              </p>
            </aside>
          </div>
        )}
      </AsyncView>
    </main>
  )
}