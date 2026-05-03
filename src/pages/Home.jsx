import { useSearchParams } from 'react-router-dom';
import MinimalistModern from '../templates/MinimalistModern';
import ClassicFloral from '../templates/ClassicFloral';
import ElegantDark from '../templates/ElegantDark';

export default function Home() {
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get('to');
  
  // FITUR AJAIB: Kita ambil tema dari URL. Kalau tidak ada, default-nya 'minimalist'
  const requestedTheme = searchParams.get('theme') || 'minimalist';

  const clientConfig = {
    // themeId tidak lagi di-hardcode di sini, kita pakai dari requestedTheme
    coupleName: 'Romeo & Juliet',
    eventDate: '2026-12-31T08:00:00',
    
    events: [
      {
        title: 'Akad Nikah',
        date: 'Minggu, 31 Desember 2026',
        time: '08:00 - 10:00 WIB',
        locationName: 'Masjid Agung XYZ',
        address: 'Jl. Masjid Raya No. 1, Kota',
        mapLink: 'https://maps.google.com'
      },
      {
        title: 'Resepsi Pernikahan',
        date: 'Minggu, 31 Desember 2026',
        time: '11:00 - 14:00 WIB',
        locationName: 'Gedung Serbaguna XYZ',
        address: 'Jl. Contoh Alamat No. 123, Kota',
        mapLink: 'https://maps.google.com'
      }
    ],

    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop',
    coupleImage: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1000&auto=format&fit=crop',
    quote: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri...",
    quoteSource: "(QS. Ar-Rum: 21)",
    
    loveStory: [
      { year: 'Agustus 2020', title: 'Pertama Bertemu', desc: 'Bertemu tanpa sengaja di sebuah kedai kopi.' },
      { year: 'Februari 2023', title: 'Menjalin Kasih', desc: 'Memutuskan untuk menyatukan visi dan melangkah bersama.' },
      { year: 'Januari 2026', title: 'Lamaran', desc: 'Sebuah cincin disematkan sebagai tanda keseriusan.' }
    ],
    
    gallery: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800&auto=format&fit=crop'
    ],
    
    bankAccounts: [
      { id: 1, bank: 'BCA', name: 'Romeo Montague', number: '1234567890' },
      { id: 2, bank: 'Mandiri', name: 'Juliet Capulet', number: '0987654321' }
    ]
  };

  if (!guestName) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100 font-sans text-center px-4">
        <div>
          <h1 className="text-2xl font-serif text-gray-800 mb-2">Akses Ditolak</h1>
          <p className="text-gray-500">Undangan ini memerlukan link khusus.</p>
        </div>
      </div>
    );
  }

  // Logika Pemilihan Template
  if (requestedTheme === 'floral') {
    return <ClassicFloral config={clientConfig} guestName={guestName} />;
  } else if (requestedTheme === 'elegant') {
    return <ElegantDark config={clientConfig} guestName={guestName} />;
  } else {
    return <MinimalistModern config={clientConfig} guestName={guestName} />;
  }
}