import { useState, useEffect } from 'react';
import { supabase } from '../services/api';

export default function RSVPForm() {
  const [formData, setFormData] = useState({ name: '', message: '', attendance: 'Hadir' });
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const { data } = await supabase.from('guestbook').select('*').order('created_at', { ascending: false });
    if (data) setMessages(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await supabase.from('guestbook').insert([formData]);
    setFormData({ name: '', message: '', attendance: 'Hadir' });
    fetchMessages(); // Refresh list
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-beige dark:bg-darkcard rounded-xl shadow-lg mt-10">
      <h2 className="text-3xl font-serif text-gold text-center mb-6">Kartu Ucapan & RSVP</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" placeholder="Nama Anda" required className="p-3 rounded border dark:bg-gray-800 dark:text-cream"
          value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        <textarea placeholder="Pesan untuk mempelai..." required rows="3" className="p-3 rounded border dark:bg-gray-800 dark:text-cream"
          value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
        <select className="p-3 rounded border dark:bg-gray-800 dark:text-cream"
          value={formData.attendance} onChange={e => setFormData({...formData, attendance: e.target.value})}>
          <option value="Hadir">Hadir</option>
          <option value="Tidak Hadir">Tidak Hadir</option>
        </select>
        <button type="submit" disabled={loading} className="bg-gold text-white p-3 rounded-lg hover:bg-yellow-600 transition">
          {loading ? 'Mengirim...' : 'Kirim Ucapan'}
        </button>
      </form>

      <div className="mt-8 max-h-64 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
            <h4 className="font-bold text-gray-800 dark:text-gold">{msg.name} <span className="text-xs font-normal text-gray-500">({msg.attendance})</span></h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{msg.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}