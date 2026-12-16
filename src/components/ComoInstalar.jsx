import { useEffect, useState } from 'react'
import QRCode from 'qrcode'

const URL_APP = 'https://ligacentralsur-30b99.web.app'
const LINK = URL_APP.replace('https://', '')

const ua = () => navigator.userAgent || ''
const esIOS = () => /iphone|ipad|ipod/i.test(ua()) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
const esAndroid = () => /android/i.test(ua())
const navegadorInterno = () => /FBAN|FBAV|Instagram|WhatsApp|Line\//i.test(ua())
const esSafari = () => esIOS() && /safari/i.test(ua()) && !/crios|fxios|edgios|opios/i.test(ua()) && !navegadorInterno()
const instalada = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true

export default function ComoInstalar({ volver }) {
  const [so, setSo] = useState(esIOS() ? 'iphone' : 'android')
  const [interno, setInterno] = useState(false)
  const [safari, setSafari] = useState(false)
  const [yaInstalada, setYaInstalada] = useState(false)

  useEffect(() => {
    setInterno(navegadorInterno())
    setSafari(esSafari())
    setYaInstalada(instalada())
  }, [])

  return (
    <div className="min-h-dvh bg-[#050d07] text-white flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#050d07]/95 backdrop-blur-sm border-b border-green-900/30">
        <div className="flex items-center gap-2 px-3 py-3 max-w-md mx-auto">
          <button onClick={volver}
            className="w-10 h-10 flex items-center justify-center rounded-full active:bg-white/10 transition-all">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <p className="text-lg font-black tracking-tight">Cómo instalar la app</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 max-w-md mx-auto w-full flex flex-col gap-5 py-5 pb-10">
        {/* Presentación */}
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="" className="w-16 h-16 rounded-2xl bg-[#0a0a0a] border border-green-900/40 object-contain p-1 flex-shrink-0" />
          <div>
            <p className="font-black text-xl leading-tight">Liga Central Sur</p>
            <p className="text-xs text-white/50 mt-1">Gratis · sin Play Store ni App Store</p>
          </div>
        </div>

        <p className="text-sm text-white/70 leading-relaxed -mt-1">
          Instalala y te queda el ícono en tu celular, como cualquier app: abre a pantalla completa y más rápido.
        </p>

        {yaInstalada && (
          <div className="rounded-2xl border border-green-500/40 bg-green-500/10 px-4 py-3 flex items-center gap-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5 text-green-400 shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-sm"><b>Ya la tenés instalada.</b> <span className="text-white/60">Abajo podés compartirla.</span></p>
          </div>
        )}

        {interno && !yaInstalada && (
          <div className="rounded-2xl border border-yellow-400/40 bg-yellow-400/10 px-4 py-3 text-sm leading-relaxed">
            <b className="text-yellow-200">La abriste desde Instagram, WhatsApp o Facebook.</b>{' '}
            Desde ahí no se puede instalar: tocá los <b>tres puntitos</b> (arriba a la derecha) y elegí <b>"Abrir en {esIOS() ? 'Safari' : 'Chrome'}"</b>.
          </div>
        )}

        {/* Elegir dispositivo */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-white/[0.05] border border-white/10">
          {[['android', 'Android'], ['iphone', 'iPhone']].map(([id, txt]) => (
            <button key={id} onClick={() => setSo(id)}
              className={`py-2.5 rounded-xl text-sm font-bold transition-all ${so === id ? 'bg-green-600 text-white' : 'text-white/50'}`}>
              {txt}
            </button>
          ))}
        </div>

        {so === 'android' ? <PasosAndroid /> : <PasosIphone safari={safari} />}

        <CompartirApp />
      </div>
    </div>
  )
}

// ——— Componentes de pasos ———

function Paso({ n, titulo, children, dibujo }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <span className="w-7 h-7 rounded-full bg-green-600 text-white font-bold text-sm flex items-center justify-center shrink-0">{n}</span>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[15px] leading-snug">{titulo}</p>
          {children && <p className="text-xs text-white/55 mt-1 leading-relaxed">{children}</p>}
        </div>
      </div>
      {dibujo && <div className="rounded-xl bg-[#0a0a0a] border border-white/10 overflow-hidden">{dibujo}</div>}
    </div>
  )
}

