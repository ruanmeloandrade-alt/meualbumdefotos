'use strict'
;(()=>{
const dados=JSON.parse(document.getElementById('album-data').textContent)
document.body.insertAdjacentHTML('afterbegin',`<div id="noite" aria-hidden="true">
  <div class="mesa mesa-fundo"></div>
  <div class="mesa mesa-topo"></div>
  <div class="mesa mesa-base"><i id="reflexo-vela"></i><i id="chama"></i></div>
  <div class="vinheta"></div>
  <div id="po-dourado"></div>
</div>
<section id="boas-vindas" aria-labelledby="nome-capa">
 <div id="espaco-capa">
  <div id="estojo">
    <div class="corte-livro"></div>
    <div class="projecao-tampa"></div>
    <div id="tampa">
      <div class="lado-capa capa-frente">
        <div class="folia-titulo">Especial de Natal</div>
        <div class="flor-ouro" aria-hidden="true"><svg viewBox="0 0 180 28"><path d="M4 15 Q18 16 48 14T78 14 M102 14 Q121 12 145 14T176 15" stroke="currentColor" stroke-width="1" fill="none"/><path fill="currentColor" d="M90 1Q91.5 13 101 14Q91 15 90 27Q89 15 79 14Q88.5 13 90 1M65 9l3 5-3 5-3-5zm50 0l3 5-3 5-3-5z"/></svg></div>
        <div class="foto-capa"><img id="retrato-capa" fetchpriority="high" alt="" draggable="false"></div>
        <h1 id="nome-capa"></h1>
        <div class="folia-data"></div>
      </div>
      <div class="lado-capa capa-interna" aria-hidden="true"><div><img src="../recursos/ramo.png" alt=""><i></i></div></div>
      <div class="borda-capa" aria-hidden="true"></div>
    </div>
  </div>
 </div>
 <div id="convite">
   <p>Existem momentos que merecem durar para sempre.</p>
   <button id="abrir-presente" type="button"><svg aria-hidden="true" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"><path d="M4 14h22v13H4zM2 9h26v5H2zM15 9v18M15 9c-5 0-9-.6-9-4.2C6 1 12 1 15 9c3-8 9-8 9-4.2C24 8.4 20 9 15 9Z"/><path d="m9 18 6-6 6 6"/></svg>Abrir meu presente</button>
 </div>
</section>
  <main class="table" id="inicio" inert aria-label="Álbum de Natal">
    <h1 class="sr">Álbum de Natal</h1>
    <div class="book" id="book" role="region" aria-roledescription="álbum" aria-label="Folhas do álbum">
      <div class="paper" aria-hidden="true"></div>
      <div id="leaves"></div>
      <div id="turn" aria-hidden="true"></div>
    </div>
    <nav hidden class="dock" aria-label="Controles do álbum">
      <div class="dock-group">
        <button id="openGallery" title="Todas as fotos" aria-label="Todas as fotos"><span data-icon="grid"></span><span class="dock-text">Todas as fotos</span></button>
        <button id="show" title="Ver apresentação" aria-label="Ver apresentação"><span data-icon="play"></span></button>
      </div>
      <div class="dock-group pager">
        <button id="previousSheet" title="Voltar uma página" aria-label="Voltar uma página"><span data-icon="prev"></span></button>
        <span id="pageNo" aria-live="polite"></span>
        <button id="nextSheet" title="Virar página" aria-label="Virar página"><span data-icon="next"></span></button>
      </div>
      <div class="dock-group">
        <button id="share" aria-label="Compartilhar álbum" title="Compartilhar álbum"><span data-icon="share"></span></button>
        <button id="download" aria-label="Baixar álbum completo em ZIP" title="Baixar álbum completo em ZIP"><span data-icon="download"></span><span class="btn-text">Baixar álbum</span></button>
      </div>
    </nav>

  </main>
  <dialog id="contact" aria-label="Todas as fotos e favoritas">
    <div class="gallery-header">
      <h2>O Natal <span class="de-natal">da</span> <span class="cliente-natal"></span></h2>
      <button class="round" id="hideGallery" aria-label="Voltar ao álbum" title="Voltar ao álbum"><span data-icon="close"></span></button>
    </div>
    <section class="wrap collection" id="fotos" aria-label="Fotos do ensaio">
      <div class="toolbar">
        <div class="filters" role="group" aria-label="Filtrar fotos">
          <button type="button" id="all" aria-pressed="true">Todas as fotos <span id="count" class="count">0</span></button>
          <button type="button" id="favorites" aria-pressed="false"><span data-icon="heart"></span>Favoritas<span class="count" id="nlikes" hidden></span></button>
        </div>
        <div class="switch" role="group" aria-label="Modo de visualização">
          <button class="round" type="button" id="grid" aria-pressed="true" aria-label="Ver em grade" title="Ver em grade"><span data-icon="grid"></span></button>
          <button class="round" type="button" id="list" aria-pressed="false" aria-label="Ver uma por linha" title="Ver uma por linha"><span data-icon="list"></span></button>
        </div>
      </div>
      <div class="favnote" hidden><p>Suas favoritas ficam salvas neste navegador.</p><button id="downloadFav" type="button"><span data-icon="download"></span>Baixar favoritas</button></div>
      <div class="gallery" id="gallery"></div>
      <div class="empty" hidden>
        <span data-icon="heart"></span>
        <h2>Suas fotos favoritas</h2>
        <p>Toque no coração de uma foto para guardá-la aqui.</p>
        <button class="pill" id="back" type="button">Ver todas as fotos</button>
      </div>
      <p class="credit">Meu Álbum de Fotos · Natal <span class="de-natal">da</span> <span class="cliente-natal"></span></p>
    </section>
  </dialog>
  <dialog id="viewer" aria-label="Visualizador do álbum">
    <div class="lightbox">
      <div class="light-top">
        <span id="position" aria-live="polite"></span>
        <div class="actions">
          <button class="round" id="zoom" type="button" title="Ampliar" aria-label="Ampliar"><span data-icon="zoomin"></span></button>
          <button class="round like" id="like" type="button" aria-label="Favoritar foto"><span data-icon="heart"></span></button>
          <a class="round" id="single" aria-label="Baixar esta foto" title="Baixar esta foto" download><span data-icon="download"></span></a>
          <button class="round" id="close" type="button" aria-label="Fechar" title="Fechar"><span data-icon="close"></span></button>
        </div>
      </div>
      <div class="stage">
        <div id="frame"><img id="large" alt="" draggable="false"></div>
        <span id="error" hidden>Não foi possível abrir esta foto. <button id="retry" type="button">Tentar de novo</button></span>
      </div>
      <div class="light-controls">
        <button type="button" class="round" id="prev" aria-label="Foto anterior" title="Foto anterior"><span data-icon="prev"></span></button>
        <button type="button" class="round" id="play" aria-label="Iniciar apresentação" title="Iniciar apresentação"><span data-icon="play"></span></button>
        <button type="button" class="round" id="next" aria-label="Próxima foto" title="Próxima foto"><span data-icon="next"></span></button>
      </div>
      <div class="progress"></div>
    </div>
  </dialog>
  <dialog id="sharing" aria-labelledby="sharetitle">
    <button class="round" id="cancel" aria-label="Fechar" type="button"><span data-icon="close"></span></button>
    <h2 id="sharetitle">Compartilhar álbum</h2>
    <p>Qualquer pessoa com o link pode ver e baixar as fotos.</p>
    <input id="url" aria-label="Link do álbum" readonly>
    <button class="pill" id="copy" type="button"><span data-icon="copy"></span><span>Copiar link</span></button>
  </dialog>
  <div id="toast" role="status"></div>
`)
const raiz=document.documentElement
raiz.dataset.album=dados.id
const p=new URLSearchParams(location.search).get('folhear')
raiz.classList.toggle('sereno',p==='0'||(p!=='1'&&matchMedia('(prefers-reduced-motion: reduce)').matches))
const nome=dados.nome
if(dados.id==='ruan-natal-2026')document.querySelectorAll('.de-natal').forEach(el=>el.textContent='do')
document.querySelectorAll('.cliente-natal,#nome-capa').forEach(n=>n.textContent=nome)
document.querySelector('.folia-data').textContent=dados.data
document.querySelector('.folia-titulo').textContent=dados.edicao
document.querySelector('.table h1').textContent=nome+' • Natal em família • '+dados.data
document.getElementById('inicio').setAttribute('aria-label','Álbum de Natal de '+nome)
const foto=dados.fotos[dados.capa], imagem=document.getElementById('retrato-capa')
imagem.width=foto.w
imagem.height=foto.h
imagem.src=dados.pasta+encodeURIComponent(foto.src)
imagem.alt=foto.alt
const quadro=imagem.parentElement
quadro.style.width=Math.min(74,57*foto.w/foto.h)+'%'
if(foto.w>foto.h)document.getElementById('tampa').classList.add('horizontal')
})()
