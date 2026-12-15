'use strict'
// Cada faixa acompanha a curvatura da mesma folha, com frente e verso legíveis.
window.folhearAlbum = function({book, leaves, turn, retrato, atual, total, mostrar, concluiu}){
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)')
  const modo = new URLSearchParams(location.search).get('folhear')
  const suave = () => reduzir.matches && modo!=='1'
  const limitar = x => Math.min(1,Math.max(0,x))
  const px = n => n+'px'
  const criar = (pai,classe) => {
    const div=document.createElement('div')
    div.className=classe
    pai.append(div)
    return div
  }
  turn.inert=true
  let ativa=null, gesto=null, bloquearAte=0, fila=0
  function lados(){
    return {esq:leaves.querySelector('.left'),dir:leaves.querySelector('.right')}
  }

  function desenhista(frente,verso,unica){
    const discreta=suave()
    const largura=book.clientWidth
    const altura=book.clientHeight*.851
    const eixo=largura*(unica ? .07:.501)
    const papel=largura*(unica ? .838:.445)
    const margem=largura*(unica ? .023:.012)
    const conteudo=largura*(unica ? .807:.4325)
    turn.style.setProperty('--distancia',discreta?'none':px(papel*6.8))
    const n=unica?12:16
    const passo=papel/n
    const faixas=[]
    const sombra=criar(turn,'sombra-folha')
    sombra.style.width=px(papel)
    function face(pai,original,ladoB,inicio){
      const corte=criar(pai,'face-folha'+(ladoB?' verso-folha':''))
      const base=criar(corte,'papel-folha')
      base.style.width=px(papel)
      base.style.left=px(1.1-inicio)
      if(!original)return
      const copia=original.cloneNode(true)
      copia.style.left=px(ladoB?papel-conteudo-margem:margem)
      copia.style.width=px(conteudo)
      base.append(copia)
    }
    for(let i=0;i<n;i++){
      const faixa=criar(turn,'faixa')
      faixa.style.width=px(passo)
      face(faixa,frente,false,i*passo)
      face(faixa,verso,true,papel-(i+1)*passo)
      faixas.push({faixa,luz:criar(faixa,'luz-folha'),costas:false})
    }
    criar(turn,'argolas')
    // A lombada fica fixa. Integrar as tangentes mantém o comprimento do papel.
    return function pintar(progresso){
      const fase=progresso*(unica ? .615:1)
      const a=fase*Math.PI
      const arco=Math.sin(a)
      const curva=arco*(discreta ? .4 : unica ? 1.02 : .82)
      const caimento=discreta ? 0 : -altura*.034*arco
      const tom=u=>{
        const t=a+curva*(1-2*u)
        const sombra=Math.pow(Math.abs(Math.sin(t)),2.1)*.34+.055*arco
        const brilho=Math.pow(Math.max(0,Math.cos(t-1.03)),14)*.37*arco
        const nivel=sombra-brilho
        return nivel>=0?'rgba(57,29,9,'+nivel.toFixed(3)+')':'rgba(255,244,205,'+(-nivel).toFixed(3)+')'
      }
      let x=eixo,y=0,z=0,luzAnterior=tom(0)
      for(let i=0;i<n;i++){
        const item=faixas[i],u=(i+.5)/n
        const t=a+curva*(1-2*u),c=Math.cos(t),s=Math.sin(t)
        const dy=caimento*(.4+1.2*u)/papel
        const costas=discreta ? c<0 : c*(papel*6.8-z)+(x-eixo)*s<0
        if(item.costas!==costas){
          item.faixa.classList.toggle('de-costas',costas)
          item.costas=costas
        }
        // No verso, projetar a partir da outra borda evita espelhar o texto
        // e mantém a imagem e o papel no mesmo plano de composição.
        const matriz=costas
          ? [-c,-dy,-s,0, 0,1,0,0, s,0,-c,0, x+passo*c,y+passo*dy,z+passo*s,1]
          : [c,dy,s,0, 0,1,0,0, -s,0,c,0, x,y,z,1]
        item.faixa.style.transform='matrix3d('+matriz.join(',')+')'
        const luz=tom((i+1)/n)
        item.luz.style.setProperty('--a',costas?luz:luzAnterior)
        item.luz.style.setProperty('--b',costas?luzAnterior:luz)
        luzAnterior=luz
        x+=passo*c
        y+=passo*dy
        z+=passo*s
      }
      const extensao=.09+.84*arco
      const centro=eixo+(x-eixo)*.94+z*.1
      sombra.style.opacity=String(Math.min(1,arco*3.4)*(.8-.39*arco))
      sombra.style.transform='translate3d('+px(centro-papel*extensao/2)+','+px(z*.027)+',0) scaleX('+extensao+')'
    }
  }

  function terminar(confirmar){
    if(!ativa)return
    const a=ativa
    ativa=null
    cancelAnimationFrame(a.quadro)
    if(a.oculta)a.oculta.style.removeProperty('visibility')
    turn.replaceChildren()
    book.classList.remove('folheando')
    if(!confirmar)mostrar(a.origem)
    concluiu?.(confirmar)
    const proxima=fila
    fila=0
    if(proxima)virar(proxima)
  }

  function iniciar(delta){
    const origem=atual(),destino=origem+delta
    if(ativa||destino<0||destino>=total()||!delta)return false
    const ida=delta>0, unica=retrato.matches
    const antes=lados()
    mostrar(destino)
    if(modo==='0'||!book.clientWidth){concluiu?.(true);return false}
    const depois=lados()
    // Avançar e voltar percorrem a mesma geometria em sentidos opostos.
    const de=ida?antes:depois,para=ida?depois:antes
    if(!de.dir||(!unica&&!para.esq)){concluiu?.(true);return false}
    const oculta=ida?depois.esq:depois.dir
    const fixa=ida?antes.esq:antes.dir
    book.classList.add('folheando')
    const duracao=suave()?670:unica?990:1140
    window.somDoAlbum?.folha(duracao)
    if(!suave())window.presenteNatal?.faiscas(ida,unica,duracao)
    if(fixa)turn.append(fixa)
    const pintar=desenhista(de.dir,para.esq,unica)
    if(oculta)oculta.style.visibility='hidden'
    ativa={origem,oculta,ida,pintar,progresso:0,quadro:0,unica,largura:book.clientWidth,altura:book.clientHeight}
    pintar(ida?0:1)
    return true
  }

  function exibir(p){
    ativa.progresso=p
    ativa.pintar(ativa.ida?p:1-p)
  }
  function animar(final){
    const acao=ativa
    const de=acao.progresso,distancia=final-de
    if(Math.abs(distancia)<.003){terminar(!!final);return}
    const duracao=(suave() ? 670 : acao.unica ? 990 : 1140)*Math.pow(Math.abs(distancia),.78)
    let inicio
    function quadro(agora){
      if(ativa!==acao)return
      if(inicio===undefined)inicio=agora
      const u=limitar((agora-inicio)/duracao)
      if(u===1){terminar(!!final);return}
      const suavizar=u*u*(3-2*u)
      exibir(de+distancia*(.76*suavizar+.24*u))
      acao.quadro=requestAnimationFrame(quadro)
    }
    acao.quadro=requestAnimationFrame(quadro)
  }
  function virar(delta){
    if(ativa){
      if(!gesto&&atual()+delta>=0&&atual()+delta<total())fila=delta
      return
    }
    if(iniciar(delta))animar(1)
  }

  function cancelar(){
    fila=0
    gesto=null
    terminar(true)
  }
  book.addEventListener('pointerdown',e=>{
    if(!e.isPrimary){if(gesto)soltar(null);return}
    if(ativa||e.button!==0||book.closest('[inert]'))return
    bloquearAte=0
    gesto={id:e.pointerId,x:e.clientX,y:e.clientY,rumo:0,dist:0}
  })
  window.addEventListener('pointermove',e=>{
    const g=gesto
    if(!g||e.pointerId!==g.id)return
    const dx=e.clientX-g.x,dy=e.clientY-g.y
    if(!g.rumo){
      if(Math.max(Math.abs(dx),Math.abs(dy))<10)return
      if(Math.abs(dx)<1.25*Math.abs(dy)){gesto=null;return}
      g.rumo=dx<0?1:-1
      g.distancia=book.clientWidth*(retrato.matches ? .78:.70)
      try{book.setPointerCapture(g.id)}catch{}
      if(modo!=='0')iniciar(g.rumo)
    }
    g.dist=-dx*g.rumo
    if(ativa)exibir(limitar((g.dist-8)/g.distancia))
  },{passive:true})
  function soltar(e){
    const g=gesto
    if(!g||(e&&g.id!==e.pointerId))return
    gesto=null
    if(!g.rumo)return
    bloquearAte=performance.now()+390
    const confirmar=!!e&&e.type==='pointerup'&&g.dist>Math.min(55,g.distancia*.15)
    if(ativa)animar(confirmar?1:0)
    else if(confirmar&&modo==='0')virar(g.rumo)
  }
  window.addEventListener('pointerup',soltar)
  window.addEventListener('pointercancel',soltar)
  window.addEventListener('blur',()=>soltar(null))
  book.addEventListener('click',e=>{
    if(ativa||performance.now()<bloquearAte){
      e.preventDefault()
      e.stopPropagation()
    }
  },true)
  if(window.ResizeObserver){
    const observar=new ResizeObserver(()=>{
      if(ativa&&(book.clientWidth!==ativa.largura||book.clientHeight!==ativa.altura))cancelar()
    })
    observar.observe(book)
  }else window.addEventListener('resize',cancelar)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelar()})
  reduzir.addEventListener('change',cancelar)
  return {virar,cancelar}
}
