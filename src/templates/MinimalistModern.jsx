import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { FaRegCopy, FaPlay, FaPause, FaHome, FaHeart, FaMapMarkerAlt, FaImages, FaEnvelopeOpenText, FaCalendarAlt } from 'react-icons/fa';
import RSVPForm from '../components/RSVPForm';
import { useCountdown } from '../hooks/useCountdown';

const LineArtDecor = () => (
  <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute opacity-5">
    <path d="M100 20C80 20 60 40 60 70C60 100 90 110 100 130C110 110 140 100 140 70C140 40 120 20 100 20Z" stroke="#D4AF37" strokeWidth="2"/>
  </svg>
);

export default function MinimalistModern({ config, guestName }) {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedData, setCopiedData] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Pastikan file bgm.mp3 ada di folder public/
  const audioRef = useRef(new Audio('/bgm.mp3')); 
  const timeLeft = useCountdown(config.eventDate);

  const toggleAudio = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const openInvitation = () => {
    setIsOpened(true);
    audioRef.current.play()
      .then(() => setIsPlaying(true))
      .catch(e => console.log('Audio autoplay blocked', e));
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedData(id);
    setTimeout(() => setCopiedData(null), 2000);
  };

  // Link kalender mengambil lokasi dari event ke-2 (Resepsi)
  const calendarLocation = encodeURIComponent(config.events[1].locationName);
  const googleCalendarLink = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+${encodeURIComponent(config.coupleName)}&details=Acara+Pernikahan&location=${calendarLocation}&dates=20261231T010000Z/20261231T050000Z`;

  return (
    <div className="bg-cream text-darkBrown min-h-screen font-sans relative overflow-x-hidden pb-20 md:pb-0">
      
      {/* 1. COVER SECTION */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div initial={{ y: 0 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-8 text-center bg-cover bg-center"
            style={{ backgroundImage: `url(${config.coverImage})` }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }} className="max-w-xl relative z-10 text-cream">
              <p className="text-sm uppercase tracking-widest text-beige mb-2">You're Invited</p>
              <h1 className="text-5xl md:text-6xl font-serif text-gold my-4 drop-shadow-lg">{config.coupleName}</h1>
              <p className="text-beige mb-2 mt-8">Kepada Yth.</p>
              <h2 className="text-3xl font-bold mb-10">{guestName}</h2>
              <button onClick={openInvitation} className="bg-gold text-darkBrown px-10 py-4 rounded-full text-lg font-medium hover:bg-yellow-600 transition shadow-xl animate-bounce">
                Buka Undangan
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpened && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}>
          <Confetti recycle={false} numberOfPieces={300} />
          
          {/* FLOATING MUSIC BUTTON */}
          <button onClick={toggleAudio} className="fixed z-40 bottom-24 md:bottom-8 right-6 bg-gold/90 text-cream p-4 rounded-full shadow-2xl backdrop-blur animate-spin-slow">
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          {/* 2. HERO SECTION */}
          <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 relative bg-cream">
            <motion.img initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              src={config.coupleImage} alt="Mempelai" className="w-64 h-80 object-cover rounded-t-full rounded-b-full shadow-2xl mb-10 border-4 border-beige" />
            <p className="text-sm uppercase tracking-widest text-lightBrown mb-1">Selamat Datang Di Pernikahan</p>
            <h1 className="text-6xl md:text-7xl font-serif text-gold my-4">{config.coupleName}</h1>
            <p className="text-2xl font-serif text-lightBrown mb-12">31 . 12 . 2026</p>
          </section>

          {/* 3. QUOTE SECTION */}
          <section className="py-20 px-6 bg-beige text-center relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gold/30"></div>
            <div className="max-w-2xl mx-auto">
              <FaHeart className="text-gold text-3xl mx-auto mb-6 opacity-50" />
              <p className="text-xl md:text-2xl font-serif text-darkBrown italic leading-relaxed mb-6">"{config.quote}"</p>
              <p className="text-sm font-bold text-lightBrown tracking-widest">{config.quoteSource}</p>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gold/30"></div>
          </section>

          {/* 4. LOVE STORY */}
          <section id="couple" className="py-24 px-6 bg-cream text-center">
            <h2 className="text-4xl font-serif text-gold mb-16">Kisah Kami</h2>
            <div className="max-w-xl mx-auto text-left border-l-2 border-gold/30 pl-6 ml-4 md:ml-auto relative">
              {config.loveStory.map((story, index) => (
                <div key={index} className="mb-10 relative">
                  <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-gold"></div>
                  <h4 className="text-sm font-bold text-gold tracking-widest mb-1">{story.year}</h4>
                  <h3 className="text-2xl font-serif text-darkBrown mb-2">{story.title}</h3>
                  <p className="text-lightBrown leading-relaxed">{story.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. EVENT & COUNTDOWN SECTION */}
          <section id="event" className="py-24 px-6 bg-beige text-center">
            <h2 className="text-4xl font-serif text-gold mb-12">Rangkaian Acara</h2>
            
            <div className="flex justify-center gap-4 mb-16 text-center">
               {['Hari', 'Jam', 'Menit', 'Detik'].map((label, idx) => (
                 <div key={label} className="bg-cream p-4 rounded-2xl shadow-sm min-w-[80px] border border-gold/10">
                   <p className="text-2xl font-bold text-darkBrown">{[timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds][idx]}</p>
                   <p className="text-[10px] uppercase tracking-widest text-lightBrown mt-1">{label}</p>
                 </div>
               ))}
            </div>

            {/* Kartu Akad & Resepsi */}
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 mb-12">
              {config.events.map((event, index) => (
                <div key={index} className="bg-cream p-8 rounded-3xl shadow-xl border border-gold/10 flex flex-col items-center">
                  <h3 className="text-3xl font-serif text-gold mb-4">{event.title}</h3>
                  <div className="w-12 h-px bg-gold/50 mb-4"></div>
                  <FaCalendarAlt className="text-xl text-darkBrown mb-2" />
                  <p className="font-bold text-darkBrown mb-1">{event.date}</p>
                  <p className="text-lightBrown mb-6">{event.time}</p>
                  <FaMapMarkerAlt className="text-2xl text-darkBrown mb-2" />
                  <p className="font-bold text-darkBrown mb-1">{event.locationName}</p>
                  <p className="text-sm text-lightBrown mb-8">{event.address}</p>
                  <a href={event.mapLink} target="_blank" rel="noreferrer" className="mt-auto bg-darkBrown text-cream px-6 py-2.5 rounded-full hover:bg-gold transition shadow-md text-sm">
                    Buka Google Maps
                  </a>
                </div>
              ))}
            </div>

            <div className="max-w-4xl mx-auto flex flex-col items-center">
              <a href={googleCalendarLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-cream border border-gold/50 text-darkBrown px-8 py-3 rounded-full hover:bg-gold hover:border-gold hover:text-cream transition mb-8 shadow-sm">
                <FaCalendarAlt /> Simpan ke Google Calendar
              </a>
              <div className="w-full aspect-w-16 aspect-h-9 overflow-hidden rounded-3xl shadow-inner border border-gold/10">
                {/* Gunakan link embed Maps klien asli di sini */}
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126917.18567543265!2d106.7587889!3d-6.2297419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x100c5e82dd4b820!2sJakarta!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" className="w-full h-64 md:h-96" loading="lazy" title="Peta Lokasi"></iframe>
              </div>
            </div>
          </section>

          {/* 6. GALERI FOTO */}
          <section id="gallery" className="py-24 px-6 bg-cream text-center">
            <h2 className="text-4xl font-serif text-gold mb-12">Galeri Momen</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
              {config.gallery.map((img, idx) => (
                <img key={idx} src={img} alt={`Gallery ${idx}`} onClick={() => setSelectedImage(img)}
                  className="w-full h-48 object-cover rounded-xl shadow-sm hover:opacity-80 cursor-pointer transition transform hover:scale-105" />
              ))}
            </div>
          </section>

          {/* Lightbox Galeri */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedImage(null)}
                className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 cursor-pointer">
                <img src={selectedImage} alt="Full screen" className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* 7. WEDDING GIFT & RSVP */}
          <section id="rsvp" className="py-24 px-6 bg-beige text-center">
            <h2 className="text-4xl font-serif text-gold mb-6">Wedding Gift</h2>
            <p className="text-center text-lightBrown max-w-xl mx-auto mb-12">Doa restu Anda merupakan karunia yang sangat berarti. Anda juga dapat memberi kado secara cashless.</p>
            <div className="max-w-2xl mx-auto grid gap-6 md:grid-cols-2 mb-20">
              {config.bankAccounts.map((account) => (
                <div key={account.id} className="bg-cream p-6 rounded-2xl shadow-sm border border-gold/20 flex flex-col items-center">
                  <h4 className="text-xl font-bold text-darkBrown mb-2">{account.bank}</h4>
                  <p className="tracking-widest text-lg font-mono text-lightBrown mb-2">{account.number}</p>
                  <p className="text-sm text-darkBrown uppercase mb-6">A.N {account.name}</p>
                  <button onClick={() => copyToClipboard(account.number, account.id)} className="flex items-center gap-2 bg-darkBrown text-cream px-5 py-2 rounded-full text-sm hover:bg-gold transition">
                    <FaRegCopy /> {copiedData === account.id ? 'Tersalin!' : 'Salin Rekening'}
                  </button>
                </div>
              ))}
            </div>
            
            {/* Panggil komponen RSVPForm yang terkoneksi ke Supabase */}
            <RSVPForm />
          </section>

          {/* 8. FOOTER & BOTTOM NAV */}
          <footer className="text-center py-10 text-sm text-lightBrown bg-cream border-t border-gold/10">
            Created with ❤️ | {config.coupleName} © 2026
          </footer>

          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-cream/90 backdrop-blur-md border-t border-gold/20 flex justify-around items-center py-3 z-40 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] text-lightBrown text-xs">
             <a href="#home" className="flex flex-col items-center gap-1 hover:text-gold"><FaHome className="text-xl"/> Home</a>
             <a href="#couple" className="flex flex-col items-center gap-1 hover:text-gold"><FaHeart className="text-xl"/> Couple</a>
             <a href="#event" className="flex flex-col items-center gap-1 hover:text-gold"><FaMapMarkerAlt className="text-xl"/> Event</a>
             <a href="#gallery" className="flex flex-col items-center gap-1 hover:text-gold"><FaImages className="text-xl"/> Gallery</a>
             <a href="#rsvp" className="flex flex-col items-center gap-1 hover:text-gold"><FaEnvelopeOpenText className="text-xl"/> RSVP</a>
          </div>

        </motion.div>
      )}
    </div>
  );
}