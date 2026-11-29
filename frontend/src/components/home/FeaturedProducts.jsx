import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SafeImage from '../common/SafeImage'

export default function FeaturedProducts({ products, language, title, viewDetails }) {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">{language === 'en' ? 'Selected Catalogue' : 'निवडक कॅटलॉग'}</div>
        <h2 className="section-title">{title}</h2>
        <div className="product-grid">
          {products.slice(0, 6).map(product => (
            <article className="product-card" key={product.id}>
              {product.image && <SafeImage src={product.image} alt={product[language].name} />}
              <div className="product-card-body">
                <h3>{product[language].name}</h3>
                <Link className="card-link" to="/products">{viewDetails}<ArrowRight size={15} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
