import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import heroMussels from './assets/hero-mussels.jpg';
import musselsImage from './assets/mussels.jpg';
import fishImage from './assets/fish.jpg';
import saladImage from './assets/salad.jpg';
import prawnsImage from './assets/prawns.jpg';
import athalaLogo from './assets/athala-logo.png';

const dishes = [
  {
    id: 1,
    name: 'Moules marinières',
    description: 'Vin blanc, persil frais & frites dorées',
    price: 18.5,
    rating: '4,9',
    category: 'Les incontournables',
    image: musselsImage,
    tag: 'La préférée',
  },
  {
    id: 2,
    name: 'Poisson du jour grillé',
    description: 'Pêche locale, légumes de saison',
    price: 22,
    rating: '4,8',
    category: 'Poissons',
    image: fishImage,
    tag: 'Pêche du jour',
  },
  {
    id: 3,
    name: 'Salade de la mer',
    description: 'Crevettes, avocat & agrumes frais',
    price: 16,
    rating: '4,7',
    category: 'Fraîcheur',
    image: saladImage,
  },
  {
    id: 4,
    name: 'Crevettes à l’ail',
    description: 'Persillade maison & citron pressé',
    price: 19.5,
    rating: '4,8',
    category: 'Les incontournables',
    image: prawnsImage,
  },
  {
    id: 5,
    name: 'Poulpe à la braise',
    description: 'Pommes grenailles, crème citronnée',
    price: 24,
    rating: '4,9',
    category: 'Poissons',
    image: fishImage,
  },
  {
    id: 6,
    name: 'Burrata des Pouilles',
    description: 'Tomates anciennes & basilic',
    price: 15,
    rating: '4,6',
    category: 'Fraîcheur',
    image: saladImage,
  },
];

const categories = ['Tout voir', 'Les incontournables', 'Poissons', 'Fraîcheur'];

