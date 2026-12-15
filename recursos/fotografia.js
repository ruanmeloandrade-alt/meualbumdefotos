'use strict';
(()=>{
  const viewer=document.getElementById('viewer'),grande=document.getElementById('large'),frame=document.getElementById('frame')
  if(!viewer||!grande||!frame)return
  const modo=new URLSearchParams(location.search).get('folhear')
  const reduzido=matchMedia('(prefers-reduced-motion: reduce)')
  const animar=()=>modo!=='0'&&(modo==='1'||!reduzido.matches)&&typeof viewer.animate==='function'
  let ativa=null,saindo=null
  const limites=(w,h)=>({l:0,t:0,r:w,b:h})
  // Caixa original sem os cantos extras do retângulo já rotacionado.
  function medir(img,recorte){
    const r=img.getBoundingClientRect()
    const papel=img.closest('.print')
    const estilo=getComputedStyle(img)
    const angulo=papel?parseFloat(getComputedStyle(papel).getPropertyValue('--angle'))||0:0
    const a=angulo*Math.PI/180,c=Math.cos(a),s=Math.sin(a),k=c*c-s*s
    const w=(r.width*c-r.height*Math.abs(s))/k,h=(r.height*c-r.width*Math.abs(s))/k
    if(w<1||h<1||!img.naturalWidth||!img.naturalHeight)return
    const ajuste=estilo.objectFit==='cover'?Math.max:Math.min
    const escala=ajuste(w/img.naturalWidth,h/img.naturalHeight)
    const largura=img.naturalWidth*escala,altura=img.naturalHeight*escala
    const [px,py]=estilo.objectPosition.split(' ').map(n=>n.endsWith('%')?parseFloat(n)/100:.5)
    const x=(w-largura)*px,y=(h-altura)*py
    const dx=x+(largura-w)/2,dy=y+(altura-h)/2
    const cx=r.left+r.width/2+dx*c-dy*s,cy=r.top+r.height/2+dx*s+dy*c
    const v=limites(w,h)
    if(recorte){
      const corte=recorte.getBoundingClientRect()
      v.l=Math.max(0,corte.left-r.left); v.t=Math.max(0,corte.top-r.top)
      v.r=Math.min(w,corte.right-r.left); v.b=Math.min(h,corte.bottom-r.top)
    }
    const l=Math.max(0,v.l-x),t=Math.max(0,v.t-y)
    const dir=Math.max(0,largura+x-v.r),b=Math.max(0,altura+y-v.b)
    if(l+dir>=largura||t+b>=altura)return
    return {cx,cy,largura,altura,angulo,l,t,dir,b}
  }
  function pose(q,w,cx,cy,elevacao=0){
    const escala=q.largura/w
    return 'translate3d('+(q.cx-cx)+'px,'+(q.cy-cy-elevacao)+'px,0) rotate('+q.angulo+'deg) scale('+escala+')'
  }
  function corte(q){
    return 'inset('+[q.t/q.altura,q.dir/q.largura,q.b/q.altura,q.l/q.largura].map(n=>(n*100)+'%').join(' ')+')'
  }
  function imprimir(suporte,papel,q,s){
    const legenda=papel?.querySelector('.caption')
    const estilo=papel?getComputedStyle(papel):null
    const borda=estilo?parseFloat(estilo.paddingLeft)/s:4/s
    const rodape=legenda?legenda.offsetHeight/s:borda
    const placa=document.createElement('div')
    placa.className='foto-papel'
    Object.assign(placa.style,{left:(q.l/s-borda)+'px',right:(q.dir/s-borda)+'px',top:(q.t/s-borda)+'px',bottom:(q.b/s-rodape)+'px'})
    if(legenda){
      const texto=legenda.cloneNode(true)
      texto.className='foto-legenda'
      texto.style.height=rodape+'px'
      texto.style.setProperty('--letra',parseFloat(getComputedStyle(legenda).fontSize)/s+'px')
      placa.append(texto)
    }
    suporte.append(placa)
    return placa
  }
  function limpar(){
    const cena=ativa
    if(!cena)return
    ativa=null
    cena.animacoes.forEach(a=>a.cancel())
    cena.voo.remove()
    cena.botao.classList.remove('foto-retirada')
    viewer.classList.remove('foto-sobe','foto-desce')
  }
  function mover(voltando){
    if(!animar()||!viewer.open||!grande.src)return
    const galeria=document.querySelector('#contact[open]')
    const lista=galeria?galeria.querySelectorAll('.view img'):document.querySelectorAll('#leaves .print img')
    const foto=Array.from(lista).find(im=>im.src===grande.src)
    if(!foto||!foto.naturalWidth||!foto.getClientRects().length)return
    const botao=foto.closest('.print,.view')
    const rect=foto.getBoundingClientRect()
    if(!botao||rect.bottom<0||rect.top>innerHeight)return
    const origem=medir(foto,galeria?botao:null)
    const caixa=frame.getBoundingClientRect()
    if(!origem||!caixa.width||!caixa.height)return
    const proporcao=Math.min(caixa.width/foto.naturalWidth,caixa.height/foto.naturalHeight)
    const w=foto.naturalWidth*proporcao,h=foto.naturalHeight*proporcao
    const cx=caixa.left+caixa.width/2,cy=caixa.top+caixa.height/2
    const fim=voltando&&frame.classList.contains('zoomed')?medir(grande,frame):null
    const destino=fim||{cx,cy,largura:w,altura:h,angulo:0,l:0,t:0,dir:0,b:0}
    const voo=document.createElement('div')
    voo.className='foto-voo'
    voo.setAttribute('aria-hidden','true')
    Object.assign(voo.style,{left:(cx-w/2)+'px',top:(cy-h/2)+'px',width:w+'px',height:h+'px'})
    const escala=origem.largura/w
    const placa=imprimir(voo,foto.closest('.print'),origem,escala)
    const copia=new Image()
    copia.alt=''
    copia.src=foto.currentSrc||foto.src
    voo.append(copia)
    viewer.append(voo)
    const cena=ativa={voo,botao,voltando,animacoes:[]}
    botao.classList.add('foto-retirada')
    viewer.classList.add(voltando?'foto-desce':'foto-sobe')
    const options={duration:voltando?580:640,easing:'cubic-bezier(.36,.04,.24,1)',direction:voltando?'reverse':'normal',fill:'both'}
    const executar=(elemento,quadros)=>{
      const a=elemento.animate(quadros,options)
      cena.animacoes.push(a)
      return a
    }
    const inicio=pose(origem,w,cx,cy),final=pose(destino,w,cx,cy)
    const salto=pose({...origem,largura:origem.largura*1.055,angulo:origem.angulo*.86},w,cx,cy,Math.min(13,h*.024))
    const movimento=executar(voo,[
      {transform:inicio,filter:'drop-shadow(0 2px 2px #190c0333)',offset:0},
      {transform:salto,filter:'drop-shadow(0 18px 14px #160b0475)',offset:.105},
      {transform:final,filter:'drop-shadow(0 12px 24px #10080399)',offset:1}
    ])
    executar(copia,[{clipPath:corte(origem)},{clipPath:corte(origem),offset:.105},{clipPath:corte(destino)}])
    executar(placa,[{opacity:1},{opacity:1,offset:.16},{opacity:0,offset:.70},{opacity:0}])
    return movimento.finished.catch(()=>{}).then(()=>{if(ativa===cena)limpar()})
  }
  function interromper(){if(ativa&&!ativa.voltando)limpar()}
  viewer.addEventListener('close',()=>{if(!viewer.open){limpar();saindo=null}})
  viewer.addEventListener('pointerdown',interromper,true)
  viewer.addEventListener('keydown',e=>{
    if(ativa?.voltando&&e.key!=='Escape'){e.preventDefault();e.stopPropagation()}
    else if(e.key!=='Escape')interromper()
  },true)
  window.addEventListener('resize',limpar)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)limpar()})
  window.fotografiaNatal={
    abrir(auto){
      limpar()
      saindo=null
      if(!auto)try{mover(false)}catch{limpar()}
    },
    fechar(){
      if(saindo)return saindo
      limpar()
      try{saindo=mover(true)}catch{limpar()}
      return saindo
    }
  }
})()
