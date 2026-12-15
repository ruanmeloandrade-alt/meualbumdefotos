'use strict'
/* Toda imagem vem da pasta de fotos deste álbum, sem endereços temporários. */
const dadosKamila=JSON.parse(document.getElementById('album-data').textContent)
const avisoCapa=document.getElementById('notice')
async function localizar(foto, i){
  const n=String(i+1).padStart(2,'0')
  const nomes=[...new Set([foto.src, 'Kamila '+n+'.webp',i===3?'Kamila  04.webp':foto.src, i===3?'Kamila 04(1).webp':foto.src, n+'.webp','Kamila '+n+'.jpg','Kamila '+n+'.jpeg','Kamila '+n+'.png'])]
  for(const candidato of nomes){
    const img=new Image()
    img.src='../midia/natal-2026/'+encodeURIComponent(candidato)
    try{
      await img.decode()
      if(img.naturalWidth>0&&img.naturalHeight>0) return {...foto,src:candidato,w:img.naturalWidth,h:img.naturalHeight}
    }catch{}
  }
  return null
}
async function abrirAlbum(){
  avisoCapa.hidden=false
  avisoCapa.textContent='Abrindo o álbum…'
  const fotos=await Promise.all(dadosKamila.fotos.map(localizar))
  if(fotos.some(x=>!x)){
    avisoCapa.textContent='As fotos ainda não estão disponíveis.'
    const tentar=document.createElement('button')
    tentar.textContent='Tentar novamente'
    tentar.onclick=()=>location.reload()
    avisoCapa.append(tentar)
    return
  }
  avisoCapa.hidden=true
  document.querySelector('nav.dock').hidden=false
  iniciar({...dadosKamila,fotos})
}
function iniciar(album) {
const icons = {
  logo:'<svg viewBox="0 0 46 44"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m10 10-3 .9a3 3 0 0 0-2.2 3.7l5.9 23.9a3 3 0 0 0 3.6 2.2L32 36.5"/><path d="M29 6H15a3 3 0 0 0-3 3v24a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V17M12 29l8-9 6 6 4-4 10 9"/><circle cx="22" cy="14" r="2.5"/></g><path fill="currentColor" stroke="none" d="M38 0c.9 6.5 2.1 7.9 8 9-5.9 1.1-7.1 2.5-8 9-.9-6.5-2.1-7.9-8-9 5.9-1.1 7.1-2.5 8-9Z"/></svg>',
  branch:'<svg viewBox="0 0 54 36" style="stroke-width:1.35"><path d="M52 28Q34 25 8 9M40 25Q30 16 30 8M31 17l-1-7m4 9 1-8m2 11 3-8m0 11 4-6M29 19Q15 20 5 15m14 4-8 2m13-1-7 4m11-4-6 6m-4-11-4-8m9 10-3-7m7 9-2-6M7 9l-5-5m7 6-7-1m10 2L8 4"/><g fill="currentColor" stroke="none"><circle cx="32" cy="27" r="2.8"/><circle cx="39" cy="30" r="2.15"/><path d="M46 1c.65 5.7 1.6 6.6 6.5 7.5C47.6 9.4 46.65 10.3 46 16c-.65-5.7-1.6-6.6-6.5-7.5C44.4 7.6 45.35 6.7 46 1Z"/></g></svg>',
  star:'<svg viewBox="0 0 24 24" style="stroke-width:1.2"><path d="M12 1Q13 11 21 12Q13 13 12 23Q11 13 3 12Q11 11 12 1Z"/><path d="m5 5 2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list:'<rect x="3" y="3.5" width="18" height="7" rx="1.2"/><rect x="3" y="14" width="18" height="7" rx="1.2"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.5 6.6-4m-6.6 7 6.6 4"/>',
  play:'<path d="M6 4.6q0-2.1 1.9-1L20 10.7q1.8 1.3 0 2.6L7.9 20.4Q6 21.5 6 19.4Z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M7.8 5v14M16.2 5v14" stroke-width="4"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  download:'<path d="M12 2.7v12.5m-5-5 5 5 5-5M3.5 15.5v3.3a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-3.3"/>',
  heart:'<path d="M12 21C10.5 19.7 2 14.2 2 8.3 2 2.5 8.8 1 12 6c3.2-5 10-3.5 10 2.3 0 5.9-8.5 11.4-10 12.7Z"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  zoomin:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7.5 10.5h6m-3-3v6"/>',
  zoomout:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7.5 10.5h6"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15.5 5V4.7A1.7 1.7 0 0 0 13.8 3h-9A1.8 1.8 0 0 0 3 4.8v9a1.7 1.7 0 0 0 1.7 1.7H5"/>'
}
function icon(name){
  const svg=icons[name]
  return svg.startsWith('<svg') ? svg.replace('<svg ','<svg aria-hidden="true" ') : '<svg aria-hidden="true" viewBox="0 0 24 24">'+svg+'</svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)})

const el=id=>document.getElementById(id)
const fotos=album.fotos, todas=fotos.map((_,i)=>i)
const src=i=>'../midia/natal-2026/'+encodeURIComponent(fotos[i].src)
const nome=i=>album.id+'-'+String(i+1).padStart(2,'0')+'.'+fotos[i].src.split('.').pop()
const capa=3
const chave='album:v1:'+album.id
const galeria=el('gallery'),viewer=el('viewer'),grande=el('large'),frame=el('frame')
const selecionadas=()=>todas.filter(i=>curtidas.has(fotos[i].src))
const pressionar=(botao,ativo)=>botao.setAttribute('aria-pressed',String(ativo))
const rotulo=(botao,texto)=>{botao.title=texto;botao.setAttribute('aria-label',texto)}
let curtidas=new Set(),somenteFavoritas=false,armazenamento=true,avisoId
try {curtidas=new Set(JSON.parse(localStorage.getItem(chave)||'[]'))}catch{armazenamento=false}
function aviso(mensagem){
  clearTimeout(avisoId)
  el('toast').textContent=mensagem
  el('toast').classList.add('active')
  avisoId=setTimeout(()=>el('toast').classList.remove('active'),3400)
}
function marcar(botao,i){
  const ativa=curtidas.has(fotos[i].src)
  pressionar(botao,ativa)
  rotulo(botao,(ativa?'Remover das favoritas':'Favoritar foto')+' • '+(i+1))
}
function favoritar(i){
  const foto=fotos[i].src
  if(curtidas.has(foto)) curtidas.delete(foto)
  else curtidas.add(foto)
  try {localStorage.setItem(chave,JSON.stringify([...curtidas]))}catch{armazenamento=false}
  marcar(el('fav-'+i),i)
  if(viewer.open)marcar(el('like'),i)
  filtrar(somenteFavoritas)
  if(!armazenamento&&!viewer.open)aviso('Favoritas disponíveis apenas enquanto esta página estiver aberta.')
}
function filtrar(ativas){
  somenteFavoritas=ativas
  const n=selecionadas().length
  pressionar(el('all'),!ativas)
  pressionar(el('favorites'),ativas)
  el('nlikes').hidden=n===0
  el('nlikes').textContent=n
  for(const i of todas)el('foto-'+i).hidden=ativas&&!curtidas.has(fotos[i].src)
  document.querySelector('.empty').hidden=!ativas||n>0
  document.querySelector('.favnote').hidden=!ativas||!n
  if(!armazenamento)document.querySelector('.favnote p').textContent='As favoritas ficam salvas enquanto esta página estiver aberta.'
}
function modo(unica){
  galeria.classList.toggle('single',unica)
  pressionar(el('grid'),!unica)
  pressionar(el('list'),unica)
}
for(const i of todas){
  const item=document.createElement('article')
  item.className='photo'+(fotos[i].larga?' wide':'')
  item.id='foto-'+i
  if(fotos[i].foco)item.style.setProperty('--foco',fotos[i].foco)
  if(fotos[i].celular)item.style.setProperty('--celular',fotos[i].celular)
  const abrir=document.createElement('button')
  abrir.className='view'
  abrir.setAttribute('aria-label','Ampliar foto '+(i+1)+' • '+fotos[i].alt)
  abrir.onclick=()=>exibir(i,false,somenteFavoritas)
  const imagem=new Image()
  imagem.alt=fotos[i].alt
  imagem.loading='lazy'
  imagem.decoding='async'
  imagem.src=src(i)
  abrir.append(imagem)
  const coracao=document.createElement('button')
  coracao.className='like round'
  coracao.id='fav-'+i
  coracao.innerHTML=icon('heart')
  coracao.onclick=()=>favoritar(i)
  marcar(coracao,i)
  const baixarFoto=document.createElement('a')
  baixarFoto.className='save round'
  baixarFoto.href=src(i)
  baixarFoto.download=nome(i)
  baixarFoto.innerHTML=icon('download')
  rotulo(baixarFoto,'Baixar foto '+(i+1))
  item.append(abrir,coracao,baixarFoto)
  galeria.append(item)
}
el('count').textContent=fotos.length
el('all').onclick=()=>filtrar(false)
el('back').onclick=()=>{filtrar(false);el('all').focus()}
el('favorites').onclick=()=>filtrar(true)
el('grid').onclick=()=>modo(false)
el('list').onclick=()=>modo(true)
filtrar(false)

const share=el('sharing'),url=new URL(location.href)
url.search=''
url.hash=''
el('url').value=url.href
el('share').onclick=async()=>{
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
    try{await navigator.share({title:document.title,url:url.href});return}
    catch(e){if(e.name==='AbortError')return}
  }
  share.showModal()
}
el('cancel').onclick=()=>share.close()
share.onclick=e=>{
  const r=share.getBoundingClientRect()
  if(e.target===share&&(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right))share.close()
}
el('url').onclick=()=>el('url').select()
el('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(url.href)
    share.close()
    aviso('Link do álbum copiado.')
  }catch{
    el('url').select()
    el('copy').lastElementChild.textContent='Selecione e copie o link acima'
  }
}


