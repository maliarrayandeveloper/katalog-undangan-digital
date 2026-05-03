import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRegCopy, FaPlay, FaPause, FaHome, FaHeart, FaMapMarkerAlt, FaImages, FaEnvelopeOpenText, FaCalendarAlt } from 'react-icons/fa';
import RSVPForm from '../components/RSVPForm';
import { useCountdown } from '../hooks/useCountdown';

// 1. ANIMASI KELOPAK MAWAR JATUH (Menggantikan Confetti)
const FallingPetals = () => {
  const [petals, setPetals] = useState([]);
  useEffect(() => {
    // Membuat 20 kelopak mawar dengan posisi acak
    setPetals(Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      animationDuration: `${5 + Math.random() * 5}s`,
      animationDelay: `${Math.random() * 5}s`,
    })));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -50, x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: '110vh', x: Math.random() * 100 - 50, rotate: 360, opacity: [0, 1, 1, 0] }}
          transition={{ duration: parseFloat(petal.animationDuration), repeat: Infinity, delay: parseFloat(petal.animationDelay), ease: "linear" }}
          className="absolute w-4 h-4 bg-rose-300/60 rounded-tl-full rounded-br-full"
          style={{ left: petal.left }}
        />
      ))}
    </div>
  );
};

export default function ClassicFloral({ config, guestName }) {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedData, setCopiedData] = useState(null);
  
  const audioRef = useRef(new Audio('/bgm.mp3')); 
  const timeLeft = useCountdown(config.eventDate);

  const toggleAudio = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const openInvitation = () => {
    setIsOpened(true);
    audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.log('Audio error', e));
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedData(id);
    setTimeout(() => setCopiedData(null), 2000);
  };

  const cursiveFont = { fontFamily: '"Great Vibes", cursive' };

  // 2. TEKSTUR BACKGROUND KERTAS (Pattern CSS Halus)
  const paperTexture = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
    backgroundColor: '#fffBF7' // Putih tulang
  };

  return (
    <div style={paperTexture} className="text-emerald-950 min-h-screen font-sans relative overflow-x-hidden pb-20 md:pb-0">
      
      {/* --- COVER SECTION --- */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div initial={{ y: 0 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-8 text-center bg-white"
            style={paperTexture}
          >
            {/* Bingkai Ganda di Cover */}
            <div className="absolute inset-4 md:inset-8 border-2 border-emerald-800/20 rounded-3xl pointer-events-none"></div>
            <div className="absolute inset-6 md:inset-10 border border-emerald-800/10 rounded-2xl pointer-events-none"></div>

            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }} className="max-w-xl relative z-10">
              <p className="text-sm uppercase tracking-widest text-emerald-700 mb-4">The Wedding Of</p>
              <h1 style={cursiveFont} className="text-6xl md:text-8xl text-emerald-900 my-6">{config.coupleName}</h1>
              <p className="text-emerald-800/70 mb-2 mt-12">Dear Mr/Mrs/Ms,</p>
              <h2 className="text-3xl font-serif font-bold text-emerald-900 mb-10">{guestName}</h2>
              <button onClick={openInvitation} className="bg-emerald-800 text-rose-50 px-10 py-4 rounded-full text-lg hover:bg-emerald-900 transition shadow-xl hover:scale-105">
                Open Invitation
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpened && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}>
          <FallingPetals />
          
          <button onClick={toggleAudio} className="fixed z-40 bottom-24 md:bottom-8 right-6 bg-rose-200 text-emerald-900 p-4 rounded-full shadow-lg border border-rose-300 animate-pulse">
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          {/* 3. HERO SECTION (Layout Asimetris Desktop) */}
          <section id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-20 relative">
            {/* Kiri: Teks */}
            <div className="w-full md:w-1/2 text-center md:text-left z-10 mb-12 md:mb-0">
              <p className="text-sm uppercase tracking-widest text-emerald-700 mb-4">We Invite You To Celebrate</p>
              <h1 style={cursiveFont} className="text-7xl md:text-9xl text-emerald-900 my-4 leading-tight">{config.coupleName}</h1>
              <p className="text-2xl font-serif text-emerald-800/80 tracking-widest mt-6">31 . 12 . 2026</p>
            </div>
            
            {/* Kanan: Foto Kubah (Arch) */}
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full md:w-1/2 flex justify-center md:justify-end">
              <div className="relative p-4 border-2 border-dashed border-emerald-800/30 rounded-t-[150px] rounded-b-3xl">
                <img src={config.coupleImage} alt="Mempelai" className="w-72 md:w-96 h-[400px] md:h-[500px] object-cover rounded-t-[150px] rounded-b-3xl shadow-2xl" />
              </div>
            </motion.div>
          </section>

          {/* 4. QUOTE SECTION (Di dalam kartu klasik) */}
          <section className="py-24 px-6 text-center">
            <div className="max-w-3xl mx-auto bg-white p-10 md:p-16 border-4 border-double border-emerald-800/20 rounded-3xl shadow-sm relative">
              <FaHeart className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl text-rose-300 bg-white px-2" />
              <p className="text-2xl font-serif text-emerald-900 leading-relaxed mb-6 italic">"{config.quote}"</p>
              <p className="text-sm font-bold text-emerald-700 tracking-widest uppercase">{config.quoteSource}</p>
            </div>
          </section>

          {/* 5. EVENT SECTION (Layout Staggered/Zik-zak & Frame Kubah) */}
          <section id="event" className="py-24 px-6 relative">
            <h2 style={cursiveFont} className="text-6xl text-emerald-900 mb-16 text-center">Save the Date</h2>
            
            {/* Countdown */}
            <div className="flex justify-center gap-4 mb-24 text-center">
               {['Days', 'Hours', 'Mins', 'Secs'].map((label, idx) => (
                 <div key={label} className="bg-white/50 backdrop-blur-sm p-4 w-20 h-20 md:w-24 md:h-24 flex flex-col items-center justify-center border border-emerald-800/20 rounded-t-full rounded-b-xl">
                   <p className="text-2xl font-bold text-emerald-900">{[timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds][idx]}</p>
                   <p className="text-[10px] uppercase tracking-widest text-emerald-600 mt-1">{label}</p>
                 </div>
               ))}
            </div>

            <div className="max-w-5xl mx-auto flex flex-col gap-16">
              {config.events.map((event, index) => (
                <div key={index} className={`flex flex-col md:flex-row items-center gap-10 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Dekorasi Kubah di samping info */}
                  <div className="w-full md:w-1/2 flex justify-center">
                    <div className="w-64 h-80 bg-rose-100 rounded-t-[150px] rounded-b-xl overflow-hidden shadow-inner border-4 border-white relative">
                       {/* Foto ilustrasi acara, atau background gradient jika tidak ada foto */}
                       <img src={index === 0 ? config.gallery[0] : config.gallery[1]} alt={event.title} className="w-full h-full object-cover opacity-80 mix-blend-multiply" />
                    </div>
                  </div>

                  {/* Informasi Acara - Kartu Berbingkai */}
                  <div className="w-full md:w-1/2 text-center md:text-left bg-white p-8 border border-emerald-800/20 rounded-3xl shadow-sm">
                    <h3 className="text-3xl font-serif text-emerald-800 mb-4">{event.title}</h3>
                    <p className="font-bold text-emerald-900 mb-1">{event.date}</p>
                    <p className="text-emerald-700 mb-6 border-b border-emerald-800/10 pb-6">{event.time}</p>
                    <h4 className="font-bold text-emerald-900 mb-1">{event.locationName}</h4>
                    <p className="text-sm text-emerald-700 mb-8">{event.address}</p>
                    <a href={event.mapLink} target="_blank" rel="noreferrer" className="inline-block border border-emerald-800 text-emerald-800 px-8 py-2 rounded-full hover:bg-emerald-800 hover:text-white transition uppercase text-xs tracking-widest">
                      View Map
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. GALLERY (Bentuk Arch Campuran) */}
          <section id="gallery" className="py-24 px-6 text-center bg-emerald-900/5">
            <h2 style={cursiveFont} className="text-6xl text-emerald-900 mb-12">Our Memories</h2>
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
              {config.gallery.map((img, idx) => (
                <img key={idx} src={img} alt={`Gallery ${idx}`}
                  className={`w-full object-cover shadow-md hover:scale-105 transition duration-500
                    ${idx % 2 === 0 ? 'h-64 rounded-t-[100px] rounded-b-lg' : 'h-56 mt-8 rounded-b-[100px] rounded-t-lg'}`} 
                />
              ))}
            </div>
          </section>

          {/* 7. GIFT & RSVP */}
          <section id="rsvp" className="py-24 px-6 text-center">
            <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 border-8 border-double border-rose-100 rounded-[2rem] shadow-xl">
              <h2 style={cursiveFont} className="text-5xl md:text-6xl text-emerald-900 mb-6">Wedding Gift</h2>
              <div className="grid gap-6 md:grid-cols-2 mb-16">
                {config.bankAccounts.map((account) => (
                  <div key={account.id} className="p-6 border border-emerald-800/20 rounded-2xl flex flex-col items-center bg-rose-50/50">
                    <h4 className="text-xl font-bold text-emerald-900 mb-2">{account.bank}</h4>
                    <p className="tracking-widest text-lg font-mono text-emerald-700 mb-2">{account.number}</p>
                    <p className="text-sm text-emerald-800 uppercase mb-6">A.N {account.name}</p>
                    <button onClick={() => copyToClipboard(account.number, account.id)} className="flex items-center gap-2 bg-emerald-800 text-rose-50 px-6 py-2 rounded-full text-sm hover:bg-emerald-900 transition">
                      <FaRegCopy /> {copiedData === account.id ? 'Copied!' : 'Copy Number'}
                    </button>
                  </div>
                ))}
              </div>
              <h2 style={cursiveFont} className="text-5xl md:text-6xl text-emerald-900 mb-6">RSVP</h2>
              <RSVPForm />
            </div>
          </section>

          <footer className="text-center py-12 text-sm text-emerald-800 bg-white border-t border-emerald-800/10">
            Made with Love | {config.coupleName} © 2026
          </footer>

          {/* BOTTOM NAV */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-emerald-800/10 flex justify-around items-center py-3 z-40 text-emerald-800 text-xs shadow-2xl">
             <a href="#home" className="flex flex-col items-center gap-1"><FaHome className="text-xl"/> Home</a>
             <a href="#event" className="flex flex-col items-center gap-1"><FaCalendarAlt className="text-xl"/> Event</a>
             <a href="#gallery" className="flex flex-col items-center gap-1"><FaImages className="text-xl"/> Gallery</a>
             <a href="#rsvp" className="flex flex-col items-center gap-1"><FaEnvelopeOpenText className="text-xl"/> RSVP</a>
          </div>

        </motion.div>
      )}
    </div>
  );
}