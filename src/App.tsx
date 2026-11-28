import './App.css'

const dishes = [
  {
    number: '01',
    name: 'O Bigodudo',
    description: 'Blend da casa 180g, cheddar inglês, cebola caramelizada e molho Don.',
    price: 'R$ 36',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
    tag: 'O favorito',
  },
  {
    number: '02',
    name: 'Cheese & Charme',
    description: 'Smash duplo, queijo prato derretido, picles e maionese de alho.',
    price: 'R$ 32',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=900&q=85',
    tag: 'Clássico',
  },
  {
    number: '03',
    name: 'Madame Bacon',
    description: 'Burger 180g, cheddar cremoso, bacon crocante e barbecue de café.',
    price: 'R$ 39',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85',
    tag: 'Sem cerimônia',
  },
]

function Moustache({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 40" fill="currentColor" aria-hidden="true">
      <path d="M50 15c-8-9-19-14-31-12C7 5 1 14 2 23c1 8 8 13 16 12 11-1 19-9 25-17 2 7 4 12 7 16 3-4 5-9 7-16 6 8 14 16 25 17 8 1 15-4 16-12 1-9-5-18-17-20-12-2-23 3-31 12Z"/>
    </svg>
  )
}

function Logo() {
  return (
    <a className="brand" href="#inicio" aria-label="Don-Burguer, início">
      <span className="brand-mark"><Moustache /></span>
      <span className="brand-name">DON<span>-</span>BURGUER<small>HAMBÚRGUER DE RESPEITO</small></span>
    </a>
  )
}

function App() {
  return (
    <main id="inicio">
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#cardapio">Cardápio</a>
            <a href="#casa">A casa</a>
            <a href="#contato">Contato</a>
          </nav>
          <a className="header-order" href="#cardapio">Peça agora <span>↗</span></a>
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
          <img className="hero-photo" src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=90" alt="Hambúrguer artesanal com queijo, alface e tomate" />
          <div className="photo-shade" />
          <div className="hero-stamp"><Moustache /><span>O BURGER<br />DE RESPEITO</span><b>★ ★ ★</b></div>
          <div className="photo-caption"><span>01 / NOSSA ESPECIALIDADE</span><span>BLEND ARTESANAL · 180G</span></div>
        </div>
        <div className="hero-bottom"><span>CARNE DE VERDADE. SEM CONVERSA.</span><span>ROLE PARA DESCOBRIR ↓</span></div>
      </section>

      <section className="menu-section" id="cardapio">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> NOSSO CARDÁPIO</div><h2>O cardápio<br />tem <em>bigode.</em></h2></div>
          <p>Cada receita tem seu jeito. Todas têm respeito pelo que vai no pão.</p>
        </div>
        <div className="dish-grid">
          {dishes.map((dish) => (
            <article className="dish-card" key={dish.number}>
              <div className="dish-image-wrap"><img src={dish.image} alt={dish.name} /><span className="dish-tag">{dish.tag}</span><span className="dish-number">{dish.number}</span></div>
              <div className="dish-info"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><span className="dish-price">{dish.price}</span></div>
            </article>
          ))}
        </div>
        <a className="menu-link" href="#contato">VER O CARDÁPIO COMPLETO <span>↗</span></a>
      </section>

      <section className="manifesto" id="casa">
        <Moustache className="manifesto-moustache" />
        <div className="eyebrow"><span className="eyebrow-line" /> NOSSA CASA, NOSSA REGRA</div>
        <h2>Sem frescura.<br /><em>Com bigode.</em></h2>
        <p>A gente acredita em comida bem feita, mesa cheia e conversa boa. O resto é detalhe.</p>
        <a className="button button-light" href="#contato">Vem conhecer a casa <span>↗</span></a>
      </section>

      <footer className="footer" id="contato">
        <Logo />
        <p>Feito na brasa. Servido com respeito.</p>
        <a href="#inicio">VOLTAR AO TOPO ↑</a>
        <small>© 2026 DON-BURGUER · TODOS OS DIREITOS RESERVADOS</small>
      </footer>
    </main>
  )
}

export default App
