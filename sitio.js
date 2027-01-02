(function(){
  'use strict';

  var TEMA_CLAVE = 'hefesto-tema';
  var COLOR_CLARO = '#F6F8FC';
  var COLOR_OSCURO = '#100F0D';

  function esOscuro(){
    return document.documentElement.getAttribute('data-tema') === 'oscuro';
  }

  function actualizarMetaTema(oscuro){
    var m = document.querySelector('meta[name="theme-color"]');
    if(m) m.setAttribute('content', oscuro ? COLOR_OSCURO : COLOR_CLARO);
  }

  function actualizarBotonTema(btn, oscuro){
    if(!btn) return;
    btn.setAttribute('aria-pressed', oscuro ? 'true' : 'false');
    var etiqueta = btn.dataset[oscuro ? 'etiquetaClaro' : 'etiquetaOscuro'];
    if(etiqueta){
      btn.setAttribute('aria-label', etiqueta);
      btn.setAttribute('title', etiqueta);
    }
  }

  // Botón de cambio de tema claro / oscuro
  var btnTema = document.getElementById('btn-tema');
  actualizarBotonTema(btnTema, esOscuro());
  if(btnTema){
    btnTema.addEventListener('click', function(){
      var nuevoOscuro = !esOscuro();
      if(nuevoOscuro){
        document.documentElement.setAttribute('data-tema', 'oscuro');
      } else {
        document.documentElement.removeAttribute('data-tema');
      }
      actualizarMetaTema(nuevoOscuro);
      actualizarBotonTema(btnTema, nuevoOscuro);
      try { localStorage.setItem(TEMA_CLAVE, nuevoOscuro ? 'oscuro' : 'claro'); } catch(e){}
    });
  }

  // Medición de cabecera fija y cierre accesible del menú móvil
  var cabecera = document.querySelector('.cabecera-sitio');
  if(cabecera){
    var altoPrev = -1;
    function medir(){
      var h = Math.round(cabecera.getBoundingClientRect().height);
      if(h !== altoPrev){
        altoPrev = h;
        document.documentElement.style.setProperty('--alto-cabecera', h + 'px');
      }
    }
    medir();
    if(window.ResizeObserver) new ResizeObserver(medir).observe(cabecera);
    else window.addEventListener('resize', medir, {passive: true});

    cabecera.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        var nav = cabecera.querySelector('nav');
        var hamb = cabecera.querySelector('.hamb');
        if(nav && nav.classList.contains('abierto')){
          nav.classList.remove('abierto');
          if(hamb){
            hamb.setAttribute('aria-expanded', 'false');
            hamb.focus();
          }
        }
      }
    });
  }

  // Marcar enlace activo en la navegación
  document.querySelectorAll('nav a[data-p]').forEach(function(a){
    var p = a.dataset.p;
    var r = location.pathname.replace(/\/(index\.html)?$/, '');
    if((p === 'index' && /\/[a-z]{2}$/.test(r)) || r.endsWith('/' + p) || r.endsWith('/' + p + '.html')){
      a.setAttribute('aria-current', 'page');
    }
  });

  // Botones de copiar (huella SHA-256, comandos, etc.)
  document.querySelectorAll('.copiar').forEach(function(b){
    b.addEventListener('click', function(){
      if(navigator.clipboard) navigator.clipboard.writeText(b.dataset.v || '');
      var t = b.textContent;
      b.textContent = b.dataset.ok || '✓';
      setTimeout(function(){ b.textContent = t; }, 1400);
    });
  });

  // Clonar cinta de logos una sola vez cuando no hay reducción de movimiento
  var mq = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var sinMovimiento = mq && mq.matches;
  var pista = document.getElementById('cinta');
  if(pista && !sinMovimiento && pista.dataset.clonada !== '1'){
    var frag = document.createDocumentFragment();
    var hijos = pista.children;
    for(var j = 0; j < hijos.length; j++){
      var cl = hijos[j].cloneNode(true);
      cl.setAttribute('aria-hidden', 'true');
      frag.appendChild(cl);
    }
    pista.appendChild(frag);
    pista.dataset.clonada = '1';
  }

  // Pausar animaciones continuas (.chispas y .cinta) cuando salen de pantalla
  var animados = document.querySelectorAll('.chispas, .cinta');
  if(animados.length && window.IntersectionObserver && !sinMovimiento){
    var io = new IntersectionObserver(function(entradas){
      entradas.forEach(function(en){
        en.target.classList.toggle('pausado', !en.isIntersecting);
      });
    }, {rootMargin: '80px 0px'});
    animados.forEach(function(el){ io.observe(el); });
  }

  // Reinicio opcional de la demostración animada
  var demo = document.getElementById('demo');
  if(demo && !sinMovimiento){
    setInterval(function(){
      if(document.hidden) return;
      var h = demo.querySelector('.hilo');
      if(h){
        var c = h.cloneNode(true);
        h.replaceWith(c);
      }
    }, 12000);
  }

  // Visor lightbox (construcción diferida al primer clic para ahorrar DOM en la carga inicial)
  var capturas = Array.prototype.slice.call(document.querySelectorAll('.shot img, .tel img'));
  if(capturas.length){
    var esEn = (document.documentElement.lang || '').slice(0, 2) === 'en';
    var indiceActual = 0;
    var origenFoco = null;
    var toqueX = null;
    var visor = null, visorImg, visorCont, visorTitulo, visorEscena, btnZoom, btnCerrar, btnPrev, btnNext;

    function asegurarVisor(){
      if(visor) return;
      visor = document.createElement('figure');
      visor.className = 'visor-img';
      visor.setAttribute('role', 'dialog');
      visor.setAttribute('aria-modal', 'true');
      visor.setAttribute('aria-hidden', 'true');
      visor.innerHTML =
        '<div class="visor-cab">' +
          '<span class="visor-cont" aria-live="polite">1 / ' + capturas.length + '</span>' +
          '<span class="visor-titulo"></span>' +
          '<div class="visor-acciones">' +
            '<button type="button" class="visor-btn visor-zoom" aria-pressed="false" aria-label="' + (esEn ? 'Zoom in' : 'Ampliar detalle') + '" title="' + (esEn ? 'Zoom (+)' : 'Zoom (+)') + '">' +
              '<svg class="ico-mas" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>' +
              '<svg class="ico-menos" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M8 11h6"/></svg>' +
            '</button>' +
            '<button type="button" class="visor-btn cerrar-visor" aria-label="' + (esEn ? 'Close image' : 'Cerrar imagen') + '" title="' + (esEn ? 'Close' : 'Cerrar') + '">×</button>' +
          '</div>' +
        '</div>' +
        '<div class="visor-escena">' +
          '<button type="button" class="visor-nav visor-prev" aria-label="' + (esEn ? 'Previous image' : 'Imagen anterior') + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>' +
          '</button>' +
          '<img alt="">' +
          '<button type="button" class="visor-nav visor-next" aria-label="' + (esEn ? 'Next image' : 'Imagen siguiente') + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>' +
          '</button>' +
        '</div>' +
        '<figcaption class="visor-pie">' +
          '<span class="visor-pista">' + (esEn ? '← → navigate · Click image to zoom · Esc to close' : '← → navegar · Clic en la imagen para zoom · Esc para cerrar') + '</span>' +
        '</figcaption>';
      document.body.appendChild(visor);

      visorImg = visor.querySelector('.visor-escena img');
      visorCont = visor.querySelector('.visor-cont');
      visorTitulo = visor.querySelector('.visor-titulo');
      visorEscena = visor.querySelector('.visor-escena');
      btnZoom = visor.querySelector('.visor-zoom');
      btnCerrar = visor.querySelector('.cerrar-visor');
      btnPrev = visor.querySelector('.visor-prev');
      btnNext = visor.querySelector('.visor-next');

      btnCerrar.addEventListener('click', cerrarVisor);
      btnZoom.addEventListener('click', alternarZoom);
      visorImg.addEventListener('click', alternarZoom);
      btnPrev.addEventListener('click', function(){ mostrarIndice(indiceActual - 1); });
      btnNext.addEventListener('click', function(){ mostrarIndice(indiceActual + 1); });

      visorEscena.addEventListener('click', function(e){
        if(e.target === visorEscena) cerrarVisor();
      });

      visorEscena.addEventListener('touchstart', function(e){
        if(e.touches.length === 1 && !visor.classList.contains('zoom')){
          toqueX = e.touches[0].clientX;
        }
      }, {passive: true});
      visorEscena.addEventListener('touchend', function(e){
        if(toqueX === null || visor.classList.contains('zoom')) return;
        var dx = e.changedTouches[0].clientX - toqueX;
        toqueX = null;
        if(Math.abs(dx) > 50){
          mostrarIndice(indiceActual + (dx < 0 ? 1 : -1));
        }
      }, {passive: true});

      document.addEventListener('keydown', function(e){
        if(!visor.classList.contains('abierto')) return;
        if(e.key === 'Tab'){
          var focos = [btnZoom, btnCerrar, btnPrev, btnNext, visorImg].filter(function(el){
            return el && el.offsetParent !== null;
          });
          if(focos.length){
            var primero = focos[0];
            var ultimo = focos[focos.length - 1];
            if(e.shiftKey && (document.activeElement === primero || !visor.contains(document.activeElement))){
              e.preventDefault();
              ultimo.focus();
            } else if(!e.shiftKey && document.activeElement === ultimo){
              e.preventDefault();
              primero.focus();
            }
          }
          return;
        }
        if(e.key === 'Escape') cerrarVisor();
        else if(e.key === 'ArrowLeft') mostrarIndice(indiceActual - 1);
        else if(e.key === 'ArrowRight') mostrarIndice(indiceActual + 1);
        else if(e.key === 'Home'){ e.preventDefault(); mostrarIndice(0); }
        else if(e.key === 'End'){ e.preventDefault(); mostrarIndice(capturas.length - 1); }
        else if(e.key === '+' || e.key === '=' || e.key === '-') alternarZoom();
      });
    }

    function mostrarIndice(idx){
      indiceActual = (idx + capturas.length) % capturas.length;
      var img = capturas[indiceActual];
      visor.classList.remove('zoom');
      btnZoom.setAttribute('aria-pressed', 'false');
      var et = esEn ? 'Zoom in' : 'Ampliar detalle';
      btnZoom.setAttribute('aria-label', et);
      btnZoom.setAttribute('title', et);
      visorEscena.scrollTop = 0;
      visorImg.src = img.dataset.full || img.currentSrc || img.src;
      visorImg.alt = img.alt || '';
      visorTitulo.textContent = img.alt || '';
      visorCont.textContent = (indiceActual + 1) + ' / ' + capturas.length;
      var varias = capturas.length > 1;
      btnPrev.style.display = varias ? '' : 'none';
      btnNext.style.display = varias ? '' : 'none';
    }

    function abrirVisor(idx){
      asegurarVisor();
      origenFoco = capturas[idx];
      mostrarIndice(idx);
      visor.classList.add('abierto');
      visor.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      btnCerrar.focus();
    }

    function cerrarVisor(){
      if(!visor || !visor.classList.contains('abierto')) return;
      visor.classList.remove('abierto', 'zoom');
      visor.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if(origenFoco && origenFoco.focus) origenFoco.focus();
    }

    function alternarZoom(){
      visor.classList.toggle('zoom');
      var enZoom = visor.classList.contains('zoom');
      btnZoom.setAttribute('aria-pressed', enZoom ? 'true' : 'false');
      var et = enZoom ? (esEn ? 'Zoom out' : 'Reducir detalle') : (esEn ? 'Zoom in' : 'Ampliar detalle');
      btnZoom.setAttribute('aria-label', et);
      btnZoom.setAttribute('title', et);
      if(enZoom) visorEscena.scrollTop = 0;
    }

    capturas.forEach(function(img, i){
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', (esEn ? 'Enlarge: ' : 'Ampliar: ') + (img.alt || ''));
      img.addEventListener('click', function(){ abrirVisor(i); });
      img.addEventListener('keydown', function(e){
        if(e.key === 'Enter' || e.key === ' '){
          e.preventDefault();
          abrirVisor(i);
        }
      });
    });
  }

  // Verificador local SHA-256 para el APK (sin subir el archivo)
  var verifCaja = document.getElementById('verif-local');
  var apkInput = document.getElementById('apk-archivo');
  var apkBoton = document.getElementById('apk-elegir');
  var apkDrop = document.getElementById('verif-drop');
  var apkEstado = document.getElementById('verif-res');
  var shaOficialEl = document.getElementById('sha-apk-oficial');
  var apkNombre = document.getElementById('apk-nombre');

  if(verifCaja && apkInput && apkDrop && apkEstado && shaOficialEl){
    var esIngles = (document.documentElement.lang || '').slice(0, 2) === 'en';
    var tx = esIngles ? {
      noCryptoT: 'Local check unavailable in this browser',
      noCryptoD: 'Use a modern browser over HTTPS or check the SHA-256 below with AppVerifier or sha256sum.',
      calcT: 'Calculating SHA-256 locally…',
      calcD: 'Reading the file on your device. Nothing is uploaded.',
      okT: 'Match: this APK matches the official file hash.',
      okD: 'To also verify the signing certificate, open it with AppVerifier or apksigner.',
      malT: 'Mismatch: do not install this file.',
      malD: 'Its SHA-256 differs from the official hash shown above. Download Hefesto again from GitHub.',
      errT: 'Could not read that file',
      errD: 'Try selecting the downloaded .apk again.',
      hashLbl: 'File SHA-256: ',
      expLbl: 'Official SHA-256: '
    } : {
      noCryptoT: 'Comprobación local no disponible en este navegador',
      noCryptoD: 'Usa un navegador moderno por HTTPS o comprueba el SHA-256 de arriba con AppVerifier o sha256sum.',
      calcT: 'Calculando SHA-256 en el dispositivo…',
      calcD: 'Leyendo el archivo en local. No se sube a ningún sitio.',
      okT: 'Coincide: este APK tiene la misma huella que el archivo oficial.',
      okD: 'Para comprobar también el certificado de firma, ábrelo con AppVerifier o apksigner.',
      malT: 'No coincide: no instales este archivo.',
      malD: 'Su SHA-256 es distinto al oficial de arriba. Vuelve a descargar Hefesto desde GitHub.',
      errT: 'No se pudo leer ese archivo',
      errD: 'Prueba a elegir de nuevo el .apk descargado.',
      hashLbl: 'SHA-256 del archivo: ',
      expLbl: 'SHA-256 oficial: '
    };

    var formatoPeso = function(bytes){
      if(bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + ' KB';
      var mb = (bytes / (1024 * 1024)).toFixed(1);
      return (esIngles ? mb : mb.replace('.', ',')) + ' MB';
    };

    var mostrarEstado = function(clase, titulo, detalle, hashes){
      apkEstado.className = 'verif-res visible' + (clase ? ' ' + clase : '');
      while(apkEstado.firstChild) apkEstado.removeChild(apkEstado.firstChild);
      var st = document.createElement('strong');
      st.textContent = titulo;
      apkEstado.appendChild(st);
      var sp = document.createElement('span');
      sp.textContent = detalle;
      apkEstado.appendChild(sp);
      if(hashes && hashes.length){
        var c = document.createElement('code');
        hashes.forEach(function(linea, i){
          if(i > 0) c.appendChild(document.createElement('br'));
          c.appendChild(document.createTextNode(linea));
        });
        apkEstado.appendChild(c);
      }
    };

    var verificarArchivo = function(file){
      if(!file) return;
      if(apkNombre) apkNombre.textContent = file.name + ' · ' + formatoPeso(file.size);
      if(!window.crypto || !window.crypto.subtle || typeof file.arrayBuffer !== 'function'){
        mostrarEstado('aviso', tx.noCryptoT, tx.noCryptoD);
        return;
      }
      var esperado = shaOficialEl.textContent.replace(/[^0-9a-fA-F]/g, '').toLowerCase();
      mostrarEstado('', tx.calcT, tx.calcD);
      file.arrayBuffer().then(function(buf){
        return window.crypto.subtle.digest('SHA-256', buf);
      }).then(function(digest){
        var bytes = new Uint8Array(digest);
        var hex = '';
        for(var i = 0; i < bytes.length; i++){
          hex += bytes[i].toString(16).padStart(2, '0');
        }
        if(esperado && hex === esperado){
          mostrarEstado('ok', tx.okT, tx.okD, [tx.hashLbl + hex]);
        } else {
          mostrarEstado('mal', tx.malT, tx.malD, [tx.hashLbl + hex, tx.expLbl + esperado]);
        }
      }).catch(function(){
        mostrarEstado('aviso', tx.errT, tx.errD);
      });
    };

    if(apkBoton){
      apkBoton.addEventListener('click', function(){ apkInput.click(); });
    }
    apkInput.addEventListener('change', function(){
      if(apkInput.files && apkInput.files[0]) verificarArchivo(apkInput.files[0]);
      apkInput.value = '';
    });
    ['dragenter', 'dragover'].forEach(function(ev){
      apkDrop.addEventListener(ev, function(e){
        e.preventDefault();
        e.stopPropagation();
        apkDrop.classList.add('encima');
      });
    });
    ['dragleave', 'drop'].forEach(function(ev){
      apkDrop.addEventListener(ev, function(e){
        e.preventDefault();
        e.stopPropagation();
        apkDrop.classList.remove('encima');
      });
    });
    apkDrop.addEventListener('drop', function(e){
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if(f) verificarArchivo(f);
    });
  }

  // Ágora: etiquetas de columna en móvil y chips discretos Destacada/Básica
  var tablaAgora = document.querySelector('.tabla-agora');
  if(tablaAgora){
    var esInglesAg = (document.documentElement.lang || '').slice(0, 2) === 'en';
    var headers = [].map.call(tablaAgora.querySelectorAll('thead th'), function(th){ return th.textContent.trim(); });
    tablaAgora.querySelectorAll('tbody tr').forEach(function(tr){
      tr.querySelectorAll('td').forEach(function(td, i){
        if(headers[i]) td.setAttribute('data-lbl', headers[i]);
      });
      var enlace = tr.querySelector('td:first-child a');
      if(!enlace) return;
      if(tr.classList.contains('destacada')){
        var t1 = document.createElement('span');
        t1.className = 'pieza-tag dest';
        t1.textContent = esInglesAg ? 'Featured' : 'Destacada';
        enlace.insertAdjacentElement('afterend', t1);
      }
      if(tr.classList.contains('basica')){
        var t2 = document.createElement('span');
        t2.className = 'pieza-tag bas';
        t2.textContent = esInglesAg ? 'Basic' : 'Básica';
        var ref = tr.querySelector('.pieza-tag') || enlace;
        ref.insertAdjacentElement('afterend', t2);
      }
    });
  }

  // Abrir versiones archivadas si se accede mediante ancla #v1.0.x
  function abrirArchivoPorHash(){
    var id = (location.hash || '').slice(1);
    if(!id) return;
    var el = document.getElementById(id);
    if(!el) return;
    var det = el.closest('details.archivo-ver');
    if(det && !det.open){
      det.open = true;
      el.scrollIntoView();
    }
  }
  abrirArchivoPorHash();
  window.addEventListener('hashchange', abrirArchivoPorHash);

  // Botón flotante «Volver arriba» en páginas largas
  if(document.body){
    var esEn = (document.documentElement.lang || '').slice(0, 2) === 'en';
    var btnSubir = document.createElement('button');
    btnSubir.type = 'button';
    btnSubir.className = 'btn-arriba';
    btnSubir.setAttribute('aria-label', esEn ? 'Back to top' : 'Volver arriba');
    btnSubir.setAttribute('title', esEn ? 'Back to top' : 'Volver arriba');
    btnSubir.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m0 0-6 6m6-6 6 6"/></svg>';
    btnSubir.addEventListener('click', function(){
      var sinAnim = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: sinAnim ? 'auto' : 'smooth' });
    });
    document.body.appendChild(btnSubir);
    var actSubir = function(){
      var largo = document.documentElement.scrollHeight > 1800;
      btnSubir.classList.toggle('visible', largo && window.scrollY > 520);
    };
    window.addEventListener('scroll', actSubir, { passive: true });
    window.addEventListener('resize', actSubir, { passive: true });
    actSubir();
  }
})();

