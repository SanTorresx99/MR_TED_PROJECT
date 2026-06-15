import { CheckCircle2, TrendingUp, Heart } from 'lucide-react'
import './About.css'

const highlights = [
  'Optometristas certificados pelo CRO',
  'Parceria com as principais marcas do mercado',
  'Laboratório próprio de esmaltação de lentes',
  'Atendimento humanizado e sem pressa',
  'Financiamento em até 12x sem juros',
  'WhatsApp exclusivo para clientes',
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <div className="about-visual">
          <div className="about-card big-card">
            <div className="about-number gradient-text">10+</div>
            <p>Anos de experiência</p>
          </div>
          <div className="about-card sm-card card-orange">
            <TrendingUp size={28} color="white" />
            <p>5.000+ vidas com visão melhor</p>
          </div>
          <div className="about-card sm-card card-teal">
            <Heart size={28} color="white" />
            <p>98% de satisfação</p>
          </div>
          <div className="about-blob" />
        </div>

        <div className="about-content">
          <div className="section-badge">Nossa história</div>
          <h2 className="section-title">
            Paixão por visão<br />
            <span className="gradient-text">e por pessoas</span>
          </h2>
          <p className="about-text">
            A Mr. Ted nasceu do desejo de democratizar o acesso a óculos de qualidade.
            Acreditamos que cada pessoa merece enxergar bem — com estilo, conforto e preço justo.
          </p>
          <p className="about-text">
            Hoje somos referência na região, com uma equipe apaixonada que cuida de cada
            detalhe: do exame à entrega final do seu óculos.
          </p>

          <ul className="highlights-list">
            {highlights.map((h) => (
              <li key={h}>
                <CheckCircle2 size={18} color="var(--primary)" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
