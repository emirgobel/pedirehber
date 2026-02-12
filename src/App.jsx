import { useMemo, useState } from 'react';
import medicationDirectoryData from './data/medications.json';
import dosageMedicationData from './data/dosageMedications.json';

const navigationItems = ['Panel', 'AI Sohbet Botu', 'İlaç Rehberi', 'Doz Hesaplayıcı'];

const quickAccessCards = [
  {
    title: 'AI Sohbet Botu',
    description: 'Pediatrik sorularınızı hızlıca yanıtlayan akıllı asistan.',
    action: 'Sohbeti Başlat',
  },
  {
    title: 'İlaç Rehberi',
    description: 'İlaç endikasyonları, uyarılar ve yaşa uygun kullanım bilgileri.',
    action: 'Rehberi Aç',
  },
  {
    title: 'Doz Hesaplayıcı',
    description: 'Kilo ve yaşa göre güvenilir doz önerilerini saniyeler içinde görün.',
    action: 'Hesaplamaya Git',
  },
];

const recentCalculations = [
  { patient: 'A. Demir', age: '4 yaş', medication: 'Parasetamol', result: '240 mg', time: '09:15' },
  { patient: 'E. Kaya', age: '7 yaş', medication: 'Amoksisilin', result: '500 mg/gün', time: '10:40' },
  { patient: 'M. Arslan', age: '2 yaş', medication: 'İbuprofen', result: '120 mg', time: '11:30' },
  { patient: 'Z. Çetin', age: '9 yaş', medication: 'Sefiksim', result: '320 mg/gün', time: '13:05' },
];

const ageOptions = [
  '0-3 ay',
  '4-11 ay',
  '1-2 yaş',
  '3-5 yaş',
  '6-9 yaş',
  '10-12 yaş',
  '13+ yaş',
];

const quickPrompts = ['Ateş nasıl düşürülür?', 'Aşı takvimi nedir?', 'Öksürükte ne zaman doktora gidilmeli?'];

const initialMessages = [
  {
    id: 1,
    role: 'ai',
    text: 'Merhaba, ben Pedi-AI Asistan. Çocuk sağlığı ile ilgili sorularınızda size destek olabilirim.',
    time: '14:10',
  },
  {
    id: 2,
    role: 'user',
    text: '2 yaşındaki çocukta ateş için ilk yaklaşım ne olmalı?',
    time: '14:11',
  },
  {
    id: 3,
    role: 'ai',
    text: 'Öncelikle vücut ısısını doğrulayın, sıvı desteğini artırın ve kilo bazlı uygun dozlama yapın. 3 ay altı bebekte ateş varsa acil değerlendirme önerilir.',
    time: '14:12',
  },
];

