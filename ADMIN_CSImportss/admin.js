var WPP_PADRAO = 'Olá! Tenho interesse no produto: {nome} ({modelo}).';

// Tamanho das imagens, produtos sao 600x600, banner tem 1600x400
var TAM_PRODUTO = 600; 
var TAM_BANNER_W = 1600;
var TAM_BANNER_H = 400;


var categorias = ['Escritório', 'Computadores'];
var imagemProduto = '';
var imagemBanner = '';

function $(id) { return document.getElementById(id); }

// troca &, <, > e aspas para não quebrar o HTML gerado
function escapar(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 7 vira 0007 (padrão do ID: produto-0007)
function zeros(n) { return ('0000' + n).slice(-4); }

// aviso de erro
function aviso(el, texto, tipo) {
  el.textContent = texto;
  el.className = 'msg ' + (tipo || '');
}


// Abas diferentes (PRODUTO/BANNER)
(function () {
  var abas = [['aba-produto', 'painel-produto'], ['aba-banner', 'painel-banner']];
  abas.forEach(function (par) {
    $(par[0]).addEventListener('click', function () {
      abas.forEach(function (o) {
        $(o[0]).setAttribute('aria-selected', o[0] === par[0]);
        $(o[1]).hidden = o[1] !== par[1];
      });
    });
  });
})();


// Botao para Copy
document.querySelectorAll('[data-copiar]').forEach(function (b) {
  b.addEventListener('click', function () {
    var texto = $(b.getAttribute('data-copiar')).textContent;

    function feito() {
      b.textContent = 'Copiado!';
      setTimeout(function () { b.textContent = 'Copiar'; }, 1500);
    }
    // plano B para navegadores sem clipboard
    function plano_b() {
      var t = document.createElement('textarea');
      t.value = texto;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
      feito();
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(feito, plano_b);
    } else {
      plano_b();
    }
  });
});


// (!!!) IMAGENS
// aqui é o redimencionamento das imagens (Devolve do tamanho correto para baixar)
function carregarImagem(arquivo) {
  return new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () { resolve(img); };
    img.onerror = reject;
    img.src = URL.createObjectURL(arquivo);
  });
}

// Modo: 'contain' = mostra inteira & 'cover' = Preenche e corta as bordas
function redimensionar(img, largura, altura, modo, fundo) {
  var canvas = $('canvas');
  canvas.width = largura;
  canvas.height = altura;
  var c = canvas.getContext('2d');
  c.clearRect(0, 0, largura, altura);
  c.fillStyle = fundo;
  c.fillRect(0, 0, largura, altura);

  var escala = modo === 'cover'
    ? Math.max(largura / img.width, altura / img.height)
    : Math.min(largura / img.width, altura / img.height);
  var w = img.width * escala;
  var h = img.height * escala;

  c.imageSmoothingQuality = 'high';
  c.drawImage(img, (largura - w) / 2, (altura - h) / 2, w, h);
  return canvas.toDataURL('image/png');
}

function baixar(dataUrl, nomeArquivo) {
  var a = document.createElement('a');
  a.href = dataUrl;
  a.download = nomeArquivo;
  document.body.appendChild(a);
  a.click();
  a.remove();
}


