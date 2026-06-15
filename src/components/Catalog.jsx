import { useState } from 'react'
import { ShoppingBag, Heart, Check } from 'lucide-react'
import { useCart } from '../context/CartContext'
import './Catalog.css'

const categories = ['Todos', 'Masculino', 'Feminino', 'Infantil', 'Esportivo', 'Solar']

const products = [
  { id: 1, name: 'Urban Black', brand: 'Ray-Style', price: 389, oldPrice: 520, category: 'Masculino', tag: 'Mais vendido', color: '#1A1A2E', shape: 'retangular' },
  { id: 2, name: 'Rose Gold', brand: 'Vogue', price: 450, category: 'Feminino', tag: 'Novo', color: '#C9A89A', shape: 'gatinho' },
  { id: 3, name: 'Kids Fun', brand: 'Junior', price: 220, oldPrice: 290, category: 'Infantil', tag: 'Oferta', color: '#4ECDC4', shape: 'redondo' },
  { id: 4, name: 'Sport Pro', brand: 'Oakley-Like', price: 560, category: 'Esportivo', tag: null, color: '#FF6B35', shape: 'esportivo' },
  { id: 5, name: 'Sunset', brand: 'Chilli Beans', price: 320, category: 'Solar', tag: 'Novo', color: '#FFE66D', shape: 'oversized' },
  { id: 6, name: 'Classic Wire', brand: 'Mr. Ted', price: 280, oldPrice: 350, category: 'Masculino', tag: 'Oferta', color: '#888', shape: 'redondo' },
  { id: 7, name: 'Butterfly', brand: 'Silhouette', price: 620, category: 'Feminino', tag: 'Premium', color: '#A855F7', shape: 'borboleta' },
  { id: 8, name: 'Mini Round', brand: 'Junior', price: 190, category: 'Infantil', tag: null, color: '#FF6B35', shape: 'redondo' },
]

function GlassesShape({ shape, color }) {
  const frameStyle = {
    border: `4px solid ${color}`,
    background: `${color}15`,
    transition: 'all 0.3s',
  }

  if (shape === 'retangular') {
    return (
      <div className="glasses-svg">
        <div className="g-frame" style={{ ...frameStyle, width: 64, height: 42, borderRadius: 8 }} />
        <div className="g-bridge" style={{ background: color }} />
        <div className="g-frame" style={{ ...frameStyle, width: 64, height: 42, borderRadius: 8 }} />
      </div>
    )
  }
  if (shape === 'redondo') {
    return (
      <div className="glasses-svg">
        <div className="g-frame" style={{ ...frameStyle, width: 52, height: 52, borderRadius: '50%' }} />
        <div className="g-bridge" style={{ background: color }} />
        <div className="g-frame" style={{ ...frameStyle, width: 52, height: 52, borderRadius: '50%' }} />
      </div>
    )
  }
  if (shape === 'gatinho') {
    return (
      <div className="glasses-svg">
        <div className="g-frame" style={{ ...frameStyle, width: 60, height: 44, borderRadius: '40% 60% 40% 40%' }} />
        <div className="g-bridge" style={{ background: color }} />
        <div className="g-frame" style={{ ...frameStyle, width: 60, height: 44, borderRadius: '60% 40% 40% 40%', transform: 'scaleX(-1)' }} />
      </div>
    )
  }
  if (shape === 'oversized') {
    return (
      <div className="glasses-svg">
        <div className="g-frame" style={{ ...frameStyle, width: 74, height: 50, borderRadius: 12 }} />
        <div className="g-bridge" style={{ background: color }} />
        <div className="g-frame" style={{ ...frameStyle, width: 74, height: 50, borderRadius: 12 }} />
      </div>
    )
  }
  return (
    <div className="glasses-svg">
      <div className="g-frame" style={{ ...frameStyle, width: 58, height: 44, borderRadius: 10 }} />
      <div className="g-bridge" style={{ background: color }} />
      <div className="g-frame" style={{ ...frameStyle, width: 58, height: 44, borderRadius: 10 }} />
    </div>
  )
}

export default function Catalog() {
  const [active, setActive] = useState('Todos')
  const [liked, setLiked] = useState(new Set())
  const { addItem, items: cartItems } = useCart()
  const inCart = (id) => cartItems.some((p) => p.id === id)

  const filtered = active === 'Todos' ? products : products.filter(p => p.category === active)

  const toggleLike = (id) => {
    setLiked(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <section id="catalog" className="catalog">
      <div className="container">
        <div className="catalog-header">
          <div className="section-badge">Catálogo</div>
          <h2 className="section-title">
            Encontre o óculos<br />
            <span className="gradient-text">perfeito para você</span>
          </h2>
          <p className="section-subtitle">
            Explore nossa coleção com armações para todos os gostos, estilos e formatos de rosto.
          </p>
        </div>

        <div className="catalog-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="catalog-grid">
          {filtered.map(product => (
            <div className="product-card" key={product.id}>
              {product.tag && (
                <span className={`product-tag tag-${product.tag.toLowerCase().replace(' ', '-')}`}>
                  {product.tag}
                </span>
              )}

              <button
                className={`like-btn ${liked.has(product.id) ? 'liked' : ''}`}
                onClick={() => toggleLike(product.id)}
              >
                <Heart size={16} fill={liked.has(product.id) ? '#FF6B35' : 'none'} />
              </button>

              <div className="product-img">
                <GlassesShape shape={product.shape} color={product.color} />
              </div>

              <div className="product-info">
                <span className="product-brand">{product.brand}</span>
                <h3>{product.name}</h3>
                <div className="product-price">
                  <span className="price-current">R$ {product.price}</span>
                  {product.oldPrice && (
                    <span className="price-old">R$ {product.oldPrice}</span>
                  )}
                </div>
                <button
                  className={`btn-primary product-btn ${inCart(product.id) ? 'in-cart' : ''}`}
                  onClick={() => addItem(product)}
                >
                  {inCart(product.id) ? <Check size={15} /> : <ShoppingBag size={15} />}
                  {inCart(product.id) ? 'Adicionado' : 'Selecionar'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
