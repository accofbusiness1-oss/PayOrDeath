import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  ArrowRight, 
  FileText, 
  Send, 
  Mail, 
  Instagram, 
  Menu, 
  X, 
  Check, 
  ArrowUpRight, 
  AlertTriangle, 
  Clock, 
  Search, 
  Filter, 
  ShoppingCart, 
  Trash2, 
  CheckCircle, 
  Layers, 
  Eye, 
  ChevronRight, 
  BookOpen, 
  Database, 
  Cpu, 
  Award, 
  Briefcase,
  Crosshair,
  ShieldCheck,
  Zap,
  Maximize2
} from 'lucide-react';

// Data Produk Premium Air Gun & Airsoft Gun Resmi (PayOrDeath Tactical)
const TACTICAL_CATALOGUE_ = [
  {
    id: 'pod-gun-01',
    nama: 'ARES M4A1 Carabine - Gas Blowback',
    kategori: 'Airsoft Guns',
    tipe: 'AEG / GBB',
    kaliber: '6mm BB Plastic',
    propulsi: 'Green Gas / Propane',
    kecepatan: '410 FPS',
    berat: '3.1 kg',
    deskripsi: 'Sistem GBB (Gas Blowback) kelas militer berlisensi penuh. Memberikan efek recoil realistis, body full metal dengan barrel baja dingin presisi tinggi untuk simulasi taktis maksimal.',
    fitur: [
      'Body Full Metal Alumunium 6063 T6 CNC',
      'Sistem Bolt Carrier Realistis dengan Recoil Kuat',
      'Kapasitas Magasin Real-cap 30 Rounds',
      'Lengkap dengan nomor seri unik terukir laser'
    ],
    efektivitas: 'Akurasi Jarak Menengah (Efektif s/d 45m)',
    hargaEstimasi: 'Rp 8.950.000',
    warna: 'border-zinc-800 hover:border-white',
    svgType: 'rifle'
  },
  {
    id: 'pod-gun-02',
    nama: 'Sig Sauer P320 CO2 - Steel BB',
    kategori: 'Air Guns',
    tipe: 'Pistol Gas CO2',
    kaliber: '4.5mm (.177) Steel BB',
    propulsi: '12g CO2 Capsule',
    kecepatan: '430 FPS',
    berat: '1.0 kg',
    deskripsi: 'Senjata genggam latihan menembak taktis dengan akurasi mengagumkan. Struktur polimer berkekuatan tinggi dipadukan dengan slide metal solid berlisensi resmi Sig Sauer.',
    fitur: [
      'Semi-Otomatis dengan kapasitas 30-round Rotary Magazine',
      'Double Action Trigger dengan Safety Mekanis',
      'Sistem Blowback Slide fungsional',
      'Dudukan Aksesoris Picatinny Rail terintegrasi'
    ],
    efektivitas: 'Akurasi Jarak Dekat Tinggi (Efektif s/d 20m)',
    hargaEstimasi: 'Rp 6.450.000',
    warna: 'border-zinc-800 hover:border-white',
    svgType: 'pistol'
  },
  {
    id: 'pod-gun-03',
    nama: 'PCP FX Impact M3 Sniper Edition',
    kategori: 'Air Rifles',
    tipe: 'PCP (Pre-Charged Pneumatic)',
    kaliber: '4.5mm / 5.5mm Slug',
    propulsi: 'Compressed Air (Udara Tekan)',
    kecepatan: '1020 FPS (Sangat Tinggi)',
    berat: '3.3 kg',
    deskripsi: 'Mahakarya senapan PCP Swedia untuk kompetisi olahraga menembak sasaran akurasi tinggi dan berburu legal. Sistem regulator ganda AMP Regulator untuk konsistensi tembakan konstan.',
    fitur: [
      'Tabung Serat Karbon 580cc dengan tekanan max 250 Bar',
      'Smooth Twist X (STX) Match Grade Barrel System',
      'Trigger Sistem Match Dua Tahap yang Sangat Sensitif',
      'Sistem Pleno Daya Power Plenum 720cc terpasang'
    ],
    efektivitas: 'Akurasi Kompetisi Ekstrim (Efektif s/d 100m+)',
    hargaEstimasi: 'Rp 34.500.000',
    warna: 'border-zinc-800 hover:border-white',
    svgType: 'sniper'
  },
  {
    id: 'pod-gun-04',
    nama: 'Heckler & Koch MP5 A5 Elite Pack',
    kategori: 'Airsoft Guns',
    tipe: 'AEG (Automatic Electric Gun)',
    kaliber: '6mm BB Plastic',
    propulsi: '11.1v Li-Po Battery',
    kecepatan: '380 FPS',
    berat: '2.9 kg',
    deskripsi: 'Sistem senapan mesin ringan ikonik dengan modul elektronik Avalon internal. Sangat cocok untuk arena CQB (Close Quarters Battle) dengan laju tembakan (Rate of Fire) mengesankan.',
    fitur: [
      'Gigi internal baja super diperkuat (High-Torque Gears)',
      'Sistem Quick Change Spring ganti daya mudah',
      'Popor lipat taktis 3 posisi (Retractable stock)',
      'Unit Hop-Up Metal Rotary dapat disetel mikro'
    ],
    efektivitas: 'CQB dominator (Laju tembakan tinggi)',
    hargaEstimasi: 'Rp 7.800.000',
    warna: 'border-zinc-800 hover:border-white',
    svgType: 'smg'
  },
  {
    id: 'pod-gun-05',
    nama: 'Glock 19 Gen 5 T4E Training Pistol',
    kategori: 'Air Guns',
    tipe: 'Pistol Latihan / Marker',
    kaliber: '4.3" / .43 Caliber Rubber/Powder',
    propulsi: '12g CO2 Capsule',
    kecepatan: '360 FPS',
    berat: '0.7 kg',
    deskripsi: 'Alat latihan taktis resmi untuk skenario pertahanan diri dan penegak hukum. Menggunakan proyektil karet (Rubber) atau kapur penanda (Powder/Paint) berkaliber .43.',
    fitur: [
      'Dimensi dan kontrol berat 1:1 identik dengan Glock asli',
      'Magasin Quick-Piercing CO2 yang aman disimpan lama',
      'Aksi recoil slide berat memberikan umpan balik otot autentik',
      'Sistem trigger Glock Safe-Action'
    ],
    efektivitas: 'Ideal untuk Latihan Skenario Taktis & Bela Diri',
    hargaEstimasi: 'Rp 9.200.000',
    warna: 'border-zinc-800 hover:border-white',
    svgType: 'pistol_glock'
  },
  {
    id: 'pod-acc-06',
    nama: 'Elite Tactical Scope 4-16x50 AOE',
    kategori: 'Aksesoris',
    tipe: 'Optik Penembak Jitu',
    kaliber: 'Universal Mounting',
    propulsi: 'N/A',
    kecepatan: 'N/A',
    berat: '0.6 kg',
    deskripsi: 'Kekuatan optik premium dengan perbesaran variabel dan lensa jernih anti-kabut. Reticle Mil-Dot yang diterangi warna hijau/merah memudahkan penargetan jarak jauh.',
    fitur: [
      'Lensa optik berlapis penuh (Fully Multi-Coated)',
      'Tahan air (Waterproof), tahan guncangan berat (Shockproof)',
      'Pengaturan Turret taktis berbunyi klik akurat 1/4 MOA',
      'Termasuk kerudung pelindung silau (Sunshade)'
    ],
    efektivitas: 'Meningkatkan Akurasi Target Jarak Jauh hingga 90%',
    hargaEstimasi: 'Rp 2.150.000',
    warna: 'border-zinc-800 hover:border-white',
    svgType: 'scope'
  }
];

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryCart, setInquiryCart] = useState([]);
  const [notification, setNotification] = useState(null);
  const [gsapLoaded, setGsapLoaded] = useState(false);

  // Memicu notifikasi taktis kustom
  const triggerNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Menambahkan unit senjata/aksesoris ke daftar permintaan penawaran
  const addToInquiryCart = (product) => {
    if (inquiryCart.some(item => item.id === product.id)) {
      triggerNotification(`${product.nama} sudah masuk dalam daftar pengajuan!`, 'info');
      return;
    }
    setInquiryCart([...inquiryCart, product]);
    triggerNotification(`${product.nama} masuk ke daftar konsultasi kepemilikan.`);
  };

  // Menghapus unit dari daftar
  const removeFromCart = (id) => {
    setInquiryCart(inquiryCart.filter(item => item.id !== id));
    triggerNotification('Unit dikeluarkan dari daftar pengajuan.');
  };

  // Load GSAP & ScrollTrigger script dari CDN dengan aman
  useEffect(() => {
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    Promise.all([
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"),
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js")
    ]).then(() => {
      setGsapLoaded(true);
    }).catch(err => {
      console.warn("GSAP CDN gagal dimuat, sistem otomatis bermigrasi ke animasi fallback.", err);
    });
  }, []);

  // Memaksa scroll ke atas secara mulus setiap kali halaman berubah
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [activePage]);

  return (
    <div className="min-h-screen bg-neutral-950 text-zinc-100 font-sans selection:bg-white selection:text-black overflow-x-hidden relative">
      
      {/* TACTICAL BORDER GRID PATTERN (Aesthetic Base Grid) */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)] opacity-20 pointer-events-none z-0" />

      {/* Notifikasi Sistem Taktis */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-zinc-900 border-l-4 border-white text-white px-6 py-4 rounded shadow-2xl font-mono text-xs uppercase tracking-widest"
          >
            <div className="w-2.5 h-2.5 bg-white animate-ping rounded-full" />
            <span>{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Header */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
        cartCount={inquiryCart.length}
      />

      {/* Ruang Konten Utama */}
      <main className="relative z-10 pt-20">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HomePage 
                setActivePage={setActivePage} 
                addToInquiryCart={addToInquiryCart} 
                gsapLoaded={gsapLoaded} 
              />
            </motion.div>
          )}

          {activePage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
            >
              <AboutPage setActivePage={setActivePage} />
            </motion.div>
          )}

          {activePage === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
            >
              <ProductsPage 
                addToInquiryCart={addToInquiryCart} 
                inquiryCart={inquiryCart}
                removeFromCart={removeFromCart}
                setActivePage={setActivePage}
              />
            </motion.div>
          )}

          {activePage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
            >
              <ContactPage 
                inquiryCart={inquiryCart}
                removeFromCart={removeFromCart}
                triggerNotification={triggerNotification}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Tactical Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

function Navbar({ activePage, setActivePage, mobileMenuOpen, setMobileMenuOpen, cartCount }) {
  const menuItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'about', label: 'Tentang Kami' },
    { id: 'products', label: 'Katalog Produk' },
    { id: 'contact', label: 'Sertifikasi / Konsultasi' }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-neutral-950/90 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Crosshair Graphic */}
        <div 
          onClick={() => setActivePage('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 border-2 border-white flex items-center justify-center transition-transform group-hover:rotate-90 duration-500 relative">
            <span className="text-white font-mono text-xs font-black tracking-tighter">P/D</span>
            <div className="absolute w-1 h-3 bg-white -top-1" />
            <div className="absolute w-1 h-3 bg-white -bottom-1" />
            <div className="absolute h-1 w-3 bg-white -left-1" />
            <div className="absolute h-1 w-3 bg-white -right-1" />
          </div>
          <span className="font-mono font-black text-lg tracking-tighter text-white uppercase">
            PayOr<span className="text-zinc-600">Death</span>
            <span className="text-[9px] block text-zinc-500 font-mono tracking-[0.25em] mt-[-3px]">TACTICAL GEARS</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`relative text-[11px] font-mono uppercase tracking-widest transition-colors py-2 ${
                activePage === item.id ? 'text-white' : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              {item.label}
              {activePage === item.id && (
                <motion.div 
                  layoutId="activeNavIndicator" 
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-white" 
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Right CTA / Selection Cart Badge */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setActivePage('products')}
            className="relative p-3 border border-zinc-800 hover:border-white rounded transition-colors flex items-center justify-center text-zinc-400 hover:text-white"
            title="Daftar Ajuan"
          >
            <ShoppingCart size={15} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-white text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActivePage('contact')}
            className="px-5 py-2.5 bg-white text-black font-mono font-black text-[10px] tracking-widest hover:bg-zinc-200 transition-all uppercase rounded-none"
          >
            Ajukan Izin & Pesan
          </motion.button>
        </div>

        {/* Mobile menu triggers */}
        <div className="flex items-center gap-3 md:hidden">
          <button 
            onClick={() => setActivePage('products')}
            className="relative p-2.5 border border-zinc-800 rounded text-zinc-400"
          >
            <ShoppingCart size={14} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-black text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="text-zinc-400 hover:text-white focus:outline-none border border-zinc-900 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-900 bg-neutral-950 px-6 py-6"
          >
            <div className="flex flex-col gap-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`text-left text-xs font-mono uppercase tracking-widest py-2.5 ${
                    activePage === item.id ? 'text-white' : 'text-zinc-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => setActivePage('contact')}
                className="w-full mt-4 py-3 bg-white text-black font-mono font-bold text-xs uppercase tracking-widest text-center"
              >
                Ajukan Izin & Pesan
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HomePage({ setActivePage, addToInquiryCart, gsapLoaded }) {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const featuresRef = useRef(null);

  // Menginisialisasi Animasi GSAP & ScrollTrigger jika berhasil dimuat
  useEffect(() => {
    if (!gsapLoaded || !window.gsap) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Animasi Headline Pemuatan Awal
    gsap.fromTo(headlineRef.current, 
      { opacity: 0, y: 70, letterSpacing: "-0.04em" },
      { opacity: 1, y: 0, letterSpacing: "0.02em", duration: 1.2, ease: "power4.out" }
    );

    gsap.fromTo(subRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.4, ease: "power3.out" }
    );

    // Animasi Reveal saat scroll pada highlights section
    const elements = featuresRef.current?.querySelectorAll('.highlight-box');
    if (elements) {
      gsap.fromTo(elements,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [gsapLoaded]);

  return (
    <div ref={heroRef} className="pb-24">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative min-h-[92vh] flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-neutral-950 via-zinc-950 to-neutral-950 overflow-hidden border-b border-zinc-900">
        
        {/* Decorative Scope Reticle Overlay (Tactical Target BG) */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10">
          <div className="w-[450px] h-[450px] md:w-[700px] md:h-[700px] rounded-full border border-zinc-600 flex items-center justify-center relative">
            <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-zinc-500 flex items-center justify-center" />
            <div className="w-[150px] h-[150px] md:w-[250px] md:h-[250px] rounded-full border-2 border-dashed border-zinc-400" />
            <div className="absolute h-full w-[1px] bg-zinc-600" />
            <div className="absolute w-full h-[1px] bg-zinc-600" />
          </div>
        </div>

        <div className="max-w-5xl mx-auto z-10 space-y-10">
          
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-zinc-800 bg-black/80 text-[9px] font-mono tracking-[0.2em] text-zinc-400 uppercase">
            <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse" />
            DISTRIBUTOR RESMI AIR GUN & AIRSOFTGUN INDONESIA
          </div>

          <h1 
            ref={headlineRef}
            className="text-4xl sm:text-6xl md:text-8xl font-mono font-black tracking-tight leading-none text-white select-none uppercase"
          >
            PRESISI MAKSIMAL. <br/>
            <span className="text-zinc-600">LEGALITAS MUTLAK.</span>
          </h1>

          <p 
            ref={subRef}
            className="text-zinc-400 text-xs sm:text-sm md:text-base font-mono max-w-3xl mx-auto leading-relaxed"
          >
            Katalog terlengkap produk senjata angin (Air Gun) olahraga, Airsoft replica CQB, dan aksesoris militer berlisensi. Kami melayani pengurusan izin Kepolisian & keanggotaan klub resmi di bawah naungan PB Perbakin.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActivePage('products')}
              className="px-8 py-4 bg-white text-black font-mono font-black text-xs tracking-widest flex items-center gap-3 hover:bg-zinc-200 transition-all uppercase"
            >
              Lihat Katalog Produk <Crosshair size={14} className="animate-spin-slow" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActivePage('about')}
              className="px-8 py-4 bg-transparent text-zinc-300 font-mono font-bold text-xs tracking-widest hover:text-white border border-zinc-800 hover:border-zinc-500 transition-all uppercase"
            >
              Sertifikasi & Legalitas
            </motion.button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">Scroll untuk rincian</span>
          <div className="w-5 h-8 border border-zinc-700 flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 rounded-full bg-zinc-400" 
            />
          </div>
        </div>
      </section>

      {/* 2. STATS & COMPLIANCE STICKY HERO */}
      <section className="py-24 bg-neutral-950 border-b border-zinc-900 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] block">Sertifikasi & Keamanan</span>
              <h2 className="text-3xl sm:text-4xl font-mono font-black tracking-tight text-white uppercase">
                BAGAIMANA KAMI MENJAGA LEGALITAS ANDA.
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-mono leading-relaxed">
                Di PayOrDeath Tactical, kami sangat mementingkan keselamatan hukum klien kami. Seluruh lini Air Gun, Airsoft Replica, dan suku cadang yang kami distribusikan diproduksi oleh produsen global berizin resmi dan mematuhi Peraturan Kepolisian (PERPOL) RI Nomor 5 Tahun 2018.
              </p>
              <div className="pt-2">
                <button 
                  onClick={() => setActivePage('about')}
                  className="group inline-flex items-center gap-2 text-xs font-mono tracking-widest text-white border-b border-white pb-1.5 hover:text-zinc-300 hover:border-zinc-300 transition-colors uppercase"
                >
                  Pelajari Aturan Kepemilikan
                  <ArrowUpRight size={14} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="bg-zinc-950 border border-zinc-900 p-8 flex flex-col justify-between h-48 hover:border-zinc-700 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-4xl font-mono font-black text-white">100%</span>
                  <span className="text-zinc-600 bg-zinc-900 p-2"><ShieldCheck size={18} /></span>
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300">Bebas Pelanggaran Hukum</h4>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1">Seluruh unit dilengkapi surat keterangan, KTA Club Perbakin, dan nomor register sah.</p>
                </div>
              </div>

              <div className="bg-zinc-950 border border-zinc-900 p-8 flex flex-col justify-between h-48 hover:border-zinc-700 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-4xl font-mono font-black text-white">&gt;400 FPS</span>
                  <span className="text-zinc-600 bg-zinc-900 p-2"><Zap size={18} /></span>
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300">Akurasi & Performa Maksimal</h4>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1">Uji klinis cronograph pada setiap unit menjamin konsistensi FPS dan rentang bidik presisi.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE HIGHLIGHTS SECTION */}
      <section ref={featuresRef} className="py-24 bg-zinc-950/40 px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.25em] block">Kategori Distribusi</span>
            <h2 className="text-3xl font-mono font-black tracking-tight text-white uppercase">SPESIFIKASI STANDAR PROTOKOL</h2>
            <p className="text-zinc-400 text-xs font-mono">
              Pembagian spesifikasi unit yang didesain untuk berbagai kebutuhan hobi, olahraga akurasi, dan latihan taktis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Highlight Box 1 */}
            <div className="highlight-box bg-neutral-950 border border-zinc-900 p-8 flex flex-col justify-between space-y-8 hover:border-white transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 border border-zinc-700 flex items-center justify-center text-white">
                  <span className="font-mono text-xs font-bold">01</span>
                </div>
                <h3 className="text-base font-mono font-bold uppercase text-white">Senjata Angin Olahraga (Air Rifles)</h3>
                <p className="text-zinc-500 text-xs font-mono leading-relaxed">
                  Lini senapan angin tipe PCP (Pre-Charged Pneumatic) untuk menembak sasaran jarak menengah hingga jauh dalam kancah kejuaraan resmi maupun target lapangan.
                </p>
              </div>
              <ul className="space-y-2 text-[10px] font-mono text-zinc-400 border-t border-zinc-900 pt-4">
                <li className="flex items-center gap-2"><Check size={11} /> Kaliber 4.5mm (.177) Resmi</li>
                <li className="flex items-center gap-2"><Check size={11} /> Struktur tabung aman tersertifikasi</li>
              </ul>
            </div>

            {/* Highlight Box 2 */}
            <div className="highlight-box bg-neutral-950 border border-zinc-900 p-8 flex flex-col justify-between space-y-8 hover:border-white transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 border border-zinc-700 flex items-center justify-center text-white">
                  <span className="font-mono text-xs font-bold">02</span>
                </div>
                <h3 className="text-base font-mono font-bold uppercase text-white">Replika Simulasi Taktis (Airsoft)</h3>
                <p className="text-zinc-500 text-xs font-mono leading-relaxed">
                  Replika skala 1:1 bersistem elektrik (AEG) atau gas blowback (GBB) berbahan plastik BB 6mm. Dirancang khusus untuk hobi wargame/skirmish simulasi militer.
                </p>
              </div>
              <ul className="space-y-2 text-[10px] font-mono text-zinc-400 border-t border-zinc-900 pt-4">
                <li className="flex items-center gap-2"><Check size={11} /> Daya lontar aman di bawah 2 Joule</li>
                <li className="flex items-center gap-2"><Check size={11} /> Orange Tip wajib terpasang</li>
              </ul>
            </div>

            {/* Highlight Box 3 */}
            <div className="highlight-box bg-neutral-950 border border-zinc-900 p-8 flex flex-col justify-between space-y-8 hover:border-white transition-all duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 border border-zinc-700 flex items-center justify-center text-white">
                  <span className="font-mono text-xs font-bold">03</span>
                </div>
                <h3 className="text-base font-mono font-bold uppercase text-white">Pelayanan Izin & Keanggotaan</h3>
                <p className="text-zinc-500 text-xs font-mono leading-relaxed">
                  Kami mengawal seluruh proses penerbitan surat izin kepemilikan, pembuatan Kartu Tanda Anggota (KTA) klub menembak resmi Perbakin untuk keamanan operasional Anda.
                </p>
              </div>
              <ul className="space-y-2 text-[10px] font-mono text-zinc-400 border-t border-zinc-900 pt-4">
                <li className="flex items-center gap-2"><Check size={11} /> Afiliasi Klub Menembak Nasional</li>
                <li className="flex items-center gap-2"><Check size={11} /> Proses legal, cepat & transparan</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 4. PREVIEW COMPLIANCE WARNING & BANNER */}
      <section className="py-20 text-center max-w-4xl mx-auto px-6">
        <div className="border border-zinc-900 bg-zinc-950 p-10 md:p-16 flex flex-col items-center gap-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px)] bg-[size:4rem] opacity-20" />
          
          <Shield className="text-white z-10" size={36} />
          <h2 className="text-xl sm:text-3xl font-mono font-black text-white uppercase z-10">BACA DISKLAIMER DAN ATURAN</h2>
          <p className="text-zinc-400 font-mono text-xs max-w-xl z-10 leading-relaxed">
            Harap dicatat bahwa semua unit yang tercantum di katalog ini bukan merupakan senjata api asli. Penyalahgunaan unit untuk kegiatan mengancam nyawa atau kriminal dapat dikenakan hukum pidana berat.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActivePage('products')}
            className="px-6 py-3 bg-white text-black font-mono font-black text-xs uppercase tracking-widest hover:bg-zinc-200 z-10"
          >
            Buka Katalog Taktis
          </motion.button>
        </div>
      </section>
    </div>
  );
}

