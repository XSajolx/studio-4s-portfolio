// Deterministic mini-visuals. p = reveal progress 0..1, t = seconds (for idle motion)
(function(){
  function rng(seed){ let s = 0; for (const c of seed) s = (s*31 + c.charCodeAt(0))>>>0; return () => (s = (s*1664525 + 1013904223)>>>0) / 4294967296; }
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  function rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x,y,w,h,r) : ctx.rect(x,y,w,h); }
  function a(hex, al){ const n = parseInt(hex.slice(1),16); return `rgba(${n>>16},${(n>>8)&255},${n&255},${al})`; }
  function drawViz(ctx, kind, X, Y, W, H, p, t, color, seed){
    const R = rng(seed||kind); ctx.save();
    ctx.lineWidth = 1;
    const line = 'rgba(255,255,255,0.08)';
    if (kind === 'bars'){
      const n = 9, g = W*0.03, bw = (W - g*(n-1))/n;
      for (let i=0;i<n;i++){ const v = 0.25 + R()*0.7, e = ease(p*1.6 - i*0.07);
        const h = H*v*e*(1 + 0.03*Math.sin(t*2+i)); ctx.fillStyle = i===n-3 ? color : a(color,0.28);
        rr(ctx, X+i*(bw+g), Y+H-h, bw, h, 3); ctx.fill(); }
    } else if (kind === 'line'){
      for (let i=1;i<4;i++){ ctx.strokeStyle=line; ctx.beginPath(); ctx.moveTo(X,Y+H*i/4); ctx.lineTo(X+W,Y+H*i/4); ctx.stroke(); }
      const n=24, pts=[]; let v=0.5; for(let i=0;i<n;i++){ v=Math.min(.9,Math.max(.1,v+(R()-.45)*.25)); pts.push(v); }
      const lim = ease(p)*(n-1);
      ctx.beginPath(); for(let i=0;i<=lim;i++){ const x=X+W*i/(n-1), y=Y+H*(1-pts[i]); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }
      ctx.strokeStyle=color; ctx.lineWidth=2.5; ctx.stroke();
      ctx.lineTo(X+W*Math.floor(lim)/(n-1),Y+H); ctx.lineTo(X,Y+H); ctx.closePath();
      const gr=ctx.createLinearGradient(0,Y,0,Y+H); gr.addColorStop(0,a(color,.25)); gr.addColorStop(1,a(color,0)); ctx.fillStyle=gr; ctx.fill();
      const li=Math.floor(lim); ctx.fillStyle=color; ctx.beginPath(); ctx.arc(X+W*li/(n-1),Y+H*(1-pts[li]),4+Math.sin(t*4),0,7); ctx.fill();
    } else if (kind === 'donut'){
      const cx=X+W*0.3, cy=Y+H/2, r=Math.min(W*0.26,H*0.42), segs=[.46,.24,.18,.12]; let st=-Math.PI/2;
      ctx.lineWidth=r*0.32; segs.forEach((s,i)=>{ const en=st+s*Math.PI*2*ease(p); ctx.strokeStyle=i?a(color,0.6-i*0.15):color; ctx.beginPath(); ctx.arc(cx,cy,r,st,en); ctx.stroke(); st=en+0.04; });
      ctx.lineWidth=1; for(let i=0;i<4;i++){ const y=Y+H*0.22+i*H*0.17, e=ease(p*1.5-i*.1);
        ctx.fillStyle=i?a(color,0.6-i*0.15):color; rr(ctx,X+W*0.62,y,10,10,2); ctx.fill();
        ctx.fillStyle='rgba(255,255,255,0.18)'; rr(ctx,X+W*0.62+18,y+2,W*0.3*e*(0.5+R()*0.5),6,3); ctx.fill(); }
    } else if (kind === 'table'){
      const rows=6, rh=H/rows;
      for(let i=0;i<rows;i++){ const e=ease(p*1.8-i*0.12), y=Y+i*rh;
        ctx.globalAlpha=e; ctx.fillStyle= i===0?'rgba(255,255,255,0.06)':'transparent'; rr(ctx,X,y+2,W,rh-4,4); ctx.fill();
        ctx.fillStyle='rgba(255,255,255,0.22)'; rr(ctx,X+10,y+rh/2-3,W*0.28*(0.6+R()*0.4),6,3); ctx.fill();
        ctx.fillStyle='rgba(255,255,255,0.12)'; rr(ctx,X+W*0.42,y+rh/2-3,W*0.2,6,3); ctx.fill();
        if(i){ const ok=R()>0.25; ctx.fillStyle= ok? 'rgba(5,150,105,0.85)':'rgba(220,38,38,0.85)'; rr(ctx,X+W*0.75,y+rh/2-7,W*0.16,14,3); ctx.fill(); }
        ctx.strokeStyle=line; ctx.beginPath(); ctx.moveTo(X,y+rh); ctx.lineTo(X+W,y+rh); ctx.stroke(); }
      ctx.globalAlpha=1;
    } else if (kind === 'chat'){
      const msgs=[[0,.55],[1,.62],[0,.4],[1,.7]]; let y=Y+6; const bh=H/5.2;
      msgs.forEach(([me,w],i)=>{ const e=ease(p*2.2-i*0.35); if(e<=0) return; ctx.globalAlpha=e;
        const bw=W*w, x= me? X+W-bw : X; ctx.fillStyle= me? color : 'rgba(255,255,255,0.09)';
        rr(ctx,x,y+(1-e)*10,bw,bh,12); ctx.fill();
        ctx.fillStyle= me?'rgba(255,255,255,0.55)':'rgba(255,255,255,0.25)'; rr(ctx,x+12,y+bh/2-3+(1-e)*10,bw*0.6,6,3); ctx.fill();
        y+=bh+H*0.06; });
      ctx.globalAlpha=1;
      if(p>0.9){ for(let i=0;i<3;i++){ ctx.fillStyle=a(color,0.4+0.6*Math.abs(Math.sin(t*4-i*.6))); ctx.beginPath(); ctx.arc(X+14+i*12,Y+H-8,3.5,0,7); ctx.fill(); } }
    } else if (kind === 'nodes'){
      const n=11, P=[]; for(let i=0;i<n;i++) P.push([X+W*(0.08+R()*0.84), Y+H*(0.1+R()*0.8)]);
      const c=[X+W/2,Y+H/2];
      P.forEach((q,i)=>{ const e=ease(p*1.6-i*0.06); ctx.strokeStyle=a(color,0.35*e); ctx.beginPath(); ctx.moveTo(c[0],c[1]); ctx.lineTo(c[0]+(q[0]-c[0])*e,c[1]+(q[1]-c[1])*e); ctx.stroke();
        ctx.fillStyle='rgba(255,255,255,'+(0.5*e)+')'; ctx.beginPath(); ctx.arc(c[0]+(q[0]-c[0])*e,c[1]+(q[1]-c[1])*e,3+R()*3,0,7); ctx.fill(); });
      const pr=10+3*Math.sin(t*3); ctx.fillStyle=a(color,0.25); ctx.beginPath(); ctx.arc(c[0],c[1],pr*2*ease(p),0,7); ctx.fill();
      ctx.fillStyle=color; ctx.beginPath(); ctx.arc(c[0],c[1],pr*ease(p),0,7); ctx.fill();
    } else if (kind === 'pulse'){
      ctx.strokeStyle=line; for(let i=1;i<3;i++){ ctx.beginPath(); ctx.moveTo(X,Y+H*i/3); ctx.lineTo(X+W,Y+H*i/3); ctx.stroke(); }
      ctx.strokeStyle=color; ctx.lineWidth=2.5; ctx.beginPath(); const lim=ease(p)*W;
      for(let x=0;x<=lim;x+=3){ const ph=(x/W*4+t*0.6)%1; let v=0; if(ph>.45&&ph<.5)v=-0.8; else if(ph>.5&&ph<.55)v=0.5; else if(ph>.4&&ph<.45)v=0.15;
        const y=Y+H/2+v*H*0.42; x?ctx.lineTo(X+x,y):ctx.moveTo(X+x,y); } ctx.stroke();
    } else if (kind === 'timeline'){
      const rows=5, rh=H/rows;
      for(let i=0;i<rows;i++){ const y=Y+i*rh+rh*0.25; let x=X; ctx.fillStyle='rgba(255,255,255,0.05)'; rr(ctx,X,y,W,rh*0.5,3); ctx.fill();
        while(x<X+W){ const w=W*(0.05+R()*0.18), gap=W*(0.02+R()*0.08), e=ease(p*1.5-(x-X)/W*0.6-i*0.05); if(x+w>X+W)break;
          ctx.fillStyle= R()>0.3? a(color,0.85*e) : a('#F5A524',0.7*e); rr(ctx,x,y,w*e,rh*0.5,3); ctx.fill(); x+=w+gap; } }
    } else if (kind === 'kanban'){
      const cols=3, cw=(W-20)/cols;
      for(let c=0;c<cols;c++){ const x=X+c*(cw+10); ctx.fillStyle='rgba(255,255,255,0.04)'; rr(ctx,x,Y,cw,H,8); ctx.fill();
        ctx.fillStyle=c===2?'rgba(5,150,105,0.9)':c===1?a(color,0.9):'rgba(255,255,255,0.3)'; rr(ctx,x+10,Y+10,cw*0.35,6,3); ctx.fill();
        const k=[3,2,2][c]; for(let i=0;i<k;i++){ const e=ease(p*1.8-c*0.25-i*0.12); ctx.globalAlpha=e;
          ctx.fillStyle='rgba(255,255,255,0.08)'; rr(ctx,x+8,Y+26+i*(H*0.24)+(1-e)*12,cw-16,H*0.2,6); ctx.fill();
          ctx.fillStyle='rgba(255,255,255,0.22)'; rr(ctx,x+16,Y+34+i*(H*0.24)+(1-e)*12,(cw-32)*(0.4+R()*0.5),5,3); ctx.fill(); ctx.globalAlpha=1; } }
    } else { // grid
      const cols=7, rows=5, cw=W/cols, ch=H/rows;
      for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){ const e=ease(p*1.8-(r+c)*0.05), v=R();
        ctx.fillStyle = v>0.7? a(color,0.9*e) : v>0.4? a(color,0.35*e) : 'rgba(255,255,255,'+(0.06*e)+')';
        rr(ctx,X+c*cw+2,Y+r*ch+2,cw-4,ch-4,4); ctx.fill(); }
    }
    ctx.restore();
  }
  window.drawViz = drawViz; window.vizEase = ease; window.vizAlpha = a;
})();