function DoctorAvatar() {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
        <path d="M17.5 6.5h3m-1.5-1.5v3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function DashboardView({ onNavigate }) {
  return (
    <>
      <header className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-primary-600">Bugün: 26 Ekim 2026</p>
          <h2 className="mt-1 text-3xl font-bold text-gray-900">Klinik Dashboard</h2>
        </div>
        <button className="rounded-xl border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-100">
          Yeni Hasta Kaydı
        </button>
      </header>

      <section className="grid grid-cols-3 gap-6">
        {quickAccessCards.map((card) => (
          <article
            key={card.title}
            className="group rounded-2xl border border-primary-100 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary-200"
          >
            <h3 className="text-xl font-bold text-gray-900">{card.title}</h3>
            <p className="mt-3 text-sm leading-6 text-gray-600">{card.description}</p>
            <button
              onClick={() => onNavigate(card.title)}
              className="mt-6 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-primary-700"
            >
              {card.action}
            </button>
          </article>
        ))}
      </section>

      <section className="mt-8 grid grid-cols-[2fr_1fr] gap-6">
        <article className="rounded-2xl border border-primary-100 bg-white p-6 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">Son Hesaplamalar</h3>
            <span className="rounded-md bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">Bugün 12 işlem</span>
          </div>

          <div className="overflow-hidden rounded-xl border border-gray-100">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-primary-50 text-primary-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Hasta</th>
                  <th className="px-4 py-3 font-semibold">Yaş</th>
                  <th className="px-4 py-3 font-semibold">İlaç</th>
                  <th className="px-4 py-3 font-semibold">Sonuç</th>
                  <th className="px-4 py-3 font-semibold">Saat</th>
                </tr>
              </thead>
              <tbody>
                {recentCalculations.map((row) => (
                  <tr key={`${row.patient}-${row.time}`} className="border-t border-gray-100 hover:bg-primary-50/50">
                    <td className="px-4 py-3 font-medium text-gray-800">{row.patient}</td>
                    <td className="px-4 py-3 text-gray-600">{row.age}</td>
                    <td className="px-4 py-3 text-gray-600">{row.medication}</td>
                    <td className="px-4 py-3 font-semibold text-primary-700">{row.result}</td>
                    <td className="px-4 py-3 text-gray-500">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-2xl border border-primary-100 bg-white p-6 shadow-card">
          <h3 className="text-xl font-bold text-gray-900">Günlük Sağlık İpucu</h3>
          <p className="mt-4 rounded-xl border border-primary-100 bg-primary-50 p-4 text-sm leading-6 text-gray-700">
            Ateş yönetiminde sıvı desteği ve doğru doz aralığı kritik önemdedir. Ebeveynlere, ilacın ölçümünde mutlaka
            ölçekli enjektör kullanmalarını önerin.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-gray-600">
            <li className="rounded-lg bg-gray-50 px-3 py-2">• 3 ay altı ateş durumunda acil değerlendirme planlayın.</li>
            <li className="rounded-lg bg-gray-50 px-3 py-2">• Kusma varsa oral rehidrasyon sıklığını artırın.</li>
            <li className="rounded-lg bg-gray-50 px-3 py-2">• Antibiyotik kullanımında kilo bazlı doğrulamayı tekrarlayın.</li>
          </ul>
        </article>
      </section>
    </>
  );
}

function ChatView() {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');

  const historyItems = useMemo(
    () => [
      'Ateş ve Evde İzlem Rehberi',
      'Aşı Takvimi Hızlı Sorgu',
      'İshalde Sıvı Tedavisi Önerisi',
      'Öksürükte Alarm Bulguları',
      'Doz Güvenliği Kontrolü',
      'Yeni Doğan Beslenme Soruları',
    ],
    []
  );

  const sendMessage = (text) => {
    const content = text.trim();
    if (!content) return;

    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, role: 'user', text: content, time },
      {
        id: prev.length + 2,
        role: 'ai',
        text: 'Bu konu için özet önerim: klinik bulguları yaş ve kilo ile birlikte değerlendirip gerekirse yüz yüze pediatri muayenesi planlayın.',
        time,
      },
    ]);
    setInputValue('');
  };

  return (
    <section className="grid h-[calc(100vh-80px)] grid-cols-[300px_1fr] gap-6">
      <aside className="flex flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-card">
        <div className="border-b border-primary-100 px-5 py-4">
          <h3 className="text-lg font-bold text-gray-900">Sohbet Geçmişi</h3>
          <p className="mt-1 text-xs text-gray-500">Son pediatrik danışmalar</p>
        </div>
        <div className="space-y-2 overflow-y-auto px-3 py-3">
          {historyItems.map((item, index) => (
            <button
              key={item}
              className={`w-full rounded-xl px-4 py-3 text-left text-sm transition ${
                index === 0
                  ? 'border border-primary-200 bg-primary-50 font-semibold text-primary-700'
                  : 'border border-transparent bg-gray-50 text-gray-600 hover:border-primary-100 hover:bg-primary-50/60'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </aside>

      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-card">
        <header className="flex items-center gap-3 border-b border-primary-100 px-6 py-4">
          <DoctorAvatar />
          <div>
            <h2 className="text-xl font-bold text-gray-900">Pedi-AI Asistan</h2>
            <p className="text-xs text-primary-600">Çevrimiçi • Pediatri odaklı destek</p>
          </div>
        </header>

        <div className="border-b border-primary-100 px-6 py-4">
          <p className="mb-3 text-sm font-semibold text-gray-700">Hızlı Soru Başlat:</p>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold text-primary-700 transition hover:bg-primary-100"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-white to-primary-50/30 px-6 py-5">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                  message.role === 'user' ? 'bg-primary-600 text-white' : 'border border-primary-100 bg-white text-gray-700'
                }`}
              >
                <p className="text-sm leading-6">{message.text}</p>
                <p className={`mt-2 text-[11px] ${message.role === 'user' ? 'text-primary-100' : 'text-gray-400'}`}>{message.time}</p>
              </div>
            </div>
          ))}
        </div>

        <footer className="border-t border-primary-100 bg-white px-6 py-4">
          <div className="flex items-center gap-3 rounded-xl border border-primary-200 bg-primary-50/50 p-2">
            <input
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') sendMessage(inputValue);
              }}
              placeholder="Pediatrik sorunu buraya yazın..."
              className="h-11 flex-1 border-none bg-transparent px-3 text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />
            <button
              onClick={() => sendMessage(inputValue)}
              className="h-11 rounded-lg bg-primary-600 px-6 text-sm font-semibold text-white transition hover:bg-primary-700"
            >
              Gönder
            </button>
          </div>
        </footer>
      </article>
    </section>
  );
}