// (!!!) PRODUTO
(function () {
  function montarCategorias(extras, selecionada) {
    extras.forEach(function (c) { if (categorias.indexOf(c) === -1) categorias.push(c); });
    var s = $('categoria');
    s.innerHTML = '';
    categorias.forEach(function (c) {
      var o = document.createElement('option');
      o.value = c;
      o.textContent = c;
      s.appendChild(o);
    });
    var nova = document.createElement('option');
    nova.value = '__nova';
    nova.textContent = '+ Nova categoria...';
    s.appendChild(nova);
    if (selecionada) s.value = selecionada;
  }

  function categoriaAtual() {
    return $('categoria').value === '__nova' ? $('nova-cat').value.trim() : $('categoria').value;
  }

  // monta a prévia e o código (MELHOR PARTE!!!)
  function atualizar() {
    var n = parseInt($('num-produto').value, 10) || 1;
    var nome = $('nome').value.trim();
    var modelo = $('modelo').value.trim();
    var cor = $('cor').value.trim();
    var descricao = $('descricao').value.trim();
    var categoria = categoriaAtual();
    var wpp = $('wpp').value.trim()
      .replace(/\{nome\}/g, nome || '(nome)')
      .replace(/\{modelo\}/g, modelo || '(modelo)');

    $('n-img-produto').textContent = n;
    $('previa-nome').textContent = nome || 'Nome do produto';
    $('previa-modelo').textContent = 'Modelo: ' + (modelo || '-');
    $('previa-cor').textContent = 'Cor: ' + (cor || '-');
    $('previa-descricao').textContent = descricao || 'Descrição do produto';
    $('previa-img').innerHTML = '';

    if (imagemProduto) {
      var img = document.createElement('img');
      img.src = imagemProduto;
      img.alt = nome;
      $('previa-img').appendChild(img);
    } else {
      $('previa-img').textContent = 'sem imagem';
    }

    $('previa-wpp-texto').className = 'msg';
    $('previa-wpp-texto').textContent = wpp
      ? 'Mensagem no WhatsApp: ' + wpp
      : 'Sem mensagem personalizada: será usada a padrão do site.';

    var id = 'produto-' + zeros(n);
    var src = 'imagens/produto' + n + '.png';
    var atributos = 'id="' + id + '"';
    if (categoria) atributos += ' data-categoria="' + escapar(categoria) + '"';
    if (wpp) atributos += ' data-msg="' + escapar(wpp) + '"';

    $('cod-produto').textContent =
      '      <article class="produto" ' + atributos + '>\n' +
      '        <div class="img"><img src="' + src + '" alt="' + escapar(nome) + '"></div>\n' +
      '        <div class="info">\n' +
      '          <h1>' + escapar(nome) + '</h1>\n' +
      '          <h2>Modelo: ' + escapar(modelo) + '</h2>\n' +
      '          <h3>Cor: ' + escapar(cor) + '</h3>\n' +
      '          <p>' + escapar(descricao) + '</p>\n' +
      '        </div>\n' +
      '      </article>';

    $('cod-destaque').textContent =
      '      <a class="destaque" href="catalogo.html#' + id + '"> <img src="' + src + '" alt="' + escapar(nome) + '"></a>';
  }

  // redimenciona para 600x600
  function atualizarImagem() {
    var arquivo = $('arq-imagem').files[0];
    if (!arquivo) {
      imagemProduto = '';
      $('baixar-produto').disabled = true;
      atualizar();
      return;
    }
    carregarImagem(arquivo).then(function (img) {
      imagemProduto = redimensionar(img, TAM_PRODUTO, TAM_PRODUTO, $('modo-imagem').value, '#ffffff');
      $('baixar-produto').disabled = false;

      var texto = 'Original: ' + img.width + ' x ' + img.height + ' px. Saída: ' + TAM_PRODUTO + ' x ' + TAM_PRODUTO + ' px.';
      var tipo = 'ok';
      if (img.width < TAM_PRODUTO || img.height < TAM_PRODUTO) {
        texto += ' Atenção: a foto é menor que ' + TAM_PRODUTO + ' px e pode ficar borrada.';
        tipo = 'aviso';
      } else if (Math.abs(img.width / img.height - 1) > 0.05) {
        texto += ' A foto não é quadrada; confira o modo de ajuste.';
        tipo = 'aviso';
      }
      aviso($('msg-imagem'), texto, tipo);
      atualizar();
    }, function () {
      imagemProduto = '';
      $('baixar-produto').disabled = true;
      aviso($('msg-imagem'), 'Não consegui ler essa imagem. Use PNG, JPG ou WEBP.', 'erro');
      atualizar();
    });
  }

  // ve o que ja existe e deixa de pré-disposição (Alem de ID ja existente)
  $('arq-catalogo').addEventListener('change', function (e) {
    var arquivo = e.target.files[0];
    if (!arquivo) return;
    var leitor = new FileReader();
    leitor.onload = function () {
      var html = leitor.result;
      var maior = 0;
      var achadas = [];
      var m;

      var reId = /id="produto-(\d+)"/g;
      while ((m = reId.exec(html))) maior = Math.max(maior, parseInt(m[1], 10));

      var reCat = /data-categoria="([^"]*)"/g;
      while ((m = reCat.exec(html))) {
        var c = m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
        if (achadas.indexOf(c) === -1) achadas.push(c);
      }

      if (!maior) {
        aviso($('msg-catalogo'), 'Não encontrei produtos nesse arquivo, é o catalogo.html?', 'Erro');
        return;
      }
      $('num-produto').value = maior + 1;
      montarCategorias(achadas, $('categoria').value);
      atualizar();
      aviso($('msg-catalogo'),
        'Último produto: ' + zeros(maior) + '. Próximo: ' + zeros(maior + 1) +
        '. Categorias encontradas: ' + (achadas.join(', ') || 'nenhuma') + '.', 'ok');
    };
    leitor.readAsText(arquivo);
  });

  $('categoria').addEventListener('change', function () {
    $('box-nova-cat').hidden = $('categoria').value !== '__nova';
    atualizar();
  });

  $('atalhos-cor').addEventListener('click', function (e) {
    var valor = e.target.getAttribute('data-valor');
    if (valor) { $('cor').value = valor; atualizar(); }
  });

  $('wpp-padrao').addEventListener('click', function () {
    $('wpp').value = WPP_PADRAO;
    atualizar();
  });

  ['nome', 'modelo', 'cor', 'descricao', 'wpp', 'nova-cat', 'num-produto'].forEach(function (id) {
    $(id).addEventListener('input', atualizar);
  });
  $('arq-imagem').addEventListener('change', atualizarImagem);
  $('modo-imagem').addEventListener('change', atualizarImagem);

  $('baixar-produto').addEventListener('click', function () {
    if (imagemProduto) baixar(imagemProduto, 'produto' + (parseInt($('num-produto').value, 10) || 1) + '.png');
  });

  montarCategorias([]);
  atualizar();
})();