let vendoFavoritas=false,fila=todas,pos=0,relogio,rodando=false,toque=null,ampliada=false,arrastou=false
const progresso=document.querySelector('.progress')
function zoom(ativo,x=.5,y=.5){
  ampliada=ativo
  frame.classList.toggle('zoomed',ativo)
  if(ativo){
    tocar(false)
    frame.scrollTo((frame.scrollWidth-frame.clientWidth)*x,(frame.scrollHeight-frame.clientHeight)*y)
  }else frame.scrollTo(0,0)
  el('zoom').innerHTML=icon(ativo?'zoomout':'zoomin')
  rotulo(el('zoom'),ativo?'Reduzir':'Ampliar')
}
function armar(){
  clearTimeout(relogio)
  progresso.classList.remove('running')
  if(!rodando||!viewer.open||!grande.complete||!grande.naturalWidth)return
  void progresso.offsetWidth
  progresso.classList.add('running')
  relogio=setTimeout(()=>{
    if(pos===fila.length-1)tocar(false)
    else mudar(1)
  },5000)
}
function tocar(ativo){
  rodando=ativo
  el('play').innerHTML=icon(ativo?'pause':'play')
  rotulo(el('play'),ativo?'Pausar apresentação':'Iniciar apresentação')
  armar()
}
function carregar(){
  const i=fila[pos]
  zoom(false)
  el('position').textContent=(pos+1)+' / '+fila.length
  el('single').href=src(i)
  el('single').download=nome(i)
  marcar(el('like'),i)
  el('error').hidden=true
  frame.classList.add('waiting')
  el('zoom').disabled=true
  grande.hidden=true
  grande.alt=fotos[i].alt
  grande.onload=()=>{
    grande.hidden=false
    el('zoom').disabled=false
    frame.classList.remove('waiting')
    armar()
  }
  grande.onerror=()=>{
    frame.classList.remove('waiting')
    el('error').hidden=false
    tocar(false)
  }
  grande.src=src(i)
}
function mudar(passo){
  clearTimeout(relogio)
  progresso.classList.remove('running')
  pos=(pos+passo+fila.length)%fila.length
  carregar()
}
function exibir(i,auto=false,favoritas=false){
  vendoFavoritas=favoritas
  fila=favoritas?selecionadas():indexDialog.open?[...todas]:[...ordem]
  pos=Math.max(0,fila.indexOf(i))
  for(const id of ['prev','next','play'])el(id).hidden=fila.length<2
  viewer.showModal()
  el('close').focus({preventScroll:true})
  history.pushState({album:album.id},'',location.href)
  carregar()
  tocar(auto)
}
function fechar(){
  if(!viewer.open)return
  tocar(false)
  viewer.close()
  if(history.state?.album===album.id)history.back()
}
addEventListener('popstate',()=>{if(viewer.open){tocar(false);viewer.close()}})
viewer.oncancel=e=>{e.preventDefault();fechar()}
viewer.onclose=()=>{if(somenteFavoritas&&!selecionadas().length)el('favorites').focus({preventScroll:true})}
el('show').onclick=()=>exibir(capa,true)

