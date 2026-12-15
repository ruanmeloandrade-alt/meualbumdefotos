'use strict';
// Trilha compartilhada pelos álbuns natalinos. Uma única instância por página.
(()=>{
  const arquivo="boney-m-jingle-bells-fireplace-video-christmas-songs-128-ytshorts.savetube.me.mp3"
  const pasta=new URL('../midia/natal-2026/',document.currentScript.src)
  const opcoes=[arquivo,'natal.mp3','Natal.mp3']
  const audio=new Audio()
  audio.loop=true
  audio.preload='auto'
  audio.volume=.55
  audio.setAttribute('playsinline','')
  let pausaManual=false,esgotou=false,indice=0
  const botoes=[]
  const forma='<path d="M3 9h4l5-4v14l-5-4H3Z"/>'
  const ligado='<path d="M15.5 8.5a5.1 5.1 0 0 1 0 7M18.5 5a9.2 9.2 0 0 1 0 14"/>'
  const pausado='<path d="m16 10 5 5m-5 0 5-5"/>'
  function atualizar(){
    const soa=!audio.paused&&!audio.ended&&!esgotou
    for(const b of botoes){
      b.hidden=esgotou
      b.title=soa?'Pausar música':'Tocar música'
      b.setAttribute('aria-label',b.title)
      b.setAttribute('aria-pressed',String(soa))
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+forma+(soa?ligado:pausado)+'</svg>'
    }
  }
  function tocar(){
    if(pausaManual||esgotou||!audio.paused)return
    const inicio=audio.play()
    if(inicio)inicio.catch(atualizar)
  }
  function incluir(pai,antes){
    if(!pai)return
    const b=document.createElement('button')
    b.className='somNatal round'
    b.type='button'
    b.addEventListener('click',()=>{
      if(audio.paused){
        pausaManual=false
        tocar()
      }else{
        pausaManual=true
        audio.pause()
      }
      atualizar()
    })
    botoes.push(b)
    pai.insertBefore(b,antes||null)
  }
  const principal=document.getElementById('show')
  incluir(principal?.parentElement)
  const botaoZoom=document.getElementById('zoom')
  incluir(botaoZoom?.parentElement,botaoZoom)
  const botaoFechar=document.getElementById('hideGallery')
  incluir(botaoFechar?.parentElement,botaoFechar)
  const css=document.createElement('style')
  css.textContent='.gallery-header .somNatal{margin-left:auto}.dock .somNatal{color:#fff6dc}.dock .somNatal:hover{background:#ffffff21}.dock .somNatal:focus-visible{outline-offset:0} .light-top .somNatal{margin-right:2px}@media(max-width:550px){.dock-group{gap:0}.dock{width:98%;grid-template-columns:auto auto auto;justify-content:space-between}.dock-group button{min-width:37px;height:39px}.dock .somNatal{width:37px}.pager{gap:5px}#pageNo{font-size:.95rem;min-width:40px}.light-top .round{width:40px;height:40px}.gallery-header h2{font-size:1.55rem}}@media(max-width:370px){.dock-group button{min-width:32px;height:34px}.dock .somNatal{width:32px}.pager{gap:1px}.dock button svg{width:18px;height:18px}.light-top .round{width:35px}.light-top .actions{gap:0}}'
  document.head.append(css)
  atualizar()
  for(const tipo of ['playing','pause','play','ended'])audio.addEventListener(tipo,atualizar)
  function interacao(e){
    if(!e.isTrusted||e.target.closest?.('.somNatal')||pausaManual)return
    if(e.type==='keydown'&&(e.repeat||e.key==='Tab'||e.metaKey||e.altKey||e.ctrlKey))return
    tocar()
  }
  const eventos=['click','pointerup','touchend','keydown']
  for(const k of eventos)document.addEventListener(k,interacao,{capture:true,passive:true})
  function retirar(){for(const k of eventos)document.removeEventListener(k,interacao,true)}
  audio.addEventListener('playing',retirar,{once:true})
  function carregar(){
    audio.src=new URL(encodeURIComponent(opcoes[indice]),pasta).href
    tocar()
  }
  audio.addEventListener('error',()=>{
    if(++indice<opcoes.length){carregar();return}
    esgotou=true
    retirar()
    atualizar()
  })
  carregar()
})()
