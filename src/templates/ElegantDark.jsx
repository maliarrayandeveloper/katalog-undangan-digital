import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRegCopy, FaPlay, FaPause, FaMapMarkerAlt, FaCalendarAlt, FaEnvelopeOpenText, FaImages, FaHome } from 'react-icons/fa';
import RSVPForm from '../components/RSVPForm';
import { useCountdown } from '../hooks/useCountdown';

// 1. ANIMASI DEBU EMAS (Stardust / Luxury Particles)
const Stardust = () => {
  const [stars, setStars] = useState([]);
  useEffect(() => {
    setStars(Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      top: `${Math.random() * 100}vh`,
      size: `${Math.random() * 3 + 1}px`,
      duration: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 2}s`
    })));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen">
      {stars.map((star) => (
        <motion.div key={star.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.8, 0], scale: [0, 1.5, 0] }}
          transition={{ duration: parseFloat(star.duration), repeat: Infinity, delay: parseFloat(star.delay) }}
          className="absolute bg-yellow-500 rounded-full shadow-[0_0_8px_rgba(234,179,8,0.8)]"
          style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
        />
      ))}
    </div>
  );
};

export default function ElegantDark({ config, guestName }) {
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

  // Utility untuk teks emas mengkilap
  const textGoldGradient = "bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-700";

  return (
    <div className="bg-neutral-950 text-neutral-300 min-h-screen font-sans relative overflow-x-hidden pb-20 md:pb-0 selection:bg-yellow-500/30">
      
      {/* --- COVER SECTION --- */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div initial={{ y: 0 }} exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-8 text-center bg-cover bg-center"
            style={{ backgroundImage: `url(${config.coverImage})` }}
          >
            {/* Overlay Hitam Pekat bergradasi */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent"></div>
            
            {/* Bingkai Emas Tipis Mewah */}
            <div className="absolute inset-4 md:inset-8 border border-yellow-500/30 rounded-sm pointer-events-none"></div>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }} className="max-w-xl relative z-10">
              <p className="text-xs uppercase tracking-[0.5em] text-yellow-500/80 mb-6">You Are Invited</p>
              <h1 className={`text-5xl md:text-7xl font-serif uppercase tracking-widest ${textGoldGradient} mb-8`}>{config.coupleName}</h1>
              
              <div className="flex flex-col items-center mt-16 mb-12">
                <p className="text-neutral-400 text-sm mb-3">EXCLUSIVELY FOR</p>
                <h2 className="text-3xl font-serif text-white tracking-wider">{guestName}</h2>
              </div>

              <button onClick={openInvitation} className="group relative px-10 py-4 overflow-hidden border border-yellow-500 text-yellow-500 tracking-widest uppercase text-sm transition-all hover:bg-yellow-500 hover:text-neutral-950">
                <span className="relative z-10">Enter Experience</span>
                <div className="absolute inset-0 h-full w-0 bg-yellow-500 transition-all duration-500 ease-out group-hover:w-full z-0"></div>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpened && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1.5 }}>
          <Stardust />
          
          <button onClick={toggleAudio} className="fixed z-40 bottom-24 md:bottom-8 right-6 bg-neutral-900/80 text-yellow-500 p-4 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.2)] border border-yellow-500/30 backdrop-blur">
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          {/* 2. HERO SECTION (Cinematic Wide) */}
          <section id="home" className="min-h-screen flex flex-col items-center justify-end text-center relative">
            <div className="absolute inset-0 z-0">
              <img src={config.coupleImage} alt="Mempelai" className="w-full h-full object-cover object-top opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-950/80 to-neutral-950"></div>
            </div>
            
            <div className="relative z-10 pb-32 px-6">
              <p className="text-xs uppercase tracking-[0.4em] text-yellow-500 mb-4">THE WEDDING CELEBRATION OF</p>
              <h1 className={`text-6xl md:text-8xl font-serif uppercase tracking-widest ${textGoldGradient} mb-6`}>{config.coupleName}</h1>
              <div className="w-px h-16 bg-yellow-500/50 mx-auto my-6"></div>
              <p className="text-xl font-serif text-white tracking-[0.3em]">31 . 12 . 2026</p>
            </div>
          </section>

          {/* 3. QUOTE SECTION */}
          <section className="py-32 px-6 text-center relative z-10">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
              <span className={`text-8xl font-serif leading-none ${textGoldGradient} opacity-50 -mb-8`}>"</span>
              <p className="text-2xl md:text-3xl font-serif text-neutral-300 leading-relaxed tracking-wide font-light mb-8">
                {config.quote}
              </p>
              <p className="text-xs font-bold text-yellow-500 tracking-[0.3em] uppercase">{config.quoteSource}</p>
            </div>
          </section>

          {/* 4. EVENT SECTION (Glassmorphism Cards) */}
          <section id="event" className="py-24 px-6 relative z-10 bg-neutral-950">
            <h2 className={`text-4xl md:text-5xl font-serif text-center uppercase tracking-[0.2em] ${textGoldGradient} mb-20`}>The Grand Event</h2>
            
            {/* Cinematic Countdown */}
            <div className="flex justify-center gap-6 md:gap-12 mb-32 text-center border-y border-yellow-500/20 py-10 max-w-4xl mx-auto">
               {['Days', 'Hours', 'Mins', 'Secs'].map((label, idx) => (
                 <div key={label} className="flex flex-col items-center">
                   <p className="text-4xl md:text-6xl font-serif text-white font-light">{[timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds][idx]}</p>
                   <p className="text-xs uppercase tracking-[0.3em] text-yellow-500/70 mt-2">{label}</p>
                 </div>
               ))}
            </div>

            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
              {config.events.map((event, index) => (
                <div key={index} className="bg-neutral-900/40 backdrop-blur-md p-10 md:p-14 border border-yellow-500/20 rounded-sm hover:border-yellow-500/50 transition-colors duration-500 group">
                  <h3 className="text-2xl font-serif text-white uppercase tracking-widest mb-6 group-hover:text-yellow-500 transition-colors">{event.title}</h3>
                  
                  <div className="flex items-start gap-4 mb-6">
                    <FaCalendarAlt className="text-yellow-500 mt-1" />
                    <div>
                      <p className="text-white tracking-wider">{event.date}</p>
                      <p className="text-neutral-400 text-sm">{event.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 mb-10">
                    <FaMapMarkerAlt className="text-yellow-500 mt-1 text-xl" />
                    <div>
                      <p className="text-white tracking-wider uppercase mb-1">{event.locationName}</p>
                      <p className="text-neutral-400 text-sm leading-relaxed">{event.address}</p>
                    </div>
                  </div>

                  <a href={event.mapLink} target="_blank" rel="noreferrer" className="inline-block border-b border-yellow-500 text-yellow-500 pb-1 text-xs uppercase tracking-[0.2em] hover:text-white hover:border-white transition">
                    View Location
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* 5. GALLERY (Cinematic Letterbox Layout) */}
          <section id="gallery" className="py-24 px-6 text-center relative z-10">
            <h2 className={`text-4xl md:text-5xl font-serif uppercase tracking-[0.2em] ${textGoldGradient} mb-20`}>Moments</h2>
            <div className="max-w-6xl mx-auto flex flex-col gap-4">
              {config.gallery.map((img, idx) => (
                <div key={idx} className="w-full h-48 md:h-[400px] overflow-hidden relative group">
                  <div className="absolute inset-0 bg-neutral-950/30 group-hover:bg-transparent transition duration-700 z-10"></div>
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
                  <div className="absolute inset-0 border border-yellow-500/20 z-20 pointer-events-none scale-95 group-hover:scale-100 transition duration-700"></div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. GIFT & RSVP (Exclusive Layout) */}
          <section id="rsvp" className="py-32 px-6 relative z-10 bg-gradient-to-b from-neutral-950 to-neutral-900">
            <div className="max-w-4xl mx-auto border border-yellow-500/20 bg-neutral-950/80 p-8 md:p-16 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-neutral-950 px-4">
                <FaEnvelopeOpenText className="text-2xl text-yellow-500" />
              </div>
              
              <h2 className={`text-3xl md:text-4xl font-serif uppercase tracking-[0.2em] text-center ${textGoldGradient} mb-12 mt-4`}>Wedding Gift</h2>
              
              <div className="grid gap-6 md:grid-cols-2 mb-20">
                {config.bankAccounts.map((account) => (
                  <div key={account.id} className="p-8 border border-neutral-800 bg-neutral-900/50 flex flex-col items-center hover:border-yellow-500/30 transition">
                    <h4 className="text-xl font-serif text-white tracking-widest mb-2 uppercase">{account.bank}</h4>
                    <p className="text-xl font-light text-yellow-500 mb-2 tracking-[0.2em]">{account.number}</p>
                    <p className="text-xs text-neutral-400 uppercase tracking-widest mb-8">{account.name}</p>
                    <button onClick={() => copyToClipboard(account.number, account.id)} className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-300 hover:text-yellow-500 transition border-b border-transparent hover:border-yellow-500 pb-1">
                      <FaRegCopy /> {copiedData === account.id ? 'Copied' : 'Copy Number'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-neutral-800 pt-16">
                <h2 className={`text-3xl md:text-4xl font-serif uppercase tracking-[0.2em] text-center ${textGoldGradient} mb-8`}>RSVP</h2>
                {/* Supaya form RSVP menyatu dengan tema gelap, pastikan di file RSVPForm.jsx punya class dark:bg-gray-800 (sudah kita buat di awal) */}
                <RSVPForm />
              </div>
            </div>
          </section>

          <footer className="text-center py-16 bg-neutral-950 border-t border-neutral-900 relative z-10">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500 mb-2">Designed Exclusively For</p>
            <p className="text-sm font-serif text-yellow-500 tracking-widest">{config.coupleName}</p>
          </footer>

          {/* BOTTOM NAV */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-neutral-950/90 backdrop-blur-lg border-t border-yellow-500/20 flex justify-around items-center py-4 z-40 text-neutral-400 text-[10px] uppercase tracking-widest">
             <a href="#home" className="flex flex-col items-center gap-1.5 hover:text-yellow-500 transition"><FaHome className="text-lg"/> Home</a>
             <a href="#event" className="flex flex-col items-center gap-1.5 hover:text-yellow-500 transition"><FaCalendarAlt className="text-lg"/> Event</a>
             <a href="#gallery" className="flex flex-col items-center gap-1.5 hover:text-yellow-500 transition"><FaImages className="text-lg"/> Gallery</a>
             <a href="#rsvp" className="flex flex-col items-center gap-1.5 hover:text-yellow-500 transition"><FaEnvelopeOpenText className="text-lg"/> RSVP</a>
          </div>

        </motion.div>
      )}
    </div>
  );
}