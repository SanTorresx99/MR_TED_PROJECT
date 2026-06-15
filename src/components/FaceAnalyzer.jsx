import { useState, useRef, useCallback } from 'react'
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision'
import { waOpen, WA_TEXTS } from '../utils/whatsapp'
import './FaceAnalyzer.css'

// Índices dos landmarks do MediaPipe Face Mesh relevantes para medição
const LM = {
  foreheadTop: 10,
  chin: 152,
  leftCheek: 234,
  rightCheek: 454,
  leftJaw: 172,
  rightJaw: 397,
  leftTemple: 127,
  rightTemple: 356,
  leftBrow: 70,
  rightBrow: 300,
}

const FACE_SHAPES = {
  oval: {
    label: 'Oval',
    emoji: '🥚',
    desc: 'Rosto equilibrado, testa levemente mais larga que o queixo, bochechas são a parte mais larga.',
    frames: ['Qualquer formato funciona!', 'Retangular', 'Quadrado', 'Aviador', 'Gatinho'],
    tip: 'Você tem o formato considerado ideal — quase toda armação fica bem.',
    color: '#4ECDC4',
  },
  round: {
    label: 'Redondo',
    emoji: '⭕',
    desc: 'Largura e altura do rosto similares, bochechas cheias e queixo suave.',
    frames: ['Retangular', 'Quadrado', 'Geométrico', 'Angular', 'Wayfarer'],
    tip: 'Armações angulares e retangulares alongam e definem o rosto.',
    color: '#FF6B35',
  },
  square: {
    label: 'Quadrado',
    emoji: '⬛',
    desc: 'Testa, bochechas e mandíbula com larguras similares, ângulos marcados.',
    frames: ['Redondo', 'Oval', 'Aviador', 'Sem aro (rimless)', 'Gota d\'água'],
    tip: 'Armações curvas e arredondadas suavizam os ângulos fortes.',
    color: '#A855F7',
  },
  heart: {
    label: 'Coração',
    emoji: '❤️',
    desc: 'Testa larga, queixo fino e pontudo, bochechas proeminentes.',
    frames: ['Oval leve', 'Sem aro inferior', 'Aviador', 'Redondo pequeno', 'Cat-eye sutil'],
    tip: 'Armações com parte inferior mais pesada equilibram a testa larga.',
    color: '#FF6B35',
  },
  oblong: {
    label: 'Alongado',
    emoji: '🟥',
    desc: 'Rosto mais comprido que largo, testa, bochechas e mandíbula com largura similar.',
    frames: ['Oversized', 'Aviador largo', 'Quadrado grande', 'Borboleta', 'Geométrico largo'],
    tip: 'Armações largas e com decoração nas hastes encurtam visualmente o rosto.',
    color: '#FFE66D',
  },
  diamond: {
    label: 'Diamante',
    emoji: '💎',
    desc: 'Bochechas largas, testa e queixo mais estreitos, formato angulado.',
    frames: ['Oval', 'Cat-eye', 'Sem aro (rimless)', 'Sobrancelha (browline)', 'Hexagonal'],
    tip: 'Armações com detalhes na parte superior realçam os olhos e equilibram as bochechas.',
    color: '#4ECDC4',
  },
}

function dist(a, b) {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return Math.sqrt(dx * dx + dy * dy)
}

