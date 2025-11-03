/* ==============================
   Decoratto Móveis — Front-end
   (catálogo + carrinho + IA + variações/estoque + paginação)
   ============================== */

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/* ---------- Produtos (com variações/estoque) ---------- */
/* Convenções:
   - variantes: chaves padronizadas "cor" e "tam" (quando existir)
   - estoque: array de SKUs { sku: {cor?, tam?}, qtd }
*/
const PRODUCTS = [
  {
    id: 'sof-luna',
    nome: 'Sofá Modular Luna',
    categoria: 'Sofás',
    preco: 3999.90,
    rating: 4.8,
    tags: ['modular', 'tecido', 'moderno', 'cinza'],
    desc: 'Conforto modular para salas amplas. Tecido macio, módulos reversíveis.',
    img: 'https://images.unsplash.com/photo-1549187774-b4e9b0445b41?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'cinza', nome:'Cinza', hex:'#8a8f98' },
        { id:'areia', nome:'Areia', hex:'#cbb79c' }
      ],
      tam: [
        { id:'3p', nome:'3 lugares' },
        { id:'chaise', nome:'Chaise' }
      ]
    },
    estoque: [
      { sku:{cor:'cinza', tam:'3p'}, qtd:5 },
      { sku:{cor:'cinza', tam:'chaise'}, qtd:2 },
      { sku:{cor:'areia', tam:'3p'}, qtd:3 },
      { sku:{cor:'areia', tam:'chaise'}, qtd:0 }
    ]
  },
  {
    id: 'sof-serena',
    nome: 'Sofá Serena 2 lugares',
    categoria: 'Sofás',
    preco: 1899.90,
    rating: 4.6,
    tags: ['compacto', 'sala pequena', 'azul'],
    desc: 'Perfeito para apartamentos: compacto, confortável e estiloso.',
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'azul', nome:'Azul', hex:'#5c7aa1' },
        { id:'cinza', nome:'Cinza', hex:'#9aa3af' }
      ],
      tam: [
        { id:'2p', nome:'2 lugares' }
      ]
    },
    estoque: [
      { sku:{cor:'azul', tam:'2p'}, qtd:4 },
      { sku:{cor:'cinza', tam:'2p'}, qtd:6 }
    ]
  },
  {
    id: 'mesa-alamo',
    nome: 'Mesa de Jantar Álamo',
    categoria: 'Mesas',
    preco: 1299.90,
    rating: 4.5,
    tags: ['madeira', 'sala de jantar', 'natural'],
    desc: 'Tampo em madeira e base firme. Design escandinavo atemporal (6–8 lugares).',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'natural', nome:'Natural', hex:'#c7a97c' },
        { id:'tabaco', nome:'Tabaco', hex:'#6b4a2b' }
      ],
      tam: [
        { id:'6l', nome:'6 lugares' },
        { id:'8l', nome:'8 lugares' }
      ]
    },
    estoque: [
      { sku:{cor:'natural', tam:'6l'}, qtd:7 },
      { sku:{cor:'natural', tam:'8l'}, qtd:3 },
      { sku:{cor:'tabaco', tam:'6l'}, qtd:4 },
      { sku:{cor:'tabaco', tam:'8l'}, qtd:2 }
    ]
  },
  {
    id: 'mesa-nordica',
    nome: 'Mesa de Centro Nórdica',
    categoria: 'Mesas',
    preco: 499.90,
    rating: 4.4,
    tags: ['minimalista', 'sala'],
    desc: 'Versátil e minimalista, combina com diversos estilos de sala.',
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'carvalho', nome:'Carvalho', hex:'#c4a574' },
        { id:'branco', nome:'Branco', hex:'#eaeaea' }
      ]
    },
    estoque: [
      { sku:{cor:'carvalho'}, qtd:8 },
      { sku:{cor:'branco'}, qtd:5 }
    ]
  },
  {
    id: 'cad-eliot',
    nome: 'Cadeira Eliot',
    categoria: 'Cadeiras',
    preco: 299.90,
    rating: 4.2,
    tags: ['jantar', 'madeira', 'clássico'],
    desc: 'Cadeira de jantar com linhas clássicas e assento confortável.',
    img: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'nogueira', nome:'Nogueira', hex:'#8b5a2b' },
        { id:'branca', nome:'Branca', hex:'#f5f5f5' }
      ]
    },
    estoque: [
      { sku:{cor:'nogueira'}, qtd:10 },
      { sku:{cor:'branca'}, qtd:6 }
    ]
  },
  {
    id: 'cad-ergofit',
    nome: 'Cadeira de Escritório ErgoFit',
    categoria: 'Cadeiras',
    preco: 899.90,
    rating: 4.7,
    tags: ['ergonômica', 'home office', 'regulagem'],
    desc: 'Ergonômica, com múltiplas regulagens e apoio lombar.',
    img: 'https://images.unsplash.com/photo-1582582429416-8aafc1b3521e?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'preto', nome:'Preto', hex:'#1f1f1f' },
        { id:'cinza', nome:'Cinza', hex:'#9aa3af' }
      ]
    },
    estoque: [
      { sku:{cor:'preto'}, qtd:5 },
      { sku:{cor:'cinza'}, qtd:3 }
    ]
  },
  {
    id: 'est-minimal',
    nome: 'Estante Minimal',
    categoria: 'Estantes',
    preco: 799.90,
    rating: 4.3,
    tags: ['branca', 'clean', 'livros'],
    desc: 'Estante leve e funcional para livros e decoração.',
    img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [ { id:'branca', nome:'Branca', hex:'#f6f6f6' } ],
      tam: [ { id:'80', nome:'80 cm' }, { id:'120', nome:'120 cm' } ]
    },
    estoque: [
      { sku:{cor:'branca', tam:'80'}, qtd:6 },
      { sku:{cor:'branca', tam:'120'}, qtd:4 }
    ]
  },
  {
    id: 'est-industrial',
    nome: 'Estante Industrial',
    categoria: 'Estantes',
    preco: 999.90,
    rating: 4.6,
    tags: ['industrial', 'metal', 'rústico'],
    desc: 'Metal + madeira para um visual industrial elegante.',
    img: 'https://images.unsplash.com/photo-1486946255434-2466348c2166?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [ { id:'preto', nome:'Preto', hex:'#191919' } ],
      tam: [ { id:'90', nome:'90 cm' }, { id:'120', nome:'120 cm' } ]
    },
    estoque: [
      { sku:{cor:'preto', tam:'90'}, qtd:5 },
      { sku:{cor:'preto', tam:'120'}, qtd:2 }
    ]
  },
  {
    id: 'cama-aurora',
    nome: 'Cama Queen Aurora',
    categoria: 'Camas',
    preco: 2199.90,
    rating: 4.7,
    tags: ['madeira', 'queen', 'quarto'],
    desc: 'Estrado resistente e cabeceira acolchoada para noites perfeitas.',
    img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'nogueira', nome:'Nogueira', hex:'#8b5a2b' },
        { id:'branco', nome:'Branco', hex:'#f5f5f5' }
      ],
      tam: [
        { id:'queen', nome:'Queen' }
      ]
    },
    estoque: [
      { sku:{cor:'nogueira', tam:'queen'}, qtd:3 },
      { sku:{cor:'branco', tam:'queen'}, qtd:4 }
    ]
  },
  {
    id: 'lum-arc',
    nome: 'Luminária Arco',
    categoria: 'Iluminação',
    preco: 349.90,
    rating: 4.4,
    tags: ['sala', 'arco', 'moderna'],
    desc: 'Iluminação de destaque com curva elegante para salas.',
    img: 'https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'preto', nome:'Preto', hex:'#1f1f1f' },
        { id:'cromado', nome:'Cromado', hex:'#cfcfd1' }
      ]
    },
    estoque: [
      { sku:{cor:'preto'}, qtd:7 },
      { sku:{cor:'cromado'}, qtd:2 }
    ]
  },
  {
    id: 'cri-domus',
    nome: 'Criado-mudo Domus',
    categoria: 'Mesas',
    preco: 399.90,
    rating: 4.1,
    tags: ['quarto', 'compacto'],
    desc: 'Tampo em madeira sintética e gaveta silenciosa.',
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'nogueira', nome:'Nogueira', hex:'#8b5a2b' },
        { id:'branco', nome:'Branco', hex:'#f5f5f5' }
      ]
    },
    estoque: [
      { sku:{cor:'nogueira'}, qtd:6 },
      { sku:{cor:'branco'}, qtd:3 }
    ]
  },
  {
    id: 'apa-linear',
    nome: 'Aparador Linear',
    categoria: 'Mesas',
    preco: 699.90,
    rating: 4.2,
    tags: ['hall', 'decoração'],
    desc: 'Perfeito para hall de entrada ou sala de jantar.',
    img: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=60',
    variantes: {
      cor: [
        { id:'nogueira', nome:'Nogueira', hex:'#8b5a2b' },
        { id:'preto', nome:'Preto', hex:'#1f1f1f' }
      ]
    },
    estoque: [
      { sku:{cor:'nogueira'}, qtd:4 },
      { sku:{cor:'preto'}, qtd:5 }
    ]
  }
];

