'use strict'
;(()=>{
  const id=s=>document.getElementById(s)
  const raiz=document.documentElement
  const entrada=id('boas-vindas'), inicio=id('inicio'), livro=id('book')
  const convite=id('convite'), abrir=id('abrir-presente'), luz=id('noite')
  const capa=id('espaco-capa'), estojo=id('estojo'), tampa=id('tampa')
  const base=entrada.querySelector('.corte-livro'), sombra=entrada.querySelector('.projecao-tampa')
  const dock=inicio.querySelector('.dock'), retrato=matchMedia('(max-aspect-ratio:11/10)')
  const vertical=matchMedia('(max-aspect-ratio:1/1)')
  const suave=()=>raiz.classList.contains('sereno')||!Element.prototype.animate
  const px=x=>x+'px'
  let etapa='fechado', inicios=[]
  function enfeites(){
    const topo=luz.querySelector('.mesa-topo')
    topo.replaceChildren()
    const pontos=vertical.matches?[[32.25,1.25],[40.7,4.8],[53.2,4.4],[64,2.4],[73.5,3.8],[83.4,4.7]]:
      [[49.2,1.1],[58.8,5.4],[65.6,3.8],[73.15,3.7],[78.65,13],[82.65,6.6]]
    for(const [x,y] of pontos){
      const el=document.createElement('i')
      el.className='luz-natal'
      el.style.cssText='left:'+x+'%;top:'+y+'%;--tempo:'+(2+Math.random()*3)+'s;--atraso:'+(-Math.random()*4)+'s'
      topo.append(el)
    }
    const poeira=id('po-dourado')
    poeira.replaceChildren()
    for(let i=0;i<(vertical.matches?10:20);i++){
      const el=document.createElement('i'),r=1.4+Math.random()*2+(i%4===3?4:0)
      let x=2+Math.random()*15
      if(i%2)x=100-x
      const y=6+Math.random()*99
      el.style.cssText='width:'+px(r)+';height:'+px(r)+';left:'+x+'%;top:'+y+'%;--x:'+px(34*Math.random()-17)+';--tempo:'+(8+Math.random()*9)+'s;--atraso:'+(-Math.random()*16)+'s'
      poeira.append(el)
    }
  }
  enfeites()
  vertical.addEventListener('change',enfeites)
  function faiscas(ida,unica,duracao){
    if(suave())return
    const n=5+Math.floor(Math.random()*4)
    for(let i=0;i<n;i++){
      const sp=document.createElement('i'), r=3+Math.random()*6
      sp.className='ouro-voando'
      sp.setAttribute('aria-hidden','true')
      sp.style.cssText='width:'+px(r)+';height:'+px(r)+';left:'+((ida?90:unica?9:7)+Math.random()*3)+'%;top:'+(79+Math.random()*9)+'%'
      livro.append(sp)
      const sentido=ida?-1:1
      const a=sp.animate([{opacity:0,transform:'translate(0,0) scale(.2)'},{opacity:.94,offset:.23,transform:'translate('+px(7*sentido)+',-6px) rotate(16deg)'},{opacity:0,transform:'translate('+px(sentido*(12+Math.random()*25))+','+px(-15-25*Math.random())+') rotate(75deg) scale(.4)'}],{duration:Math.min(duracao,560+Math.random()*520),delay:Math.random()*100,fill:'both',easing:'ease-out'})
      a.finished.then(()=>sp.remove(),()=>sp.remove())
    }
  }

  function limparEntrada(){
    for(const anim of inicios)anim.cancel()
    inicios=[]
  }
  function apresentar(){
    if(suave())return
    const inicial=(alvo,frames,delay,duration)=>{
      const a=alvo.animate(frames,{delay,duration,easing:'cubic-bezier(.24,.66,.24,1)',fill:'backwards'})
      inicios.push(a)
    }
    inicial(luz,[{opacity:0,filter:'brightness(.28)'},{opacity:1,filter:'brightness(1)'}],0,1420)
    inicial(luz.querySelector('.mesa-topo'),[{opacity:0},{opacity:1}],680,1460)
    inicial(capa,[{opacity:0,transform:'translateY(-9px) scale(.91)'},{opacity:1,transform:'none'}],650,2230)
    inicial(id('nome-capa'),[{filter:'brightness(.78)'},{filter:'brightness(1.6) drop-shadow(0 0 8px #ffcf697d)',offset:.53},{filter:'brightness(1) drop-shadow(0 1px 1px #000d)'}],2900,890)
    inicial(convite,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],3690,780)
  }

  // A capa está inicialmente no centro. O seu eixo encontra a lombada do
  // livro aberto e continua preso a ela, inclusive na animação inversa.
  async function movimentar(voltando){
    limparEntrada()
    const a=capa.getBoundingClientRect(), b=livro.getBoundingClientRect()
    const unica=retrato.matches
    const eixo=b.left+b.width*(unica ? .070:.501), meio=b.top+.486*b.height
    const lado=b.width*(unica ? .872:.462), h=b.height*.92
    const dx=eixo-a.left, dy=meio-(a.top+a.height/2)
    const sx=lado/a.width, sy=h/a.height
    const duracao=suave()?270:voltando?2460:3600
    const t0=voltando?'reverse':'normal'
    const grupo=[]
    const correr=(el,frames)=>{
      const anim=el.animate(frames,{duration:duracao,fill:'both',direction:t0,easing:'linear'})
      grupo.push(anim)
    }
    const ease='cubic-bezier(.35,0,.25,1)'
    const k=(offset,props,easing=ease)=>({offset,...props,easing})
    const op=(offset,opacity)=>k(offset,{opacity})
    const pos=(x,y,w,h)=>'translate3d('+px(x)+','+px(y)+',0) scale('+w+','+h+')'
    const rot=y=>'rotateY('+y+'deg)'
    raiz.classList.add('presente-fechado','em-abertura')
    if(suave()){
      correr(entrada,[op(0,1),op(.7,0),op(1,0)])
      correr(inicio,[op(0,0),op(1,1)])
    }else{
      estojo.style.transformOrigin='0 50%'
      livro.style.transformOrigin=(unica?'7%':'50.1%')+' 48.6%'
      const w=a.width*.04, lift=-a.height*.015
      const p=pos(dx,dy,sx,sy)
      correr(convite,[op(0,1),op(.135,0),op(1,0)])
      correr(luz,[k(0,{filter:'brightness(1)'}),k(.22,{filter:'brightness(1.14)'}),k(.7,{filter:'brightness(1)'}),k(1,{filter:'brightness(1)'})])
      correr(estojo,[k(0,{transform:pos(0,0,1,1)}),k(.277,{transform:pos(-w,lift,1.08,1.08)}),k(.59,{transform:p}),k(1,{transform:p})])
      correr(tampa,[
        k(0,{transform:rot(0)}),k(.28,{transform:rot(0)}),
        k(.39,{transform:rot(-13)},'cubic-bezier(.33,.16,.6,1)'),
        k(.784,{transform:rot(-180)}),k(1,{transform:rot(-180)})])
      correr(sombra,[k(0,{opacity:.68,transform:'scaleX(1)'}),k(.35,{opacity:.95,transform:'scaleX(1.04)'}),k(.55,{opacity:.2,transform:'scaleX(.2)'}),op(.66,0),op(1,0)])
      correr(base,[op(0,1),op(.33,1),op(.414,0),op(1,0)])
      correr(capa,[op(0,1),op(.69,1),op(.83,0),op(1,0)])
      const corte=unica?'inset(0 0 0 0)':'inset(0 0 0 50%)'
      const semCorte='inset(0 0 0 0)'
      const geral=pos(0,0,1,1)
      correr(livro,[
        k(0,{opacity:0,clipPath:corte,transform:pos(-dx,-dy,1/sx,1/sy)}),
        k(.277,{opacity:0,clipPath:corte,transform:pos(-dx-w,-dy+lift,1.08/sx,1.08/sy)}),
        k(.33,{opacity:1,clipPath:corte,transform:pos((-dx-w)*.89,(-dy+lift)*.89,1+(1.08/sx-1)*.89,1+(1.08/sy-1)*.89)},'ease-out'),
        k(.54,{opacity:1,clipPath:corte,transform:geral}),
        k(.713,{opacity:1,clipPath:semCorte,transform:geral}),
        k(.79,{opacity:1,clipPath:semCorte,transform:pos(0,1,1.004,.995)}),
        k(.9,{opacity:1,clipPath:semCorte,transform:geral}),
        k(1,{opacity:1,clipPath:semCorte,transform:geral})])
      correr(dock,[k(0,{opacity:0,transform:'translateY(7px)'}),k(.8,{opacity:0,transform:'translateY(7px)'}),k(1,{opacity:1,transform:'none'})])
    }
    await Promise.allSettled(grupo.map(a=>a.finished))
    entrada.hidden=!voltando
    raiz.classList.toggle('presente-fechado',voltando)
    raiz.classList.remove('em-abertura')
    for(const a of grupo)a.cancel()
    livro.style.removeProperty('transform-origin')
  }

  async function comecar(){
    if(etapa!=='fechado')return
    etapa='abrindo'
    entrada.inert=true
    try{window.somDoAlbum?.abrir()}catch{}
    document.dispatchEvent(new Event('presente:aberto'))
    try{await movimentar(false)}finally{
      entrada.hidden=true
      raiz.classList.remove('presente-fechado','em-abertura')
      inicio.inert=false
      etapa='aberto'
      livro.tabIndex=-1
      livro.focus({preventScroll:true})
    }
  }
  async function reviver(){
    if(etapa!=='aberto')return
    etapa='voltando'
    inicio.inert=true
    await window.livroNatal.reiniciar()
    entrada.hidden=false
    window.somDoAlbum?.papel()
    try{await movimentar(true)}finally{
      window.somDoAlbum?.fechar()
      entrada.inert=false
      raiz.classList.add('presente-fechado')
      raiz.classList.remove('em-abertura')
      etapa='fechado'
      abrir.focus({preventScroll:true})
    }
  }
  abrir.addEventListener('click',comecar)
  capa.addEventListener('click',comecar)
  window.presenteNatal={reviver,faiscas}
  document.dispatchEvent(new Event('presente:pronto'))
  apresentar()
})()
