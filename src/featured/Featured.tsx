import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Heart, MessageCircle, Waves } from "lucide-react";
import { useLang, useLp, useT } from "@/i18n/lang";
import { usePrefersReducedMotion } from "@/hooks/nav";
import { Seo } from "@/components/Seo";
import { site } from "@/data/site";
import { range, labels } from "./range";
import { Spray } from "./Spray";
import { Artwork, photoSources } from "./Artwork";
import splash from "./splash.png";
import "./featured.css";

const items=range.filter(x=>x.visible);
const pad=(n:number)=>String(n).padStart(2,"0");
const likesKey="delsea-featured-favorites";

export default function Featured(){
  const t=useT(),lp=useLp(),lang=useLang();
  const cn=lang==="zh";
  if(!items.length)return <div className="wrap pt-40 pb-32">
    <Link className="btn btn-primary px-6 py-3" to={lp("/products")}>{t("Explore products","浏览产品")}</Link>
  </div>;
  return <Showcase cn={cn}/>;
}

function Showcase({cn}:{cn:boolean}){
  const t=useT(),lp=useLp(),reduced=usePrefersReducedMotion();
  const [params,setParams]=useSearchParams();
  const selected=Math.max(items.findIndex(p=>p.id===params.get("item")),0);
  const item=items[selected], n=items.length;
  const detail=params.get("view")==="specs";
  // Mounted once per visit. A product selection or a specs view only updates the query.
  const [intro,setIntro]=useState<"loading" | "splash" | "done">(
    () => reduced || detail ? "done" : "loading"
  );
  const [saved,setSaved]=useState<string[]>(()=>{
    try{const ids=JSON.parse(localStorage.getItem(likesKey)||"[]");return Array.isArray(ids)?ids:[]}catch{return []}
  });
  const drag=useRef<{x:number;y:number}|null>(null);
  const suppress=useRef(false);
  const wheel=useRef({sum:0,last:0,lock:0});
  const title=useRef<HTMLHeadingElement>(null);
  const prevDetail=useRef(detail);
  const liked=saved.includes(item.id);
  const save=()=>{
    const ids=liked?saved.filter(id=>id!==item.id):[...saved,item.id];
    setSaved(ids);try{localStorage.setItem(likesKey,JSON.stringify(ids))}catch{/* in-memory only */}
  };
  const show=(i:number,expanded=false)=>{
    const next=items[(i+n)%n];
    setParams({item:next.id,...(expanded?{view:"specs"}:{})},{replace:true});
    setIntro("done");
    if(expanded!==detail)window.scrollTo(0,0);
  };
  useEffect(()=>{
    if(prevDetail.current!==detail)title.current?.focus({preventScroll:true});
    prevDetail.current=detail;
  },[detail]);
  useEffect(()=>{
    if (reduced || detail) {
      setIntro("done");
      return;
    }
    if (intro !== "loading") return;
    let live = true;
    // Start the water particles even if the larger splash asset is still loading.
    const timeout = window.setTimeout(() => setIntro("splash"), 650);
    Promise.all([splash,...photoSources].map(src => {
      const image = new Image();
      image.src = src;
      return image.decode();
    })).catch(() => undefined).then(() => {
      if(live) setIntro("splash");
    });
    return () => { live = false; window.clearTimeout(timeout); };
  },[reduced,detail,intro]);
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.altKey||e.ctrlKey||e.metaKey||document.querySelector('[role="dialog"]'))return;
      if(e.key==="Escape" && detail)show(selected);
      if(!detail && (e.key==="ArrowRight"||e.key==="ArrowLeft")){
        e.preventDefault();show(selected+(e.key==="ArrowRight"?1:-1));
      }
    }
    document.addEventListener("keydown",key);
    return ()=>document.removeEventListener("keydown",key);
  });
  const whats=site.whatsappUrl+"?text="+encodeURIComponent(t(
    `Hello DELSEA, could you confirm current availability, specifications and pricing for ${item.name[0]}?`,
    `您好，请问${item.name[1]}目前的供货情况、规格和报价如何？`));
  const name=item.name[cn?1:0];
  const status=labels[item.status][cn?1:0];
  const positions=n===1?[0]:n===2?[0,1]:[-1,0,1];
  return (
    <section className={`ft ${detail?"ft-detail":""} ${intro==="loading"?"ft-loading":"ft-ready"} ${intro==="splash"?"ft-opening":""}`}
      aria-label={t("Featured seafood","精选海产品")}
      onWheel={e=>{
        if(detail||n===1||e.ctrlKey||e.metaKey)return;
        const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
        if(!horizontal && document.documentElement.scrollHeight>window.innerHeight+3)return;
        const v=wheel.current,now=performance.now();
        if(now-v.last>180)v.sum=0;
        v.last=now;
        if(now<v.lock)return;
        v.sum+=(horizontal?e.deltaX:e.deltaY)*(e.deltaMode===1?16:1);
        if(Math.abs(v.sum)>34){show(selected+Math.sign(v.sum));v.sum=0;v.lock=now+590}
      }}>
      <Seo title={t("Featured seafood | Delsea Exports","精选海产品 | Delsea Exports")} ogUrl={lp("/featured")}
        description={t("Explore featured frozen seafood from India and enquire about grades, packing and availability.","查看印度冷冻海产品精选系列，了解规格、包装和供应情况。")}/>
      <div className="ft-wash" aria-hidden />
      <Spray pulse={intro==="splash"?1:0} reduced={reduced}/>
      <div className="ft-top">
        {detail?<button type="button" className="ft-back" onClick={()=>show(selected)}><ArrowLeft size={17}/>{t("All featured","返回精选")}</button>:
          <span className="ft-kicker"><Waves size={20}/>{t("Featured seafood","精选海产品")}</span>}
      </div>
      <div className="ft-body">
        <div className="ft-window"
          onPointerDown={e=>{if(!e.isPrimary||detail||n===1)return;suppress.current=false;drag.current={x:e.clientX,y:e.clientY};}}
          onPointerMove={e=>{
            if(!drag.current||!e.isPrimary)return;
            const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;
            if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){drag.current=null;return}
            if(Math.abs(dx)>8){
              if(!e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.setPointerCapture(e.pointerId);
              suppress.current=true;e.currentTarget.style.setProperty("--drag",Math.min(90,Math.max(-90,dx*.52))+"px");
            }
          }}
          onPointerUp={e=>{
            const d=drag.current;drag.current=null;e.currentTarget.style.removeProperty("--drag");
            if(!d)return;
            if(Math.abs(e.clientX-d.x)>32)show(selected+(e.clientX<d.x?1:-1));
            setTimeout(()=>suppress.current=false,0);
          }}
          onPointerCancel={e=>{drag.current=null;e.currentTarget.style.removeProperty("--drag");suppress.current=false}}>
          <div className="ft-surface" aria-hidden/>
          <div className="ft-orbit">
          {positions.map(pos=>{
            const idx=(selected+pos+n)%n,p=items[idx],label=p.name[cn?1:0];
            if(detail&&pos!==0)return null;
            return <button type="button" key={p.id} className={`ft-piece ft-pos${pos} ft-kind${p.art}`}
              tabIndex={detail?-1:0} disabled={detail} aria-label={pos?label:t("View specifications for ","查看产品规格：")+name}
              onClick={()=>{if(!suppress.current)show(idx,pos===0)}}>
              <span className="ft-float"><Artwork art={p.art}/></span>
              {!!pos&&<span className="ft-side-label">{label}</span>}
            </button>;
          })}
          </div>
        </div>
        <div className="ft-info">
          {!detail&&n>1&&<div className="ft-steps" aria-label={t("Product navigation","产品导航")}>
            <button className="ft-arrow" aria-label={t("Previous product","上一个产品")} onClick={()=>show(selected-1)}><ArrowLeft/></button>
            <div className="ft-meter">
              <span>{pad(selected+1)}</span>
              {items.map((p,i)=><button key={p.id} aria-current={i===selected?"true":undefined} aria-label={p.name[cn?1:0]} onClick={()=>show(i)}><i/></button>)}
              <span>{pad(n)}</span>
            </div>
            <button className="ft-arrow" aria-label={t("Next product","下一个产品")} onClick={()=>show(selected+1)}><ArrowRight/></button>
          </div>}
          <div aria-live="polite" className="ft-name" key={item.id}>
            <h1 ref={title} tabIndex={-1} className="headline">{name}</h1>
            <p>{item.latin&&<em>{item.latin}</em>}{item.latin&&<span>·</span>}{t("India","印度")}</p>
            {!detail&&item.status!=="enquire"&&<div className="ft-status">{status}</div>}
          </div>
          {detail&&<>
            <div className="ft-status">{status}</div>
            <dl>{item.facts.map(([en,zh,value,zhValue])=><div key={en}><dt>{t(en,zh)}</dt><dd>{t(value,zhValue)}</dd></div>)}</dl>
          </>}
          <div className="ft-actions">
            {detail?<><Link className="ft-main" to={lp("/contact?product="+encodeURIComponent(item.product))}>{t("Request a quote","获取报价")} <ArrowRight size={17}/></Link>
              <a className="ft-whats" href={whats} target="_blank" rel="noreferrer"><MessageCircle size={18}/>WhatsApp</a></>:
              <button type="button" className="ft-main" onClick={()=>show(selected,true)}>{t("View specifications","查看规格")} <ArrowRight size={18}/></button>}
            <button type="button" onClick={save} className="ft-heart" aria-pressed={liked} title={liked?t("Remove from favourites","取消收藏"):t("Save favourite","收藏产品")} aria-label={t("Save favourite","收藏产品")}>
              <Heart size={19} fill={liked?"currentColor":"none"}/>
            </button>
          </div>
        </div>
      </div>
      {intro==="splash"&&!reduced&&!detail&&<div className="ft-intro" aria-hidden onAnimationEnd={e=>{if(e.target===e.currentTarget)setIntro("done")}}>
        <img src={splash} alt=""/>
      </div>}
    </section>
  );
}
