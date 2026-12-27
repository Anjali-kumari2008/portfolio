import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Atom, FlaskConical, Lightbulb, Microscope, Sparkles } from 'lucide-react'

const notes = [
  { label: 'MOLECULAR CURIOSITY', text: 'Why do atoms bond? A molecule is more than a formula — its shape helps explain how it behaves.', icon: Atom },
  { label: 'LAB NOTE', text: 'A careful titration is a story told through measured drops, colour change and a well-read endpoint.', icon: FlaskConical },
  { label: 'OBSERVE · QUESTION · TEST', text: 'I enjoy connecting what chemistry explains on paper with what can be observed in the laboratory.', icon: Microscope },
]

export default function ChemistCompanion() {
  const [note, setNote] = useState(0)
  const CurrentIcon = notes[note].icon
  return <div className="chemist-scene" aria-label="Animated illustrated chemistry student in a lab coat">
    <div className="chemist-scene-grid" />
    <div className="chemist-orbit co-one"/><div className="chemist-orbit co-two"/>
    {/* Floating molecular structures */}

<motion.div
  className="molecule molecule-water"
  animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
>
  <svg viewBox="0 0 150 110">
    <path d="M48 52 L91 52 L112 24" stroke="#70d9cc" strokeWidth="3" fill="none" />
    <circle cx="48" cy="52" r="20" fill="#69d9cb" />
    <circle cx="91" cy="52" r="13" fill="#e9f7f3" />
    <circle cx="112" cy="24" r="11" fill="#69d9cb" />
    <text x="48" y="56" textAnchor="middle" fontSize="10" fill="#07303b">O</text>
    <text x="91" y="56" textAnchor="middle" fontSize="9" fill="#07303b">H</text>
    <text x="112" y="28" textAnchor="middle" fontSize="8" fill="#07303b">H</text>
  </svg>
  <span>H₂O · WATER</span>
</motion.div>

<motion.div
  className="molecule molecule-co2"
  animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
>
  <svg viewBox="0 0 180 65">
    <path d="M40 30 H140" stroke="#70d9cc" strokeWidth="3" />
    <circle cx="40" cy="30" r="18" fill="#70d9cc" />
    <circle cx="90" cy="30" r="13" fill="#e9f7f3" />
    <circle cx="140" cy="30" r="18" fill="#70d9cc" />
    <text x="40" y="34" textAnchor="middle" fontSize="10" fill="#07303b">O</text>
    <text x="90" y="34" textAnchor="middle" fontSize="9" fill="#07303b">C</text>
    <text x="140" y="34" textAnchor="middle" fontSize="10" fill="#07303b">O</text>
  </svg>
  <span>CO₂ · CARBON DIOXIDE</span>
</motion.div>
    <motion.div className="chemist-float-tag tag-left" animate={{ y: [0,-9,0], rotate: [-2,1,-2] }} transition={{ duration: 5, repeat: Infinity }}><Atom size={15}/> H₂O <small>WATER</small></motion.div>
    <motion.div className="chemist-float-tag tag-right" animate={{ y: [0,8,0], rotate: [2,-1,2] }} transition={{ duration: 4.5, repeat: Infinity }}><span className="tiny-orb">pH</span> 7.0 <small>NEUTRAL</small></motion.div>
    <motion.div className="chemist-character" animate={{ y: [0,-7,0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}>
      <svg viewBox="0 0 340 430" role="img" aria-label="Friendly young woman scientist wearing a white lab coat and holding a bubbling flask">
        <defs>
          <linearGradient id="coat" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#c9e2df"/></linearGradient>
          <linearGradient id="glass" x1="0" x2="1"><stop stopColor="#8ce6d7" stopOpacity=".35"/><stop offset=".5" stopColor="#d7fff3" stopOpacity=".8"/><stop offset="1" stopColor="#58b9b2" stopOpacity=".3"/></linearGradient>
          <linearGradient id="hair" x1="0" x2="1"><stop stopColor="#172638"/><stop offset="1" stopColor="#40505d"/></linearGradient>
        </defs>
        <ellipse cx="172" cy="405" rx="103" ry="13" fill="#51c9bd" opacity=".16"/>
        {/* legs and shoes */}
        <path d="M133 345 L126 393 Q126 402 145 402 L162 400 L165 347Z" fill="#243d50"/><path d="M184 347 L187 394 Q188 402 209 401 L225 398 L212 345Z" fill="#243d50"/>
        <path d="M124 394 Q140 389 163 397 L166 410 L117 410 Q111 402 124 394Z" fill="#d6e7e3"/><path d="M188 396 Q207 390 226 396 Q239 403 229 411 L188 410Z" fill="#d6e7e3"/>
        {/* hair behind */}
        <path d="M104 100 Q104 35 170 34 Q242 35 241 111 L232 192 Q220 220 203 201 L119 203 Q91 181 104 100Z" fill="url(#hair)"/>
        {/* neck */}<path d="M151 169 L151 208 Q171 226 192 206 L189 168Z" fill="#c98267"/>
        {/* ears and face */}<ellipse cx="118" cy="124" rx="13" ry="20" fill="#d99a7e"/><ellipse cx="222" cy="124" rx="13" ry="20" fill="#d99a7e"/><path d="M119 91 Q124 54 171 53 Q215 54 222 98 L215 153 Q205 184 171 190 Q136 183 125 153Z" fill="#e8b295"/>
        {/* fringe */}<path d="M111 113 Q104 62 151 48 Q193 31 224 77 Q205 70 192 82 Q166 93 145 77 Q135 103 111 113Z" fill="url(#hair)"/><path d="M119 88 Q110 143 128 168 Q105 161 101 127 Q98 91 119 88Z" fill="#23384b"/><path d="M218 83 Q244 124 220 176 Q241 166 244 132 Q247 98 218 83Z" fill="#26394b"/>
        {/* face */}<path d="M143 124 Q153 116 163 124" fill="none" stroke="#59423d" strokeWidth="3" strokeLinecap="round"/><path d="M183 124 Q193 116 203 124" fill="none" stroke="#59423d" strokeWidth="3" strokeLinecap="round"/><ellipse cx="154" cy="135" rx="3.5" ry="4.5" fill="#26394b"/><ellipse cx="193" cy="135" rx="3.5" ry="4.5" fill="#26394b"/><path d="M171 137 L166 151 Q171 155 177 151" fill="none" stroke="#bd806b" strokeWidth="2" strokeLinecap="round"/><path d="M158 164 Q171 176 187 163" fill="none" stroke="#a95454" strokeWidth="3" strokeLinecap="round"/><circle cx="137" cy="151" r="8" fill="#ed9f91" opacity=".32"/><circle cx="207" cy="151" r="8" fill="#ed9f91" opacity=".32"/>
        {/* coat body */}<path d="M137 202 Q111 207 97 235 L76 354 Q129 376 171 370 Q219 376 267 353 L245 237 Q230 207 199 202 L171 228Z" fill="url(#coat)" stroke="#a9ceca" strokeWidth="2"/><path d="M137 202 L171 228 L151 263 L130 220Z" fill="#f8ffff" stroke="#a9ceca"/><path d="M199 202 L171 228 L193 263 L211 220Z" fill="#f8ffff" stroke="#a9ceca"/><path d="M171 228 L171 369" stroke="#a9ceca" strokeWidth="2"/><path d="M139 204 L160 226 L145 288 L121 236Z" fill="#fff"/><path d="M199 204 L181 226 L197 288 L222 236Z" fill="#e2f0ed"/>
        {/* shirt and pocket */}<path d="M151 230 L171 252 L191 230 L188 300 L154 300Z" fill="#78c9c0" opacity=".8"/><path d="M201 287 L232 285 L236 326 L205 330Z" fill="#f9ffff" stroke="#9fc7c3" strokeWidth="1.5"/><path d="M216 287 L216 270" stroke="#3d7881" strokeWidth="3"/><path d="M213 269 L219 269" stroke="#3d7881" strokeWidth="3"/>
        {/* left arm */}<path d="M99 235 Q75 246 72 287 L87 314 Q103 316 112 298 L128 260Z" fill="#e3f1ed" stroke="#a9ceca" strokeWidth="2"/><path d="M84 302 Q75 313 83 327 Q93 335 105 323 L111 308Z" fill="#e8b295"/>
        {/* right arm holding flask */}<path d="M242 238 Q263 243 273 270 L260 306 Q245 314 232 299 L216 265Z" fill="#e2f0ed" stroke="#a9ceca" strokeWidth="2"/><path d="M245 297 Q256 289 269 302 L276 315 Q270 330 256 323 L240 312Z" fill="#e8b295"/>
        {/* flask */}<path d="M265 286 L265 313 L244 354 Q241 365 254 368 L303 368 Q316 364 309 352 L286 313 L286 286Z" fill="url(#glass)" stroke="#8bd8cf" strokeWidth="2.5"/><path d="M250 344 Q276 335 302 345 L311 359 Q311 367 300 367 L255 367 Q244 365 250 344Z" fill="#51c7ba" opacity=".75"/><path d="M264 286 L287 286" stroke="#b6f4e9" strokeWidth="5" strokeLinecap="round"/><circle cx="271" cy="346" r="4" fill="#dffff6"/><circle cx="288" cy="354" r="3" fill="#dffff6"/><circle cx="282" cy="337" r="2.5" fill="#dffff6"/>
        {/* ID badge */}<rect x="181" y="272" width="16" height="22" rx="3" fill="#d7eeea" stroke="#9fc7c3"/><circle cx="189" cy="280" r="3" fill="#5a9f9b"/><path d="M185 287 H193" stroke="#5a9f9b" strokeWidth="1.5"/>
      </svg>
    </motion.div>
    <motion.div className="chemist-speech" key={note} initial={{opacity:0,scale:.92,y:8}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.35}}><span><CurrentIcon size={14}/> {notes[note].label}</span><p>{notes[note].text}</p></motion.div>
    <div className="chemist-controls" aria-label="Explore chemistry notes">{notes.map((n,i)=><button type="button" key={n.label} onClick={()=>setNote(i)} className={note===i?'chosen':''} aria-label={`Show ${n.label.toLowerCase()}`} title={n.label}/>)}</div>
    <div className="chemist-caption">YOUR FRIENDLY GUIDE TO THE MOLECULAR WORLD <Sparkles size={12}/></div>
  </div>
}
