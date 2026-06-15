import { useState } from 'react'
import { ShoppingBag, X, Trash2, MessageCircle } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { waOpen, WA_TEXTS } from '../utils/whatsapp'
import './CartDrawer.css'

export default function CartDrawer() {
  const { items, removeItem, clear } = useCart()
  const [open, setOpen] = useState(false)

  const handleWhatsApp = () => {
    if (items.length === 0) return
    waOpen(WA_TEXTS.cart(items))
    setOpen(false)
  }

  return (
    <>
      {/* Botão flutuante */}
      <button className="cart-fab" onClick={() => setOpen(true)}>
        <ShoppingBag size={22} />
        {items.length > 0 && <span className="cart-badge">{items.length}</span>}
      </button>

      {/* Overlay */}
      {open && <div className="cart-overlay" onClick={() => setOpen(false)} />}

      {/* Drawer */}
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3>Minha seleção</h3>
          <button className="drawer-close" onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag size={48} opacity={0.2} />
            <p>Nenhuma armação selecionada ainda.</p>
            <span>Explore o catálogo e adicione suas favoritas!</span>
          </div>
        ) : (
          <>
            <ul className="drawer-items">
              {items.map((item) => (
                <li key={item.id} className="drawer-item">
                  <div
                    className="drawer-item-color"
                    style={{ background: item.color }}
                  />
                  <div className="drawer-item-info">
                    <p className="drawer-item-name">{item.name}</p>
                    <p className="drawer-item-brand">{item.brand}</p>
                  </div>
                  <p className="drawer-item-price">R$ {item.price}</p>
                  <button
                    className="drawer-item-remove"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="drawer-footer">
              <div className="drawer-total">
                <span>Total estimado</span>
                <strong>R$ {items.reduce((s, i) => s + i.price, 0)}</strong>
              </div>

              <button className="wa-btn" onClick={handleWhatsApp}>
                <MessageCircle size={18} />
                Solicitar via WhatsApp
              </button>

              <button className="clear-btn" onClick={clear}>
                Limpar seleção
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}