function Icon({ name, size = 22, ...props }) {
  const paths = {
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    help: <><path d="M12 18h.01M9.1 9a3 3 0 1 1 5.8 1c-.9 1.3-2.9 1.6-2.9 3.5" /><circle cx="12" cy="12" r="10" /></>,
    receipt: <><path d="M5 3 7 4.5 9 3l3 1.5L15 3l2 1.5L19 3v18l-2-1.5-2 1.5-3-1.5L9 21l-2-1.5L5 21V3Z" /><path d="M9 9h6M9 13h6" /></>,
    room: <><path d="M3 19V9a2 2 0 0 1 2-2h1v12M6 14h14a2 2 0 0 1 2 2v3H6" /><path d="M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20" /></>,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    minus: <path d="M5 12h14" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

function Logo() {
  return (
    <div className="brand" aria-label="Athala">
      <img className="brand-logo" src={athalaLogo} alt="Athala" />
    </div>
  );
}

function ClientIcon({ name, size = 42 }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    qr: <><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-2zM14 18h2v2h-2z" /><path d="M6 6h2v2H6zM16 6h2v2h-2zM6 16h2v2H6z" fill="currentColor" stroke="none" /></>,
    waiter: <><path d="M4 16h16M6 16a6 6 0 0 1 12 0M12 5v2" /><path d="M17 5a5 5 0 0 1 3 4M19 2a9 9 0 0 1 4 7" className="service-waves" /></>,
    bill: <><path d="M6 3h12v17l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h4M10 15l1.5 1.5L15 13" /></>,
    bed: <><path d="M4 19V7M4 15h17v4M7 15v-4h5a3 3 0 0 1 3 3v1M4 10h2a2 2 0 0 1 2 2v3M21 15v-3" /></>,
    clipboard: <><path d="M8 5H6v16h13V5h-3M9 3h6v4H9zM9 11h7M9 15h7" /></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    shell: <><path d="M4 20c1-8 4-15 9-16 4-.8 7 3 7 7-3-1-5 0-7 2-2 2-4 5-9 7Z" /><path d="M4 20c4-3 8-5 16-9M7 16l-1-5M10 13l-.1-5M14 11l1-5" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...common}>{icons[name]}</svg>;
}

function ClientTableExperience({ tableNumber, onOrder, onWaiter, onBill, onAdd }) {
  const recommendations = [
    { id: 1, name: 'Moules Marinière', description: 'Classique et savoureuse', rating: '4,9', image: musselsImage },
    { id: 2, name: 'Poisson Grillé', description: 'Frais du jour', rating: '4,8', image: fishImage },
    { id: 3, name: 'Salade de la Mer', description: 'Légère et fraîche', rating: '4,7', image: saladImage },
    { id: 4, name: 'Crevettes Grillées', description: 'À l’ail et au citron', rating: '4,8', image: prawnsImage },
  ];

  return (
    <div className="client-table-screen">
      <header className="client-header">
        <button className="client-menu-button" aria-label="Menu"><Icon name="menu" size={27} /></button>
        <div className="client-brand"><img src={athalaLogo} alt="Athala" /></div>
        <button className="client-language"><ClientIcon name="globe" size={18} /> FR <span>⌄</span></button>
      </header>

      <main className="client-main">
        <section className="client-welcome">
          <div className="client-wave" />
          <div className="client-welcome-card">
            <span className="client-welcome-check"><Icon name="check" size={30} /></span>
            <span><strong>Table N° {tableNumber}</strong><em>Bienvenue !</em></span>
          </div>
        </section>

        <section className="client-services" aria-label="Services">
          <button className="client-service-card" onClick={onOrder}>
            <ClientIcon name="qr" />
            <span><strong>Table Ordering</strong><small>Consultez le menu et commandez</small></span>
            <b className="client-arrow">›</b>
          </button>
          <button className="client-service-card" onClick={onWaiter}>
            <ClientIcon name="waiter" />
            <span><strong>Call Waiter</strong><small>Appelez un serveur ou demandez de l'aide</small></span>
            <b className="client-arrow">›</b>
          </button>
          <button className="client-service-card" onClick={onBill}>
            <ClientIcon name="bill" />
            <span><strong>Digital Bill Request</strong><small>Demandez votre addition</small></span>
            <b className="client-arrow">›</b>
          </button>
          <button className="client-service-card" onClick={onOrder}>
            <ClientIcon name="bed" />
            <span><strong>Room Service</strong><small>Commandez depuis votre chambre</small></span>
            <b className="client-arrow">›</b>
          </button>
        </section>

        <section className="client-recommendations">
          <h1>⭐ Nos Recommandations</h1>
          <p>Les incontournables d'Athala</p>
          <div className="client-dish-grid">
            {recommendations.map((dish) => (
              <article className="client-dish-card" key={dish.name}>
                <img src={dish.image} alt="" />
                <div className="client-dish-info">
                  <strong>{dish.name}</strong>
                  <span>{dish.description}</span>
                  <span className="client-rating">★ {dish.rating}</span>
                  <button aria-label={`Ajouter ${dish.name}`} onClick={() => onAdd(dish)} className="client-add">+</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="iris-logo"><span>IRIS</span><small>Initiative des jeunes pour la Recherche,<br />l’Informatique et les Sciences</small></div>
      </main>

      <nav className="client-bottom-nav" aria-label="Navigation">
        <button><ClientIcon name="clipboard" size={31} /><span>Mes commandes</span></button>
        <button><ClientIcon name="star" size={31} /><span>Noter le repas</span></button>
        <button className="client-notifications"><ClientIcon name="bell" size={31} /><span>Notifications</span><b>1</b></button>
      </nav>
    </div>
  );
}

function ActionCard({ icon, eyebrow, title, description, tone, onClick }) {
  return (
    <button className={`action-card ${tone}`} onClick={onClick}>
      <span className="action-icon"><Icon name={icon} size={25} /></span>
      <span className="action-copy">
        <span className="action-eyebrow">{eyebrow}</span>
        <strong>{title}</strong>
        <span className="action-description">{description}</span>
      </span>
      <span className="action-arrow"><Icon name="chevron" size={18} /></span>
    </button>
  );
}

function DishCard({ dish, addToCart }) {
  return (
    <article className="dish-card">
      <button className="dish-image-button" onClick={() => addToCart(dish)} aria-label={`Ajouter ${dish.name} au panier`}>
        <img src={dish.image} alt={dish.name} loading="lazy" />
        {dish.tag && <span className="dish-tag">{dish.tag}</span>}
        <span className="quick-add"><Icon name="plus" size={18} /></span>
      </button>
      <div className="dish-info">
        <div className="dish-title-row">
          <h3>{dish.name}</h3>
          <span className="rating"><Icon name="star" size={13} /> {dish.rating}</span>
        </div>
        <p>{dish.description}</p>
        <strong className="dish-price">{dish.price.toFixed(2).replace('.', ',')} €</strong>
      </div>
    </article>
  );
}

function App() {
  const [page, setPage] = useState('home');
  const [category, setCategory] = useState('Tout voir');
  const [cart, setCart] = useState({});
  const [toast, setToast] = useState('');
  const [modal, setModal] = useState('');
  const [language, setLanguage] = useState('FR');
  const [showLanguage, setShowLanguage] = useState(false);

  const cartCount = Object.values(cart).reduce((sum, count) => sum + count, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, count]) => sum + dishes.find((dish) => dish.id === Number(id)).price * count, 0);
  const filteredDishes = useMemo(() => category === 'Tout voir' ? dishes : dishes.filter((dish) => dish.category === category), [category]);
  const tableMatch = window.location.pathname.match(/^\/client\/table\/([^/]+)\/?$/);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2800);
  };
  const addToCart = (dish) => {
    setCart((current) => ({ ...current, [dish.id]: (current[dish.id] || 0) + 1 }));
    notify(`${dish.name} ajouté à votre commande`);
  };
  const changeQuantity = (id, amount) => {
    setCart((current) => {
      const next = { ...current };
      next[id] = (next[id] || 0) + amount;
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };

  const openMenu = () => {
    setPage('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (tableMatch && page === 'home') {
    return <ClientTableExperience
      tableNumber={decodeURIComponent(tableMatch[1])}
      onOrder={openMenu}
      onWaiter={() => setModal('waiter')}
      onBill={() => setModal('bill')}
      onAdd={(dish) => addToCart(dishes[dish.id - 1])}
    />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-button mobile-menu" aria-label="Ouvrir le menu" onClick={() => setModal('menu')}><Icon name="menu" /></button>
        <button className="desktop-brand-button" onClick={() => setPage('home')}><Logo /></button>
        <div className="table-pill"><span className="online-dot" /> <span>VOTRE TABLE</span><strong>N° 08</strong></div>
        <div className="topbar-right">
          <span className="service-status"><span className="online-dot" /> Service ouvert</span>
          <div className="language-wrap">
            <button className="language-button" onClick={() => setShowLanguage(!showLanguage)} aria-expanded={showLanguage}>
              <Icon name="globe" size={17} /> {language} <span className="down-chevron">⌄</span>
            </button>
            {showLanguage && <div className="language-menu">
              {['FR', 'EN'].map((lang) => <button key={lang} onClick={() => { setLanguage(lang); setShowLanguage(false); }}>{lang === 'FR' ? 'Français' : 'English'} {lang === language && <Icon name="check" size={15} />}</button>)}
            </div>}
          </div>
        </div>
      </header>

      <main>
        {page === 'home' ? (
          <>
            <section className="welcome-hero">
              <div className="hero-copy">
                <span className="welcome-label"><span className="welcome-check"><Icon name="check" size={13} /></span> BIENVENUE CHEZ ATHALA</span>
                <h1>Le goût de la mer,<br /><em>à votre rythme.</em></h1>
                <p>Installez-vous, on s’occupe de tout.<br className="desktop-only" /> Votre expérience commence ici.</p>
                <button className="primary-button" onClick={openMenu}>Découvrir la carte <Icon name="arrow" size={17} /></button>
              </div>
              <div className="hero-visual">
                <div className="hero-orbit" />
                <img src={heroMussels} alt="Moules marinières fraîchement préparées" />
                <div className="hero-note"><span className="note-star"><Icon name="star" size={15} /></span><span><strong>La mer dans l’assiette</strong><small>Produits frais, chaque jour</small></span></div>
              </div>
              <div className="hero-number">08<span> / TABLE</span></div>
            </section>

            <section className="actions-section" aria-label="Services à votre disposition">
              <div className="section-heading action-heading">
                <div><span className="section-kicker">À PORTÉE DE MAIN</span><h2>Comment peut-on vous aider ?</h2></div>
                <span className="heading-side-note">Tout simplement, depuis votre table.</span>
              </div>
              <div className="action-grid">
                <ActionCard icon="bag" eyebrow="À TABLE" title="Commander" description="Parcourez notre carte" tone="blue" onClick={openMenu} />
                <ActionCard icon="help" eyebrow="BESOIN D’AIDE ?" title="Appeler un serveur" description="Nous sommes là pour vous" tone="yellow" onClick={() => setModal('waiter')} />
                <ActionCard icon="receipt" eyebrow="EN FIN DE REPAS" title="Demander l’addition" description="Votre note, en un instant" tone="white" onClick={() => setModal('bill')} />
                <ActionCard icon="room" eyebrow="À EMPORTER" title="Room service" description="On vous livre en chambre" tone="navy" onClick={() => notify('Le room service est réservé aux commandes en chambre.')} />
              </div>
            </section>

            <section className="recommendations">
              <div className="section-heading recommendation-heading">
                <div><span className="section-kicker">LE MEILLEUR D’ATHALA</span><h2>Nos recommandations <span className="heading-spark">✳</span></h2></div>
                <button className="text-link" onClick={openMenu}>Toute la carte <Icon name="arrow" size={16} /></button>
              </div>
              <div className="dish-grid">
                {dishes.slice(0, 4).map((dish) => <DishCard key={dish.id} dish={dish} addToCart={addToCart} />)}
              </div>
            </section>
            <section className="bottom-note"><span className="note-line" /><span>Fait avec soin, au bord de la Méditerranée</span><span className="note-line" /></section>
          </>
        ) : (
          <section className="menu-page">
            <div className="menu-intro">
              <button className="back-link" onClick={() => setPage('home')}>← Retour à l’accueil</button>
              <span className="section-kicker">CUISINE FRAÎCHE & GÉNÉREUSE</span>
              <div className="menu-title-row"><div><h1>La carte <em>Athala</em></h1><p>Les bons produits, simplement sublimés.</p></div><div className="menu-open-pill"><span className="online-dot" /> Service ouvert</div></div>
            </div>
            <div className="category-row" role="tablist" aria-label="Catégories du menu">
              {categories.map((item) => <button key={item} role="tab" aria-selected={category === item} className={category === item ? 'category-chip active' : 'category-chip'} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <div className="menu-section-title"><div><span className="section-kicker">{category === 'Tout voir' ? 'NOTRE SÉLECTION' : 'À DÉGUSTER'}</span><h2>{category === 'Tout voir' ? 'Les incontournables' : category}</h2></div><span>{filteredDishes.length} plats</span></div>
            <div className="menu-dish-grid">{filteredDishes.map((dish) => <DishCard key={dish.id} dish={dish} addToCart={addToCart} />)}</div>
          </section>
        )}
      </main>

      <footer className="footer">
        <Logo />
        <span>Une belle table, de beaux moments.</span>
        <span className="footer-table">ATHALA · TABLE 08</span>
      </footer>

      <nav className="bottom-nav" aria-label="Navigation principale">
        <button className={page === 'home' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('home')}><span className="nav-icon"><Icon name="menu" size={20} /></span><span>Accueil</span></button>
        <button className={page === 'menu' ? 'nav-item active' : 'nav-item'} onClick={openMenu}><span className="nav-icon"><Icon name="bag" size={20} />{cartCount > 0 && <b className="nav-count">{cartCount}</b>}</span><span>La carte</span></button>
        <button className="nav-item" onClick={() => setModal('rating')}><span className="nav-icon"><Icon name="star" size={20} /></span><span>Noter le repas</span></button>
        <button className="nav-item" onClick={() => setModal('notifications')}><span className="nav-icon"><Icon name="bell" size={20} /><b className="notification-dot" /></span><span>Infos</span></button>
      </nav>

      {cartCount > 0 && <button className="cart-fab" onClick={() => setModal('cart')}><span className="cart-fab-icon"><Icon name="bag" size={19} /><b>{cartCount}</b></span><span>Voir ma commande</span><strong>{cartTotal.toFixed(2).replace('.', ',')} €</strong></button>}
      {toast && <div className="toast"><span className="toast-check"><Icon name="check" size={14} /></span>{toast}</div>}

      {modal && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(''); }}>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={() => setModal('')} aria-label="Fermer"><Icon name="close" size={20} /></button>
          {modal === 'waiter' && <><div className="modal-icon"><Icon name="help" size={25} /></div><span className="section-kicker">À VOTRE SERVICE</span><h2 id="modal-title">On arrive !</h2><p>Un membre de notre équipe va venir à votre table. Que souhaitez-vous ?</p><div className="request-options"><button onClick={() => { setModal(''); notify('Un serveur a été appelé à votre table.'); }}>Appeler un serveur <Icon name="arrow" size={17} /></button><button onClick={() => { setModal(''); notify('Nous vous apportons de l’eau fraîche.'); }}>Demander de l’eau <Icon name="arrow" size={17} /></button></div></>}
          {modal === 'bill' && <><div className="modal-icon"><Icon name="receipt" size={25} /></div><span className="section-kicker">SANS ATTENDRE</span><h2 id="modal-title">L’addition, s’il vous plaît</h2><p>Votre serveur va préparer l’addition de la table 08. Vous pourrez régler directement à table.</p><button className="modal-primary" onClick={() => { setModal(''); notify('Votre serveur prépare l’addition.'); }}>Demander l’addition <Icon name="arrow" size={17} /></button><button className="modal-secondary" onClick={() => setModal('')}>Continuer mon repas</button></>}
          {modal === 'rating' && <><div className="modal-icon"><Icon name="star" size={25} /></div><span className="section-kicker">VOTRE AVIS COMPTE</span><h2 id="modal-title">Vous avez aimé ?</h2><p>Comment s’est passé votre moment chez Athala ?</p><div className="rating-options">{[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => { setModal(''); notify('Merci pour votre avis !'); }} aria-label={`${n} étoiles`}><Icon name="star" size={27} /></button>)}</div></>}
          {modal === 'notifications' && <><div className="modal-icon"><Icon name="bell" size={25} /></div><span className="section-kicker">INFORMATIONS</span><h2 id="modal-title">Tout est prêt.</h2><p>Le service est ouvert et notre équipe est à votre disposition. Profitez de votre moment chez Athala.</p><button className="modal-primary" onClick={() => setModal('')}>Parfait, merci <Icon name="check" size={17} /></button></>}
          {modal === 'cart' && <><div className="cart-modal-header"><div><span className="section-kicker">VOTRE SÉLECTION</span><h2 id="modal-title">Ma commande</h2></div><span className="cart-items-count">{cartCount} article{cartCount > 1 ? 's' : ''}</span></div>{cartCount === 0 ? <p>Votre panier est vide pour le moment.</p> : <div className="cart-lines">{Object.entries(cart).map(([id, count]) => { const dish = dishes.find((item) => item.id === Number(id)); return <div className="cart-line" key={id}><img src={dish.image} alt="" /><div className="cart-line-copy"><strong>{dish.name}</strong><span>{(dish.price * count).toFixed(2).replace('.', ',')} €</span></div><div className="quantity"><button aria-label={`Retirer une portion de ${dish.name}`} onClick={() => changeQuantity(id, -1)}><Icon name="minus" size={15} /></button><span>{count}</span><button aria-label={`Ajouter une portion de ${dish.name}`} onClick={() => changeQuantity(id, 1)}><Icon name="plus" size={15} /></button></div></div>; })}<div className="cart-total"><span>Total</span><strong>{cartTotal.toFixed(2).replace('.', ',')} €</strong></div><button className="modal-primary" onClick={() => { setModal(''); notify('Commande envoyée en cuisine.'); setCart({}); }}>Envoyer ma commande <Icon name="arrow" size={17} /></button></div>}</>}
          {modal === 'menu' && <><span className="section-kicker">NAVIGATION</span><h2 id="modal-title">Bienvenue</h2><div className="request-options"><button onClick={() => { setModal(''); setPage('home'); }}>Accueil <Icon name="arrow" size={17} /></button><button onClick={() => { setModal(''); openMenu(); }}>La carte <Icon name="arrow" size={17} /></button><button onClick={() => setModal('waiter')}>Appeler un serveur <Icon name="arrow" size={17} /></button></div></>}
        </section>
      </div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
