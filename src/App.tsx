import { useMemo, useState } from 'react'
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import {
  ArrowLeft, Check, ChevronDown, Copy, Heart, Menu, Package,
  Search, ShoppingBag, Star, Truck, User, X,
} from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'

type Product = {
  id: number
  name: string
  category: 'Cowboy Hats' | 'Shirts' | 'Boots' | 'Celebrity Wears' | 'Art Works' | 'Wedding Rings'
  price: number
  image: string
  brand: string
  rating: number
  badge?: string
}

const products: Product[] = [
  { id: 1, name: 'Black Felt Rancher', category: 'Cowboy Hats', price: 185, brand: 'Stetson', rating: 4.9, badge: 'Bestseller', image: 'https://i.postimg.cc/CLcWrB12/file-00000000228092109d45b28c00b0b6e5.png' },
  { id: 2, name: 'Sage Open-Crown Hat', category: 'Cowboy Hats', price: 220, brand: 'Resistol', rating: 4.8, image: 'https://i.postimg.cc/qMVp8ZqR/file-0000000084949246a371702663a7223d.png' },
  { id: 3, name: 'Heritage Straw Hat', category: 'Cowboy Hats', price: 145, brand: 'Cattleman', rating: 4.7, image: 'https://i.postimg.cc/G3P55Mzc/file-000000005ed49210b6146e1eec2d688b.png' },
  { id: 4, name: 'Pearl Snap Western Shirt', category: 'Shirts', price: 125, brand: 'Rancher', rating: 4.9, badge: 'New', image: 'https://i.postimg.cc/8CH73gFW/file-00000000b29491f4a02a68cf7de90c80.png' },
  { id: 5, name: 'Indigo Denim Workshirt', category: 'Shirts', price: 98, brand: 'Wrangler', rating: 4.6, image: 'https://i.postimg.cc/8C67pfnR/file-00000000202c91f48875caa819f0498a.png' },
  { id: 6, name: 'Antique Suede Fringe Jacket', category: 'Celebrity Wears', price: 680, brand: 'Studio 54', rating: 5, badge: 'Limited', image: 'https://i.postimg.cc/9QBLMv3W/file-00000000dbdc9210b127b447dd409cf5.png' },
  { id: 7, name: 'Legendary Leather Boots', category: 'Boots', price: 340, brand: 'Tecovas', rating: 4.9, image: 'https://i.postimg.cc/W4vPLRGm/file-00000000d09891f4879ec71839687ddf.png' },
  { id: 8, name: 'Brown Alligator Roper', category: 'Boots', price: 520, brand: 'Lucchese', rating: 4.8, badge: 'Exclusive', image: 'https://i.postimg.cc/hvxH3pX9/file-0000000061e091f4902cf894a8f381ab.png' },
  { id: 9, name: 'Midnight Portrait', category: 'Art Works', price: 2400, brand: 'Elena Ross', rating: 5, image: 'https://i.postimg.cc/LsHWRjX5/file-00000000675492109e8025f25209c012.png' },
  { id: 10, name: 'Golden Hour No. 7', category: 'Art Works', price: 1850, brand: 'James Cole', rating: 4.9, image: 'https://i.postimg.cc/ZnFf1RSn/file-000000001da891f49b95ad515d645604.png' },
  { id: 11, name: 'Celeste Halo Ring', category: 'Wedding Rings', price: 6800, brand: 'Star Atelier', rating: 5, badge: 'Bridal', image: 'https://i.postimg.cc/BZHQjGgr/file-00000000fdc491f4b97e05d3f68b352f.png' },
  { id: 12, name: 'Dakota Diamond Band', category: 'Wedding Rings', price: 4200, brand: 'Star Atelier', rating: 4.9, image: 'https://i.postimg.cc/Wb1KQGdT/file-00000000dc4891f483658ee3faa43cc8.png' },
  { id: 13, name: 'Monarch Solitaire', category: 'Wedding Rings', price: 7950, brand: 'Star Atelier', rating: 5, badge: 'Signature', image: 'https://i.postimg.cc/nc5XRmWW/file-00000000f8b49210860971cc97f63c2e.png' },
  { id: 14, name: 'Heritage Platinum Ring', category: 'Wedding Rings', price: 5200, brand: 'North & Gold', rating: 4.9, image: 'https://i.postimg.cc/mkmH26Vn/file-00000000b8649243ab4902754abfbce6.png' },
  { id: 15, name: 'Rose Dawn Ring', category: 'Wedding Rings', price: 3500, brand: 'Star Atelier', rating: 4.8, badge: 'New', image: 'https://i.postimg.cc/Kz6Z77jT/file-00000000eaa4921097f452c8b6c688ef.png' },
  { id: 16, name: 'Midnight Sapphire Ring', category: 'Wedding Rings', price: 9200, brand: 'Maison Bleu', rating: 5, badge: 'Exclusive', image: 'https://i.postimg.cc/XNBqZqqJ/file-00000000881891f4bef4f3df8c4800d5.png' },
  { id: 17, name: 'Luna Pavé Eternity', category: 'Wedding Rings', price: 4650, brand: 'Celestial', rating: 4.9, image: 'https://i.postimg.cc/cCBVKf8c/file-0000000036089210a1139542990db041.png' },
  { id: 18, name: 'Crown Diamond Ring', category: 'Wedding Rings', price: 11200, brand: 'Star Atelier', rating: 5, image: 'https://i.postimg.cc/d0Zp2byG/file-00000000829491f4aef51369482b1a8a.png' },
  { id: 19, name: 'Pearl of Paris', category: 'Wedding Rings', price: 2850, brand: 'Maison Bleu', rating: 4.7, image: '/ring-solitaire.svg' },
  { id: 20, name: 'Evergreen Platinum Band', category: 'Wedding Rings', price: 3900, brand: 'North & Gold', rating: 4.8, image: 'https://i.postimg.cc/VLS6C6Nb/file-000000008b989243891f08a851566514.png' },
  { id: 21, name: 'Blush Halo Ring', category: 'Wedding Rings', price: 5750, brand: 'Star Atelier', rating: 4.9, image: '/ring-roset.svg' },
  { id: 22, name: 'Royal Blue Ring', category: 'Wedding Rings', price: 14800, brand: 'Maison Bleu', rating: 5, badge: 'Collector', image: '/ring-sapphire.svg' },
]

