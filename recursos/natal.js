'use strict';
// Um único player por álbum. O primeiro play vem do gesto de abrir o presente.
;(() => {
  const audio = new Audio()
  audio.preload = 'metadata'
  audio.loop = true
  audio.setAttribute('playsinline', '')
  audio.src = new URL('../midia/natal-2026/boney-m-jingle-bells-fireplace-video-christmas-songs-128-ytshorts.savetube.me.mp3',document.currentScript.src).href

  const botoes = new Set()
  const efeitos = new Set()
  let aberto = false, pausado = false, lendo = false, tentativa = 0
  let contexto, musica, ruido, quadro, crescendo = 0
  const nivel = () => lendo ? .17 : .50

  // AudioParam faz o fade mesmo nos dispositivos que restringem o volume do elemento.
  function preparar(){
    const Contexto = window.AudioContext || window.webkitAudioContext
    if(!contexto && Contexto){
      try {
        contexto = new Contexto()
        const ganho = contexto.createGain()
        ganho.gain.value = .02
        ganho.connect(contexto.destination)
        contexto.createMediaElementSource(audio).connect(ganho)
        musica = ganho
      } catch {
        // Sem Web Audio, o elemento de áudio ainda reproduz a gravação.
      }
    }
    if(contexto && contexto.state!=='running') contexto.resume().catch(()=>{})
  }
  function volume(alvo,segundos=0){
    cancelAnimationFrame(quadro)
    if(musica){
      const g = musica.gain, agora = contexto.currentTime, de = g.value
      g.cancelScheduledValues(agora)
      g.setValueAtTime(segundos ? de : alvo,agora)
      if(segundos) g.linearRampToValueAtTime(alvo,agora+segundos)
      return
    }
    const t = performance.now(), de = audio.volume
    function mudar(agora){
      const f = segundos ? Math.max(0,Math.min(1,(agora-t)/(segundos*1000))) : 1
      try { audio.volume = de + (alvo-de)*f } catch { return }
      if(f<1) quadro=requestAnimationFrame(mudar)
    }
    mudar(t)
  }

  // Atrito de papel e contato da capa com a mesa, só ruído filtrado.
  function textura(atras,duracao,inicio,fim,pico,grave=false){
    if(!aberto || pausado || !contexto || contexto.state==='closed')return
    if(!ruido){
      ruido=contexto.createBuffer(1,contexto.sampleRate*2,contexto.sampleRate)
      const amostras=ruido.getChannelData(0)
      for(let i=0;i<amostras.length;i++)amostras[i]=Math.random()*2-1
    }
    const t=contexto.currentTime+atras
    const fonte=contexto.createBufferSource(), filtro=contexto.createBiquadFilter()
    const ganho=contexto.createGain()
    fonte.buffer=ruido
    filtro.type=grave?'lowpass':'bandpass'
    filtro.Q.value=grave ? .45:.72
    filtro.frequency.setValueAtTime(inicio,t)
    filtro.frequency.exponentialRampToValueAtTime(fim,t+duracao)
    const a=ganho.gain
    a.setValueAtTime(0,t)
    a.linearRampToValueAtTime(pico,t+duracao*(grave ? .04:.18))
    a.linearRampToValueAtTime(pico*.44,t+duracao*.41)
    a.linearRampToValueAtTime(pico*.76,t+duracao*.57)
    a.exponentialRampToValueAtTime(.0001,t+duracao)
    fonte.connect(filtro)
    filtro.connect(ganho)
    ganho.connect(contexto.destination)
    efeitos.add(fonte)
    fonte.onended=()=>{
      efeitos.delete(fonte)
      fonte.disconnect()
      filtro.disconnect()
      ganho.disconnect()
    }
    fonte.start(t,Math.random()*.5,duracao)
  }
  function pararEfeitos(){
    for(const fonte of efeitos){
      try { fonte.stop() } catch {}
    }
    efeitos.clear()
  }
  function folha(ms){
    if(!aberto || pausado || audio.paused || !contexto)return
    const normal=matchMedia('(max-aspect-ratio:11/10)').matches?990:1140
    const d=Math.min(1.3,Math.max(.22,(Number(ms)||normal)/1000))
    const cor=.9+Math.random()*.2
    textura(0,d*.46,1150*cor,3950*cor,.035)
    textura(d*.24,d*.68,3350*cor,720*cor,.049)
    textura(d*.78,d*.21,2100*cor,420*cor,.034)
  }
  function papel(){
    if(audio.paused)return
    textura(0,.18,4300,1250,.035)
    textura(.12,.43,1050,2950,.035)
    textura(.40,.37,2350,550,.030)
  }
  function capa(){
    textura(.53,.42,460,940,.033)
    textura(1.25,1.34,780,355,.039)
    textura(2.67,.27,245,110,.080,true)
    textura(2.69,.35,1320,490,.024)
  }

  const forma='<path d="M3 9h4l5-4v14l-5-4H3Z"/>'
  const ligado='<path d="M15.5 8.5a5.1 5.1 0 0 1 0 7M18.5 5a9.2 9.2 0 0 1 0 14"/>'
  const pausadoIcone='<path d="m16 10 5 5m-5 0 5-5"/>'
  function atualizar(){
    const soa=aberto && !pausado && !audio.paused && !audio.ended
    for(const b of botoes){
      b.title=soa?'Pausar música':'Tocar música'
      b.setAttribute('aria-label',b.title)
      b.setAttribute('aria-pressed',String(soa))
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+forma+(soa?ligado:pausadoIcone)+'</svg>'
    }
  }
  function tocar(inicial){
    if(!aberto||pausado)return
    preparar()
    const id=++tentativa
    crescendo=inicial?3:.38
    volume(.02)
    const inicio=audio.play()
    if(inicio)inicio.catch(()=>{
      if(id!==tentativa)return
      pararEfeitos()
      atualizar()
    })
    if(inicial)capa()
    atualizar()
  }
  function parar(){
    tentativa++
    crescendo=0
    pararEfeitos()
    audio.pause()
    volume(0)
    atualizar()
  }
  function alternar(){
    if(!aberto)return
    if(audio.paused){
      pausado=false
      tocar(false)
    }else{
      pausado=true
      parar()
    }
  }
  function conectar(b){
    if(!b||botoes.has(b))return
    b.type='button'
    b.classList.add('somNatal','round')
    b.addEventListener('click',alternar)
    botoes.add(b)
  }
  function incluir(id,antes){
    const base=document.getElementById(id)
    if(!base)return
    const b=document.createElement('button')
    base.parentElement.insertBefore(b,antes?base:null)
    conectar(b)
  }
  incluir('show',false)
  incluir('zoom',true)
  incluir('hideGallery',true)
  function conectarCarta(){
    conectar(document.getElementById('som-carta'))
    atualizar()
  }
  document.addEventListener('presente:pronto',conectarCarta)
  conectarCarta()
  const css=document.createElement('style')
  css.textContent='.gallery-header .somNatal{margin-left:auto}.dock .somNatal{color:#fff6dc}.dock .somNatal:hover{background:#ffffff21}.dock .somNatal:focus-visible{outline-offset:0} .light-top .somNatal{margin-right:2px}@media(max-width:550px){.dock-group{gap:0}.dock{width:98%;grid-template-columns:auto auto auto;justify-content:space-between}.dock-group button{min-width:37px;height:39px}.dock .somNatal{width:37px}.pager{gap:5px}#pageNo{font-size:.95rem;min-width:40px}.light-top .round{width:40px;height:40px}.gallery-header h2{font-size:1.55rem}}@media(max-width:370px){.dock-group button{min-width:32px;height:34px}.dock .somNatal{width:32px}.pager{gap:1px}.dock button svg{width:18px;height:18px}.light-top .round{width:35px}.light-top .actions{gap:0}}'
  document.head.append(css)
  audio.addEventListener('playing',()=>{
    if(!aberto||pausado){parar();return}
    if(crescendo)volume(nivel(),crescendo)
    crescendo=0
    atualizar()
  })
  audio.addEventListener('play',atualizar)
  for(const tipo of ['pause','error','ended'])audio.addEventListener(tipo,()=>{
    if(audio.paused || audio.error)pararEfeitos()
    atualizar()
  })
  window.somDoAlbum={
    abrir(){
      if(aberto)return
      aberto=true
      lendo=false
      tocar(true)
    },
    folha,papel,
    carta(ativa){
      if(lendo===!!ativa)return
      lendo=!!ativa
      if(aberto&&!pausado&&!audio.paused)volume(nivel(),1.05)
    },
    fechar(){
      aberto=false
      lendo=false
      parar()
      if(audio.readyState)audio.currentTime=0
    }
  }
})()