const Toque = ({ className = '' }) => (
  <span className={`absolute w-9 h-9 rounded-full border-2 border-yellow-400 bg-yellow-400/20 animate-pulse pointer-events-none ${className}`} />
)

const BarraChrome = () => (
  <div className="relative flex items-center gap-2 px-3 py-2.5 bg-white/[0.06]">
    <div className="flex-1 rounded-full bg-white/10 px-3 py-1.5 text-[11px] text-white/60 truncate">{LINK}</div>
    <span className="text-white/80 text-lg leading-none font-bold w-6 text-center">⋮</span>
    <Toque className="right-0.5 top-0.5" />
  </div>
)

const MenuChrome = () => (
  <div className="relative ml-auto w-56 m-2 rounded-xl bg-[#1a2a1a] border border-white/10 py-1 shadow-xl">
    {['Nueva pestaña', 'Historial', 'Compartir…', 'Instalar app', 'Configuración'].map((t, i) => (
      <div key={t} className={`relative px-3 py-2 text-[12px] flex items-center gap-2 ${i === 3 ? 'text-white font-bold bg-white/[0.06]' : 'text-white/40'}`}>
        {t}
        {i === 3 && <Toque className="-right-1 -top-0.5" />}
      </div>
    ))}
  </div>
)

const DialogoInstalar = () => (
  <div className="p-4 flex justify-center">
    <div className="relative w-60 rounded-2xl bg-[#1a2a1a] border border-white/10 p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <img src="/logo.png" alt="" className="w-9 h-9 object-contain" />
        <div><p className="text-[13px] font-bold">Liga Central Sur</p><p className="text-[10px] text-white/40">{LINK}</p></div>
      </div>
      <div className="flex justify-end gap-4 text-[12px]">
        <span className="text-white/40">Cancelar</span>
        <span className="relative text-green-400 font-bold">Instalar<Toque className="-left-2.5 -top-2.5" /></span>
      </div>
    </div>
  </div>
)

const IconoEnInicio = () => (
  <div className="p-4 grid grid-cols-4 gap-3 justify-items-center">
    {[0, 1, 2].map(i => <span key={i} className="w-11 h-11 rounded-2xl bg-white/10" />)}
    <div className="flex flex-col items-center gap-1">
      <img src="/logo.png" alt="" className="w-11 h-11 rounded-2xl bg-[#0a0a0a] border border-green-700/50 object-contain p-0.5" />
      <span className="text-[9px] text-white/70">Liga Central Sur</span>
    </div>
  </div>
)

function PasosAndroid() {
  return (
    <div className="flex flex-col gap-3">
      <Paso n={1} titulo="Abrí la app en Chrome">
        Entrá a <b className="text-green-400">{LINK}</b> (o escaneá el QR de abajo). Si te aparece el cartel "Instalar" abajo, tocalo y listo.
      </Paso>
      <Paso n={2} titulo="Tocá los tres puntitos ⋮ arriba a la derecha" dibujo={<BarraChrome />} />
      <Paso n={3} titulo='Elegí "Instalar app"' dibujo={<MenuChrome />}>
        En algunos celulares dice <b>"Agregar a la pantalla principal"</b>.
      </Paso>
      <Paso n={4} titulo='Confirmá con "Instalar"' dibujo={<DialogoInstalar />} />
      <Paso n={5} titulo="¡Listo! Buscá el ícono en tu celular" dibujo={<IconoEnInicio />} />
    </div>
  )
}