const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

function Header({ cartCount }: { cartCount: number }) {
  const [menu, setMenu] = useState(false)
  return (
    <header className="header">
      <div className="nav">
        <button className="icon-button mobile-only" onClick={() => setMenu(!menu)} aria-label="Open menu"><Menu /></button>
        <Link className="brand" to="/" aria-label="Star Closet home">
          <span className="brand-mark">SC</span><span>STAR CLOSET</span>
        </Link>
        <nav className={menu ? 'nav-links open' : 'nav-links'}>
          <Link to="/" onClick={() => setMenu(false)}>Home</Link>
          <Link to="/clothes" onClick={() => setMenu(false)}>Clothes</Link>
          <Link to="/art" onClick={() => setMenu(false)}>Art Works</Link>
          <Link to="/rings" onClick={() => setMenu(false)}>Wedding Rings</Link>
          <Link to="/membership" onClick={() => setMenu(false)}>Membership</Link>
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Search"><Search /></button>
          <Link className="icon-button" to="/account" aria-label="Account"><User /></Link>
          <Link className="cart-button" to="/cart" aria-label={`Cart with ${cartCount} items`}><ShoppingBag /><span>{cartCount}</span></Link>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div><div className="brand footer-brand"><span className="brand-mark">SC</span><span>STAR CLOSET</span></div><p>Curated Western fashion, fine jewelry and collectible art.</p></div>
        <div><h3>Shop</h3><Link to="/clothes">Clothes</Link><Link to="/art">Art Works</Link><Link to="/rings">Wedding Rings</Link></div>
        <div><h3>Customer Care</h3><Link to="/track">Track Order</Link><Link to="/account">My Account</Link><Link to="/checkout">Checkout</Link></div>
        <div><h3>Stay in the West</h3><p>New arrivals and private releases.</p><div className="newsletter"><input aria-label="Email address" placeholder="Email address" /><button aria-label="Subscribe">→</button></div></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Star Closet</span><span>Privacy &nbsp;&nbsp; Terms &nbsp;&nbsp; Accessibility</span></div>
    </footer>
  )
}

