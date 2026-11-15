
import { getProductsWithRating } from '../api/aggregate'
import AsyncView from '../components/AsyncView'
import ProductCard from '../components/ProductCard'
import { useAsync } from '../hooks/useAsync'

export default function ProductListPage() {
  const { loading, data, error, reload } = useAsync(getProductsWithRating)

  return (
    <main className="product-list-page">
      <section className="catalog-hero">
        <div className="catalog-hero-content">
          <span className="hero-tag">WELCOME TO OUR STORE</span>

          <h1>
            Temukan Produk
            <br />
            <span>Favoritmu!</span>
          </h1>

          <p>
            Jelajahi berbagai pilihan produk menarik dengan
            pengalaman belanja yang mudah dan menyenangkan.
          </p>

          <a href="#product-catalog" className="catalog-button">
            Jelajahi Produk <span>→</span>
          </a>
        </div>

        <div className="catalog-hero-art">
          <div className="hero-circle">
            🎧
          </div>

          <span className="hero-decoration decoration-one">🎮</span>
          <span className="hero-decoration decoration-two">⌨️</span>
          <span className="hero-decoration decoration-three">✨</span>
          <span className="hero-decoration decoration-four">💜</span>
        </div>
      </section>

      <section className="catalog-section" id="product-catalog">
        <div className="catalog-heading">
          <div>
            <span className="section-tag">OUR COLLECTION</span>
            <h2>Jelajahi Produk</h2>
            <p>
              Pilih produk terbaik yang sesuai dengan kebutuhanmu.
            </p>
          </div>
        </div>

        <AsyncView
          loading={loading}
          error={error}
          onRetry={reload}
        >
          {data && data.length > 0 && (
            <div className="grid">
              {data.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          )}

          {data && data.length === 0 && (
            <div className="catalog-empty">
              <span>🛍️</span>
              <h3>Belum Ada Produk</h3>
              <p>Produk belum tersedia saat ini. Silakan kunjungi lagi nanti.</p>
            </div>
          )}
        </AsyncView>
      </section>
    </main>
  )
}