function classifyFaceShape(lms) {
  const p = (i) => lms[i]

  const faceHeight = dist(p(LM.foreheadTop), p(LM.chin))
  const cheekWidth = dist(p(LM.leftCheek), p(LM.rightCheek))
  const jawWidth = dist(p(LM.leftJaw), p(LM.rightJaw))
  const foreheadWidth = dist(p(LM.leftTemple), p(LM.rightTemple))

  const ratio = faceHeight / cheekWidth
  const jawRatio = jawWidth / cheekWidth
  const foreheadRatio = foreheadWidth / cheekWidth

  const scores = {}

  // Oval: ratio 1.3-1.6, testa e mandíbula moderadas
  scores.oval = 0
  if (ratio >= 1.3 && ratio <= 1.65) scores.oval += 3
  if (foreheadRatio >= 0.75 && foreheadRatio <= 0.9) scores.oval += 2
  if (jawRatio >= 0.65 && jawRatio <= 0.82) scores.oval += 2

  // Round: ratio próximo de 1, bochechas largas
  scores.round = 0
  if (ratio < 1.3) scores.round += 3
  if (jawRatio > 0.75 && foreheadRatio > 0.75) scores.round += 2

  // Square: ratio próximo de 1, mandíbula larga
  scores.square = 0
  if (ratio >= 1.0 && ratio <= 1.35) scores.square += 2
  if (jawRatio >= 0.82) scores.square += 3
  if (foreheadRatio >= 0.85) scores.square += 1

  // Heart: testa larga, mandíbula estreita
  scores.heart = 0
  if (foreheadRatio >= 0.88) scores.heart += 3
  if (jawRatio < 0.65) scores.heart += 3

  // Oblong: ratio alto, larguras similares
  scores.oblong = 0
  if (ratio > 1.6) scores.oblong += 4
  if (Math.abs(foreheadRatio - jawRatio) < 0.1) scores.oblong += 1

  // Diamond: bochechas muito largas, testa e queixo estreitos
  scores.diamond = 0
  if (foreheadRatio < 0.72 && jawRatio < 0.7) scores.diamond += 4
  if (ratio >= 1.3 && ratio <= 1.6) scores.diamond += 1

  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0]
  return { shape: best, scores, metrics: { ratio: ratio.toFixed(2), jawRatio: jawRatio.toFixed(2), foreheadRatio: foreheadRatio.toFixed(2) } }
}

let landmarkerInstance = null

async function getLandmarker() {
  if (landmarkerInstance) return landmarkerInstance

  const vision = await FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
  )
  landmarkerInstance = await FaceLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
      delegate: 'GPU',
    },
    outputFaceBlendshapes: false,
    runningMode: 'IMAGE',
    numFaces: 1,
  })
  return landmarkerInstance
}