function AboutPage({ setActivePage }) {
  const complianceSteps = [
    { No: '01', judul: 'Identifikasi Klien', deskripsi: 'Setiap pemohon wajib menyertakan Kartu Tanda Penduduk (KTP) dan memiliki umur minimal sesuai regulasi (18-21 tahun untuk klasifikasi olahraga).' },
    { No: '02', judul: 'Pembuatan KTA Perbakin', deskripsi: 'PayOrDeath Tactical bekerja sama dengan Klub Menembak Resmi di bawah PB Perbakin untuk memfasilitasi pembuatan Kartu Tanda Anggota sebagai syarat mutlak.' },
    { No: '03', judul: 'Penerbitan Surat Kepemilikan', deskripsi: 'Pencatatan nomor seri unit terikat secara legal dengan identitas pemegang untuk memastikan pengawasan distribusi dan kepatuhan hukum penuh.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-24 relative">
      
      {/* Dynamic Background Circle */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-zinc-900/40 rounded-full filter blur-3xl pointer-events-none z-0" />

      {/* Header Panel */}
      <div className="space-y-6 max-w-4xl relative z-10">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block">Identitas Brand & Misi Utama</span>
        <h1 className="text-4xl sm:text-6xl font-mono font-black tracking-tight text-white uppercase leading-none">
          DISTRIBUSI RESMI UNIT AIR GUN & AIRSOFTGUN BERLISENSI.
        </h1>
        <p className="text-zinc-400 text-xs sm:text-sm md:text-base font-mono leading-relaxed max-w-3xl">
          Sebagai distributor <span className="text-white font-bold">PayOrDeath Tactical</span>, kami berkomitmen untuk menyediakan replika olahraga performa tinggi berkualitas premium dengan jaminan hukum 100% aman dan berizin di wilayah Republik Indonesia. Kami percaya bahwa olahraga menembak adalah tentang disiplin, akurasi, dan rasa tanggung jawab yang tinggi.
        </p>
      </div>

      {/* Compliance Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-t border-zinc-900 pt-16 relative z-10">
        <div className="space-y-4">
          <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
            <ShieldCheck size={18} /> Jaminan Keaslian Pabrik
          </h2>
          <p className="text-zinc-500 text-xs font-mono leading-relaxed">
            Semua produk di katalog kami dipasok langsung dari pabrikan ternama dunia (seperti KWC, Sig Sauer, Ares, FX Airguns, Umarex) tanpa perantara tidak resmi. Hal ini menjamin bahwa setiap suku cadang, laras, dan seal gas memiliki ketahanan material tinggi sesuai standar militer orisinal.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
            <Award size={18} /> Dukungan Penuh PB Perbakin
          </h2>
          <p className="text-zinc-500 text-xs font-mono leading-relaxed">
            Kami mempermudah proses legalitas Anda. PayOrDeath Tactical mengurus seluruh administrasi keanggotaan klub menembak, registrasi nomor seri laras ke kepolisian, dan menyediakan sertifikat orisinalitas yang sah untuk melindungi Anda dari segala risiko hukum saat membawa unit ke arena latihan.
          </p>
        </div>
      </div>

      {/* Process Roadmap / Step-by-Step Legality */}
      <div className="space-y-12 relative z-10">
        <div className="space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block">Alur Kepemilikan Legal</span>
          <h2 className="text-2xl font-mono font-black uppercase text-white">Alur Pendaftaran & Pembelian</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {complianceSteps.map((step, idx) => (
            <div 
              key={idx}
              className="bg-zinc-950 border border-zinc-900 p-8 space-y-4 relative hover:border-zinc-700 transition-all"
            >
              <div className="text-zinc-800 font-mono font-black text-5xl absolute top-4 right-4 select-none">
                {step.No}
              </div>
              <span className="inline-block px-3 py-1 bg-white text-black font-mono font-bold text-[9px] uppercase tracking-wider">
                Langkah {idx + 1}
              </span>
              <h3 className="text-base font-mono font-bold text-white pt-2">{step.judul}</h3>
              <p className="text-zinc-500 text-xs font-mono leading-relaxed">{step.deskripsi}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Warning Alert Banner */}
      <div className="bg-zinc-950 border border-zinc-900 p-8 rounded flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,#262626_1px,transparent_1px)] bg-[size:2rem] opacity-20 animate-pulse" />
        <div className="space-y-2 max-w-2xl z-10">
          <h3 className="text-base font-mono font-bold text-white uppercase flex items-center gap-2">
            <AlertTriangle className="text-red-500" size={16} /> Penting untuk Diingat
          </h3>
          <p className="text-zinc-400 text-xs font-mono leading-relaxed">
            Unit Air Gun & Airsoft Gun adalah HANYA UNTUK TUJUAN OLAHRAGA DAN LATIHAN TARGET. Sangat dilarang keras membawa unit di tempat umum secara terbuka, memodifikasi kaliber menjadi senjata api asli, atau menyalahgunakannya tanpa izin tertulis dari pihak berwenang.
          </p>
        </div>
        <button 
          onClick={() => setActivePage('products')}
          className="px-5 py-3 bg-white text-black font-mono font-black text-xs uppercase tracking-wider shrink-0 z-10 hover:bg-zinc-200 transition-all"
        >
          Masuk Ke Katalog
        </button>
      </div>

    </div>
  );
}

function ProductsPage({ addToInquiryCart, inquiryCart, removeFromCart, setActivePage }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null); // Modal detail produk

  const categories = ['All', 'Air Guns', 'Airsoft Guns', 'Air Rifles', 'Aksesoris'];

  const filteredProducts = TACTICAL_CATALOGUE.filter(product => {
    const matchCategory = selectedCategory === 'All' || product.kategori === selectedCategory;
    const matchSearch = product.nama.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        product.deskripsi.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        product.tipe.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-12 relative">
      
      {/* Page Title */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block">Katalog Taktis</span>
        <h1 className="text-4xl sm:text-6xl font-mono font-black tracking-tight text-white uppercase leading-none">
          DAFTAR UNIT & AKSESORIS RESMI
        </h1>
        <p className="text-zinc-400 text-xs sm:text-sm font-mono leading-relaxed">
          Pilih unit yang Anda minati di bawah ini. Masukkan ke dalam daftar permintaan penawaran konsultasi guna memulai proses administrasi sertifikasi legalitas dan keanggotaan klub menembak Anda.
        </p>
      </div>

      {/* Filters and Search Panel */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-zinc-950 p-4 border border-zinc-900 rounded">
        
        {/* Category Buttons */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-[10px] font-mono uppercase tracking-wider rounded transition-all ${
                selectedCategory === cat 
                  ? 'bg-white text-black font-bold' 
                  : 'bg-neutral-950 text-zinc-400 border border-zinc-900 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Search Box */}
        <div className="relative w-full md:w-80">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari Senapan, Pistol, Aksesoris..."
            className="w-full bg-neutral-950 border border-zinc-900 rounded px-10 py-2.5 text-xs font-mono text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-all"
          />
        </div>

      </div>

      {/* Grid Products List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredProducts.map((product) => {
            const isAdded = inquiryCart.some(item => item.id === product.id);

            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`bg-zinc-950 border ${product.warna} rounded p-6 flex flex-col justify-between space-y-6 transition-all duration-300 relative group`}
              >
                <div className="space-y-4">
                  
                  {/* Category and Price Badges */}
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 bg-neutral-950 px-2.5 py-1 border border-zinc-900 rounded">
                      {product.kategori}
                    </span>
                    <span className="text-[11px] font-mono text-white font-bold">
                      {product.hargaEstimasi}
                    </span>
                  </div>

                  {/* Aesthetic Product Silhouette Placeholder */}
                  <div className="h-44 bg-neutral-950 border border-zinc-900 rounded flex items-center justify-center p-4 relative overflow-hidden group-hover:border-zinc-700 transition-all">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,#18181b_40%,transparent_100%)] opacity-30" />
                    <ProductSilhouette type={product.svgType} />
                    
                    {/* Small Specs Floating Widget */}
                    <div className="absolute bottom-2 left-2 text-[8px] font-mono text-zinc-600 bg-zinc-950/80 px-2 py-0.5 border border-zinc-900">
                      CAL: {product.kaliber}
                    </div>
                    <div className="absolute bottom-2 right-2 text-[8px] font-mono text-zinc-600 bg-zinc-950/80 px-2 py-0.5 border border-zinc-900">
                      VEL: {product.kecepatan}
                    </div>
                  </div>

                  {/* Title & Deskrpsi */}
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-mono font-bold text-white group-hover:text-zinc-300 transition-colors uppercase truncate">
                      {product.nama}
                    </h3>
                    <p className="text-zinc-500 text-[11px] font-mono leading-relaxed line-clamp-3">
                      {product.deskripsi}
                    </p>
                  </div>

                  {/* Target Performance Stats */}
                  <div className="bg-neutral-950 border border-zinc-900 p-3 rounded font-mono text-[9px] flex justify-between items-center">
                    <span className="text-zinc-500 uppercase tracking-wider">Performa Efektif:</span>
                    <span className="text-white font-black uppercase text-right">{product.efektivitas}</span>
                  </div>

                </div>

                {/* Actions Panel */}
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="flex-1 py-2.5 bg-neutral-950 hover:bg-zinc-900 text-white text-[10px] font-mono uppercase tracking-widest rounded flex items-center justify-center gap-1.5 transition-colors border border-zinc-900"
                  >
                    <Eye size={12} /> Detail Unit
                  </button>
                  <button
                    onClick={() => addToInquiryCart(product)}
                    className={`flex-1 py-2.5 text-[10px] font-mono uppercase tracking-widest rounded transition-all flex items-center justify-center gap-1.5 ${
                      isAdded 
                        ? 'bg-zinc-900 text-zinc-400 border border-zinc-800 cursor-not-allowed' 
                        : 'bg-white text-black hover:bg-zinc-200 font-bold'
                    }`}
                  >
                    <ShoppingCart size={12} /> {isAdded ? 'Tersimpan' : 'Pilih Unit'}
                  </button>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 border border-zinc-900 bg-zinc-950 rounded space-y-4">
          <AlertTriangle className="mx-auto text-zinc-600" size={32} />
          <h3 className="text-base font-mono font-bold text-white uppercase">Unit Tidak Ditemukan</h3>
          <p className="text-zinc-500 font-mono text-xs max-w-md mx-auto">
            Maaf, kami tidak menemukan produk katalog taktis dengan kata kunci atau filter tersebut. Silakan atur kembali pencarian atau filter Anda.
          </p>
          <button 
            onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
            className="px-4 py-2 border border-zinc-800 hover:border-white text-xs font-mono text-white rounded uppercase"
          >
            Reset Filter Pencarian
          </button>
        </div>
      )}

      {/* Floating Inquiry Drawer Panel */}
      {inquiryCart.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-0 left-0 w-full z-40 bg-zinc-950 border-t border-zinc-800 px-6 py-4 shadow-2xl"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white text-black flex items-center justify-center rounded">
                <ShoppingCart size={18} />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                  Daftar Ajuan Penawaran & Izin ({inquiryCart.length} Unit)
                </h4>
                <p className="text-[10px] font-mono text-zinc-500 max-w-xl truncate">
                  {inquiryCart.map(item => item.nama).join(', ')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <button
                onClick={() => setInquiryCart([])}
                className="px-4 py-2 border border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700 text-[10px] font-mono uppercase tracking-widest rounded transition-all"
              >
                Kosongkan
              </button>
              <button
                onClick={() => setActivePage('contact')}
                className="px-5 py-2.5 bg-white text-black font-mono font-black text-[10px] uppercase tracking-widest hover:bg-zinc-200 rounded flex items-center gap-2"
              >
                Mulai Pengurusan Berizin <ChevronRight size={14} />
              </button>
            </div>

          </div>
        </motion.div>
      )}

      {/* Detailed Modal view */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-950 border border-zinc-800 p-8 rounded max-w-xl w-full relative space-y-6"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-white border border-zinc-900 hover:border-zinc-800 rounded-full"
              >
                <X size={16} />
              </button>

              <div className="space-y-2">
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 bg-neutral-950 px-3 py-1 border border-zinc-900 rounded">
                  {selectedProduct.kategori}
                </span>
                <h2 className="text-lg md:text-xl font-mono font-bold text-white uppercase pt-1">
                  {selectedProduct.nama}
                </h2>
                <div className="flex justify-between items-center text-xs font-mono text-zinc-400 border-b border-zinc-900 pb-3">
                  <span>Estimasi Harga Unit + Izin:</span>
                  <span className="text-white font-bold">{selectedProduct.hargaEstimasi}</span>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 bg-neutral-950 p-4 border border-zinc-900 rounded text-[11px] font-mono">
                <div>
                  <span className="text-zinc-500 block">Tipe Mekanisme:</span>
                  <span className="text-white font-bold">{selectedProduct.tipe}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">Kaliber Laras:</span>
                  <span className="text-white font-bold">{selectedProduct.kaliber}</span>
                </div>
                <div className="pt-2">
                  <span className="text-zinc-500 block">Daya Dorong:</span>
                  <span className="text-white font-bold">{selectedProduct.propulsi}</span>
                </div>
                <div className="pt-2">
                  <span className="text-zinc-500 block">Laju Kecepatan:</span>
                  <span className="text-white font-bold">{selectedProduct.kecepatan}</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-zinc-400 text-xs font-mono leading-relaxed">
                  {selectedProduct.deskripsi}
                </p>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider">Kelengkapan Paket Pembelian:</h4>
                  <ul className="space-y-1.5 text-[11px] font-mono text-zinc-500">
                    {selectedProduct.fitur.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <Check size={12} className="text-white shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 py-3 border border-zinc-900 hover:border-zinc-700 font-mono text-xs text-zinc-400 uppercase tracking-wider rounded"
                >
                  Tutup Detail
                </button>
                <button
                  onClick={() => {
                    addToInquiryCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 py-3 bg-white text-black hover:bg-zinc-200 font-mono font-black text-xs uppercase tracking-wider rounded"
                >
                  Pilih Unit Ini
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Sub-Komponen Render SVG Silhouette Berdasarkan Tipe Senjata
function ProductSilhouette({ type }) {
  if (type === 'rifle') {
    return (
      <svg className="w-full h-full text-zinc-700 opacity-60" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Simplified Vector M4 Carbine */}
        <path d="M10 25 H30 V22 H40 V25 H180 V22 H190 V25 H195 V27 H190 V30 H180 V27 H40 V30 H30 V27 H10 Z" fill="currentColor"/>
        <path d="M45 27 L50 35 H65 L60 27 Z" fill="currentColor"/>
        <path d="M110 27 L112 37 H118 L115 27 Z" fill="currentColor"/>
        <path d="M135 27 V35 H150 V27 Z" fill="currentColor"/>
        <path d="M10 25 L5 38 H15 L20 25 Z" fill="currentColor"/>
        <path d="M75 18 H95 V25 H75 Z" fill="currentColor"/>
        <circle cx="115" cy="30" r="1" fill="currentColor"/>
      </svg>
    );
  }
  if (type === 'pistol' || type === 'pistol_glock') {
    return (
      <svg className="w-full h-full text-zinc-700 opacity-60" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Simplified Vector Handgun */}
        <path d="M25 15 H80 V27 H75 L70 29 H27 Z" fill="currentColor"/>
        <path d="M30 25 L15 50 H27 L43 28 Z" fill="currentColor"/>
        <path d="M42 27 L45 33 H50 L46 27 Z" fill="currentColor"/>
        <path d="M55 12 H65 V15 H55 Z" fill="currentColor"/>
      </svg>
    );
  }
  if (type === 'sniper') {
    return (
      <svg className="w-full h-full text-zinc-700 opacity-60" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Simplified Tactical PCP Sniper Rifle */}
        <path d="M15 25 H190 V28 H15 Z" fill="currentColor"/>
        <path d="M50 20 H100 V25 H50 Z" fill="currentColor"/>
        <path d="M55 12 H85 V16 H55 Z" fill="currentColor"/>
        <path d="M60 16 V20 M80 16 V20" stroke="currentColor" strokeWidth="2"/>
        <path d="M110 28 L114 40 H118 L114 28 Z" fill="currentColor"/>
        <path d="M130 28 L125 45 H128 L133 28 Z" fill="currentColor"/>
        <path d="M15 25 L10 35 H25 V28 Z" fill="currentColor"/>
        <path d="M140 28 H165 V32 H140 Z" fill="currentColor"/>
      </svg>
    );
  }
  if (type === 'smg') {
    return (
      <svg className="w-full h-full text-zinc-700 opacity-60" viewBox="0 0 150 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Simplified MP5 SMG Outline */}
        <path d="M20 20 H120 V28 H100 V30 H20 Z" fill="currentColor"/>
        <path d="M50 28 L45 42 H55 L60 28 Z" fill="currentColor"/>
        <path d="M85 28 L87 38 H93 L90 28 Z" fill="currentColor"/>
        <path d="M20 20 L5 35 H15 L25 20 Z" fill="currentColor"/>
        <path d="M40 12 H70 V20 H40 Z" fill="currentColor"/>
      </svg>
    );
  }
  return (
    <svg className="w-full h-full text-zinc-700 opacity-60 animate-pulse" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="30" r="15" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4"/>
      <path d="M35 30 H65 M50 15 V45" stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}

function ContactPage({ inquiryCart, removeFromCart, triggerNotification }) {
  const [formData, setFormData] = useState({
    nama: '',
    nik: '',
    email: '',
    whatsapp: '',
    pesan: '',
    perbakinMember: 'Tidak'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.nik || !formData.email || !formData.whatsapp || !formData.pesan) {
      triggerNotification("Mohon lengkapi seluruh formulir wajib (Nama, NIK, Email, WhatsApp, dan Catatan).", "error");
      return;
    }
    setLoading(true);

    // Simulasi integrasi pengajuan administrasi kepemilikan unit taktis
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      triggerNotification("Formulir pendaftaran verifikasi unit taktis berhasil diajukan!");
      setFormData({
        nama: '',
        nik: '',
        email: '',
        whatsapp: '',
        pesan: '',
        perbakinMember: 'Tidak'
      });
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Side: Contact Information & Legal channels */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 block">Saluran Resmi & Pendaftaran</span>
            <h1 className="text-4xl sm:text-5xl font-mono font-black tracking-tight text-white uppercase leading-none">
              KONSULTASI HUKUM & IJIN
            </h1>
            <p className="text-zinc-500 text-xs font-mono leading-relaxed">
              Apakah Anda memiliki pertanyaan spesifik seputar batas kekuatan FPS senapan PCP, pembuatan KTA Perbakin daerah, atau verifikasi legalitas unit yang Anda impikan? Segera hubungi divisi penasihat hukum kami.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-zinc-400 font-bold uppercase tracking-wider text-[10px]">Saluran Komunikasi Cepat</h4>
            
            <a 
              href="https://t.me/PayOrDeathTactical" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 p-4 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-all rounded"
            >
              <div className="w-9 h-9 bg-neutral-900 text-white flex items-center justify-center rounded">
                <Send size={15} />
              </div>
              <div>
                <span className="text-[8px] text-zinc-500 block uppercase">Telegram Hub</span>
                <span className="font-bold text-white">@PayOrDeathTactical_Bot</span>
              </div>
            </a>

            <a 
              href="https://instagram.com/PayOrDeathTactical" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 p-4 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-all rounded"
            >
              <div className="w-9 h-9 bg-neutral-900 text-white flex items-center justify-center rounded">
                <Instagram size={15} />
              </div>
              <div>
                <span className="text-[8px] text-zinc-500 block uppercase">Instagram Feed</span>
                <span className="font-bold text-white">@payordeath.tactical</span>
              </div>
            </a>

            <a 
              href="mailto:tactical@payordeath.com"
              className="flex items-center gap-3 p-4 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-all rounded"
            >
              <div className="w-9 h-9 bg-neutral-900 text-white flex items-center justify-center rounded">
                <Mail size={15} />
              </div>
              <div>
                <span className="text-[8px] text-zinc-500 block uppercase">Surel Korespondensi</span>
                <span className="font-bold text-white">tactical@payordeath.com</span>
              </div>
            </a>

          </div>
        </div>

        {/* Right Side: Consultation Form + Unit Cart preview */}
        <div className="lg:col-span-7">
          <div className="bg-zinc-950 border border-zinc-900 p-8 rounded space-y-6">
            
            <div className="border-b border-zinc-900 pb-4">
              <h3 className="text-base font-mono font-bold text-white uppercase">Formulir Verifikasi Pembelian</h3>
              <p className="text-zinc-500 text-[10px] font-mono mt-1">
                Data KTP/NIK yang Anda kirimkan terenkripsi ketat untuk keperluan pendaftaran klub menembak resmi.
              </p>
            </div>

            {/* Display products selected from cart */}
            {inquiryCart.length > 0 && (
              <div className="bg-neutral-950 border border-zinc-900 p-4 rounded space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center text-zinc-400">
                  <span className="text-[9px] uppercase font-bold tracking-wider">Unit Terpilih Untuk Sertifikasi ({inquiryCart.length})</span>
                </div>
                <div className="divide-y divide-zinc-900">
                  {inquiryCart.map(item => (
                    <div key={item.id} className="py-2.5 flex justify-between items-center text-[11px]">
                      <span className="text-white font-medium">{item.nama}</span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-zinc-600 hover:text-red-500 transition-colors p-1"
                        title="Hapus Unit"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {success ? (
              <div className="text-center py-8 space-y-4 font-mono">
                <CheckCircle className="mx-auto text-white animate-bounce" size={48} />
                <h4 className="text-base font-bold text-white uppercase">PENGAJUAN DIKIRIMKAN</h4>
                <p className="text-zinc-500 text-xs max-w-sm mx-auto leading-relaxed">
                  Terima kasih. Berkas pendaftaran dan daftar unit pilihan Anda telah tersimpan di sistem administrasi kami. Representasi klub olahraga menembak kami akan segera menghubungi Anda dalam 1x24 jam melalui WhatsApp.
                </p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="px-6 py-2.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded"
                >
                  Ajukan Berkas Baru
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">Nama Lengkap Sesuai KTP *</label>
                    <input 
                      type="text"
                      required
                      value={formData.nama}
                      onChange={(e) => setFormData({...formData, nama: e.target.value})}
                      placeholder="Contoh: Mayor Jaka Perkasa"
                      className="w-full bg-neutral-950 border border-zinc-900 rounded p-3 text-white focus:outline-none focus:border-white transition-all placeholder-zinc-800"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">NIK / No. KTP *</label>
                    <input 
                      type="text"
                      required
                      value={formData.nik}
                      onChange={(e) => setFormData({...formData, nik: e.target.value})}
                      placeholder="3271xxxxxxxxxxxx"
                      className="w-full bg-neutral-950 border border-zinc-900 rounded p-3 text-white focus:outline-none focus:border-white transition-all placeholder-zinc-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">Surel Aktif *</label>
                    <input 
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="nama@email.com"
                      className="w-full bg-neutral-950 border border-zinc-900 rounded p-3 text-white focus:outline-none focus:border-white transition-all placeholder-zinc-800"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">No. WhatsApp Aktif *</label>
                    <input 
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                      placeholder="0812xxxxxxxx"
                      className="w-full bg-neutral-950 border border-zinc-900 rounded p-3 text-white focus:outline-none focus:border-white transition-all placeholder-zinc-800"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Apakah Anda Sudah Memiliki KTA Perbakin? *</label>
                  <div className="flex gap-4">
                    <label className="inline-flex items-center gap-2 text-zinc-300 cursor-pointer">
                      <input 
                        type="radio" 
                        name="perbakinMember" 
                        value="Ya"
                        checked={formData.perbakinMember === 'Ya'}
                        onChange={(e) => setFormData({...formData, perbakinMember: e.target.value})}
                        className="accent-white"
                      />
                      <span>Ya, Sudah Memiliki</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-zinc-300 cursor-pointer">
                      <input 
                        type="radio" 
                        name="perbakinMember" 
                        value="Tidak"
                        checked={formData.perbakinMember === 'Tidak'}
                        onChange={(e) => setFormData({...formData, perbakinMember: e.target.value})}
                        className="accent-white"
                      />
                      <span>Belum (Butuh Pendampingan)</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">Tujuan Penggunaan & Catatan Tambahan *</label>
                  <textarea 
                    rows={4}
                    required
                    value={formData.pesan}
                    onChange={(e) => setFormData({...formData, pesan: e.target.value})}
                    placeholder="Tuliskan alasan latihan olahraga Anda atau spesifikasi detail kustomisasi unit yang diinginkan..."
                    className="w-full bg-neutral-950 border border-zinc-900 rounded p-3 text-white focus:outline-none focus:border-white transition-all placeholder-zinc-800 resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-white text-black font-mono font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 rounded"
                >
                  {loading ? 'Memvalidasi Berkas Kelayakan...' : 'Kirim Pengajuan Izin Pembelian'}
                </motion.button>

              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

function Footer({ setActivePage }) {
  return (
    <footer className="bg-neutral-950 border-t border-zinc-900 pt-16 pb-8 px-6 text-zinc-500 font-mono text-xs relative z-30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-zinc-900">
        
        {/* Brand details */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-white flex items-center justify-center">
              <span className="text-white font-black text-xs">P/D</span>
            </div>
            <span className="font-black text-base tracking-tighter text-white uppercase">
              PayOr<span className="text-zinc-500">Death</span> Tactical
            </span>
          </div>
          <p className="text-[10px] leading-relaxed max-w-sm text-zinc-500">
            Pusat katalog terlengkap dan pendampingan izin resmi unit Air Gun & Airsoft Gun di Indonesia. Mendukung kegiatan menembak sasaran olahraga berprestasi dan simulasi taktis yang aman, tertib, dan legal.
          </p>
        </div>

        {/* Quick Menu */}
        <div className="md:col-span-4 grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-white font-bold text-[10px] uppercase tracking-wider">Navigasi Utama</h4>
            <ul className="space-y-2 text-[10px]">
              <li>
                <button onClick={() => setActivePage('home')} className="hover:text-white transition-colors">
                  Beranda Utama
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('about')} className="hover:text-white transition-colors">
                  Tentang Kami & Izin
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('products')} className="hover:text-white transition-colors">
                  Katalog Unit Resmi
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('contact')} className="hover:text-white transition-colors">
                  Daftar Klub Perbakin
                </button>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-white font-bold text-[10px] uppercase tracking-wider">Regulasi Hukum</h4>
            <ul className="space-y-2 text-[10px] text-zinc-600">
              <li className="hover:text-zinc-400 cursor-help" title="PERPOL RI No 5 Tahun 2018 tentang Pengawasan Senjata Api & Angin">PERPOL No.5 Th 2018</li>
              <li className="hover:text-zinc-400 cursor-help" title="Aturan PB Perbakin tentang Kepemilikan Senjata Angin Olahraga">Ketentuan PB Perbakin</li>
              <li className="hover:text-zinc-400 cursor-help" title="Protokol Keamanan Penyimpanan Unit PCP / Airsoft">Protokol Keselamatan</li>
            </ul>
          </div>
        </div>

        {/* Stack info */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white font-bold text-[10px] uppercase tracking-wider">Sertifikat Enkripsi</h4>
          <p className="text-[10px] text-zinc-600">
            Semua transaksi pencatatan laras taktis dan NIK diverifikasi menggunakan enkripsi berkas SHA-256 militer.
          </p>
          <div className="text-[9px] text-zinc-400 border border-zinc-900 p-2 text-center rounded bg-zinc-950">
            PRODUK RESMI - BUKAN SENJATA API
          </div>
        </div>

      </div>

      {/* Copy & Legal notice */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] text-zinc-600">
        <p>© 2026 PT PayOrDeath Taktikal Indonesia. Semua Hak Cipta Dilindungi.</p>
        <p className="tracking-widest">AESTHETIC ACCURACY. ABSOLUTE COMPLIANCE.</p>
      </div>
    </footer>
  );
}