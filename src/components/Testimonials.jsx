import { Star, Quote } from 'lucide-react'
import { waOpen, WA_TEXTS } from '../utils/whatsapp'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Ana Paula S.',
    role: 'Professora',
    rating: 5,
    text: 'Incrível! Fui indicada por uma amiga e me apaixonei. O atendimento é super atencioso e os óculos ficaram perfeitos. Já indiquei para toda a família!',
    initials: 'AP',
    color: '#FF6B35',
  },
  {
    name: 'Carlos Eduardo M.',
    role: 'Engenheiro',
    rating: 5,
    text: 'Rápido, eficiente e com ótimo custo-benefício. Meus óculos ficaram prontos em menos de 2 horas. Atendimento excelente, equipe muito qualificada.',
    initials: 'CE',
    color: '#A855F7',
  },
  {
    name: 'Mariana Oliveira',
    role: 'Designer',
    rating: 5,
    text: 'Amei as armações! Vocês têm um catálogo incrível com opções para todos os estilos. As lentes fotossensíveis foram uma ótima recomendação. Parabéns!',
    initials: 'MO',
    color: '#4ECDC4',
  },
  {
    name: 'Roberto Alves',
    role: 'Médico',
    rating: 5,
    text: 'Excelente experiência. O exame foi muito completo e o profissional me explicou tudo com clareza. Os óculos chegaram dentro do prazo prometido.',
    initials: 'RA',
    color: '#FFE66D',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <div className="section-badge">Depoimentos</div>
          <h2 className="section-title">
            O que nossos clientes
            <br />
            <span className="gradient-text">estão dizendo</span>
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <div className="testimonial-top">
                <div className="testimonial-avatar" style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <p className="testimonial-name">{t.name}</p>
                  <p className="testimonial-role">{t.role}</p>
                </div>
                <div className="testimonial-quote">
                  <Quote size={20} />
                </div>
              </div>

              <div className="testimonial-stars">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#FFE66D" color="#FFE66D" />
                ))}
              </div>

              <p className="testimonial-text">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="testimonials-cta">
          <div className="cta-inner">
            <h3>Pronto para enxergar melhor?</h3>
            <p>Agende sua visita hoje e descubra o óculos perfeito para você.</p>
            <button
              className="btn-primary"
              onClick={() => waOpen(WA_TEXTS.agendarVisita())}
            >
              Agendar visita
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
