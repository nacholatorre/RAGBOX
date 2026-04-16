import React, { useState, useEffect } from 'react';
import { inventory as initialInventory } from './data/inventory';

const WHATSAPP_NUMBER = "5491170003793";

/* ──────────────── INLINE SVG ICONS ──────────────── */
const IconBag = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);
const IconX = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconPlus = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IconMinus = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IconTrash = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
  </svg>
);
const IconWhatsApp = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);
const IconRuler = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.3 15.3a2.4 2.4 0 010 3.4l-2.6 2.6a2.4 2.4 0 01-3.4 0L2.7 8.7a2.4 2.4 0 010-3.4l2.6-2.6a2.4 2.4 0 013.4 0l12.6 12.6z"/>
    <line x1="14.5" y1="12.5" x2="11" y2="16"/><line x1="11.5" y1="9.5" x2="8" y2="13"/><line x1="8.5" y1="6.5" x2="5" y2="10"/>
  </svg>
);
const IconTruck = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const IconCreditCard = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);

/* ──────────────── APP ──────────────── */
function App() {
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('ragbox_inventory_v4');
    return saved ? JSON.parse(saved) : initialInventory;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('ragbox_cart_v4');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [showSizeChart, setShowSizeChart] = useState(false);

  useEffect(() => { localStorage.setItem('ragbox_inventory_v4', JSON.stringify(inventory)); }, [inventory]);
  useEffect(() => { localStorage.setItem('ragbox_cart_v4', JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    document.body.style.overflow = (isCartOpen || selectedProduct) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen, selectedProduct]);

  const categories = ['Todos', ...new Set(initialInventory.map(p => p.category))];

  const updateStock = (productId, variant, delta) => {
    setInventory(prev => prev.map(p => {
      if (p.id !== productId) return p;
      return { ...p, variants: p.variants.map(v => {
        if (v.size === variant.size && v.color === variant.color) return { ...v, stock: v.stock + delta };
        return v;
      })};
    }));
  };

  const addToCart = (product, variant) => {
    if (variant.stock <= 0) return;
    const cartKey = `${product.id}-${variant.size}-${variant.color || ''}`;
    const existingIndex = cart.findIndex(item => item.cartKey === cartKey);
    if (existingIndex > -1) {
      if (cart[existingIndex].quantity >= variant.stock) return;
      const newCart = [...cart];
      newCart[existingIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, { cartKey, id: product.id, name: product.name, image: product.image, size: variant.size, color: variant.color, price: variant.price, quantity: 1, maxStock: variant.stock }]);
    }
    updateStock(product.id, variant, -1);
    setSelectedProduct(null);
    setSelectedVariant(null);
    setIsCartOpen(true);
  };

  const removeFromCart = (item) => {
    setCart(prev => prev.filter(i => i.cartKey !== item.cartKey));
    updateStock(item.id, { size: item.size, color: item.color }, item.quantity);
  };

  const adjustQuantity = (item, delta) => {
    if (delta > 0 && item.quantity >= item.maxStock) return;
    if (delta < 0 && item.quantity <= 1) return;
    setCart(prev => prev.map(i => i.cartKey === item.cartKey ? { ...i, quantity: i.quantity + delta } : i));
    updateStock(item.id, { size: item.size, color: item.color }, -delta);
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartCount = cart.reduce((a, b) => a + b.quantity, 0);

  const handleCheckout = () => {
    const msg = `*NUEVO PEDIDO — RAGBOX*%0A%0A` +
      cart.map(i => `• ${i.name.toUpperCase()} | Talle ${i.size}${i.color ? ' | ' + i.color : ''} | x${i.quantity} | $${(i.price * i.quantity).toLocaleString()}`).join('%0A') +
      `%0A%0A*TOTAL: $${cartTotal.toLocaleString()}*` +
      `%0A%0A_Medios de pago: Mercado Pago o Efectivo_` +
      `%0A_Entrega en el colegio${cartTotal >= 30000 ? ' o a domicilio (compra +$30.000)' : ''}_` +
      `%0A%0AConfirmar disponibilidad, gracias.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  const filteredProducts = activeCategory === 'Todos' ? inventory : inventory.filter(p => p.category === activeCategory);

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        Envío al colegio gratis · A domicilio en compras +$30.000 · Mercado Pago y Efectivo
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="header-inner">
          <div className="header-left" />
          <div className="header-center">
            <img src="/images/logo.png" alt="RAGBOX Logo" className="header-logo" />
            <span className="header-brand">RAGBOX</span>
          </div>
          <div className="header-right">
            <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
              <IconBag />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Category Navigation */}
      <nav className="category-nav">
        {categories.map(cat => (
          <button key={cat} className={activeCategory === cat ? 'active' : ''} onClick={() => setActiveCategory(cat)}>{cat}</button>
        ))}
      </nav>

      {/* Product Grid */}
      <section className="products-section">
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card" onClick={() => { setSelectedProduct(product); setSelectedVariant(null); setShowSizeChart(false); }}>
              <div className="product-card-image">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
              <p className="product-card-name">{product.name}</p>
              <p className="product-card-price">${product.variants[0].price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Info Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-col">
            <IconTruck size={24} />
            <h4>Envío</h4>
            <p>Entrega gratis en el colegio.<br/>A domicilio en compras superiores a $30.000.</p>
          </div>
          <div className="footer-col">
            <IconCreditCard size={24} />
            <h4>Medios de Pago</h4>
            <p>Mercado Pago (transferencia o QR).<br/>Efectivo al momento de la entrega.</p>
          </div>
          <div className="footer-col">
            <IconWhatsApp size={24} />
            <h4>Contacto</h4>
            <p>Hacé tu pedido por WhatsApp.<br/>Te confirmamos disponibilidad al instante.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 RAGBOX — Uniformes Escolares</p>
        </div>
      </footer>

      {/* ────── QUICK VIEW MODAL ────── */}
      {selectedProduct && (
        <>
          <div className="overlay-bg" onClick={() => { setSelectedProduct(null); setSelectedVariant(null); setShowSizeChart(false); }} />
          <div className="quickview">
            <div className="quickview-content" style={{ position: 'relative' }}>
              <button className="quickview-close" onClick={() => { setSelectedProduct(null); setSelectedVariant(null); setShowSizeChart(false); }}>
                <IconX size={24} />
              </button>

              <div className="quickview-image">
                {showSizeChart && selectedProduct.sizeChart ? (
                  <img src={selectedProduct.sizeChart} alt="Tabla de medidas" style={{ objectFit: 'contain', background: '#fff' }} />
                ) : (
                  <img src={selectedProduct.image} alt={selectedProduct.name} />
                )}
              </div>

              <div className="quickview-details">
                <span className="quickview-category">{selectedProduct.category}</span>
                <h2 className="quickview-name">{selectedProduct.name}</h2>
                <p className="quickview-price">
                  ${(selectedVariant ? selectedVariant.price : selectedProduct.variants[0].price).toLocaleString()}
                </p>

                {/* Size Chart Toggle */}
                {selectedProduct.sizeChart && (
                  <button className="size-chart-toggle" onClick={() => setShowSizeChart(!showSizeChart)}>
                    <IconRuler /> {showSizeChart ? 'Ver producto' : 'Ver tabla de medidas'}
                  </button>
                )}

                <p className="quickview-label">Seleccionar Talle</p>
                <div className="quickview-sizes">
                  {selectedProduct.variants.map((v, i) => (
                    <button
                      key={i}
                      className={`size-btn ${selectedVariant === v ? 'selected' : ''}`}
                      disabled={v.stock <= 0}
                      onClick={() => setSelectedVariant(v)}
                    >
                      {v.size}{v.color ? ` · ${v.color}` : ''}
                    </button>
                  ))}
                </div>

                {selectedVariant && (
                  <p className="stock-info">
                    {selectedVariant.stock > 0 ? `${selectedVariant.stock} unidades disponibles` : 'Agotado'}
                  </p>
                )}

                <button
                  className="add-to-bag-btn"
                  disabled={!selectedVariant || selectedVariant.stock <= 0}
                  onClick={() => addToCart(selectedProduct, selectedVariant)}
                >
                  {!selectedVariant ? 'Seleccioná un talle' : 'Agregar a la bolsa'}
                </button>

                <div className="quickview-footer">
                  <div className="qv-info-row"><IconTruck size={14} /> Entrega en el colegio · A domicilio +$30.000</div>
                  <div className="qv-info-row"><IconCreditCard size={14} /> Mercado Pago · Efectivo</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ────── CART SIDEBAR ────── */}
      {isCartOpen && (
        <>
          <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
          <div className="cart-sidebar">
            <div className="cart-header">
              <span className="cart-title">Bolsa ({cartCount})</span>
              <button className="cart-close" onClick={() => setIsCartOpen(false)}><IconX size={20} /></button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <IconBag size={48} />
                <span className="cart-empty-text">Tu bolsa está vacía</span>
              </div>
            ) : (
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.cartKey} className="cart-item">
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <span className="cart-item-name">{item.name}</span>
                        <button className="cart-item-remove" onClick={() => removeFromCart(item)}><IconTrash /></button>
                      </div>
                      <p className="cart-item-variant">Talle {item.size}{item.color ? ` · ${item.color}` : ''}</p>
                      <div className="cart-item-bottom">
                        <div className="qty-control">
                          <button className="qty-btn" onClick={() => adjustQuantity(item, -1)}><IconMinus /></button>
                          <span className="qty-value">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => adjustQuantity(item, 1)}><IconPlus /></button>
                        </div>
                        <span className="cart-item-price">${(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-shipping-notice">
                  {cartTotal >= 30000
                    ? '✓ Envío a domicilio incluido'
                    : `Sumá $${(30000 - cartTotal).toLocaleString()} más para envío a domicilio gratis`}
                </div>
                <div className="cart-subtotal">
                  <span className="cart-subtotal-label">Subtotal</span>
                  <span className="cart-subtotal-value">${cartTotal.toLocaleString()}</span>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  <IconWhatsApp /> Enviar Pedido por WhatsApp
                </button>
                <p className="cart-payment-info">Aceptamos Mercado Pago y Efectivo</p>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}

export default App;