/* ---------- Estado ---------- */
const state = {
  filtroCategoria: 'todas',
  busca: '',
  ordenacao: 'relevancia',
  pagina: 1,
  pageSize: 6,
  carrinho: {}, // mapeia skuKey -> { pid, attrs, qty }
  tema: localStorage.getItem('decoratto:tema') || 'dark',
  stock: {}, // mapeia pid -> { attrsKey -> qtd }
  ai: {
    modo: localStorage.getItem('decoratto:ai_modo') || 'local', // 'local' | 'openai' | 'server'
    apiKey: localStorage.getItem('decoratto:api_key') || '',
    modelo: localStorage.getItem('decoratto:model') || 'gpt-4o-mini',
    endpoint: localStorage.getItem('decoratto:ai_url') || 'http://localhost:3000/api/ai'
  }
};

document.documentElement.dataset.theme = state.tema;

/* ---------- Persistência ---------- */
function saveCart(){ localStorage.setItem('decoratto:carrinho', JSON.stringify(state.carrinho)) }
function loadCartRaw(){ try{ return JSON.parse(localStorage.getItem('decoratto:carrinho')) || {} }catch{ return {} } }
function saveStock(){ localStorage.setItem('decoratto:stock', JSON.stringify(state.stock)) }
function loadStockRaw(){ try{ return JSON.parse(localStorage.getItem('decoratto:stock')) || null }catch{ return null } }

