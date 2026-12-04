import { useEffect, useState } from 'react'
import './App.css'

const dishes = [
  {
    number: '01',
    name: 'O Bigodudo',
    description: 'Blend da casa 180g, cheddar inglês, cebola caramelizada e molho Don.',
    price: 'R$ 36',
    image: '/images/bigodudo-v2.jpg',
    tag: 'O favorito',
  },
  {
    number: '02',
    name: 'Cheese & Charme',
    description: 'Smash duplo, queijo prato derretido, picles e maionese de alho.',
    price: 'R$ 32',
    image: '/images/cheese-charme.jpg',
    tag: 'Clássico',
  },
  {
    number: '03',
    name: 'Madame Bacon',
    description: 'Burger 180g, cheddar cremoso, bacon crocante e barbecue de café.',
    price: 'R$ 39',
    image: '/images/madame-bacon.jpg',
    tag: 'Sem cerimônia',
  },
  {
    number: '04',
    name: 'Dom do Fogo',
    description: 'Burger 180g, queijo pepper jack, jalapeño e maionese de páprica defumada.',
    price: 'R$ 40',
    image: '/images/dom-do-fogo.jpg',
    tag: 'Picante na medida',
  },
  {
    number: '05',
    name: 'Barão Trufado',
    description: 'Burger 180g, queijo suíço, cogumelos na manteiga e maionese trufada.',
    price: 'R$ 43',
    image: '/images/barao-trufado.jpg',
    tag: 'Nobre da casa',
  },
  {
    number: '06',
    name: 'Seu Veggie',
    description: 'Burger artesanal de grão-de-bico, queijo coalho, rúcula e molho de ervas.',
    price: 'R$ 35',
    image: '/images/seu-veggie-v2.jpg',
    tag: 'Sem carne, com estilo',
  },
  {
    number: '07',
    name: 'Don Duplo',
    description: 'Dois smash burgers, cheddar duplo, cebola na chapa e molho especial Don.',
    price: 'R$ 42',
    image: '/images/don-duplo-v3.jpg',
    tag: 'Respeito em dobro',
  },
  {
    number: '08',
    name: 'Batata Canoa',
    description: 'Cortes rústicos com casca, páprica defumada e aioli de ervas.',
    price: 'R$ 18',
    image: '/images/batata-canoa.jpg',
    tag: 'Acompanhamento',
  },
  {
    number: '09',
    name: 'Batata Chips',
    description: 'Lâminas fininhas e crocantes, temperadas com sal de parrilla.',
    price: 'R$ 16',
    image: '/images/batata-chips.jpg',
    tag: 'Crocância da casa',
  },
  {
    number: '10',
    name: 'Batata Frita Tradicional',
    description: 'Palitos dourados, crocantes por fora e macios por dentro, com sal de parrilla.',
    price: 'R$ 16',
    image: '/images/batata-frita-tradicional.jpg',
    tag: 'Clássica da casa',
  },
]

type DrinkKind = 'water' | 'sparkling' | 'cola' | 'lemonade' | 'pineapple' | 'hibiscus'

const drinks: { name: string; description: string; price: string; kind: DrinkKind; tag: string }[] = [
  { name: 'Água mineral', description: 'Sem gás · 500 ml', price: 'R$ 5', kind: 'water', tag: 'Geladinha' },
  { name: 'Água com gás', description: 'Leve e refrescante · 500 ml', price: 'R$ 6', kind: 'sparkling', tag: 'Com gás' },
  { name: 'Coca-Cola KS', description: 'A clássica garrafinha de 290 ml', price: 'R$ 7', kind: 'cola', tag: 'Clássica' },
  { name: 'Limonada suíça', description: 'Limão batido, cremosa e bem gelada', price: 'R$ 14', kind: 'lemonade', tag: 'Feita na hora' },
  { name: 'Abacaxi com hortelã', description: 'Abacaxi fresco e hortelã da casa', price: 'R$ 15', kind: 'pineapple', tag: 'Fruta de verdade' },
  { name: 'Hibisco com maracujá', description: 'Infusão floral com maracujá azedinho', price: 'R$ 16', kind: 'hibiscus', tag: 'Especial da casa' },
]