el('close').onclick=fechar
el('prev').onclick=()=>mudar(-1)
el('next').onclick=()=>mudar(1)
el('zoom').onclick=()=>zoom(!ampliada)
el('retry').onclick=carregar
el('play').onclick=()=>{
  if(!rodando&&pos===fila.length-1)mudar(1)
  if(ampliada)zoom(false)
  tocar(!rodando)
}
el('like').onclick=()=>{
  favoritar(fila[pos])
  if(vendoFavoritas&&!curtidas.has(fotos[fila[pos]].src)){
    fila=selecionadas()
    if(!fila.length){fechar();return}
    pos%=fila.length
    for(const id of ['prev','next','play'])el(id).hidden=fila.length<2
    if(fila.length<2)tocar(false)
    carregar()
  }
}
grande.onclick=e=>{
  if(arrastou){arrastou=false;return}
  const r=grande.getBoundingClientRect()
  zoom(!ampliada,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
}
frame.addEventListener('touchstart',e=>{
  arrastou=false
  toque=e.touches.length===1&&!ampliada?e.touches[0]:null
},{passive:true})
frame.addEventListener('touchend',e=>{
  if(!toque)return
  const dx=e.changedTouches[0].clientX-toque.clientX,dy=e.changedTouches[0].clientY-toque.clientY
  toque=null
  if(Math.abs(dx)>42&&Math.abs(dx)>1.3*Math.abs(dy)){
    e.preventDefault()
    arrastou=true
    if(fila.length>1)mudar(dx>0?-1:1)
    setTimeout(()=>{arrastou=false},360)
  }
},{passive:false})
viewer.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault()
    if(fila.length>1)mudar(e.key==='ArrowRight'?1:-1)
  }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&rodando)tocar(false)})