(function(){
  var q = document.getElementById('buscar-faq');
  if(!q) return;
  var grupos = document.querySelectorAll('.grupo[id]');
  q.addEventListener('input', function(){
    var t = q.value.trim().toLowerCase();
    grupos.forEach(function(g){
      var items = g.querySelectorAll('details');
      if(!items.length) return;
      var visibles = 0;
      items.forEach(function(d){
        var match = !t || d.textContent.toLowerCase().indexOf(t) !== -1;
        d.style.display = match ? '' : 'none';
        if(match) visibles++;
      });
      g.style.display = visibles ? '' : 'none';
    });
  });
})();

(function(){
  var enlaces = document.querySelectorAll('a[href*=".apk"], a[href*="hefesto.uptodown.com"], a[href*="/releases/latest"]');
  if(!enlaces.length) return;
  var esEn = document.documentElement.lang === 'en';
  var dlg = null, btnOk = null, destino = '', destinoRel = '';

  function asegurarDialogo(){
    if(dlg) return;
    dlg = document.createElement('dialog');
    dlg.id = 'aviso-descarga-11';
    dlg.style.cssText = 'max-width:440px;width:calc(100% - 32px);padding:20px 22px;border:1.5px solid #d97706;border-radius:12px;background:var(--fondo,#fff);color:var(--tinta,#111);box-shadow:0 20px 50px rgba(0,0,0,.3);font:inherit;line-height:1.5';
    dlg.innerHTML =
      '<div style="font-weight:700;color:#b45309;font-size:13px;letter-spacing:.04em;text-transform:uppercase;margin-bottom:8px">' +
        (esEn ? '⚠ Important notice before updating (1.1)' : '⚠ Aviso importante antes de actualizar (1.1)') +
      '</div>' +
      '<p style="margin:0 0 16px;font-size:15px">' +
        (esEn
          ? 'Due to security changes and the <b>Ubuntu</b> upgrade in Hefesto 1.1, some private data will be cleared, active sessions (such as <b>Antigravity</b>) will be signed out, and you may need to reinstall your <b>agents and Ágora tools</b>. <b>Your projects will not be deleted</b>, though some may need adjustments.'
          : 'Por la reestructuración de seguridad y el cambio de versión de <b>Ubuntu</b> en Hefesto 1.1, algunos datos privados se eliminarán, sesiones activas (como <b>Antigravity</b>) se cerrarán y es posible que debas reinstalar tus <b>agentes y herramientas de Ágora</b>. <b>Tus proyectos no se eliminarán</b>, aunque algunos pueden necesitar ajustes.') +
      '</p>' +
      '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">' +
        '<button type="button" id="aviso-cancelar" style="padding:9px 14px;border:1px solid var(--borde,#ccc);border-radius:8px;background:transparent;color:inherit;font:inherit;cursor:pointer">' +
          (esEn ? 'Cancel' : 'Cancelar') +
        '</button>' +
        '<a id="aviso-continuar" class="btn p" style="padding:9px 16px;border-radius:8px;text-decoration:none;cursor:pointer">' +
          (esEn ? 'Understood, download' : 'Entendido, descargar') +
        '</a>' +
      '</div>';
    document.body.appendChild(dlg);
    btnOk = dlg.querySelector('#aviso-continuar');
    dlg.querySelector('#aviso-cancelar').addEventListener('click', function(){ dlg.close(); });
    btnOk.addEventListener('click', function(){ dlg.close(); });
    dlg.addEventListener('click', function(e){ if(e.target === dlg) dlg.close(); });
  }

  enlaces.forEach(function(a){
    a.addEventListener('click', function(e){
      if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if(!('showModal' in HTMLDialogElement.prototype)) return;
      e.preventDefault();
      asegurarDialogo();
      destino = a.href;
      destinoRel = a.getAttribute('rel') || '';
      btnOk.href = destino;
      if(destinoRel) btnOk.setAttribute('rel', destinoRel);
      else btnOk.removeAttribute('rel');
      dlg.showModal();
    });
  });
})();