type Product = { id: string; name: string; price: number; image?: string; kind?: DrinkKind }
type CartLine = Product & { quantity: number }
const products: Product[] = [
  ...dishes.map((dish) => ({ id: `dish-${dish.number}`, name: dish.name, price: Number(dish.price.replace('R$ ', '')), image: dish.image })),
  ...drinks.map((drink) => ({ id: `drink-${drink.name}`, name: drink.name, price: Number(drink.price.replace('R$ ', '')), kind: drink.kind })),
]
const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function DrinkArt({ kind }: { kind: DrinkKind }) {
  const colors: Record<DrinkKind, string> = {
    water: '#b8dbe0',
    sparkling: '#c7e0dc',
    cola: '#7c211b',
    lemonade: '#e8c75e',
    pineapple: '#d8c35a',
    hibiscus: '#a94150',
  }

  if (kind === 'cola') {
    return (
      <div className="drink-art drink-cola" aria-hidden="true">
        <span className="drink-sparkle sparkle-one">✳</span><span className="drink-sparkle sparkle-two">✳</span>
        <svg viewBox="0 0 180 180"><ellipse cx="90" cy="159" rx="43" ry="8" fill="#170f0c" opacity=".24"/><path d="M75 22h30v20c0 8 6 14 12 21 8 8 10 16 10 29v48c0 12-8 18-19 18H72c-11 0-19-6-19-18V92c0-13 2-21 10-29 6-7 12-13 12-21Z" fill="#8f281f" stroke="#f1bc8e" stroke-width="2.5"/><path d="M75 22h30v20H75z" fill="#d4a762"/><rect x="57" y="91" width="66" height="37" rx="3" fill="#f4ead7"/><path d="M67 102h46M67 109h46M67 116h30" stroke="#a34631" stroke-width="2"/><text x="90" y="90" fill="#f4ead7" fontSize="8" fontWeight="700" textAnchor="middle" letterSpacing="2">KS</text><path d="M60 77q30 8 60 0" fill="none" stroke="#e7ab78" strokeWidth="2" opacity=".6"/></svg>
      </div>
    )
  }

  return (
    <div className={`drink-art drink-${kind}`} aria-hidden="true">
      <span className="drink-sparkle sparkle-one">✳</span><span className="drink-sparkle sparkle-two">✳</span>
      <svg viewBox="0 0 180 180">
        <defs><clipPath id={`cup-${kind}`}><path d="M53 45h74l-8 94q-2 13-14 13H75q-12 0-14-13Z"/></clipPath></defs>
        <ellipse cx="90" cy="159" rx="46" ry="8" fill="#170f0c" opacity=".24"/>
        <path d="M53 45h74l-8 94q-2 13-14 13H75q-12 0-14-13Z" fill="#f7f2e9" fillOpacity=".19" stroke="#f4ead7" strokeWidth="3"/>
        <path d="M59 80q30 5 62 0l-5 60q-1 8-10 8H76q-9 0-10-8Z" fill={colors[kind]} clipPath={`url(#cup-${kind})`}/>
        <path d="M53 46q37 8 74 0M71 55l6 78m32-78-6 78" fill="none" stroke="#f7f2e9" strokeOpacity=".53" strokeWidth="2" strokeLinecap="round"/>
        {kind === 'sparkling' && <g fill="#f7f2e9" opacity=".78"><circle cx="78" cy="127" r="2.5"/><circle cx="100" cy="113" r="2"/><circle cx="89" cy="93" r="2.3"/><circle cx="108" cy="137" r="2"/><circle cx="75" cy="104" r="1.8"/></g>}
        {(kind === 'lemonade' || kind === 'pineapple') && <g><circle cx="122" cy="54" r="17" fill="#e5c85d" stroke="#f7f2e9" strokeWidth="3"/><circle cx="122" cy="54" r="11" fill="none" stroke="#f7f2e9" strokeWidth="1.5"/><path d="M122 43v22m-10-11h20m-18-8 16 16m0-16-16 16" stroke="#f7f2e9" strokeWidth="1"/></g>}
        {kind === 'hibiscus' && <g><circle cx="122" cy="54" r="17" fill="#efa35b" stroke="#f7f2e9" strokeWidth="3"/><path d="M122 43v22m-10-11h20m-18-8 16 16m0-16-16 16" stroke="#fff0c8" strokeWidth="1.2"/></g>}
      </svg>
    </div>
  )
}