function zipFotos(lista) {
  const tabela=Uint32Array.from({length:256},(_,c)=>{
    for(let i=0;i<8;i++) c=(c>>>1)^(c&1?0xedb88320:0)
    return c
  })
  function crc32(dados) {
    let c=-1
    for(let i=0;i<dados.length;i++) c=tabela[(c^dados[i])&255]^(c>>>8)
    return ~c>>>0
  }
  const u16=n=>[n&255,n>>>8&255],u32=n=>[...u16(n),...u16(n>>>16)]
  const arquivos=[],indice=[],d=new Date()
  const hora=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1)
  const data=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate()
  let offset=0,tamanho=0
  for(const {nome,dados} of lista){
    if(!/^[A-Za-z0-9_-]+\.[A-Za-z0-9]+$/.test(nome)||nome.length>65535)throw Error('Nome de arquivo inválido')
    const nomeBytes=Uint8Array.from(nome,c=>c.charCodeAt(0))
    const n=dados.length
    const cab=[...u16(20),0,0,0,0,...u16(hora),...u16(data),...u32(crc32(dados)),...u32(n),...u32(n),...u16(nome.length),0,0]
    arquivos.push(new Uint8Array([80,75,3,4,...cab]),nomeBytes,dados)
    indice.push(new Uint8Array([80,75,1,2,20,0,...cab,0,0,0,0,0,0,0,0,0,0,...u32(offset)]),nomeBytes)
    offset+=30+nome.length+n
    tamanho+=46+nome.length
  }
  if(lista.length>=65535||tamanho+offset>=0xffffffff)throw Error('Álbum grande demais para ZIP')
  const total=u16(lista.length)
  return arquivos.concat(indice,[new Uint8Array([80,75,5,6,0,0,0,0,...total,...total,...u32(tamanho),...u32(offset),0,0])])
}
async function baixar(botao, conjunto){
  const original=botao.innerHTML
  botao.disabled=true
  botao.setAttribute('aria-busy','true')
  botao.innerHTML=icon('download')+'<span class="btn-text">Preparando…</span>'
  aviso('Preparando '+(conjunto.length===1?'1 foto':conjunto.length+' fotos')+' para baixar…')
  try{
    const lista=await Promise.all(conjunto.map(async i=>{
      const r=await fetch(src(i),{cache:'force-cache'})
      if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw Error('Foto indisponível')
      return {nome:nome(i),dados:new Uint8Array(await r.arrayBuffer())}
    }))
    const arquivo=new Blob(zipFotos(lista),{type:'application/zip'})
    const a=document.createElement('a')
    a.href=URL.createObjectURL(arquivo)
    a.download=album.id+(botao===el('downloadFav')?'-favoritas':'')+'.zip'
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(()=>URL.revokeObjectURL(a.href),60000)
    aviso('Arquivo ZIP pronto para baixar.')
  }catch{
    aviso('Não foi possível preparar o ZIP. Tente de novo ou baixe uma foto por vez.')
  }finally{
    botao.disabled=false
    botao.removeAttribute('aria-busy')
    botao.innerHTML=original
  }
}
el('download').onclick=e=>baixar(e.currentTarget,todas)
el('downloadFav').onclick=e=>baixar(e.currentTarget,selecionadas())