function ProductCard({ product, addToCart }: { product: Product; addToCart: (p: Product) => void }) {
  return (
    <article className="product-card">
      <Link className="product-image" to={`/product/${product.id}`}>
        {product.badge && <span className="badge">{product.badge}</span>}
        <button className="heart" aria-label={`Save ${product.name}`} onClick={(e) => e.preventDefault()}><Heart /></button>
        <img src={product.image} alt={product.name} />
      </Link>
      <div className="product-info">
        <span className="eyebrow">{product.brand}</span>
        <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        <div className="rating"><Star fill="currentColor" /> {product.rating}</div>
        <div className="product-bottom"><strong>{money(product.price)}</strong><button onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>Add to Cart</button></div>
      </div>
    </article>
  )
}

function Home({ addToCart }: { addToCart: (p: Product) => void }) {
  return (
    <main>
      <section className="hero-section">
        <img src="/placeholder.svg" alt="Western fashion collection" />
        <div className="hero-overlay" />
        <div className="hero-content"><span className="eyebrow light">The Autumn Collection</span><h1>Style With a<br />Wilder Spirit</h1><p>Icons, heirlooms and hand-finished pieces for a life well lived.</p><Link className="gold-button" to="/clothes">Explore Collection</Link></div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">Curated For You</span><h2>Shop by Collection</h2></div><Link to="/clothes">View all <span>→</span></Link></div>
        <div className="category-grid">
          <Link className="category-card tall" to="/clothes"><img src="/placeholder.svg" alt="Western clothing" /><div><span>01</span><h3>Western Wear</h3><p>Crafted for the open road</p></div></Link>
          <Link className="category-card" to="/art"><img src="/placeholder.svg" alt="Celebrity art" /><div><span>02</span><h3>Celebrity Art</h3><p>One-of-one originals</p></div></Link>
          <Link className="category-card" to="/rings"><img src="/ring-halo.svg" alt="Wedding rings" /><div><span>03</span><h3>Wedding Rings</h3><p>Forever begins here</p></div></Link>
        </div>
      </section>
      <section className="section cream">
        <div className="section-heading"><div><span className="eyebrow">Handpicked</span><h2>Featured Pieces</h2></div><div className="arrows"><button aria-label="Previous">←</button><button aria-label="Next">→</button></div></div>
        <div className="product-grid">{products.slice(0, 4).map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} />)}</div>
      </section>
      <section className="testimonial"><span className="eyebrow">From the Closet</span><div className="quote">“Every piece feels like it was chosen just for me. The quality and attention to detail are extraordinary.”</div><div className="stars">★★★★★</div><strong>Amelia R.</strong><span>Verified Customer</span></section>
    </main>
  )
}

function Clothes({ addToCart }: { addToCart: (p: Product) => void }) {
  const [tab, setTab] = useState('All')
  const tabs = ['All', 'Cowboy Hats', 'Shirts', 'Boots', 'Celebrity Wears']
  const filtered = tab === 'All' ? products.filter(p => p.category !== 'Art Works' && p.category !== 'Wedding Rings') : products.filter(p => p.category === tab)
  return (
    <main className="page"><div className="page-hero"><span className="eyebrow">The Western Edit</span><h1>Clothes &amp; Accessories</h1></div>
      <div className="shop-layout"><aside className="filters"><h3>Filter</h3>{['Size','Price','Brand','Color'].map(f => <button key={f}><span>{f}</span><ChevronDown /></button>)}</aside>
        <section><div className="tabs">{tabs.map(t => <button className={tab === t ? 'active' : ''} onClick={() => setTab(t)} key={t}>{t}</button>)}</div><div className="product-grid shop-grid">{filtered.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} />)}</div></section></div>
    </main>
  )
}

