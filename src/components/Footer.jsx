import { Glasses, Heart } from 'lucide-react'
import './Footer.css'

const links = {
  'Navegação': ['Início', 'Serviços', 'Catálogo', 'Sobre', 'Contato'],
  'Serviços': ['Exame de vista', 'Óculos de grau', 'Óculos solar', 'Lentes de contato', 'Reparos'],
  'Informações': ['Política de privacidade', 'Termos de uso', 'Garantia', 'Trocas e devoluções'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">
                <Glasses size={20} />
              </div>
              <span>Mr. <strong>Ted</strong></span>
            </div>
            <p className="footer-desc">
              Qualidade, estilo e visão perfeita para você e sua família.
              Sua melhor ótica da cidade.
            </p>
            <p className="footer-address">
              📍 Rua das Flores, 1234 — Centro, SP<br />
              📞 (11) 98765-4321
            </p>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div className="footer-col" key={group}>
              <h4>{group}</h4>
              <ul>
                {items.map(item => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© 2025 Mr. Ted Ótica. Todos os direitos reservados.</p>
          <p className="footer-made">
            Feito com <Heart size={14} fill="#FF6B35" color="#FF6B35" /> para enxergar melhor
          </p>
        </div>
      </div>
    </footer>
  )
}
