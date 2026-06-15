import { ArrowRight, Star, Users, Award } from 'lucide-react'
import { waOpen, WA_TEXTS } from '../utils/whatsapp'
import './Hero.css'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="section-badge">✨ Nova Coleção 2025</div>

          <h1 className="hero-title">
            Seu estilo,
            <br />
            <span className="gradient-text">sua visão</span>
            <br />
            perfeita
          </h1>

          <p className="hero-desc">
            Na Mr. Ted você encontra armações modernas, lentes de alta tecnologia
            e atendimento personalizado. Porque enxergar bem é também se sentir bem.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo('catalog')}>
              Ver Catálogo <ArrowRight size={18} />
            </button>
            <button className="btn-outline" onClick={() => waOpen(WA_TEXTS.agendarVisita())}>
              Agendar Visita
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">5.000+</span>
              <span className="stat-label">Clientes satisfeitos</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">10 anos</span>
              <span className="stat-label">De experiência</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">200+</span>
              <span className="stat-label">Modelos em estoque</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card main-card">
            <div className="glasses-mockup">
              <div className="frame frame-1" />
              <div className="bridge" />
              <div className="frame frame-2" />
            </div>
            <p className="card-tag">Coleção Urban</p>
            <p className="card-name">Acetato Preto Fosco</p>
            <div className="card-price">
              <span>R$ 389</span>
              <span className="card-old-price">R$ 520</span>
            </div>
          </div>

          <div className="hero-card float-card rating-card">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#FFE66D" color="#FFE66D" />
              ))}
            </div>
            <p>"Melhor ótica da cidade!"</p>
            <span>— Carlos M.</span>
          </div>

          <div className="hero-card float-card badge-card">
            <Award size={28} color="var(--secondary)" />
            <p>Qualidade Garantida</p>
          </div>

          <div className="hero-badge">
            <Users size={18} />
            <span>+200 visitas este mês</span>
          </div>
        </div>
      </div>
    </section>
  )
}
