import { useEffect, useRef } from "react";

// Perspective projection: water leaves the surface with an outward impulse,
// with gravity and drag. Slow refractive bubbles rise between bursts.
export function Spray({ pulse, reduced }: {pulse:number;reduced:boolean}) {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;
    if(!canvas || reduced) return;
    const ctx=canvas.getContext("2d");
    if(!ctx) return;
    let raf=0,w=0,h=0,last=0;
    const start=performance.now();
    const size=()=>{
      const d=Math.min(1.6,devicePixelRatio||1);
      w=canvas.clientWidth;h=canvas.clientHeight;
      canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);
    };
    const ro=new ResizeObserver(size);
    ro.observe(canvas);size();
    const sprite=document.createElement("canvas");
    sprite.width=sprite.height=80;
    const s=sprite.getContext("2d")!;
    const g=s.createRadialGradient(38,33,2,40,40,38);
    g.addColorStop(0,"#cefaff00");g.addColorStop(.61,"#b9f4ff22");g.addColorStop(.8,"#3182a555");
    g.addColorStop(.94,"#ffffffac");g.addColorStop(1,"#16648777");
    s.fillStyle=g;s.beginPath();s.arc(40,40,38,0,Math.PI*2);s.fill();
    s.lineCap="round";s.lineWidth=5;s.strokeStyle="#ffffffdb";s.beginPath();s.arc(39,39,30,3.86,4.58);s.stroke();
    s.lineWidth=3;s.beginPath();s.arc(41,40,29,.55,1.18);s.stroke();
    const random=Math.random;
    const field=Array.from({length:w<700?30:55},()=>({x:random(),y:random(),r:1+random()**3*10,v:random()*.035+.009}));
    const drops=Array.from({length:w<700?104:200},()=>{
      const a=random()*Math.PI*2,v=.18+random()*.75;
      return {x:Math.cos(a)*v,y:Math.sin(a)*v-.5,z:random()*1.06-.36,r:1.6+random()**3*12,delay:random()*.14};
    });
    const draw=(now:number)=>{
      raf=requestAnimationFrame(draw);
      const time=(now-start)/1000;
      if(now-last<(time<1.6?15:40))return;
      last=now;ctx.clearRect(0,0,w,h);
      const span=Math.min(w,h*1.55);
      for(const p of field){
        const y=(p.y+1-(time*p.v)%1)%1;
        const r=p.r*(w<640?.65:1);
        ctx.globalAlpha=.55*Math.min(1,y*7,(1-y)*7);
        ctx.drawImage(sprite,w*p.x+Math.sin(time*.9+p.x*23)*9,h*y,r*2,r*2);
      }
      if(!pulse||time>1.65)return;
      for(const p of drops){
        const u=time-p.delay;
        if(u<0||u>1.5)continue;
        const d=(1-Math.exp(-.8*u))/.8;
        const depth=1/Math.max(.15,1-p.z*d);
        const x=w*.5+span*p.x*d*depth;
        const y=h*.46+span*(p.y*d+.61*u*u)*depth;
        const r=p.r*depth*(w<700?.6:1);
        ctx.globalAlpha=Math.min(1,(1.5-u)*3,u*17);
        ctx.drawImage(sprite,x-r,y-r,r*2,r*2);
      }
    };
    raf=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(raf);ro.disconnect()};
  },[pulse,reduced]);
  return <canvas ref={ref} aria-hidden className="ft-spray"/>;
}
