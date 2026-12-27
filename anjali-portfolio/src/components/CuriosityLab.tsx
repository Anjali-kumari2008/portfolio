import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Atom, Droplets, FlaskConical, Orbit } from 'lucide-react'

const models = [
  { id: 'water', name: 'Water', formula: 'H₂O', fact: 'A bent molecular shape gives water a polar character. That polarity helps explain why water dissolves many ionic and polar substances.', shape: 'bent' },
  { id: 'co2', name: 'Carbon dioxide', formula: 'CO₂', fact: 'Carbon dioxide has a linear molecular geometry. Its two polar bonds point in opposite directions, so their dipoles cancel overall.', shape: 'linear' },
  { id: 'ammonia', name: 'Ammonia', formula: 'NH₃', fact: 'Ammonia has a trigonal pyramidal shape because nitrogen has one lone pair in addition to its three N–H bonds.', shape: 'pyramid' },
]
export default function CuriosityLab() {
  const [selected, setSelected] = useState('water')
  const [ph, setPh] = useState(7)
  const model = models.find(m => m.id === selected)!
  const nature = ph < 7 ? 'ACIDIC' : ph > 7 ? 'BASIC / ALKALINE' : 'NEUTRAL'
  const hue = 205 - ph * 18
  return <section className="curiosity-section section-pad" id="curiosity"><div className="wrap">
    <div className="section-kicker"><span>02 / A LITTLE SCIENCE TO PLAY WITH</span><span>THE CURIOSITY LAB</span></div>
    <div className="curiosity-heading"><div><p className="eyebrow">DON’T JUST READ ABOUT CHEMISTRY. EXPLORE IT.</p><h2>Follow the <em>why.</em></h2></div><p>Two tiny interactive explorations inspired by the questions that make chemistry fascinating — molecular shape and the pH scale.</p></div>
    <div className="curiosity-grid">
      <article className="explore-card molecule-explorer"><div className="explore-card-top"><span><Orbit size={15}/> MOLECULAR SHAPES</span><span>MODEL / 0{models.findIndex(m=>m.id===selected)+1}</span></div>
        <div className={`molecule-model model-${model.shape}`} aria-label={`${model.name} molecular shape illustration`}>
          <motion.div className="model-bond bond-1" layout/><motion.div className="model-bond bond-2" layout/>
          <motion.div className="model-atom central" layout>{selected==='ammonia'?'N':selected==='co2'?'C':'O'}</motion.div>
          <motion.div className="model-atom outer outer-1" layout>{selected==='co2'?'O':'H'}</motion.div>
          <motion.div className="model-atom outer outer-2" layout>{selected==='ammonia'?'H':selected==='co2'?'O':'H'}</motion.div>
          {selected==='ammonia'&&<motion.div className="model-atom outer outer-3">H</motion.div>}
          <span className="model-orbit orbit-a"/><span className="model-orbit orbit-b"/>
        </div>
        <div className="model-picker">{models.map(m=><button type="button" key={m.id} className={selected===m.id?'active':''} onClick={()=>setSelected(m.id)}>{m.formula}</button>)}</div>
        <AnimatePresence mode="wait"><motion.div className="model-explanation" key={selected} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}><h3>{model.name} <span>{model.formula}</span></h3><p>{model.fact}</p></motion.div></AnimatePresence>
      </article>
      <article className="explore-card ph-explorer"><div className="explore-card-top"><span><Droplets size={15}/> pH EXPLORER</span><span>INTERACTIVE SCALE</span></div>
        <div className="ph-display"><motion.div className="ph-number" key={ph} initial={{scale:.8,opacity:.4}} animate={{scale:1,opacity:1}}>{ph.toFixed(1)}</motion.div><span>pH VALUE</span></div>
        <div className="ph-spectrum"><div className="ph-gradient"/><div className="ph-marker" style={{left:`${ph/14*100}%`}}/></div>
        <div className="ph-scale-labels"><span>0 · ACIDIC</span><span>7 · NEUTRAL</span><span>14 · BASIC</span></div>
        <label className="ph-control">Move the marker to explore<input aria-label="pH value" type="range" min="0" max="14" step="0.5" value={ph} onChange={e=>setPh(Number(e.target.value))}/></label>
        <div className="ph-result" style={{borderColor:`hsl(${hue} 55% 55% / .55)`}}><FlaskConical size={18}/><div><strong>{nature}</strong><span>{ph<7?'More acidic than neutral':ph>7?'More alkaline than neutral':'At the neutral point (at 25°C)'}</span></div></div>
        <p className="explore-footnote">Conceptual learning tool · pH depends on hydrogen-ion activity; this is not a sample measurement.</p>
      </article>
    </div>
  </div></section>
}
