'use strict';
(() => {
  const dados = document.getElementById('album-data')
  if (!dados || document.getElementById('carta-natal')) return
  const album = JSON.parse(dados.textContent)
  const nome = album.nome
  const momentos = {
    'elizama-natal-2026': [
      'Guarde bem o abraço das meninas no balanço, o sorriso do pequeno com a gravatinha xadrez e a alegria dos três de gorro, tão juntinhos.',
      'Daqui a alguns Natais, talvez seus filhos queiram repetir aquela foto no banco do jardim. Vai ser bonito descobrir o quanto cresceram e ver o que continua igual naquele abraço.'
    ],
    'heloisa-natal-2026': [
      'Quando vocês voltarem a esta página, reparem nas mãos pequeninas, no avental xadrez e nos biscoitos em forma de estrela.',
      'Quem sabe, daqui a alguns Natais, os meninos já estejam grandes e sejam eles a preparar a massa? Que a cozinha continue cheia de risadas e que sempre sobre tempo para uma história de pijama.'
    ],
    'kamila-natal-2026': [
      'Lembra daquela mãozinha esticada, quase alcançando a estrela no alto da árvore? Lá dos ombros do pai, o mundo inteiro parecia estar ao alcance dela.',
      'Um dia, quando sua menina estiver maior, mostre a ela como cabia no colo de vocês e quanto carinho já havia em cada olhar.'
    ],
    'ruan-natal-2026': [
      'Escolher o lugar da última bola dourada, ganhar um beijo na bochecha e se aconchegar no tapete para ouvir só mais uma história.',
      'Talvez seja assim que nasçam as tradições de uma família. Um gesto tão simples que, quando chega dezembro, dá vontade de fazer tudo de novo.'
    ]
  }
  const padrao = [
    'Talvez hoje você esteja olhando para essas fotografias apenas como uma lembrança de Natal. Daqui a alguns anos, elas terão um significado ainda maior.',
    ...(momentos[album.id] || ['Observe cada sorriso, cada olhar. Há pequenos detalhes que talvez só vocês reconheçam e que, por isso mesmo, merecem ser guardados.']),
    'E, em algum momento, você abrirá este álbum novamente e poderá recordar exatamente como era ter todos assim, tão pertinho de você.',
    'Que estas fotografias guardem um pedacinho desse momento para sempre. Que o amor que existe entre vocês continue crescendo a cada Natal.',
    'Feliz Natal para você e toda a sua família!'
  ]
  const personalizados = Array.isArray(album.carta) ? album.carta : String(album.carta || '').split(/\n\s*\n/)
  const paragrafos = personalizados.filter(p => typeof p === 'string' && p.trim())
  const saudacao = album.saudacao || ((album.id === 'ruan-natal-2026' ? 'Querido ' : 'Querida ') + nome + ',')
  const svg = d => '<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'
  const voltar = svg('<path d="M20 12H4m7-7-7 7 7 7"/>')
  const repetir = svg('<path d="M5 9a8 8 0 1 1 .1 6M5 4v5h5"/>')
  const baixar = svg('<path d="M12 3v12m-5-5 5 5 5-5M4 16v3q0 2 2 2h12q2 0 2-2v-3"/>')
  const enviar = svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-4m-6 8 6 4"/>')
  const coracao = '<svg viewBox="0 0 52 45" aria-hidden="true"><path pathLength="1" d="M27 40C23 35-2 20 5 8 11-2 23 7 26 15 30 5 42-2 48 7 55 17 37 33 24 41M25 37C13 28 6 19 7 12M31 15Q38 3 43 8"/></svg>'
  const filete = '<svg class="cn-filete" aria-hidden="true" viewBox="0 0 190 24"><path d="M1 12q30-1 79 0m30 0q45-1 79 0M95 1q1 10 10 11-9 1-10 11-1-10-10-11Q94 11 95 1Z"/><circle cx="78" cy="12" r="1.5"/><circle cx="112" cy="12" r="1.5"/></svg>'
  const modal = document.createElement('dialog')
  modal.id='carta-natal'
  modal.setAttribute('aria-label','Uma carta para '+nome)
  modal.innerHTML = [
    '<div class="cn-barra"><button type="button" id="voltar-carta">'+voltar+'Voltar ao álbum</button>',
    '<button type="button" id="ler-carta" hidden>Ler tudo</button>',
    '<button type="button" class="somNatal round" id="som-carta" aria-label="Música"></button></div>',
    '<div class="cn-rolagem" tabindex="-1">',
    '<section class="cn-presente cn-papel">',
    filete,
    '<h2>Ainda temos uma última <br>surpresa para você…</h2>',
    '<button type="button" id="abrir-carta" autofocus>',
    '<span class="cn-envelope" aria-hidden="true">',
    '<span class="cn-fundo"></span>',
    '<span class="cn-dentro"><i></i><i></i><i></i><i></i></span>',
    '<span class="cn-bolso"></span><span class="cn-aba"></span>',
    '<span class="cn-destino"></span>',
    '<span class="cn-lacre"><img alt="" src="../recursos/ramo.png" draggable="false">',
    '<span class="cn-cera"><span>'+coracao+'</span></span></span>',
    '</span><span class="cn-toque">Toque para abrir</span></button>',
    '</section>',
    '<article class="cn-folha cn-papel" hidden aria-label="Carta de Natal" tabindex="0">',
    '<div class="cn-timbre"><span></span><img alt="" src="../recursos/ramo.png" draggable="false"></div>',
    '<div class="cn-mensagem"></div>',
    '<div class="cn-assinatura"><p>Com carinho,</p><p>Meu Álbum de Fotos</p>'+coracao+'</div>',
    '<footer class="cn-rodape" hidden>'+filete,
    '<div class="cn-acoes"><button type="button" id="reviver-carta">'+repetir+'Reviver essas memórias</button>',
    '<button type="button" id="baixar-carta">'+baixar+'Guardar minhas fotografias</button>',
    '<button type="button" id="compartilhar-carta">'+enviar+'Compartilhar esse momento</button></div>',
    '<input class="cn-link" readonly aria-label="Link deste álbum" hidden>',
    '</footer></article></div><div class="cn-aviso" role="status"></div>'
  ].join('')
  document.body.append(modal)
  const el = s => modal.querySelector(s)
  const envelope = el('.cn-presente'), abrir = el('#abrir-carta'), ler = el('#ler-carta')
  const folha = el('.cn-folha'), area = el('.cn-rolagem'), rodape = el('.cn-rodape')
  const mensagem = el('.cn-mensagem'), assinatura = el('.cn-assinatura')
  const btnBaixar = el('#baixar-carta'), link = el('.cn-link')
  el('.cn-destino').textContent='Para '+nome
  el('.cn-timbre span').textContent=album.data
  ;[saudacao,...(paragrafos.length ? paragrafos : padrao)].forEach((texto,i) => {
    const p=document.createElement(i?'p':'h2')
    p.textContent=texto
    mensagem.append(p)
  })
  const semMovimento = () => {
    const modo=new URLSearchParams(location.search).get('folhear')
    return modo==='0'||(modo!=='1'&&matchMedia('(prefers-reduced-motion: reduce)').matches)
  }
  let etapa='fechada', ciclo=0, avisoTimer, espera, escrita=[]
  function avisar(texto){
    clearTimeout(avisoTimer)
    el('.cn-aviso').textContent=texto
    if(texto)avisoTimer=setTimeout(()=>{el('.cn-aviso').textContent=''},4000)
  }
  function depois(ms,acao){
    const versao=ciclo
    clearTimeout(espera)
    espera=setTimeout(()=>{if(versao===ciclo&&modal.open)acao()},semMovimento()?0:ms)
  }
  function parar(){
    ciclo++
    clearTimeout(espera)
    escrita.forEach(a=>a.cancel())
    escrita=[]
  }
  function encerrar(){
    parar()
    etapa='fechada'
    window.somDoAlbum?.carta(false)
    if(modal.open)modal.close()
    avisar('')
    modal.className=''
    link.hidden=true
  }
  function exibir(){
    if(modal.open)return
    parar()
    etapa='envelope'
    modal.className=semMovimento()?'cn-quieto':''
    envelope.hidden=false
    folha.hidden=rodape.hidden=ler.hidden=true
    abrir.disabled=false
    assinatura.style.removeProperty('--cn-espera')
    assinatura.classList.remove('cn-final')
    modal.showModal()
    area.scrollTop=0
    abrir.focus({preventScroll:true})
  }
  function concluir(){
    if(etapa!=='escrevendo')return
    parar()
    etapa='lida'
    if(document.activeElement===ler)folha.focus({preventScroll:true})
    ler.hidden=true
    assinatura.style.setProperty('--cn-espera','0ms')
    assinatura.classList.add('cn-final')
    rodape.hidden=false
  }
  // Cada linha é revelada com uma máscara. O texto continua selecionável e acessível.
  function escrever(){
    if(etapa!=='abrindo')return
    etapa='escrevendo'
    if(semMovimento()||!folha.animate){concluir();return}
    const partes=[...mensagem.children,...assinatura.querySelectorAll('p')]
    let atraso=510
    const linhas=partes.map(p=>Math.max(1,Math.round(p.offsetHeight/parseFloat(getComputedStyle(p).lineHeight))))
    const ritmo=Math.min(780,14200/linhas.reduce((a,b)=>a+b,0))
    partes.forEach((p,i)=>{
      const n=linhas[i], quadros=[]
      for(let k=0;k<n;k++){
        const y=100*k/n, fim=100*(k+1)/n
        for(let x=0;x<=1;x++){
          quadros.push({offset:(k+x)/n,clipPath:'polygon(0 0,100% 0,100% '+y+'%,'+x*100+'% '+y+'%,'+x*100+'% '+fim+'%,0 '+fim+'%)'})
        }
      }
      const duracao=ritmo*n
      escrita.push(p.animate(quadros,{delay:atraso,duration:duracao,fill:'both'}))
      atraso+=duracao+195
    })
    assinatura.classList.add('cn-final')
    assinatura.style.setProperty('--cn-espera',atraso+'ms')
    depois(atraso+640,concluir)
  }
  function lerCarta(tudo=false){
    if(etapa!=='abrindo')return
    clearTimeout(espera)
    envelope.hidden=true
    folha.hidden=false
    modal.classList.remove('cn-abrindo')
    modal.classList.add('cn-lendo')
    area.scrollTop=0
    if(tudo||semMovimento()){
      etapa='escrevendo'
      modal.classList.add('cn-inteira')
      concluir()
    }else{
      escrever()
    }
    folha.focus({preventScroll:true})
  }
  abrir.onclick=()=>{
    if(etapa!=='envelope')return
    etapa='abrindo'
    window.somDoAlbum?.papel()
    window.somDoAlbum?.carta(true)
    abrir.disabled=true
    ler.hidden=false
    ler.focus({preventScroll:true})
    modal.classList.add('cn-abrindo')
    depois(1450,lerCarta)
  }
  ler.onclick=()=>{
    if(etapa==='abrindo')lerCarta(true)
    else concluir()
  }
  el('#voltar-carta').onclick=encerrar
  modal.addEventListener('cancel',e=>{e.preventDefault();encerrar()})
  modal.addEventListener('close',()=>{if(!modal.open&&etapa!=='fechada')encerrar()})
  el('#reviver-carta').onclick=()=>{
    if(etapa!=='lida')return
    etapa='revivendo'
    modal.classList.add('cn-guardando')
    window.somDoAlbum?.papel()
    depois(600,()=>{
      folha.hidden=true
      envelope.hidden=false
      modal.classList.add('cn-selando')
      area.scrollTop=0
      depois(1450,()=>{
        encerrar()
        window.presenteNatal?.reviver()
      })
    })
  }
  const download=document.getElementById('download')
  if(download){
    const observar=new MutationObserver(()=>{
      btnBaixar.disabled=download.disabled
      btnBaixar.setAttribute('aria-busy',String(download.disabled))
      if(modal.open)avisar(download.disabled?'Preparando suas fotografias…':document.getElementById('toast')?.textContent||'Arquivo ZIP pronto para baixar.')
    })
    observar.observe(download,{attributes:true,attributeFilter:['disabled']})
    btnBaixar.onclick=()=>{if(!download.disabled)download.click()}
  }else btnBaixar.hidden=true
  el('#compartilhar-carta').onclick=async()=>{
    const url=new URL(location.pathname,location.origin).href
    if(navigator.share){
      try{await navigator.share({title:document.title,url});return}
      catch(erro){if(erro.name==='AbortError')return}
    }
    try{await navigator.clipboard.writeText(url);avisar('Link do álbum copiado.')}
    catch{
      link.value=url
      link.hidden=false
      link.focus()
      link.select()
      avisar('Selecione e copie o link do álbum.')
    }
  }
  window.cartaNatal={abrir:exibir,fechar:encerrar}
})()