/* ---------- Utilidades ---------- */
function qs(sel, el=document){ return el.querySelector(sel) }
function qsa(sel, el=document){ return [...el.querySelectorAll(sel)] }
function formatBRL(n){ return BRL.format(n) }
function toast(msg){
  const el = qs('#toast');
  el.textContent = msg;
  el.classList.add('toast--show');
  setTimeout(()=> el.classList.remove('toast--show'), 2000);
}
function escapeHTML(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') }

/* ---------- Estoque / SKUs ---------- */
function attrsKey(attrs={}){
  const parts = [];
  if(attrs.cor) parts.push(`cor=${attrs.cor}`);
  if(attrs.tam) parts.push(`tam=${attrs.tam}`);
  return parts.join('|'); // pode ser ''
}
function parseAttrsKey(key=''){
  const out = {};
  if(!key) return out;
  key.split('|').forEach(p=>{
    const [k,v] = p.split('=');
    out[k] = v;
  });
  return out;
}
function skuKeyFull(pid, attrs){
  const k = attrsKey(attrs);
  return k ? `${pid}|${k}` : `${pid}|`; // sempre com pipe final
}
function buildInitialStock(){
  const stock = {};
  for(const p of PRODUCTS){
    stock[p.id] = {};
    if(Array.isArray(p.estoque) && p.estoque.length){
      for(const item of p.estoque){
        stock[p.id][attrsKey(item.sku)] = item.qtd;
      }
    } else {
      // sem variações explícitas → um SKU "vazio"
      stock[p.id][''] = 10;
    }
  }
  return stock;
}
function getStock(pid, attrs){
  return (state.stock[pid] && (state.stock[pid][attrsKey(attrs)] ?? 0)) || 0;
}
function changeStock(pid, attrs, delta){
  const k = attrsKey(attrs);
  if(!state.stock[pid]) state.stock[pid] = {};
  const cur = state.stock[pid][k] ?? 0;
  const nx = Math.max(0, cur + delta);
  state.stock[pid][k] = nx;
  saveStock();
}
function firstAvailableAttrs(p){
  const ent = Object.entries(state.stock[p.id] || {});
  const e = ent.find(([k,q])=> q>0);
  if(!e) return null;
  return parseAttrsKey(e[0]);
}
function availableSetsFor(p, partial){
  const result = { cor:new Set(), tam:new Set() };
  const entries = Object.entries(state.stock[p.id] || {});
  for(const [k,q] of entries){
    if(q<=0) continue;
    const attrs = parseAttrsKey(k);
    // filtra por seleção parcial
    let ok = true;
    for(const sKey of Object.keys(partial||{})){
      if(partial[sKey] && attrs[sKey] !== partial[sKey]){ ok=false; break }
    }
    if(!ok) continue;
    if(attrs.cor) result.cor.add(attrs.cor);
    if(attrs.tam) result.tam.add(attrs.tam);
  }
  return result;
}
function variantLabel(p, attrs){
  const parts = [];
  if(attrs?.cor){
    const o = p.variantes?.cor?.find(x=>x.id===attrs.cor);
    parts.push(`Cor: ${o?.nome || attrs.cor}`);
  }
  if(attrs?.tam){
    const o = p.variantes?.tam?.find(x=>x.id===attrs.tam);
    parts.push(`Tamanho: ${o?.nome || attrs.tam}`);
  }
  return parts.join(' • ');
}

/* ---------- Catálogo com paginação ---------- */
const grid = qs('#catalogo');
const loadMoreWrap = qs('#loadMoreWrap');
const loadMoreBtn = qs('#loadMoreBtn');

function filteredList(){
  const { filtroCategoria, busca } = state;
  let list = PRODUCTS
    .filter(p => filtroCategoria === 'todas' ? true : p.categoria === filtroCategoria)
    .filter(p => {
      if(!busca) return true;
      const s = (p.nome + ' ' + p.desc + ' ' + p.tags.join(' ')).toLowerCase();
      return s.includes(busca.toLowerCase());
    });

  // ordenação
  if(state.ordenacao === 'precoAsc') list.sort((a,b)=> a.preco - b.preco);
  if(state.ordenacao === 'precoDesc') list.sort((a,b)=> b.preco - a.preco);
  if(state.ordenacao === 'avaliacaoDesc') list.sort((a,b)=> b.rating - a.rating);
  if(state.ordenacao === 'relevancia' && state.busca){
    const term = state.busca.toLowerCase();
    list.sort((a,b)=>{
      const ac = a.nome.toLowerCase().includes(term) ? -1 : 0;
      const bc = b.nome.toLowerCase().includes(term) ? -1 : 0;
      return ac - bc;
    });
  }
  return list;
}

function renderCatalogo({append=false}={}){
  grid.setAttribute('aria-busy','true');
  const list = filteredList();
  const totalVisiveis = Math.min(list.length, state.pagina * state.pageSize);
  const subset = list.slice(0, totalVisiveis);

  if(!append){
    grid.innerHTML = subset.map(cardHTML).join('') || `<p>Nenhum produto encontrado.</p>`;
  } else {
    // renderiza apenas o "novo pedaço"
    const start = (state.pagina - 1) * state.pageSize;
    grid.insertAdjacentHTML('beforeend', subset.slice(start).map(cardHTML).join(''));
  }

  // Mostrar/ocultar "Ver mais"
  if(totalVisiveis < list.length){
    loadMoreWrap.hidden = false;
  } else {
    loadMoreWrap.hidden = true;
  }

  grid.removeAttribute('aria-busy');
}
function cardHTML(p){
  return `
  <article class="card" data-id="${p.id}" aria-label="${p.nome}">
    <img class="card__img" src="${p.img}" alt="${p.nome}" loading="lazy" />
    <div class="card__body">
      <h3 class="card__title">${p.nome}</h3>
      <p class="card__desc">${p.desc}</p>
      <div class="taglist">${p.tags.map(t=>`<span class="tag">#${t}</span>`).join('')}</div>
      <div class="price-row">
        <span class="price">${formatBRL(p.preco)}</span>
        <span class="rating">★ ${p.rating.toFixed(1)}</span>
      </div>
    </div>
    <div class="card__actions">
      <button class="btn btn--primary" data-act="add">Adicionar</button>
      <button class="btn btn--ghost" data-act="detalhes">Detalhes</button>
    </div>
  </article>`;
}

/* ---------- Carrinho (com SKU) ---------- */
function cartCount(){
  return Object.values(state.carrinho).reduce((a,b)=> a + (b?.qty||0), 0);
}
function cartTotal(){
  return Object.entries(state.carrinho).reduce((sum,[key,line])=>{
    const prod = PRODUCTS.find(p=>p.id===line.pid);
    return sum + (prod ? prod.preco * line.qty : 0);
  }, 0);
}
function renderCart(){
  const itemsEl = qs('#cartItems');
  if(!Object.keys(state.carrinho).length){
    itemsEl.innerHTML = `<p>Seu carrinho está vazio.</p>`;
  } else {
    itemsEl.innerHTML = Object.entries(state.carrinho).map(([key, line])=>{
      const p = PRODUCTS.find(x=>x.id===line.pid);
      const badge = variantLabel(p, line.attrs);
      return `
      <div class="cart-item" data-key="${key}">
        <img src="${p.img}" alt="${p.nome}" />
        <div>
          <div><strong>${p.nome}</strong></div>
          <div>${badge || 'Sem variação'} • ${formatBRL(p.preco)} • <span class="rating">★ ${p.rating.toFixed(1)}</span></div>
        </div>
        <div class="qty">
          <button data-qty="-1" aria-label="Diminuir quantidade">−</button>
          <span>${line.qty}</span>
          <button data-qty="+1" aria-label="Aumentar quantidade">+</button>
          <button data-remove="1" title="Remover" aria-label="Remover item">🗑️</button>
        </div>
      </div>`;
    }).join('');
  }
  qs('#cartTotal').textContent = formatBRL(cartTotal());
  qs('#cartCount').textContent = cartCount();
}
function addToCart(pid, attrs, qty){
  const key = skuKeyFull(pid, attrs);
  const available = getStock(pid, attrs);
  if(available < qty){
    toast('Estoque insuficiente para esta combinação.');
    return;
  }
  if(!state.carrinho[key]){
    state.carrinho[key] = { pid, attrs: {...attrs}, qty: 0 };
  }
  state.carrinho[key].qty += qty;
  changeStock(pid, attrs, -qty);
  saveCart();
  renderCart();
  toast('Produto adicionado ao carrinho!');
}
function changeCartQty(key, delta){
  const line = state.carrinho[key]; if(!line) return;
  if(delta > 0){
    const can = getStock(line.pid, line.attrs);
    if(can < delta){ toast('Estoque insuficiente.'); return; }
    line.qty += delta;
    changeStock(line.pid, line.attrs, -delta);
  } else if(delta < 0){
    const dec = Math.min(line.qty, -delta);
    line.qty -= dec;
    changeStock(line.pid, line.attrs, +dec);
    if(line.qty <= 0) delete state.carrinho[key];
  }
  saveCart(); renderCart();
}
function removeCartLine(key){
  const line = state.carrinho[key]; if(!line) return;
  changeStock(line.pid, line.attrs, +line.qty);
  delete state.carrinho[key];
  saveCart(); renderCart();
}

/* ---------- Drawer helpers ---------- */
function openDrawer(id){ const el = qs(id); el.setAttribute('aria-hidden','false') }
function closeDrawer(id){ const el = qs(id); el.setAttribute('aria-hidden','true') }

/* ---------- IA Local ---------- */
const LocalAI = {
  inferir(q){
    const s = q.toLowerCase();
    const prefer = new Set();
    const wantSmall = /(pequena|apto|compacta|compacto|studio|estúdio)/.test(s);
    const styleIndustrial = /(industrial|metal|rústic|rustic)/.test(s);
    const ergonomia = /(ergonômic|ergonomic|home office|escritório)/.test(s);
    const iluminacao = /(lumin|abajur|luz|iluminação)/.test(s);
    const sala = /(sala|estar)/.test(s);
    const jantar = /(jantar|cozin|refei)/.test(s);
    const quarto = /(quarto|cama|queen|king)/.test(s);
    const sofa = /(sof[aá])/i.test(s);
    const mesa = /(mesa)/i.test(s);
    const cadeira = /(cadeira)/i.test(s);
    const estante = /(estante|livros)/i.test(s);

    if(sofa || sala){ if(wantSmall) prefer.add('sof-serena'); else prefer.add('sof-luna'); }
    if(mesa || jantar){ prefer.add('mesa-alamo'); prefer.add('mesa-nordica'); }
    if(cadeira || ergonomia){ prefer.add('cad-ergofit'); if(jantar) prefer.add('cad-eliot'); }
    if(estante || styleIndustrial){ prefer.add('est-industrial'); }
    if(quarto){ prefer.add('cama-aurora'); prefer.add('cri-domus'); }
    if(iluminacao){ prefer.add('lum-arc'); }
    if(styleIndustrial) prefer.add('est-industrial');
    if(wantSmall) prefer.add('sof-serena');

    const arr = [...prefer].map(id => PRODUCTS.find(p=>p.id===id)).filter(Boolean);
    const texto = arr.length
      ? `Encontrei ${arr.length} opção(ões) que combinam com o que você descreveu.`
      : `Não encontrei algo específico, mas posso sugerir novidades do nosso catálogo.`;
    return { texto, produtos: arr.length ? arr : PRODUCTS.slice(0,4) };
  }
};

/* ---------- IA via OpenAI (direto - testes) ---------- */
async function askOpenAI(prompt){
  const apiKey = state.ai.apiKey;
  const model  = state.ai.modelo || 'gpt-4o-mini';
  if(!apiKey){ throw new Error('API Key não configurada (modo OpenAI).'); }

  const system = `Você é o Assistente Decoratto. Ajude o cliente a escolher móveis.
Responda em português do Brasil, em no máximo 120 palavras.
Se fizer sentido, sugira até 4 produtos do catálogo informado em JSON.`;

  const catalogoJSON = JSON.stringify(PRODUCTS.map(p => ({
    id: p.id, nome: p.nome, categoria: p.categoria, preco: p.preco, tags: p.tags
  })));

  const fullPrompt = `${system}\n\nCatálogo (JSON):\n${catalogoJSON}\n\nSolicitação do cliente:\n${prompt}\n\nInstruções: Se sugerir itens, cite os IDs do catálogo (id: "...").`;

  const resp = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, input: fullPrompt, temperature: 0.6 })
  });
  if(!resp.ok){
    const txt = await resp.text();
    throw new Error(`Erro da API OpenAI: ${resp.status} ${txt}`);
  }
  const data = await resp.json();
  const text = data.output_text
            || data.content?.map(c=>c.text).join('\n')
            || data.choices?.[0]?.message?.content
            || 'Não foi possível obter a resposta.';
  return String(text).trim();
}

/* ---------- IA via Servidor (seguro) ---------- */
async function askServer(prompt){
  const url = state.ai.endpoint || 'http://localhost:3000/api/ai';
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify({ prompt, catalog: PRODUCTS, model: state.ai.modelo })
  });
  if(!resp.ok){
    const t = await resp.text();
    throw new Error(`Servidor retornou ${resp.status}: ${t}`);
  }
  const data = await resp.json();
  return String(data.text || '').trim();
}

/* ---------- Chat UI ---------- */
const aiMessages = qs('#aiMessages');

function addMsg(text, role='bot'){
  const div = document.createElement('div');
  div.className = `msg msg--${role==='user'?'user':'bot'}`;
  div.innerHTML = text;
  aiMessages.appendChild(div);
  aiMessages.scrollTo({ top: aiMessages.scrollHeight, behavior: 'smooth' });
}
function produtosAsBubbles(produtos){
  return `<div class="grid" style="padding:8px 0 0">
    ${produtos.map(p=>`
      <div class="card" style="grid-column: span 12; display:grid; grid-template-columns: 80px 1fr auto; gap:10px; align-items:center; padding:8px">
        <img class="card__img" src="${p.img}" alt="${p.nome}" style="width:80px;height:60px;object-fit:cover;border-radius:8px" />
        <div>
          <div style="font-weight:700">${p.nome}</div>
          <div style="color:#aeb7c4">${p.categoria} • ${formatBRL(p.preco)}</div>
        </div>
        <div style="display:flex; gap:6px">
          <button class="btn btn--primary" data-open="${p.id}">Selecionar</button>
          <button class="btn btn--ghost" data-view="${p.id}">Detalhes</button>
        </div>
      </div>
    `).join('')}
  </div>`;
}
async function handleAI(prompt){
  addMsg(escapeHTML(prompt), 'user');
  try{
    if(state.ai.modo === 'server'){
      const resposta = await askServer(prompt);
      const ids = [...resposta.matchAll(/id:\s*"?([a-z0-9\-]+)"?/gi)].map(m=>m[1]);
      const produtos = PRODUCTS.filter(p=> ids.includes(p.id)).slice(0,4);
      addMsg(`${escapeHTML(resposta)}${produtos.length?produtosAsBubbles(produtos):''}`, 'bot');
    } else if(state.ai.modo === 'openai' && state.ai.apiKey){
      const resposta = await askOpenAI(prompt);
      const ids = [...resposta.matchAll(/id:\s*"?([a-z0-9\-]+)"?/gi)].map(m=>m[1]);
      const produtos = PRODUCTS.filter(p=> ids.includes(p.id)).slice(0,4);
      addMsg(`${escapeHTML(resposta)}${produtos.length?produtosAsBubbles(produtos):''}`, 'bot');
    } else {
      const r = LocalAI.inferir(prompt);
      addMsg(`${escapeHTML(r.texto)} ${produtosAsBubbles(r.produtos)}`, 'bot');
    }
  } catch(err){
    addMsg(`❌ <strong>Erro:</strong> ${escapeHTML(err.message)}`, 'bot');
  }
}

/* ---------- Modal de Produto (seleção variantes) ---------- */
const prodModal = qs('#productModal');
const ui = {
  title: qs('#prodTitle'),
  img: qs('#prodImg'),
  price: qs('#prodPrice'),
  rating: qs('#prodRating'),
  optCorBox: qs('#optCor'),
  optCorList: qs('#optCorList'),
  optTamBox: qs('#optTam'),
  optTamList: qs('#optTamList'),
  stockInfo: qs('#stockInfo'),
  qtyMinus: qs('#qtyMinus'),
  qtyPlus: qs('#qtyPlus'),
  qtyLabel: qs('#qtyLabel'),
  addBtn: qs('#addToCartBtn')
};

let currentProduct = null;
let currentSel = {};
let currentQty = 1;

function openProductModal(pid){
  const p = PRODUCTS.find(x=>x.id===pid); if(!p) return;
  currentProduct = p;
  currentSel = firstAvailableAttrs(p) || {};
  currentQty = 1;

  ui.title.textContent = p.nome;
  ui.img.src = p.img; ui.img.alt = p.nome;
  ui.price.textContent = formatBRL(p.preco);
  ui.rating.textContent = `★ ${p.rating.toFixed(1)}`;

  // Render opções de cor
  if(p.variantes?.cor?.length){
    ui.optCorBox.hidden = false;
    const avail = availableSetsFor(p, { tam: currentSel.tam }).cor;
    ui.optCorList.innerHTML = p.variantes.cor.map(c=>{
      const disabled = avail.size && !avail.has(c.id);
      const sel = currentSel.cor === c.id;
      const cls = `swatch swatch--color ${sel?'is-selected':''} ${disabled?'is-disabled':''}`;
      return `<button type="button" class="${cls}" data-attr="cor" data-val="${c.id}">
        <span class="swatch-dot" style="background:${c.hex||'#ccc'}"></span>${c.nome}
      </button>`;
    }).join('');
  } else {
    ui.optCorBox.hidden = true;
    ui.optCorList.innerHTML = '';
    delete currentSel.cor;
  }
  // Render opções de tamanho
  if(p.variantes?.tam?.length){
    ui.optTamBox.hidden = false;
    const avail = availableSetsFor(p, { cor: currentSel.cor }).tam;
    ui.optTamList.innerHTML = p.variantes.tam.map(t=>{
      const disabled = avail.size && !avail.has(t.id);
      const sel = currentSel.tam === t.id;
      const cls = `pill ${sel?'is-selected':''} ${disabled?'is-disabled':''}`;
      return `<button type="button" class="${cls}" data-attr="tam" data-val="${t.id}">${t.nome}</button>`;
    }).join('');
  } else {
    ui.optTamBox.hidden = true;
    ui.optTamList.innerHTML = '';
    delete currentSel.tam;
  }

  updateStockAndQtyUI();
  prodModal.showModal();
}

// Interações nas opções
function onOptionClick(e){
  const btn = e.target.closest('[data-attr]'); if(!btn) return;
  const attr = btn.dataset.attr;
  const val = btn.dataset.val;
  currentSel[attr] = val;

  // Normaliza outra dimensão para alguma opção disponível
  if(attr==='cor' && currentProduct.variantes?.tam?.length){
    const availTam = [...availableSetsFor(currentProduct, { cor: currentSel.cor }).tam];
    if(currentSel.tam && !availTam.includes(currentSel.tam)){
      currentSel.tam = availTam[0] || undefined;
    }
  }
  if(attr==='tam' && currentProduct.variantes?.cor?.length){
    const availCor = [...availableSetsFor(currentProduct, { tam: currentSel.tam }).cor];
    if(currentSel.cor && !availCor.includes(currentSel.cor)){
      currentSel.cor = availCor[0] || undefined;
    }
  }
  openProductModal(currentProduct.id); // re-render tudo de forma simples
}

// Quantidade
function updateStockAndQtyUI(){
  const stock = getStock(currentProduct.id, currentSel);
  ui.stockInfo.textContent = stock>0 ? `Em estoque: ${stock}` : 'Indisponível';
  currentQty = Math.min(currentQty, Math.max(1, stock));
  ui.qtyLabel.textContent = String(currentQty);
  ui.addBtn.disabled = stock <= 0;
}
ui.qtyMinus?.addEventListener('click', ()=>{ currentQty = Math.max(1, currentQty-1); ui.qtyLabel.textContent = String(currentQty); });
ui.qtyPlus?.addEventListener('click', ()=>{
  const stock = getStock(currentProduct.id, currentSel);
  currentQty = Math.min(stock, currentQty+1);
  ui.qtyLabel.textContent = String(currentQty);
});

// Delegações
ui.optCorList.addEventListener('click', onOptionClick);
ui.optTamList.addEventListener('click', onOptionClick);

// Confirmar adição
ui.addBtn.addEventListener('click', (e)=>{
  e.preventDefault();
  addToCart(currentProduct.id, currentSel, currentQty);
  prodModal.close();
});

/* ---------- Inicialização / Migração ---------- */
function initStock(){
  const ls = loadStockRaw();
  if(ls) { state.stock = ls; return; }
  state.stock = buildInitialStock();
  saveStock();
}
function migrateCartIfNeeded(){
  const raw = loadCartRaw();
  // Novo formato já?
  const hasObjectLine = Object.values(raw).some(v => typeof v === 'object' && v?.pid && v?.qty != null);
  if(hasObjectLine){
    state.carrinho = raw;
    saveCart();
    return;
  }
  // Legado: { pid: qty }
  let adjusted = 0;
  const newCart = {};
  for(const [pid, qty] of Object.entries(raw)){
    const p = PRODUCTS.find(x=>x.id===pid);
    if(!p) continue;
    const attrs = firstAvailableAttrs(p);
    if(!attrs){ continue; } // sem estoque
    const can = getStock(pid, attrs);
    const q = Math.min(qty, can);
    if(q<=0) continue;
    const key = skuKeyFull(pid, attrs);
    newCart[key] = { pid, attrs, qty: q };
    changeStock(pid, attrs, -q);
    if(q < qty) adjusted++;
  }
  state.carrinho = newCart;
  saveCart();
  if(adjusted>0) toast('Alguns itens do carrinho foram ajustados devido ao estoque.');
}

/* ---------- Eventos da UI ---------- */
window.addEventListener('DOMContentLoaded', () => {
  // Estado persistente
  initStock();
  migrateCartIfNeeded();

  // Render inicial
  state.pagina = 1;
  renderCatalogo();
  renderCart();
  addMsg('Olá! Sou o Assistente Decoratto. Diga o ambiente, estilo ou medidas e eu sugiro opções. 👋', 'bot');

  // Categorias
  qs('#categoryChips').addEventListener('click', (e)=>{
    const b = e.target.closest('.chip'); if(!b) return;
    qsa('.chip', e.currentTarget).forEach(c=> c.classList.remove('chip--active'));
    b.classList.add('chip--active');
    state.filtroCategoria = b.dataset.cat;
    state.pagina = 1;
    renderCatalogo();
  });

  // Ordenação
  qs('#sortSelect').addEventListener('change', e=>{
    state.ordenacao = e.target.value;
    state.pagina = 1;
    renderCatalogo();
  });

  // Busca
  qs('.search')?.addEventListener('submit', e=>{
    e.preventDefault();
    state.busca = qs('#searchInput').value.trim();
    state.pagina = 1;
    renderCatalogo();
  });

  // Ver mais
  loadMoreBtn.addEventListener('click', ()=>{
    state.pagina += 1;
    renderCatalogo({append:true});
  });

  // Cards: add/detalhes → abrir modal de produto
  grid.addEventListener('click', e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const card = e.target.closest('.card'); if(!card) return;
    const id = card.dataset.id;
    if(btn.dataset.act === 'add' || btn.dataset.act === 'detalhes'){
      openProductModal(id);
    }
  });

  // Drawer Carrinho
  qs('#cartToggle').addEventListener('click', ()=> openDrawer('#cartDrawer'));
  qs('#cartClose').addEventListener('click', ()=> closeDrawer('#cartDrawer'));
  qs('#cartDrawer').addEventListener('click', e=>{
    if(e.target.matches('.drawer__backdrop,[data-close="cart"]')) closeDrawer('#cartDrawer');
    const item = e.target.closest('.cart-item'); if(!item) return;
    const key = item.dataset.key;
    if(e.target.dataset.qty){
      const delta = Number(e.target.dataset.qty.replace('+',''));
      changeCartQty(key, delta);
    }
    if(e.target.dataset.remove){
      removeCartLine(key);
    }
  });
  qs('#checkoutBtn').addEventListener('click', ()=>{
    const total = formatBRL(cartTotal());
    const pedido = 'DEC-' + Math.random().toString(36).slice(2,8).toUpperCase();
    // Deixar o estoque como está; apenas limpa carrinho
    state.carrinho = {}; saveCart(); renderCart();
    closeDrawer('#cartDrawer');
    toast(`🎉 Pedido ${pedido} confirmado! Total: ${total}`);
  });

  // Drawer IA
  qs('#aiToggle').addEventListener('click', ()=> openDrawer('#aiPanel'));
  qs('#aiClose').addEventListener('click', ()=> closeDrawer('#aiPanel'));
  qs('#aiPanel').addEventListener('click', e=>{
    if(e.target.matches('.drawer__backdrop,[data-close="ai"]')) closeDrawer('#aiPanel');
  });
  qs('#aiForm').addEventListener('submit', e=>{
    e.preventDefault();
    const t = qs('#aiPrompt'); const txt = t.value.trim(); if(!txt) return;
    t.value = '';
    handleAI(txt);
  });
  qs('#aiMode').value = state.ai.modo;
  qs('#aiMode').addEventListener('change', e=>{
    state.ai.modo = e.target.value;
    localStorage.setItem('decoratto:ai_modo', state.ai.modo);
    toast(`Modo da IA: ${state.ai.modo === 'local' ? 'Local' : state.ai.modo==='server' ? 'Servidor (seguro)' : 'OpenAI (teste)'}`);
  });

  // Config IA
  qs('#aiConfigBtn').addEventListener('click', ()=>{
    const dlg = qs('#aiConfigModal');
    qs('#apiKeyInput').value = state.ai.apiKey;
    qs('#modelInput').value = state.ai.modelo;
    qs('#endpointInput').value = state.ai.endpoint;
    dlg.showModal();
  });
  qs('#saveAiConfig').addEventListener('click', (e)=>{
    e.preventDefault();
    const dlg = qs('#aiConfigModal');
    state.ai.apiKey = qs('#apiKeyInput').value.trim();
    state.ai.modelo = qs('#modelInput').value.trim() || 'gpt-4o-mini';
    state.ai.endpoint = qs('#endpointInput').value.trim() || 'http://localhost:3000/api/ai';
    localStorage.setItem('decoratto:api_key', state.ai.apiKey);
    localStorage.setItem('decoratto:model', state.ai.modelo);
    localStorage.setItem('decoratto:ai_url', state.ai.endpoint);
    dlg.close();
    toast('Configurações de IA salvas.');
  });

  // Ações rápidas nas recomendações do chat
  aiMessages.addEventListener('click', e=>{
    const btnOpen = e.target.closest('[data-open]');
    const btnView = e.target.closest('[data-view]');
    if(btnOpen){
      const id = btnOpen.dataset.open;
      openProductModal(id);
      openDrawer('#aiPanel'); // mantém aberto, mas modal sobrepõe
    }
    if(btnView){
      const id = btnView.dataset.view;
      const p = PRODUCTS.find(x=>x.id===id);
      addMsg(`<strong>${escapeHTML(p.nome)}</strong><br>${escapeHTML(p.desc)}<br><em>${escapeHTML(p.categoria)}</em> • ${formatBRL(p.preco)}`, 'bot');
    }
  });

  // Tema
  qs('#themeToggle').addEventListener('click', ()=>{
    state.tema = (state.tema === 'dark') ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.tema;
    localStorage.setItem('decoratto:tema', state.tema);
  });
});

/* Tema claro: ajusta CSS vars quando data-theme="light" */
const themeObserver = new MutationObserver(()=>{
  if(document.documentElement.dataset.theme === 'light'){
    document.documentElement.style.setProperty('--bg', '#f7f9fc');
    document.documentElement.style.setProperty('--bg-elev', '#ffffff');
    document.documentElement.style.setProperty('--card', '#ffffff');
    document.documentElement.style.setProperty('--text', '#0b0d10');
    document.documentElement.style.setProperty('--muted', '#525f73');
    document.documentElement.style.setProperty('--border', '#e6eaf0');
    document.documentElement.style.setProperty('--shadow', '0 10px 30px rgba(0,0,0,.08)');
  } else {
    document.documentElement.style.removeProperty('--bg');
    document.documentElement.style.removeProperty('--bg-elev');
    document.documentElement.style.removeProperty('--card');
    document.documentElement.style.removeProperty('--text');
    document.documentElement.style.removeProperty('--muted');
    document.documentElement.style.removeProperty('--border');
    document.documentElement.style.removeProperty('--shadow');
  }
});
themeObserver.observe(document.documentElement, { attributes:true, attributeFilter:['data-theme'] });

/* Acessibilidade extra */
document.addEventListener('keydown', e=>{
  if(e.key === 'Escape'){
    closeDrawer('#cartDrawer');
    closeDrawer('#aiPanel');
    const dlg1 = qs('#aiConfigModal'); if(dlg1?.open) dlg1.close();
    const dlg2 = qs('#productModal'); if(dlg2?.open) dlg2.close();
  }
});