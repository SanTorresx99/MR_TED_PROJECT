import { useState } from 'react'
import { MapPin, Phone, Clock, MessageCircle, Camera, Users } from 'lucide-react'
import { waOpen, WA_TEXTS } from '../utils/whatsapp'
import './Contact.css'

const initialForm = { name: '', email: '', phone: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    waOpen(WA_TEXTS.contato(form))
    setForm(initialForm)
  }

  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <div className="contact-info">
          <div className="section-badge">Fale conosco</div>
          <h2 className="section-title">
            Venha nos<br />
            <span className="gradient-text">visitar!</span>
          </h2>
          <p className="section-subtitle">
            Agende sua visita, tire dúvidas ou venha escolher sua nova armação.
            Estamos aqui para te atender!
          </p>

          <div className="info-list">
            <div className="info-item">
              <div className="info-icon">
                <MapPin size={20} color="var(--primary)" />
              </div>
              <div>
                <p className="info-label">Endereço</p>
                <p className="info-value">Rua das Flores, 1234 — Centro<br />São Paulo / SP</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Phone size={20} color="var(--purple)" />
              </div>
              <div>
                <p className="info-label">Telefone / WhatsApp</p>
                <p className="info-value">(11) 98765-4321</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Clock size={20} color="var(--secondary)" />
              </div>
              <div>
                <p className="info-label">Horário de atendimento</p>
                <p className="info-value">Seg–Sex: 9h às 19h<br />Sábado: 9h às 17h</p>
              </div>
            </div>
          </div>

          <div className="social-links">
            <a href="https://www.instagram.com/oticamr.ted/" target="_blank" rel="noreferrer" className="social-btn">
              <Camera size={20} />
              @oticamr.ted
            </a>
            <a href="#" className="social-btn">
              <Users size={20} />
              Mr. Ted Ótica
            </a>
          </div>
        </div>

        <div className="contact-form-wrap">
          {false ? null : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Agende sua visita ou entre em contato</h3>

              <div className="form-row">
                <div className="form-group">
                  <label>Nome completo</label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Seu nome"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>E-mail</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Telefone</label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Serviço de interesse</label>
                  <select name="service" value={form.service} onChange={handleChange} required>
                    <option value="">Selecione...</option>
                    <option>Exame de vista</option>
                    <option>Óculos de grau</option>
                    <option>Óculos solar</option>
                    <option>Lentes de contato</option>
                    <option>Manutenção / Reparo</option>
                    <option>Outro</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Mensagem (opcional)</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Nos conte um pouco mais sobre sua necessidade..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn-primary submit-btn wa-submit">
                <MessageCircle size={16} />
                Enviar pelo WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