const book=el('book'), leaves=el('leaves'),turn=el('turn'),indexDialog=el('contact')
const retrato=matchMedia('(max-aspect-ratio:11/10)')
const ordem=[capa,2,0,1,4,5,6]
const folios=[[2,capa],[0,1],[4,5],[6,null]]
const paginacao=()=>retrato.matches?ordem.map(i=>[i]):folios
let pagina=0,virando=false,toqueFolha=null,ignorarClique=false
const desenhos={
 heart:'<svg viewBox="0 0 52 43" fill="none" stroke="currentColor" style="stroke-width:2.3"><path d="M26 40C16 30-1 16 4 8 9-2 21 7 24 15 30 3 41-3 47 5 54 17 33 34 26 40M25 39C16 22 3 20 6 8M24 17C32 2 51-4 47 11"/></svg>',
 stars:'<svg viewBox="0 0 76 64" stroke="currentColor" style="stroke-width:2.1"><path d="M28 6Q30 31 50 33Q29 33 26 58Q24 35 5 32Q27 30 28 6ZM59 1Q59 16 71 17Q58 19 58 32Q56 19 47 17Q58 15 59 1Z"/><path d="M59 41l-2 16m-8-9 18 2M8 12l5 6M10 53l5-6"/></svg>',
 arrow:'<svg viewBox="0 0 74 33" stroke="currentColor" style="stroke-width:2.6"><path d="M2 26Q35 5 70 16M56 3l15 13q-14 2-20 11M70 16l-11 5"/></svg>'
}
function nova(tag,estilo,pai,txt){
  const n=document.createElement(tag)
  n.className=estilo
  if(txt)n.textContent=txt
  pai.append(n)
  return n
}
function desenho(pai,classe,qual){
  const n=nova('span',classe,pai)
  n.setAttribute('aria-hidden','true')
  n.innerHTML=desenhos[qual]
}
function botaoFolha(folha,delta,label){
  const btn=nova('button','inknav '+(delta>0?'fwd':'back'),folha)
  btn.type='button'
  btn.setAttribute('aria-label',label)
  const inicio=label==='Voltar ao início'
  if(inicio)btn.classList.add('inicio')
  if(delta<0)btn.innerHTML=desenhos.arrow
  if(!retrato.matches||delta>0||inicio)btn.append(document.createTextNode(label))
  if(delta>0)btn.insertAdjacentHTML('beforeend',desenhos.arrow)
  btn.onclick=()=>virar(delta)
}
function folha(i,esquerda){
  const primeira=!pagina,ultima=pagina===paginacao().length-1
  if(i===null){
    const carta=nova('div','leaf right wish',leaves)
    const ramalhete=nova('img','pine',carta)
    ramalhete.alt=''
    ramalhete.src='../recursos/ramo.png'
    nova('p','salute',carta,'Feliz Natal,')
    nova('p','salute',carta,album.nome+'!')
    desenho(carta,'scribble','heart')
    nova('span','',carta,album.data)
    desenho(carta,'stars','stars')
    botaoFolha(carta,-pagina,'Voltar ao início')
    return
  }
  const tipo=primeira?(esquerda?'titleleaf':'coverleaf'):'memory'+(fotos[i].larga?' landscape':'')+(!esquerda&&ultima?' end':'')
  const f=nova('div','leaf '+(esquerda?'left ':'right ')+tipo,leaves)
  if(primeira&&(esquerda||retrato.matches)){
    nova('div','edition-label',f,album.edicao)
    nova('div','name',f,album.nome)
  }
  const fita=primeira?(esquerda?'plaid':'double'):(i%2?'plaid':'double')
  const print=nova('button','print '+fita,f)
  print.type='button'
  print.style.setProperty('--ratio',String(fotos[i].w/fotos[i].h))
  print.dataset.idx=String(i+1)
  print.setAttribute('aria-label','Ampliar • '+fotos[i].alt)
  print.onclick=()=>exibir(i)
  const img=nova('img','',print)
  img.draggable=false
  img.alt=fotos[i].alt
  if(fotos[i].foco&&i!==capa)print.style.setProperty('--focus',fotos[i].foco)
  img.src=src(i)
  const legenda=nova('span','caption',print,album.anotacoes[i])
  if(i===capa||i===1)desenho(legenda,'','heart')
  if(primeira&&esquerda)desenho(f,'scribble','heart')
  if(!primeira&&ultima&&!esquerda)nova('div','photo-note',f,'Feliz Natal, '+album.nome+'!')
  desenho(f,'stars','stars')
  const pine=nova('img','pine',f)
  pine.alt=''
  pine.src='../recursos/ramo.png'
  if(esquerda||retrato.matches){
    if(!primeira)botaoFolha(f,-1,'Voltar')
  }
  if(!esquerda)botaoFolha(f,ultima?-pagina:1,ultima?'Voltar ao início':'Virar a página')
}
function montar(){
  const pags=paginacao(),par=pags[pagina]
  leaves.replaceChildren()
  par.forEach((i,j)=>folha(i,!retrato.matches&&j===0&&par.length>1))
  el('previousSheet').disabled=pagina===0
  el('nextSheet').disabled=pagina===pags.length-1
  el('pageNo').textContent=(pagina+1)+' / '+pags.length
  el('pageNo').setAttribute('aria-label','Página '+(pagina+1)+' de '+pags.length)
}
function virar(passo){
  if(virando||pagina+passo<0||pagina+passo>=paginacao().length)return
  const lado=passo>0?'.right':'.left'
  const antigo=leaves.querySelector(retrato.matches?'.right':lado)
  pagina+=passo
  montar()
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
  virando=true
  const novo=leaves.querySelector(passo>0&&!retrato.matches?'.left':'.right')
  for(const [n,baixo] of [[antigo,false],[novo,true]]){
    if(!n)continue
    const copia=nova('div','turned'+(passo<0?' return':'')+(baixo?' under':''),turn)
    copia.inert=true
    copia.append(n.cloneNode(true))
  }
  setTimeout(()=>{turn.replaceChildren();virando=false},retrato.matches?535:675)
}
retrato.addEventListener('change',()=>{
  const previa=retrato.matches?folios[pagina].filter(i=>i!==null).at(-1):ordem[pagina]
  pagina=Math.max(0,paginacao().findIndex(p=>p.includes(previa)))
  turn.replaceChildren()
  montar()
})
book.addEventListener('touchstart',e=>{
  toqueFolha=e.touches.length===1?e.touches[0]:null
  ignorarClique=false
},{passive:true})
book.addEventListener('touchend',e=>{
  if(!toqueFolha)return
  const dx=e.changedTouches[0].clientX-toqueFolha.clientX,dy=e.changedTouches[0].clientY-toqueFolha.clientY
  toqueFolha=null
  if(Math.abs(dx)>38&&Math.abs(dx)>1.25*Math.abs(dy)){
    e.preventDefault()
    ignorarClique=true
    virar(dx>0?-1:1)
    setTimeout(()=>ignorarClique=false,360)
  }
},{passive:false})
book.addEventListener('click',e=>{if(ignorarClique){e.preventDefault();e.stopPropagation()}},true)
el('previousSheet').onclick=()=>virar(-1)
el('nextSheet').onclick=()=>virar(1)
el('openGallery').onclick=()=>{indexDialog.showModal();indexDialog.scrollTop=0}
el('hideGallery').onclick=()=>indexDialog.close()
indexDialog.addEventListener('click',e=>{
  const r=indexDialog.getBoundingClientRect()
  if(e.target===indexDialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))indexDialog.close()
})
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]'))return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();virar(e.key==='ArrowRight'?1:-1)}
})
montar()

}
abrirAlbum()