function MedicationDirectoryView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');

  const categories = ['Tümü', 'Ateş Düşürücüler', 'Antibiyotikler', 'Vitaminler'];

  const filteredMedications = useMemo(() => {
    return medicationDirectoryData.filter((medication) => {
      const matchesCategory = selectedCategory === 'Tümü' || medication.category === selectedCategory;
      const term = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !term ||
        medication.name.toLowerCase().includes(term) ||
        medication.activeIngredient.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-gray-900">İlaç Kullanım Kılavuzu</h2>
        <p className="mt-2 text-sm text-gray-600">Etken madde ve kategoriye göre hızlıca ilaç bilgisi bulun.</p>
      </header>

      <div className="rounded-2xl border border-primary-100 bg-white p-4 shadow-card">
        <input
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="İlaç ismi veya etken madde ara..."
          className="h-14 w-full rounded-xl border border-primary-200 bg-primary-50/40 px-4 text-base text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-primary-400"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === category
                ? 'border border-primary-200 bg-primary-600 text-white'
                : 'border border-primary-100 bg-white text-primary-700 hover:bg-primary-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {filteredMedications.length > 0 ? (
          filteredMedications.map((medication) => (
            <article key={medication.id} className="rounded-2xl border border-primary-100 bg-white p-5 shadow-card">
              <p className="mb-2 inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">{medication.category}</p>
              <h3 className="text-lg font-bold text-gray-900">{medication.name}</h3>
              <p className="mt-2 text-sm text-gray-600">
                <span className="font-semibold text-gray-700">Etken Madde:</span> {medication.activeIngredient}
              </p>
              <button className="mt-5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700">
                Detayları Gör
              </button>
            </article>
          ))
        ) : (
          <div className="col-span-3 rounded-2xl border border-dashed border-primary-200 bg-white p-10 text-center text-sm text-gray-500">
            Aramanıza uygun ilaç bulunamadı. Lütfen farklı bir isim veya etken madde deneyin.
          </div>
        )}
      </div>
    </section>
  );
}

