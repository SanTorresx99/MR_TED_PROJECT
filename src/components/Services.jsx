import { Eye, Glasses, Sparkles, ShieldCheck, Clock, Truck } from 'lucide-react'
import './Services.css'

const services = [
  {
    icon: Eye,
    color: '#FF6B35',
    bg: 'rgba(255,107,53,0.1)',
    title: 'Exame de Vista',
    desc: 'Consulta completa com optometrista, avaliação da acuidade visual e prescrição de lentes.',
  },
  {
    icon: Glasses,
    color: '#A855F7',
    bg: 'rgba(168,85,247,0.1)',
    title: 'Armações Premium',
    desc: 'Mais de 200 modelos de armações nacionais e importadas para todos os estilos e rostos.',
  },
  {
    icon: Sparkles,
    color: '#4ECDC4',
    bg: 'rgba(78,205,196,0.1)',
    title: 'Lentes Especiais',
    desc: 'Lentes antirreflexo, fotossensíveis, progressive e de contato das melhores marcas.',
  },
  {
    icon: ShieldCheck,
    color: '#FFE66D',
    bg: 'rgba(255,230,109,0.15)',
    title: 'Garantia Total',
    desc: 'Garantia de 1 ano em armações e lentes. Ajustes e pequenos reparos sem custo.',
  },
  {
    icon: Clock,
    color: '#FF6B35',
    bg: 'rgba(255,107,53,0.1)',
    title: 'Entrega Rápida',
    desc: 'Óculos prontos em até 1 hora para lentes disponíveis no estoque imediato.',
  },
  {
    icon: Truck,
    color: '#A855F7',
    bg: 'rgba(168,85,247,0.1)',
    title: 'Delivery',
    desc: 'Receba seus óculos em casa com segurança. Atendemos toda a cidade e região.',
  },
]

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-header">
          <div className="section-badge">O que oferecemos</div>
          <h2 className="section-title">
            Serviços pensados<br />
            <span className="gradient-text">para você</span>
          </h2>
          <p className="section-subtitle">
            Da consulta à entrega, cuidamos de cada detalhe para que sua experiência
            seja completa e surpreendente.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s) => {
            const Icon = s.icon
            return (
              <div className="service-card" key={s.title}>
                <div className="service-icon" style={{ background: s.bg }}>
                  <Icon size={24} color={s.color} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
