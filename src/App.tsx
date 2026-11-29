import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  Banknote,
  Clock,
  CreditCard,
  Film,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Search,
  SlidersHorizontal,
  Wine,
  X,
} from 'lucide-react';
import {
  GALLERY_VIDEOS,
  GENERATED_IMAGES,
  INITIAL_PRODUCTS,
  INITIAL_VENUE_CONFIG,
  Product,
  ProductCategory,
  VenueConfig,
} from './data/barData';
import { PreLaunchDrawer } from './components/PreLaunchDrawer';

type FilterCategory = 'Todos' | ProductCategory;
type AppPage = 'inicio' | 'galeria' | 'productos';

function getPageFromHash(): AppPage {
  if (typeof window === 'undefined') return 'inicio';
  const hash = window.location.hash.toLowerCase();
  if (hash === '#galeria') return 'galeria';
  if (hash === '#productos') return 'productos';
  return 'inicio';
}

const STORAGE_KEY_PRODUCTS = 'catrachos_bar_products_v4';
const STORAGE_KEY_VENUE = 'catrachos_bar_venue_v1';

const CATEGORIES: FilterCategory[] = [
  'Todos',
  'Cervezas',
  'Tequilas',
  'Whisky',
  'Vodka',
  'Refrescos',
];

function formatPriceDisplay(rawPrice: string): { text: string; confirmed: boolean } {
  const trimmed = rawPrice.trim();
  if (!trimmed) {
    return { text: 'Consultar en barra', confirmed: false };
  }
  const hasPrefix = /^l\.?\s*/i.test(trimmed);
  return {
    text: hasPrefix ? trimmed : `L. ${trimmed}`,
    confirmed: true,
  };
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PRODUCTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_PRODUCTS;
  });

  const [venue, setVenue] = useState<VenueConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_VENUE);
      if (saved) {
        return { ...INITIAL_VENUE_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_VENUE_CONFIG;
  });

  const [galleryPhotos, setGalleryPhotos] = useState<{
    ambiente: string;
    bebidas: string;
  }>({
    ambiente: GENERATED_IMAGES.galleryFiesta,
    bebidas: GENERATED_IMAGES.vodkaCocteles,
  });

  const [activePage, setActivePage] = useState<AppPage>(() => getPageFromHash());
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [localPhotoStage, setLocalPhotoStage] = useState<'local' | 'barra' | 'fallback'>('local');
  const [brokenVideos, setBrokenVideos] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: AppPage, targetSectionId?: string) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    const nextHash = targetSectionId ? `#${targetSectionId}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (targetSectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(targetSectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    } catch {
      // Ignore storage quota issues
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_VENUE, JSON.stringify(venue));
    } catch {
      // Ignore storage quota issues
    }
  }, [venue]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        activeCategory === 'Todos' || p.categoria === activeCategory;
      const matchesQuery =
        !q ||
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q) ||
        p.categoria.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, activeCategory, searchQuery]);

  const confirmedCount = useMemo(
    () => products.filter((p) => p.precio.trim().length > 0).length,
    [products],
  );

  const handleUpdateProduct = (id: number, patch: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
    if (patch.imagen) {
      setBrokenImages((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleUpdateVenue = (patch: Partial<VenueConfig>) => {
    setVenue((prev) => ({ ...prev, ...patch }));
  };

  const handleUploadGalleryPhoto = (
    slot: 'ambiente' | 'bebidas',
    dataUrl: string,
  ) => {
    setGalleryPhotos((prev) => ({ ...prev, [slot]: dataUrl }));
  };

  const handleResetAll = () => {
    setProducts(INITIAL_PRODUCTS);
    setVenue(INITIAL_VENUE_CONFIG);
    setGalleryPhotos({
      ambiente: GENERATED_IMAGES.galleryFiesta,
      bebidas: GENERATED_IMAGES.vodkaCocteles,
    });
    localStorage.removeItem(STORAGE_KEY_PRODUCTS);
    localStorage.removeItem(STORAGE_KEY_VENUE);
  };

  const cleanWhatsappDigits = venue.whatsapp.replace(/\D/g, '');

  return (
    <div className="min-h-screen bg-[#121212] text-[#F3F4F6] flex flex-col">
      {/* =================================================================
          TOP BAR (3-Zone Contract: Wordmark — Nav Links — Primary Action)
      ================================================================= */}
      <header className="sticky top-0 z-40 bg-[#121212]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('inicio');
            }}
            className="font-display font-bold text-lg tracking-wide text-white whitespace-nowrap shrink-0"
          >
            CATRACHOS <span className="text-[#D4A359]">BAR</span>
          </a>

          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Navegación principal"
          >
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('inicio');
              }}
              aria-current={activePage === 'inicio' ? 'page' : undefined}
              className={`text-sm font-medium hover:text-[#D4A359] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activePage === 'inicio'
                  ? 'text-[#D4A359] underline underline-offset-4'
                  : 'text-[#9CA3AF]'
              }`}
            >
              Inicio
            </a>
            <a
              href="#galeria"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('galeria');
              }}
              aria-current={activePage === 'galeria' ? 'page' : undefined}
              className={`text-sm font-medium hover:text-[#D4A359] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activePage === 'galeria'
                  ? 'text-[#D4A359] underline underline-offset-4'
                  : 'text-[#9CA3AF]'
              }`}
            >
              Galería
            </a>
            <a
              href="#productos"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('productos');
              }}
              aria-current={activePage === 'productos' ? 'page' : undefined}
              className={`text-sm font-medium hover:text-[#D4A359] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activePage === 'productos'
                  ? 'text-[#D4A359] underline underline-offset-4'
                  : 'text-[#9CA3AF]'
              }`}
            >
              Productos
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#ubicacion"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('inicio', 'ubicacion');
              }}
              className="hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#121212] bg-[#D4A359] hover:bg-[#E0B470] px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cómo llegar</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[#1A1A1A] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="md:hidden bg-[#1A1A1A] border-b border-white/10 px-4 py-3 space-y-1"
          >
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('inicio');
              }}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#242424] ${
                activePage === 'inicio' ? 'text-[#D4A359] bg-[#242424]' : 'text-white'
              }`}
            >
              Inicio
            </a>
            <a
              href="#galeria"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('galeria');
              }}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#242424] ${
                activePage === 'galeria'
                  ? 'text-[#D4A359] bg-[#242424]'
                  : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              Galería
            </a>
            <a
              href="#productos"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('productos');
              }}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-[#242424] ${
                activePage === 'productos'
                  ? 'text-[#D4A359] bg-[#242424]'
                  : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              Productos
            </a>
            <a
              href="#ubicacion"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('inicio', 'ubicacion');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#9CA3AF] hover:text-white hover:bg-[#242424]"
            >
              Cómo llegar
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {activePage === 'inicio' && (
          <>
            {/* =================================================================
                1. PÁGINA INICIO (HERO CON LOGO + CINTA DESTACADA)
            ================================================================= */}
            <section id="inicio" className="relative overflow-hidden border-b border-white/10">
              <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-14 md:pt-12 md:pb-18">
                {/* Hero Visual Banner (Split: fondo negro para texto + logo del bar) */}
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#080808] grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px] sm:min-h-[460px] lg:min-h-[490px]">
                  {/* Columna izquierda: Fondo negro con tipografía y botones */}
                  <div className="lg:col-span-6 bg-[#080808] p-7 sm:p-10 md:p-12 lg:p-14 flex flex-col justify-center">
                    <p className="text-xs sm:text-sm font-medium text-[#D4A359] tracking-wide mb-3">
                      Jesús de Otoro · Intibucá · Honduras
                    </p>

                    <h1 className="font-display font-bold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.08] tracking-tight text-white">
                      Catrachos <span className="text-[#D4A359]">Bar</span>
                    </h1>

                    <p className="mt-4 text-base sm:text-lg text-[#E5E7EB] leading-relaxed max-w-xl">
                      {venue.slogan}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <a
                        href="#productos"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('productos');
                        }}
                        className="inline-flex items-center justify-center gap-2 bg-[#D4A359] hover:bg-[#E0B470] text-[#121212] font-display font-semibold text-sm px-6 py-3 rounded-xl transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Ver menú de bebidas</span>
                        <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                      </a>

                      <a
                        href="#ubicacion"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('inicio', 'ubicacion');
                        }}
                        className="inline-flex items-center justify-center gap-2 bg-[#161616] hover:bg-[#222222] text-white border border-white/15 font-medium text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap shrink-0"
                      >
                        <Clock className="w-4 h-4 text-[#D4A359]" aria-hidden="true" />
                        <span>Horarios y ubicación</span>
                      </a>
                    </div>
                  </div>

              {/* Columna derecha: Logo del bar */}
              <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full bg-[#080808] border-t lg:border-t-0 lg:border-l border-white/10 overflow-hidden">
                <img
                  src={GENERATED_IMAGES.heroBar}
                  alt="Logo oficial de Catrachos Bar en Jesús de Otoro, Intibucá"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div
                  className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#080808] to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Cinta en movimiento con los productos del bar */}
            <div className="mt-10">
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-xs uppercase tracking-widest text-[#9CA3AF] font-semibold">
                  Nuestro menú en la barra
                </span>
                <span className="text-xs text-[#9CA3AF] hidden sm:inline">
                  Pasa el cursor para pausar
                </span>
              </div>

              <div className="relative overflow-hidden rounded-xl bg-[#1A1A1A]/70 border border-white/10 py-3">
                <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#121212] to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#121212] to-transparent z-10 pointer-events-none" />

                <div className="animate-marquee">
                  {[0, 1].map((trackIdx) => (
                    <div
                      key={trackIdx}
                      aria-hidden={trackIdx === 1}
                      className="flex items-center gap-4 pr-4 shrink-0"
                    >
                      {products.map((prod) => {
                        const priceInfo = formatPriceDisplay(prod.precio);
                        return (
                          <a
                            key={`${trackIdx}-${prod.id}`}
                            href="#productos"
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTo('productos');
                            }}
                            tabIndex={trackIdx === 1 ? -1 : undefined}
                            className="flex items-center gap-3.5 bg-[#1A1A1A] border border-white/10 hover:border-[#D4A359]/60 rounded-xl px-3.5 py-2.5 min-w-[235px] transition-colors group shrink-0"
                          >
                            <img
                              src={prod.imagen}
                              alt={prod.nombre}
                              referrerPolicy="no-referrer"
                              className={`w-11 h-11 rounded-lg border border-white/10 shrink-0 ${
                                prod.imageFit === 'contain'
                                  ? 'object-contain bg-[#121212] p-1'
                                  : 'object-cover'
                              }`}
                            />
                            <div className="min-w-0">
                              <span className="text-[11px] text-[#D4A359] font-medium block">
                                {prod.categoria}
                              </span>
                              <span className="font-display font-semibold text-sm text-white truncate block group-hover:text-[#D4A359] transition-colors">
                                {prod.nombre}
                              </span>
                              <span className="text-xs font-mono tabular-nums text-[#9CA3AF] block truncate">
                                {priceInfo.text}
                              </span>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

          </>
        )}

        {/* =================================================================
            2. PÁGINA GALERÍA (IMAGEN DEL LOCAL ARRIBA + COLLAGE DE VIDEOS)
        ================================================================= */}
        {activePage === 'galeria' && (
          <section
            id="galeria"
            className="py-12 md:py-16 bg-[#161616] border-b border-white/10"
          >
            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#D4A359] mb-2">
                    Conoce el lugar
                  </p>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                    Galería del Local
                  </h2>
                </div>
                <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed">
                  Conoce nuestras instalaciones y disfruta el ambiente de Catrachos Bar en
                  Jesús de Otoro.
                </p>
              </div>

              {/* Imagen superior del local */}
              <div className="relative rounded-2xl overflow-hidden bg-[#1A1A1A] border border-white/10 h-[240px] sm:h-[360px] md:h-[460px] mb-5">
                {localPhotoStage !== 'fallback' ? (
                  <img
                    src={
                      localPhotoStage === 'local'
                        ? GENERATED_IMAGES.local
                        : GENERATED_IMAGES.barra
                    }
                    alt="Instalaciones de Catrachos Bar en Jesús de Otoro, Intibucá"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setLocalPhotoStage((prev) =>
                        prev === 'local' ? 'barra' : 'fallback',
                      )
                    }
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1E1E1E] to-[#121212] p-6 text-center">
                    <MapPin className="w-8 h-8 text-[#D4A359] mb-2" aria-hidden="true" />
                    <span className="font-display font-semibold text-base text-white">
                      Catrachos Bar · Jesús de Otoro
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 pointer-events-none">
                  <p className="text-xs text-[#D4A359] font-medium">
                    Jesús de Otoro · Intibucá
                  </p>
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-white mt-0.5">
                    Nuestro Local
                  </h3>
                </div>
              </div>

              {/* Collage asimétrico de 2 columnas con videos más juntos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-start">
                {(['left', 'right'] as const).map((col) => (
                  <div key={col} className="flex flex-col gap-3 sm:gap-4">
                    {GALLERY_VIDEOS.filter((v) => v.column === col).map((video) => {
                      const isBroken = brokenVideos[video.id];
                      return (
                        <div
                          key={video.id}
                          className={`relative rounded-xl overflow-hidden bg-[#0D0D0D] border border-white/10 ${video.aspectClass}`}
                        >
                          {!isBroken ? (
                            <video
                              src={`${video.src}#t=0.1`}
                              controls
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              aria-label={video.title}
                              onError={() =>
                                setBrokenVideos((prev) => ({ ...prev, [video.id]: true }))
                              }
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1C1C] to-[#121212] p-4 text-center">
                              <Film
                                className="w-7 h-7 text-[#D4A359] mb-2"
                                aria-hidden="true"
                              />
                              <span className="text-xs font-medium text-[#9CA3AF]">
                                {video.title}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================
            3. PÁGINA PRODUCTOS (CATÁLOGO DE BEBIDAS CON FILTROS Y BUSCADOR)
        ================================================================= */}
        {activePage === 'productos' && (
          <section id="productos" className="py-12 md:py-18 border-b border-white/10">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D4A359] mb-2">
                  Catálogo del Bar
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                  Nuestros Productos
                </h2>
                <p className="text-sm text-[#9CA3AF] mt-2 max-w-xl">
                  Explora nuestra selección de cervezas nacionales e importadas, tequilas,
                  whisky, vodka y refrescos bien fríos.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar bebida..."
                    aria-label="Buscar bebida en el catálogo"
                    className="w-full sm:w-56 pl-9 pr-3.5 py-2.5 rounded-xl bg-[#1A1A1A] border border-white/10 text-sm text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D4A359]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A1A1A] hover:bg-[#242424] border border-white/10 text-xs font-medium text-[#D4A359] transition-colors whitespace-nowrap shrink-0"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Revisar precios ({confirmedCount}/{products.length})</span>
                </button>
              </div>
            </div>

            {/* Filter tabs */}
            <div
              className="flex flex-wrap items-center gap-2 mb-8"
              role="tablist"
              aria-label="Filtrar productos por categoría"
            >
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'Todos'
                    ? products.length
                    : products.filter((p) => p.categoria === cat).length;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#D4A359] text-[#121212] font-semibold'
                        : 'bg-[#1A1A1A] text-[#9CA3AF] hover:text-white border border-white/10'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="p-12 rounded-2xl bg-[#1A1A1A] border border-white/10 text-center">
                <p className="text-base font-medium text-white">
                  No se encontraron bebidas con ese filtro.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('Todos');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 rounded-lg bg-[#D4A359] text-[#121212] text-xs font-semibold"
                >
                  Mostrar todo el menú
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((prod) => {
                  const priceInfo = formatPriceDisplay(prod.precio);
                  const isBroken = brokenImages[prod.id];

                  return (
                    <article
                      key={prod.id}
                      className="group bg-[#1A1A1A] border border-white/10 hover:border-[#D4A359]/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div>
                        <div
                          className={`relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 ${
                            prod.imageFit === 'contain'
                              ? 'bg-[radial-gradient(circle_at_center,#282828_0%,#141414_100%)] p-3'
                              : 'bg-[#242424]'
                          }`}
                        >
                          {!isBroken ? (
                            <img
                              src={prod.imagen}
                              alt={prod.nombre}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [prod.id]: true,
                                }))
                              }
                              className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                                prod.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                              }`}
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#242424] to-[#1A1A1A] p-4 text-center">
                              <Wine
                                className="w-8 h-8 text-[#D4A359] mb-2"
                                aria-hidden="true"
                              />
                              <span className="text-xs font-medium text-[#9CA3AF]">
                                {prod.nombre}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="p-6">
                          <p className="text-xs font-medium uppercase tracking-wider text-[#D4A359]">
                            {prod.categoria}
                          </p>
                          <h3 className="font-display font-semibold text-xl text-white mt-1.5 group-hover:text-[#D4A359] transition-colors">
                            {prod.nombre}
                          </h3>
                          <p className="text-sm text-[#9CA3AF] mt-2.5 leading-relaxed">
                            {prod.descripcion}
                          </p>
                          <p className="mt-4 pt-3.5 border-t border-white/10 text-xs text-[#E5E7EB]">
                            Presentación: {prod.caracteristicas}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 py-4 bg-[#161616] border-t border-white/10 flex items-center justify-between">
                        <span className="text-xs text-[#9CA3AF]">Precio</span>
                        <span
                          className={`font-display font-semibold text-sm tabular-nums ${
                            priceInfo.confirmed ? 'text-[#D4A359]' : 'text-[#E5E7EB]'
                          }`}
                        >
                          {priceInfo.text}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
        )}

        {/* =================================================================
            4. SECCIÓN UBICACIÓN, HORARIOS Y MAPA (EN INICIO)
        ================================================================= */}
        {activePage === 'inicio' && (
          <section id="ubicacion" className="py-16 md:py-22 bg-[#161616]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D4A359] mb-2">
                Visítanos
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                Ubicación y Horarios
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Horarios */}
              <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-[#D4A359]" aria-hidden="true" />
                  <h3 className="font-display font-semibold text-lg text-white">
                    Horarios de Atención
                  </h3>
                </div>
                <ul className="space-y-3 text-sm">
                  {venue.horarios.map((item, index) => (
                    <li
                      key={item.id}
                      className={`flex justify-between items-center gap-4 ${
                        index < venue.horarios.length - 1
                          ? 'pb-3 border-b border-white/10'
                          : ''
                      }`}
                    >
                      <span className="text-[#9CA3AF]">{item.dias}</span>
                      <span
                        className={`font-medium tabular-nums ${
                          item.destacado ? 'text-[#D4A359]' : 'text-white'
                        }`}
                      >
                        {item.horario}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Métodos de Pago */}
              <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <CreditCard
                      className="w-5 h-5 text-[#D4A359]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display font-semibold text-lg text-white">
                      Métodos de Pago
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-3 text-[#E5E7EB]">
                      <Banknote
                        className="w-4 h-4 text-[#D4A359] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{venue.metodosPago[0]}</span>
                    </li>
                    <li className="flex items-center gap-3 text-[#E5E7EB]">
                      <CreditCard
                        className="w-4 h-4 text-[#D4A359] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{venue.metodosPago[1]}</span>
                    </li>
                  </ul>
                </div>

                <p className="mt-6 pt-4 border-t border-white/10 text-xs text-[#9CA3AF]">
                  Precios expresados en Lempiras hondureños (L.) al confirmar en barra.
                </p>
              </div>
            </div>

            {/* Dirección + Mapa */}
            <div className="rounded-2xl bg-[#1A1A1A] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
                <div>
                  <div className="flex items-center gap-2.5 text-[#D4A359] mb-4">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Dirección exacta
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">
                    Jesús de Otoro, Intibucá
                  </h3>
                  <p className="text-sm sm:text-base text-[#D1D5DB] mt-3 leading-relaxed">
                    {venue.direccion}
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/10">
                    <span className="text-xs uppercase tracking-wider text-[#9CA3AF] block">
                      Código de ubicación
                    </span>
                    <span className="text-sm text-[#D4A359] font-medium mt-1 block">
                      {venue.codigoUbicacion}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                  <a
                    href={venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#121212] bg-[#D4A359] hover:bg-[#E0B470] px-5 py-3 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    <span>Abrir en Google Maps</span>
                  </a>

                  {cleanWhatsappDigits && (
                    <a
                      href={`https://wa.me/${cleanWhatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-white bg-[#242424] hover:bg-[#2E2E2E] border border-white/10 px-5 py-3 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle
                        className="w-4 h-4 text-[#D4A359]"
                        aria-hidden="true"
                      />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col min-h-[340px] sm:min-h-[380px]">
                <div className="px-5 py-3 bg-[#1E1E1E] border-b border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span className="text-white font-medium truncate">
                    {venue.codigoUbicacion}
                  </span>
                  <span className="text-[#9CA3AF] shrink-0">Mapa interactivo</span>
                </div>
                <div className="relative flex-1 w-full min-h-[300px] bg-[#121212]">
                  <iframe
                    title="Mapa de ubicación de Catrachos Bar en Jesús de Otoro, Intibucá"
                    src={venue.googleMapsEmbedUrl}
                    className="w-full h-full min-h-[300px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        )}
      </main>

      {/* =================================================================
          5. PIE DE PÁGINA
      ================================================================= */}
      <footer className="bg-[#121212] border-t border-white/10 py-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="font-display font-bold text-lg text-white">
              CATRACHOS <span className="text-[#D4A359]">BAR</span>
            </span>
            <p className="text-xs text-[#9CA3AF] mt-1">
              {venue.direccion} · {venue.codigoUbicacion}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-[#9CA3AF]">
            <div>
              <p>© 2026 Catrachos Bar. Todos los derechos reservados.</p>
              <p className="mt-1">
                Consumo responsable · Solo para mayores de 18 años.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="px-3.5 py-2 rounded-lg bg-[#1A1A1A] hover:bg-[#242424] border border-white/10 text-xs font-medium text-[#D4A359] transition-colors whitespace-nowrap"
            >
              Revisión Pre-Lanzamiento ({confirmedCount}/{products.length})
            </button>
          </div>
        </div>
      </footer>

      <PreLaunchDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        products={products}
        onUpdateProduct={handleUpdateProduct}
        venue={venue}
        onUpdateVenue={handleUpdateVenue}
        galleryPhotos={galleryPhotos}
        onUploadGalleryPhoto={handleUploadGalleryPhoto}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