// (!!!) BANNER
(function () {

  // monta o codigo e redimenciona imagem para o padrao do Banner (1600x400)
  function atualizar() {
    var n = parseInt($('num-banner').value, 10) || 1;
    $('n-img-banner').textContent = n;
    $('n-banner-txt').textContent = n;
    $('cod-banner').textContent =
      '      <div class="slide"><img class="fundo" src="imagens/Propaganda' + n + '.png" alt=""></div>';

    var arquivo = $('arq-banner').files[0];
    if (!arquivo) return;

    carregarImagem(arquivo).then(function (img) {
      imagemBanner = redimensionar(img, TAM_BANNER_W, TAM_BANNER_H, $('modo-banner').value, '#0d5f82');

      var previa = $('previa-banner');
      previa.innerHTML = '';
      var im = document.createElement('img');
      im.src = imagemBanner;
      im.alt = '';
      previa.appendChild(im);
      $('baixar-banner').disabled = false;

      // avisos de tamanho e proporção
      var proporcao = img.width / img.height;
      var texto = 'Original: ' + img.width + ' x ' + img.height + ' px. Saída: ' + TAM_BANNER_W + ' x ' + TAM_BANNER_H + ' px.';
      var tipo = 'ok';
      if (img.width < TAM_BANNER_W || img.height < TAM_BANNER_H) {
        texto += ' Atenção: a imagem é menor que ' + TAM_BANNER_W + ' x ' + TAM_BANNER_H + ' e pode ficar borrado';
        tipo = 'aviso';
      }
      if (Math.abs(proporcao / 4 - 1) > 0.03) {
        texto += ' A proporção é ' + proporcao.toFixed(2) + ':1 (o ideal é 4:1), então ' +
          ($('modo-banner').value === 'cover' ? 'as bordas serão cortadas.' : 'vão aparecer barras azuis.');
        tipo = 'aviso';
      }
      aviso($('msg-banner'), texto, tipo);
    }, function () {
      imagemBanner = '';
      $('baixar-banner').disabled = true;
      aviso($('msg-banner'), 'Use PNG, JPG ou WEBP.', 'Erro');
    });
  }

  $('arq-index').addEventListener('change', function (e) {
    var arquivo = e.target.files[0];
    if (!arquivo) return;
    var leitor = new FileReader();
    leitor.onload = function () {
      var html = leitor.result;
      var slides = (html.match(/class="slide/g) || []).length;
      var maior = 0;
      var m;

      var re = /Propaganda(\d+)\./gi;
      while ((m = re.exec(html))) maior = Math.max(maior, parseInt(m[1], 10));

      if (!slides) {
        aviso($('msg-index'), 'Não encontrei slides nesse arquivo. Confira se é o index.html.', 'erro');
        return;
      }
      $('num-banner').value = maior + 1;
      atualizar();
      aviso($('msg-index'), 'O banner tem ' + slides + ' slide(s). Próximo arquivo: Propaganda' + (maior + 1) + '.png.', 'ok');
    };
    leitor.readAsText(arquivo);
  });

  $('arq-banner').addEventListener('change', atualizar);
  $('modo-banner').addEventListener('change', atualizar);
  $('num-banner').addEventListener('input', atualizar);

  $('baixar-banner').addEventListener('click', function () {
    if (imagemBanner) baixar(imagemBanner, 'Propaganda' + (parseInt($('num-banner').value, 10) || 1) + '.png');
  });

  atualizar();
})();