export default function FaceAnalyzer() {
  const [status, setStatus] = useState('idle') // idle | loading | analyzing | result | error
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')
  const imgRef = useRef(null)
  const fileRef = useRef(null)

  const analyze = useCallback(async (file) => {
    if (!file) return

    setStatus('loading')
    setResult(null)
    setErrorMsg('')

    const url = URL.createObjectURL(file)
    setPreview(url)

    try {
      setStatus('analyzing')
      const landmarker = await getLandmarker()

      // Carregar imagem no elemento img para processar
      await new Promise((resolve, reject) => {
        const img = imgRef.current
        img.onload = resolve
        img.onerror = reject
        img.src = url
      })

      const detection = landmarker.detect(imgRef.current)

      if (!detection.faceLandmarks || detection.faceLandmarks.length === 0) {
        setStatus('error')
        setErrorMsg('Nenhum rosto detectado. Envie uma foto frontal com boa iluminação.')
        return
      }

      const lms = detection.faceLandmarks[0]
      const analysis = classifyFaceShape(lms)
      setResult(analysis)
      setStatus('result')
    } catch (err) {
      console.error(err)
      setStatus('error')
      setErrorMsg('Erro ao processar a imagem. Tente novamente.')
    }
  }, [])

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (file) analyze(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) analyze(file)
  }

  const reset = () => {
    setStatus('idle')
    setPreview(null)
    setResult(null)
    setErrorMsg('')
    if (fileRef.current) fileRef.current.value = ''
  }

  const shape = result ? FACE_SHAPES[result.shape] : null

  return (
    <section id="face-analyzer" className="face-analyzer">
      <img ref={imgRef} style={{ display: 'none' }} crossOrigin="anonymous" alt="" />

      <div className="container">
        <div className="fa-header">
          <div className="section-badge">✨ Tecnologia Mr. Ted</div>
          <h2 className="section-title">
            Descubra sua<br />
            <span className="gradient-text">armação ideal</span>
          </h2>
          <p className="section-subtitle">
            Envie uma foto frontal do seu rosto e nossa IA detecta o formato
            e sugere as armações perfeitas para você — tudo no seu navegador, sem enviar dados.
          </p>
        </div>

        <div className="fa-content">
          {/* Upload area */}
          <div className="fa-upload-col">
            {status === 'idle' || status === 'error' ? (
              <div
                className="upload-zone"
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileRef.current?.click()}
              >
                <div className="upload-icon">📸</div>
                <h3>Envie sua foto</h3>
                <p>Arraste aqui ou clique para selecionar</p>
                <span className="upload-hint">JPG ou PNG · Rosto frontal · Boa iluminação</span>
                {status === 'error' && (
                  <div className="error-msg">{errorMsg}</div>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFile}
                  style={{ display: 'none' }}
                />
              </div>
            ) : (
              <div className="preview-wrap">
                <img src={preview} alt="Foto enviada" className="preview-img" />
                {(status === 'loading' || status === 'analyzing') && (
                  <div className="analyzing-overlay">
                    <div className="scan-line" />
                    <div className="analyzing-text">
                      {status === 'loading' ? '⚡ Carregando modelo...' : '🔍 Analisando rosto...'}
                    </div>
                  </div>
                )}
                {status === 'result' && (
                  <button className="reset-btn" onClick={reset}>
                    Analisar outra foto
                  </button>
                )}
              </div>
            )}

            <div className="tips-box">
              <p className="tips-title">💡 Dicas para melhor resultado</p>
              <ul>
                <li>Olhe diretamente para a câmera</li>
                <li>Boa iluminação no rosto</li>
                <li>Evite óculos ou cabelo cobrindo o rosto</li>
                <li>Fundo neutro e sem sombras</li>
              </ul>
            </div>
          </div>

          {/* Result area */}
          <div className="fa-result-col">
            {!result && (
              <div className="result-placeholder">
                <div className="placeholder-faces">
                  {Object.values(FACE_SHAPES).map((s) => (
                    <div key={s.label} className="placeholder-face-item">
                      <span>{s.emoji}</span>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
                <p>Após enviar a foto, seu resultado aparecerá aqui</p>
              </div>
            )}

            {result && shape && (
              <div className="result-card" style={{ '--shape-color': shape.color }}>
                <div className="result-header">
                  <span className="result-emoji">{shape.emoji}</span>
                  <div>
                    <p className="result-label">Seu formato de rosto</p>
                    <h3 className="result-shape">{shape.label}</h3>
                  </div>
                </div>

                <p className="result-desc">{shape.desc}</p>

                <div className="result-tip">
                  <span>💡</span>
                  <span>{shape.tip}</span>
                </div>

                <div className="frames-section">
                  <p className="frames-title">Armações recomendadas</p>
                  <div className="frames-tags">
                    {shape.frames.map((f) => (
                      <span key={f} className="frame-tag">{f}</span>
                    ))}
                  </div>
                </div>

                <div className="metrics">
                  <p className="metrics-title">Medidas detectadas</p>
                  <div className="metrics-grid">
                    <div className="metric-item">
                      <span className="metric-val">{result.metrics.ratio}</span>
                      <span className="metric-label">Altura / Largura</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-val">{result.metrics.foreheadRatio}</span>
                      <span className="metric-label">Proporção testa</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-val">{result.metrics.jawRatio}</span>
                      <span className="metric-label">Proporção mandíbula</span>
                    </div>
                  </div>
                </div>

                <div className="result-actions">
                  <button
                    className="btn-primary cta-result wa-cta"
                    onClick={() => waOpen(WA_TEXTS.faceAnalysis({ shape: shape.label, emoji: shape.emoji, frames: shape.frames }))}
                  >
                    💬 Falar com especialista no WhatsApp
                  </button>
                  <button
                    className="cta-catalog"
                    onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Ver catálogo →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