function CollectionPage({ type, addToCart }: { type: 'art' | 'rings'; addToCart: (p: Product) => void }) {
  const category = type === 'art' ? 'Art Works' : 'Wedding Rings'
  const items = products.filter(p => p.category === category)
  return <main className="page"><div className={`page-hero ${type}`}><span className="eyebrow">{type === 'art' ? 'Authenticated & Signed' : 'The Bridal Collection'}</span><h1>{type === 'art' ? 'Celebrity Art Works' : 'Wedding Rings'}</h1></div><div className="collection-grid">{items.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} />)}</div></main>
}

function ProductDetail({ addToCart }: { addToCart: (p: Product) => void }) {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id)) || products[0]
  const [size, setSize] = useState(product.category === 'Wedding Rings' ? '7' : 'M')
  return <main className="detail-page"><Link className="back" to={-1 as never}><ArrowLeft /> Back</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name} /></div><div className="detail-info"><span className="eyebrow">{product.brand}</span><h1>{product.name}</h1><div className="detail-rating"><span>★★★★★</span> {product.rating} · 28 reviews</div><strong className="detail-price">{money(product.price)}</strong><p>Made with uncompromising materials and finished by hand. A considered piece destined to become part of your story.</p>{product.category === 'Wedding Rings' && <div className="size-options"><b>Ring Size</b><div>{['5','6','7','8','9','10'].map(s => <button className={size === s ? 'active' : ''} onClick={() => setSize(s)} key={s}>{s}</button>)}</div></div>}<button className="gold-button wide" onClick={() => addToCart(product)}>Add to Cart — {money(product.price)}</button><div className="service-row"><span><Truck /> Worldwide shipping</span><span><Package /> Secure delivery</span></div></div></div></main>
}

function Cart({ cart, setCart }: { cart: Product[]; setCart: (cart: Product[]) => void }) {
  const total = cart.reduce((sum, p) => sum + p.price, 0)
  return <main className="page cart-page"><div className="page-hero small"><span className="eyebrow">Your Selection</span><h1>Shopping Cart</h1></div>{cart.length === 0 ? <div className="empty"><ShoppingBag /><h2>Your cart is empty</h2><Link className="gold-button" to="/clothes">Continue Shopping</Link></div> : <div className="cart-layout"><div className="cart-items">{cart.map((p, i) => <div className="cart-item" key={`${p.id}-${i}`}><img src={p.image} alt={p.name} /><div><span className="eyebrow">{p.brand}</span><h3>{p.name}</h3><b>{money(p.price)}</b></div><button onClick={() => setCart(cart.filter((_, index) => index !== i))} aria-label={`Remove ${p.name}`}><X /></button></div>)}</div><aside className="summary"><h2>Order Summary</h2><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Shipping</span><span>Calculated at checkout</span></div><hr /><div className="total"><span>Total</span><b>{money(total)}</b></div><Link className="gold-button wide" to="/checkout">Proceed to Checkout</Link></aside></div>}</main>
}

function Checkout() {
  const [method, setMethod] = useState<'paypal' | 'bitcoin'>('paypal')
  const [paid, setPaid] = useState(false)
  return <main className="page checkout-page"><div className="page-hero small"><span className="eyebrow">Secure Checkout</span><h1>Complete Your Order</h1></div><form className="checkout-layout" onSubmit={(e) => {e.preventDefault(); window.location.href='/track'}}><section className="checkout-form"><h2>Shipping Address</h2><div className="form-grid"><label>Full name<input required placeholder="Your name" /></label><label>Email<input required type="email" placeholder="you@example.com" /></label><label className="full">Street address<input required placeholder="Address" /></label><label>City<input required /></label><label>Country<select><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Australia</option></select></label><label>Postal code<input required /></label><label>Phone<input required /></label></div><h2>Payment</h2><div className="payment-tabs"><button type="button" className={method === 'paypal' ? 'active' : ''} onClick={() => setMethod('paypal')}>PayPal</button><button type="button" className={method === 'bitcoin' ? 'active' : ''} onClick={() => setMethod('bitcoin')}>Bitcoin</button></div>{method === 'paypal' ? <button type="button" className="paypal">Pay with <b>PayPal</b></button> : <div className="bitcoin"><QRCodeSVG value="bc1qdcpyfegg76h6f39saz5mvtds5q2ftm6ghahly7" size={112} /><div><b>Bitcoin wallet</b><code>bc1qdcpyfegg76h6f39saz5mvtds5q2ftm6ghahly7</code><button type="button" onClick={() => navigator.clipboard.writeText('bc1qdcpyfegg76h6f39saz5mvtds5q2ftm6ghahly7')}><Copy /> Copy</button></div><label className="full"><input type="checkbox" checked={paid} onChange={e => setPaid(e.target.checked)} /> I&apos;ve paid</label>{paid && <label className="full">Transaction ID<input required placeholder="Enter transaction ID" /></label>}</div>}<button className="gold-button wide" type="submit">Place Order</button></section></form></main>
}