function Moustache({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 40" fill="currentColor" aria-hidden="true">
      <path d="M50 15c-8-9-19-14-31-12C7 5 1 14 2 23c1 8 8 13 16 12 11-1 19-9 25-17 2 7 4 12 7 16 3-4 5-9 7-16 6 8 14 16 25 17 8 1 15-4 16-12 1-9-5-18-17-20-12-2-23 3-31 12Z"/>
    </svg>
  )
}

function FineMoustache() {
  return (
    <svg className="fine-moustache" viewBox="0 0 240 110" fill="none" aria-hidden="true">
      <path d="M120 55c-12-11-25-17-39-16-18 1-31 11-39 23-7 11-17 16-25 11-8-5-8-16-1-22 6-6 15-6 22 0-4-11-15-17-26-12C0 45-2 61 6 74c9 15 28 18 45 9 21-10 36-28 55-32 6-1 11 0 14 4Z" fill="currentColor"/>
      <path d="M120 55c12-11 25-17 39-16 18 1 31 11 39 23 7 11 17 16 25 11 8-5 8-16 1-22-6-6-15-6-22 0 4-11 15-17 26-12 12 6 14 22 6 35-9 15-28 18-45 9-21-10-36-28-55-32-6-1-11 0-14 4Z" fill="currentColor"/>
      <path d="M12 67c8 5 17 4 25-2m2-3c13-15 26-21 42-19m-35 34c15-3 28-15 41-25m101 13c-8 5-17 4-25-2m-2-3c-13-15-26-21-42-19m35 34c-15-3-28-15-41-25" stroke="currentColor" strokeOpacity=".52" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M13 50c5-6 11-8 18-7m-13 25c-3-7-2-13 3-19m166 1c5-6 11-8 18-7m-13 25c-3-7-2-13 3-19" stroke="currentColor" strokeOpacity=".42" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

function Logo() {
  return (
    <a className="brand" href="#inicio" aria-label="Don-Burguer, início">
      <span className="brand-mark"><FineMoustache /></span>
      <span className="brand-name">DON<span>-</span>BURGUER<small>HAMBÚRGUER DE RESPEITO</small></span>
    </a>
  )
}

function App() {
  const [cart, setCart] = useState<CartLine[]>(() => {
    try { return JSON.parse(localStorage.getItem('don-burguer-cart') || '[]') as CartLine[] } catch { return [] }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  useEffect(() => { localStorage.setItem('don-burguer-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => {
    if (!cartOpen) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setCartOpen(false) }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cartOpen])

  function addToCart(product: Product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id)
      return found ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }]
    })
  }
  function changeQuantity(id: string, amount: number) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0))
  }

  return (
    <main id="inicio">
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#cardapio">Cardápio</a>
            <a href="#historia">Nossa história</a>
            <a href="#contato">Contato</a>
          </nav>
          <button className="header-order cart-trigger" type="button" onClick={() => setCartOpen(true)} aria-label={`Abrir carrinho, ${cartCount} itens`}>Carrinho <span className="cart-count">{cartCount}</span></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> FEITO NA BRASA, COM PERSONALIDADE</div>
          <h1>O respeito<br />começa no <em>primeiro</em><br /><em>mordida.</em></h1>
          <p>Hambúrguer artesanal, ingredientes de verdade e um bigode que não passa despercebido.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#cardapio">Conheça o cardápio <span>↗</span></a>
            <span className="hero-note"><Moustache /> Desde 2018<br />na sua mesa</span>
          </div>
          <span className="hero-index">01 — 03</span>
        </div>
        <div className="hero-visual">
          <img className="hero-photo" src="/images/grill-hero.jpg" alt="Hambúrguer artesanal grelhado sobre uma parrilla de metal" />
          <div className="photo-shade" />
          <div className="hero-stamp"><Moustache /><span>O BURGER<br />DE RESPEITO</span><b>★ ★ ★</b></div>
          <div className="photo-caption"><span>01 / NOSSA ESPECIALIDADE</span><span>BLEND ARTESANAL · 180G</span></div>
        </div>
        <div className="hero-bottom"><span>CARNE DE VERDADE. SEM CONVERSA.</span><span>ROLE PARA DESCOBRIR ↓</span></div>
      </section>

      <section className="menu-section" id="cardapio">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> NOSSO CARDÁPIO</div><h2>O cardápio<br />tem <em>bigode.</em></h2></div>
          <p>Dos burgers na brasa às porções para dividir — ou guardar só pra você.</p>
        </div>
        <div className="dish-grid">
          {dishes.slice(0, 7).map((dish) => (
            <article className="dish-card" key={dish.number}>
              <div className="dish-image-wrap"><img src={dish.image} alt={dish.name} /><span className="dish-tag">{dish.tag}</span><span className="dish-number">{dish.number}</span></div>
              <div className="dish-info"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><span className="dish-price">{dish.price}</span></div>
              <button className="add-to-cart" type="button" onClick={() => addToCart(products.find((product) => product.id === `dish-${dish.number}`)!)}>Adicionar ao carrinho <span>+</span></button>
            </article>
          ))}
        </div>
        <div className="side-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> PRA ACOMPANHAR</div>
          <h3>O respeito também vem em porção.</h3>
        </div>
        <div className="dish-grid side-grid">
          {dishes.slice(7).map((dish) => (
            <article className="dish-card" key={dish.number}>
              <div className="dish-image-wrap"><img src={dish.image} alt={dish.name} /><span className="dish-tag">{dish.tag}</span><span className="dish-number">{dish.number}</span></div>
              <div className="dish-info"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><span className="dish-price">{dish.price}</span></div>
              <button className="add-to-cart" type="button" onClick={() => addToCart(products.find((product) => product.id === `dish-${dish.number}`)!)}>Adicionar ao carrinho <span>+</span></button>
            </article>
          ))}
        </div>
        <a className="menu-link" href="#bebidas">VER BEBIDAS <span>↗</span></a>
      </section>

      <section className="drinks-section" id="bebidas" aria-labelledby="drinks-title">
        <div className="drinks-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> PRA MATAR A SEDE</div><h2 id="drinks-title">Um gole de<br /><em>respeito.</em></h2></div>
          <p>Tem as clássicas bem geladas e as da casa, feitas para acompanhar cada mordida.</p>
        </div>
        <div className="drinks-grid">
          {drinks.map((drink) => (
            <article className="drink-card" key={drink.name}>
              <DrinkArt kind={drink.kind} />
              <div className="drink-info"><span className="drink-tag">{drink.tag}</span><div className="drink-title-row"><h3>{drink.name}</h3><span>{drink.price}</span></div><p>{drink.description}</p><button className="add-to-cart" type="button" onClick={() => addToCart(products.find((product) => product.id === `drink-${drink.name}`)!)}>Adicionar ao carrinho <span>+</span></button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section" id="historia">
        <div className="story-art" aria-label="Uma homenagem ao bigode que deu origem à casa">
          <div className="story-year">DESDE<br /><strong>2018</strong></div>
          <div className="story-art-center"><FineMoustache /><span>RESPEITO<br />EM CADA<br />MORDIDA</span></div>
          <span className="story-art-caption">CADERNO DE RECEITAS · PÁGINA 01</span>
        </div>
        <div className="story-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> POR TRÁS DO BIGODE</div>
          <h2>Toda lenda<br />começa numa <em>chapa.</em></h2>
          <p className="story-lead">A nossa começou com um cozinheiro, uma chapa quente e um bigode impossível de ignorar.</p>
          <p>Em 2018, o Seu Augusto abriu uma portinha de esquina com uma ideia simples: fazer hambúrguer sem atalhos e receber todo mundo como amigo de longa data. O bigode era dele. O apelido “Don” veio dos clientes, que diziam que até para virar o burger ele tinha pose de chefão.</p>
          <p>Quando o molho da casa nasceu de uma mistura improvisada de mostarda, mel e páprica, a vizinhança deu o veredito: “isso merece respeito”. E ficou assim. A portinha cresceu, o bigode virou símbolo e a chapa continua acesa pela mesma razão: burger bom aproxima gente.</p>
          <div className="story-signature"><Moustache /><span><strong>Seu Augusto</strong><small>FUNDADOR, CHAPEIRO E DONO DO BIGODE</small></span></div>
        </div>
      </section>

      <section className="manifesto" id="casa">
        <Moustache className="manifesto-moustache" />
        <div className="eyebrow"><span className="eyebrow-line" /> NOSSA CASA, NOSSA REGRA</div>
        <h2>Sem frescura.<br /><em>Com bigode.</em></h2>
        <p>A gente acredita em comida bem feita, mesa cheia e conversa boa. O resto é detalhe.</p>
        <a className="button button-light" href="#contato">Vem conhecer a casa <span>↗</span></a>
      </section>

      <footer className="footer" id="contato">
        <section className="delivery-strip" aria-labelledby="delivery-title">
          <div className="delivery-mark"><span>DON</span><Moustache /></div>
          <div className="delivery-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> O DON TAMBÉM VAI ATÉ VOCÊ</div>
            <h2 id="delivery-title">Estamos no <em>iFood.</em></h2>
            <p>Peça seus burgers e porções favoritas sem sair de casa. A chapa acesa, direto na sua porta.</p>
          </div>
          <a className="ifood-button" href="https://www.ifood.com.br/" target="_blank" rel="noreferrer">PEÇA PELO IFOOD <span>↗</span></a>
        </section>
        <Logo />
        <p>Feito na brasa. Servido com respeito.</p>
        <a href="#inicio">VOLTAR AO TOPO ↑</a>
        <small>© 2026 DON-BURGUER · TODOS OS DIREITOS RESERVADOS</small>
      </footer>
      {cartOpen && <div className="cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}>
        <aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
          <div className="cart-header"><div><span className="eyebrow">SEU PEDIDO</span><h2 id="cart-title">Carrinho <em>de respeito.</em></h2></div><button className="cart-close" type="button" onClick={() => setCartOpen(false)} aria-label="Fechar carrinho">×</button></div>
          {cart.length === 0 ? <div className="cart-empty"><span>Seu carrinho está vazio.</span><p>Escolha seus favoritos no cardápio e eles aparecem por aqui.</p><button className="button button-dark" type="button" onClick={() => { setCartOpen(false); document.querySelector('#cardapio')?.scrollIntoView({ behavior: 'smooth' }) }}>Ver cardápio <span>↗</span></button></div> : <>
            <div className="cart-items">{cart.map((item) => <article className="cart-item" key={item.id}>
              {item.image ? <img src={item.image} alt="" /> : <div className="cart-drink-icon" aria-hidden="true">✳</div>}
              <div className="cart-item-info"><h3>{item.name}</h3><span>{money(item.price)}</span><div className="quantity-control"><button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Remover uma unidade de ${item.name}`}>−</button><span>{item.quantity}</span><button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Adicionar uma unidade de ${item.name}`}>+</button></div></div>
              <strong>{money(item.price * item.quantity)}</strong>
            </article>)}</div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>{money(cartTotal)}</strong></div><p>Taxa de entrega calculada na finalização do pedido.</p><button type="button" className="checkout-button" onClick={() => window.alert('Seu pedido está pronto! Entre em contato com a Don-Burguer para combinar a entrega.')}>Continuar pedido <span>↗</span></button><button type="button" className="clear-cart" onClick={() => setCart([])}>Limpar carrinho</button></div>
          </>}
        </aside>
      </div>}
    </main>
  )
}

export default App
