import { useEffect, useRef } from 'react'

type Particle = { x:number; y:number; vx:number; vy:number; r:number; phase:number }
export default function MolecularField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let w=0,h=0,raf=0,t=0
    const dpr=Math.min(window.devicePixelRatio||1,2)
    const mouse={x:-1000,y:-1000}
    let particles:Particle[]=[]
    const resize=()=>{
      w=window.innerWidth; h=window.innerHeight
      canvas.width=w*dpr; canvas.height=h*dpr; canvas.style.width=`${w}px`; canvas.style.height=`${h}px`
      ctx.setTransform(dpr,0,0,dpr,0,0)
      const count=Math.min(105,Math.floor(w/13))
      particles=Array.from({length:count},(_,i)=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:1.2+Math.random()*2.1,phase:i*.7}))
    }
    const pointer=(e:MouseEvent)=>{mouse.x=e.clientX;mouse.y=e.clientY}
    const leave=()=>{mouse.x=-1000;mouse.y=-1000}
    const draw=()=>{
      t+=.004; ctx.clearRect(0,0,w,h)
      // Subtle orbital paths behind the particle field.
      const cx=w*.73, cy=h*.46
      ctx.save();ctx.translate(cx,cy);ctx.rotate(-.24)
      ;[170,245,325].forEach((r,i)=>{ctx.beginPath();ctx.ellipse(0,0,r,r*(.52+i*.08),i*.35,0,Math.PI*2);ctx.strokeStyle=`rgba(100,218,206,${.10-i*.018})`;ctx.lineWidth=1;ctx.stroke()})
      ctx.restore()
      particles.forEach((p,i)=>{
        p.x+=p.vx+Math.sin(t+p.phase)*.12;p.y+=p.vy+Math.cos(t+p.phase)*.1
        if(p.x<-20)p.x=w+20;if(p.x>w+20)p.x=-20;if(p.y<-20)p.y=h+20;if(p.y>h+20)p.y=-20
        const dx=mouse.x-p.x,dy=mouse.y-p.y,dist=Math.hypot(dx,dy)
        if(dist<145&&dist>0){p.x-=dx/dist*(145-dist)*.006;p.y-=dy/dist*(145-dist)*.006}
        for(let j=i+1;j<particles.length;j++){
          const q=particles[j],d=Math.hypot(p.x-q.x,p.y-q.y)
          if(d<125){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(94,205,194,${(1-d/125)*.17})`;ctx.lineWidth=.8;ctx.stroke()}
        }
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(138,235,222,.62)';ctx.fill()
        if(i%13===0){ctx.beginPath();ctx.arc(p.x,p.y,p.r+5+Math.sin(t*2+p.phase)*2,0,Math.PI*2);ctx.strokeStyle='rgba(138,235,222,.12)';ctx.stroke()}
      })
      // Mouse proximity halo.
      if(mouse.x>-500){const g=ctx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,150);g.addColorStop(0,'rgba(65,205,190,.09)');g.addColorStop(1,'rgba(65,205,190,0)');ctx.fillStyle=g;ctx.fillRect(mouse.x-150,mouse.y-150,300,300)}
      raf=requestAnimationFrame(draw)
    }
    resize();draw();window.addEventListener('resize',resize);window.addEventListener('mousemove',pointer);window.addEventListener('mouseleave',leave)
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('mousemove',pointer);window.removeEventListener('mouseleave',leave)}
  },[])
  return <canvas ref={canvasRef} className="molecular-canvas" aria-hidden="true" />
}