function Tracking() {
  const steps = ['Order Confirmed','Processing','Shipped','Out for Delivery','Delivered']
  return <main className="page tracking-page"><div className="page-hero small"><span className="eyebrow">Order SC-48291</span><h1>Track Your Order</h1></div><div className="tracking-card"><div className="tracking-status"><div><span>Estimated delivery</span><b>December 28–30</b></div><div><span>Carrier</span><b>FedEx International</b></div></div><div className="steps">{steps.map((s,i) => <div className={i < 2 ? 'done' : ''} key={s}><span>{i < 2 ? <Check /> : i + 1}</span><b>{s}</b></div>)}</div></div></main>
}

function Membership() {
  const tiers = [{name:'Regular',price:'$4,500',text:'For the discovering collector',features:['Member newsletter','Early sale access']},{name:'VIP',price:'$6,000',text:'For the dedicated style lover',features:['10% off every order','Free standard shipping','Private releases']},{name:'VVIP',price:'$7,500',text:'For the true connoisseur',features:['20% off every order','Concierge service','Invitation-only events','Priority worldwide shipping']}]
  return <main className="page membership-page"><div className="page-hero small"><span className="eyebrow">The Star Circle</span><h1>Membership</h1></div><div className="membership-grid">{tiers.map((t,i) => <article className={`tier ${i === 2 ? 'featured' : ''}`} key={t.name}>{i===2 && <span className="tier-badge">Most Exclusive</span>}<h2>{t.name}</h2><p>{t.text}</p><strong>{t.price}</strong><ul>{t.features.map(f => <li key={f}><Check /> {f}</li>)}</ul><button className={i===2?'gold-button':'outline-button'}>Choose {t.name}</button></article>)}</div><div className="digital-card"><div className="member-card"><div className="brand"><span className="brand-mark">SC</span><span>STAR CLOSET</span></div><div><span>VVIP MEMBER</span><h3>Amelia Rose</h3><p>SC · 0084 2917</p></div><QRCodeSVG value="SC-00842917" size={70} /></div></div></main>
}

function Account() {
  return <main className="page account-page"><div className="page-hero small"><span className="eyebrow">Welcome Back</span><h1>My Account</h1></div><div className="account-layout"><aside><button className="active">Order History</button><button>Membership Card</button><button>Addresses</button><button>Payment Methods</button></aside><section><h2>Recent Orders</h2><div className="order-row"><div><b>#SC-48291</b><span>Dec 20, 2026</span></div><span className="status">Shipped</span><strong>$865</strong><Link to="/track">Track <span>→</span></Link></div><div className="order-row"><div><b>#SC-47105</b><span>Nov 14, 2026</span></div><span className="status delivered">Delivered</span><strong>$2,400</strong><button>View</button></div></section></div></main>
}

export default function App() {
  const [cart, setCart] = useState<Product[]>([])
  const addToCart = (product: Product) => setCart(current => [...current, product])
  const cartCount = useMemo(() => cart.length, [cart])
  return <>
    <Header cartCount={cartCount} />
    <Routes>
      <Route path="/" element={<Home addToCart={addToCart} />} />
      <Route path="/clothes" element={<Clothes addToCart={addToCart} />} />
      <Route path="/art" element={<CollectionPage type="art" addToCart={addToCart} />} />
      <Route path="/rings" element={<CollectionPage type="rings" addToCart={addToCart} />} />
      <Route path="/membership" element={<Membership />} />
      <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/track" element={<Tracking />} />
      <Route path="/account" element={<Account />} />
      <Route path="/admin" element={<Navigate to="/account" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Footer />
  </>
}