function DosageCalculatorView() {
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [selectedMedication, setSelectedMedication] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const medicationOptions = dosageMedicationData.map((item) => item.label);

  const handleCalculate = () => {
    const numericWeight = Number(weight);
    const normalizedMedication = selectedMedication.trim().toLocaleLowerCase('tr-TR');
    const foundMedication = dosageMedicationData.find(
      (item) => item.label.toLocaleLowerCase('tr-TR') === normalizedMedication
    );

    if (!numericWeight || numericWeight <= 0) {
      setError('Lütfen geçerli bir kilo değeri girin.');
      setResult(null);
      return;
    }

    if (!age) {
      setError('Lütfen yaş aralığı seçin.');
      setResult(null);
      return;
    }

    if (!foundMedication) {
      setError('Lütfen listeden geçerli bir ilaç seçin.');
      setResult(null);
      return;
    }

    const rawDose = numericWeight * foundMedication.dosagePerKg;
    const safeDose = Math.min(rawDose, foundMedication.maxDose);
    const roundedDose = Math.round(safeDose * 10) / 10;

    setResult({
      medication: foundMedication.label,
      value: roundedDose,
      unit: foundMedication.unit,
    });
    setError('');
  };

  return (
    <section className="mx-auto max-w-4xl rounded-2xl border border-primary-100 bg-white p-8 shadow-card">
      <header className="mb-7">
        <h2 className="text-3xl font-bold text-gray-900">Doz Hesaplama Aracı</h2>
        <p className="mt-2 text-sm text-gray-600">Çocuk hastalarda kilo ve yaşa göre önerilen dozu hızlıca hesaplayın.</p>
      </header>

      <div className="grid grid-cols-3 gap-4">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-gray-700">Çocuğun Kilosu (kg)</span>
          <input
            type="number"
            min="0"
            step="0.1"
            value={weight}
            onChange={(event) => setWeight(event.target.value)}
            placeholder="Örn: 14.5"
            className="h-12 w-full rounded-xl border border-primary-200 px-3 text-sm text-gray-700 outline-none focus:border-primary-400"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-gray-700">Yaş</span>
          <select
            value={age}
            onChange={(event) => setAge(event.target.value)}
            className="h-12 w-full rounded-xl border border-primary-200 px-3 text-sm text-gray-700 outline-none focus:border-primary-400"
          >
            <option value="">Yaş aralığı seçin</option>
            {ageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-gray-700">İlaç Seçimi</span>
          <input
            list="ilac-listesi"
            value={selectedMedication}
            onChange={(event) => setSelectedMedication(event.target.value)}
            placeholder="İlaç ara veya seç"
            className="h-12 w-full rounded-xl border border-primary-200 px-3 text-sm text-gray-700 outline-none focus:border-primary-400"
          />
          <datalist id="ilac-listesi">
            {medicationOptions.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </label>
      </div>

      <button
        onClick={handleCalculate}
        className="mt-6 rounded-xl bg-primary-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
      >
        Hesapla
      </button>

      {error && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}

      {result && (
        <article className="mt-6 rounded-2xl border border-primary-100 bg-primary-50 p-6 text-center">
          <p className="text-sm font-medium text-primary-700">Önerilen Tek Doz</p>
          <p className="mt-2 text-4xl font-extrabold text-primary-700">
            {result.value} {result.unit}
          </p>
          <p className="mt-2 text-sm text-gray-600">İlaç: {result.medication}</p>
        </article>
      )}

      <div className="mt-6 rounded-xl border-2 border-red-500 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
        Uyarı: Bu hesaplama bilgilendirme amaçlıdır, doktorunuza danışmadan ilaç kullanmayınız.
      </div>
    </section>
  );
}

function App() {
  const [activeNav, setActiveNav] = useState('Panel');

  return (
    <div className="h-screen w-screen overflow-hidden">
      <div className="mx-auto flex h-full max-w-[1680px] bg-white/80 backdrop-blur-sm">
        <aside className="flex w-72 shrink-0 flex-col border-r border-primary-100 bg-gradient-to-b from-primary-700 via-primary-600 to-primary-500 px-8 py-10 text-white">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-white/70">Pediatrik Asistan</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight">Pedi Rehber</h1>
          </div>

          <nav className="mt-12 flex flex-col gap-3">
            {navigationItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                  activeNav === item
                    ? 'bg-white text-primary-700 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20 hover:translate-x-1'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl border border-white/30 bg-white/10 p-4">
            <p className="text-sm font-medium">Günün Hedefi</p>
            <p className="mt-2 text-sm text-white/90">Tüm hesaplamaları 2 adımda tamamlayın.</p>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto px-10 py-10">
          {activeNav === 'Panel' && <DashboardView onNavigate={(next) => setActiveNav(next)} />}
          {activeNav === 'AI Sohbet Botu' && <ChatView />}
          {activeNav === 'İlaç Rehberi' && <MedicationDirectoryView />}
          {activeNav === 'Doz Hesaplayıcı' && <DosageCalculatorView />}
        </main>
      </div>
    </div>
  );
}

export default App;