const BarraSafari = () => (
  <div className="relative">
    <div className="px-3 pt-2.5">
      <div className="rounded-xl bg-white/10 px-3 py-1.5 text-[11px] text-white/60 text-center truncate">{LINK}</div>
    </div>
    <div className="flex items-center justify-around px-3 py-3 text-white/50 text-lg">
      <span>‹</span><span>›</span>
      <span className="relative text-green-400">
        {/* ícono compartir Safari */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M12 12V4m0 0L8 8m4-4l4 4" />
        </svg>
        <Toque className="-left-1.5 -top-1.5" />
      </span>
      <span className="text-sm">▢▢</span><span className="text-sm">☰</span>
    </div>
  </div>
)

const HojaCompartirIOS = () => (
  <div className="m-2 rounded-xl bg-[#1a2a1a] border border-white/10 py-1">
    {['Copiar link', 'Agregar a la lista de lectura', 'Agregar a favoritos'].map(t => (
      <div key={t} className="px-3 py-2 text-[12px] text-white/40 border-b border-white/5">{t}</div>
    ))}
    <div className="relative px-3 py-2 text-[12px] font-bold flex items-center justify-between bg-white/[0.06]">
      Agregar a inicio
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 border border-white/40 rounded">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
      <Toque className="right-0 -top-0.5" />
    </div>
  </div>
)

const AgregarIOS = () => (
  <div className="p-3">
    <div className="flex items-center justify-between text-[12px] pb-3 border-b border-white/10">
      <span className="text-green-400">Cancelar</span>
      <span className="font-bold">Agregar a inicio</span>
      <span className="relative text-green-400 font-bold">Agregar<Toque className="-left-2 -top-2.5" /></span>
    </div>
    <div className="flex items-center gap-3 pt-3">
      <img src="/logo.png" alt="" className="w-11 h-11 rounded-xl bg-[#0a0a0a] border border-white/10 object-contain p-0.5" />
      <div className="text-[12px]"><p className="font-bold">Liga Central Sur</p><p className="text-white/40">{LINK}</p></div>
    </div>
  </div>
)

function PasosIphone({ safari }) {
  return (
    <div className="flex flex-col gap-3">
      <Paso n={1} titulo="Abrí la app en Safari">
        Entrá a <b className="text-green-400">{LINK}</b> (o escaneá el QR de abajo con la cámara).
        {!safari && <> Si estás en otro navegador, copiá el link y pegalo en <b>Safari</b>.</>}
      </Paso>
      <Paso n={2} titulo="Tocá el botón Compartir (el cuadrado con la flecha)" dibujo={<BarraSafari />}>
        Está abajo en el centro. En iPad, arriba a la derecha.
      </Paso>
      <Paso n={3} titulo='Bajá y tocá "Agregar a inicio"' dibujo={<HojaCompartirIOS />}>
        Si no aparece, deslizá la lista hacia arriba hasta el final.
      </Paso>
      <Paso n={4} titulo='Tocá "Agregar" arriba a la derecha' dibujo={<AgregarIOS />} />
      <Paso n={5} titulo="¡Listo! Buscá el ícono en tu celular" dibujo={<IconoEnInicio />} />
    </div>
  )
}

// ——— Compartir con QR ———
function CompartirApp() {
  const [qr, setQr] = useState('')
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    QRCode.toDataURL(URL_APP, { width: 480, margin: 1, color: { dark: '#052505', light: '#ffffff' } })
      .then(setQr).catch(() => {})
  }, [])

  const copiar = async () => {
    try { await navigator.clipboard.writeText(URL_APP); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch {}
  }

  const compartir = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: 'Liga Central Sur', text: 'Seguí el torneo en la app de Liga Central Sur.', url: URL_APP }) } catch {}
    } else { copiar() }
  }

  return (
    <section className="flex flex-col gap-3 pt-2">
      <p className="text-lg font-black text-green-400">Compartila</p>
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 flex flex-col items-center gap-3">
        {qr
          ? <img src={qr} alt="QR de la app" className="w-48 h-48 rounded-xl bg-white p-2" />
          : <div className="w-48 h-48 rounded-xl bg-white/10 animate-pulse" />
        }
        <p className="text-xs text-white/50 text-center">Apuntá la cámara del celular al código</p>
        <p className="text-sm font-bold text-green-400">{LINK}</p>
        <div className="grid grid-cols-2 gap-2 w-full">
          <button onClick={compartir}
            className="rounded-xl py-2.5 bg-green-600 text-white text-sm font-bold active:scale-95 transition-all">
            Compartir
          </button>
          <button onClick={copiar}
            className="rounded-xl py-2.5 bg-white/10 text-sm font-bold active:scale-95 transition-all">
            {copiado ? '¡Copiado!' : 'Copiar link'}
          </button>
        </div>
      </div>
    </section>
  )
}
