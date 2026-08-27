const salonPhone = '905461473303';

const serviceCategories = [
  { id:'all', label:'Tümü' },
  { id:'hair', label:'Saç' },
  { id:'skin', label:'Cilt' },
  { id:'nail', label:'Tırnak' },
  { id:'makeup', label:'Makyaj' }
];

const services = [
  { id:'haircut', category:'hair', title:'Saç Kesim & Fön', desc:'Yüz tipine, saç yapısına ve kullanım kolaylığına göre şekillendirilen premium kesim ve fön hizmeti.', duration:'75 dk', price:'1.350 TL', mood:'Editoryal görünüm' },
  { id:'color', category:'hair', title:'Saç Renklendirme', desc:'Dip boya, komple renk, gölge ve ton eşitleme süreçlerini profesyonel planla yöneten hizmet.', duration:'150 dk', price:'2.950 TL+', mood:'Doğal ve temiz tonlar' },
  { id:'balayage', category:'hair', title:'Balayage & Işıltı', desc:'Doğal geçişli aydınlatmalar ve fotoğraf etkisi yüksek sonuçlar için güçlü teknik uygulama.', duration:'210 dk', price:'4.600 TL+', mood:'Işıltılı sonuç' },
  { id:'repair', category:'hair', title:'Yoğun Saç Bakımı', desc:'Nem, onarım ve parlaklık odaklı bakım protokolü ile saç görünümünü güçlendiren uygulama.', duration:'45 dk', price:'1.050 TL', mood:'Onarım etkisi' },
  { id:'skinbasic', category:'skin', title:'Cilt Bakımı', desc:'Cilt ihtiyaç analizine göre temizleme, dengeleme ve canlandırma odaklı bakım seansı.', duration:'60 dk', price:'1.750 TL', mood:'Taze görünüm' },
  { id:'glow', category:'skin', title:'Işıltı Bakımı', desc:'Özel gün öncesi daha canlı ve parlak bir görünüm sunmayı hedefleyen bakım paketi.', duration:'70 dk', price:'2.050 TL', mood:'Glow etkisi' },
  { id:'nail', category:'nail', title:'Protez Tırnak', desc:'Bakımlı ve estetik el görünümü için modern tekniklerle uygulanan detaylı tırnak hizmeti.', duration:'95 dk', price:'1.650 TL+', mood:'Uzun süreli görünüm' },
  { id:'manicure', category:'nail', title:'Manikür & El Bakımı', desc:'Temiz, bakımlı ve düzenli bir el görünümü için rafine bakım deneyimi.', duration:'50 dk', price:'790 TL', mood:'Temiz ve doğal' },
  { id:'makeup', category:'makeup', title:'Profesyonel Makyaj', desc:'Özel gün, çekim ya da davet için yüz hatlarını öne çıkaran profesyonel görünüm.', duration:'75 dk', price:'2.250 TL', mood:'Kamera dostu sonuç' },
  { id:'bridal', category:'makeup', title:'Gelin Hazırlık', desc:'Saç, makyaj ve prova süreçlerini tek çatı altında planlayan premium düğün günü hizmeti.', duration:'Paket', price:'Özel fiyat', mood:'Özel gün organizasyonu' }
];

const packages = [
  { label:'SIGNATURE', title:'Gelin Hazırlık Paketi', text:'Prova günü planı, düğün günü saç & makyaj ve koordineli akış ile premium hazırlanma deneyimi.', tags:['Prova süreci','Saç + makyaj','Koordineli hazırlık'] },
  { label:'CARE', title:'Aylık Bakım Rutini', text:'Düzenli saç ve cilt bakımını tek plana bağlayan, müşteri sadakatini destekleyen güçlü paket.', tags:['Düzenli bakım','Hatırlatma akışı','Sadakat kurgusu'] },
  { label:'GLOW', title:'Glow Day Seansı', text:'Özel gün öncesi makyaj, saç şekillendirme ve cilt ışıltısı için kombin hazırlanmış seans.', tags:['Özel gün','Hazır görünüm','Hızlı planlama'] },
  { label:'VIP', title:'VIP Appointment', text:'Yoğun takvime sahip müşteriler için öncelikli planlama, hızlı teyit ve kişiselleştirilmiş hizmet.', tags:['Öncelikli rezervasyon','Hızlı iletişim','Özel karşılama'] }
];

const experts = [
  { id:'bahar', name:'Bahar K.', role:'Kurucu & Beauty Director', focus:'Marka deneyimi · Saç tasarım', image:'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200', text:'Salon deneyimini yöneten, saç tasarım ve premium müşteri ilişkisini markanın merkezine taşıyan ana isim.' },
  { id:'selin', name:'Selin A.', role:'Hair Color Specialist', focus:'Balayage · Renklendirme', image:'https://images.pexels.com/photos/712521/pexels-photo-712521.jpeg?auto=compress&cs=tinysrgb&w=1200', text:'Doğal geçişli renk uygulamaları ve ışık oyunlarıyla görünümü daha sofistike hale getiren uzman.' },
  { id:'melis', name:'Melis T.', role:'Skin Care Expert', focus:'Cilt bakımı · Glow protokolleri', image:'https://images.pexels.com/photos/3760852/pexels-photo-3760852.jpeg?auto=compress&cs=tinysrgb&w=1200', text:'Cilt ihtiyacına göre özelleştirilen bakım akışları ve konfor hissi yüksek seanslar planlar.' },
  { id:'naz', name:'Naz C.', role:'Nail Artist', focus:'Protez tırnak · Manikür', image:'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1200', text:'Temiz çizgili, modern ve uzun süreli tırnak uygulamalarında estetik odaklı sonuçlar üretir.' },
  { id:'buse', name:'Buse Y.', role:'Make-up Artist', focus:'Profesyonel makyaj · Bridal', image:'https://images.pexels.com/photos/774095/pexels-photo-774095.jpeg?auto=compress&cs=tinysrgb&w=1200', text:'Özel gün makyajlarında fotoğraf ve ışık uyumunu gözeten dengeli, rafine sonuçlar oluşturur.' },
  { id:'dila', name:'Dila M.', role:'Guest Experience Manager', focus:'Randevu planlama · Teyit akışı', image:'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1200', text:'Randevu akışının düzenli çalışmasını, müşteri teyitlerinin hızla ilerlemesini ve salon karşılama deneyimini yönetir.' }
];

const galleryItems = [
  { tag:'Salon', title:'Şık, aydınlık ve güven veren salon atmosferi.', image:'https://images.pexels.com/photos/7755468/pexels-photo-7755468.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { tag:'Saç', title:'Profesyonel saç tasarım istasyonları.', image:'https://images.pexels.com/photos/3992873/pexels-photo-3992873.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { tag:'Cilt', title:'Konforlu bakım alanı ve rahatlatıcı seans dili.', image:'https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { tag:'Makyaj', title:'Özel gün hazırlıklarında editoryal görünüm etkisi.', image:'https://images.pexels.com/photos/3373726/pexels-photo-3373726.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { tag:'Tırnak', title:'El ve tırnak bakımında temiz ve premium sunum.', image:'https://images.pexels.com/photos/7048150/pexels-photo-7048150.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { tag:'Bakım', title:'Ürün destekli bakım ve uzman uygulama yaklaşımı.', image:'https://images.pexels.com/photos/7755509/pexels-photo-7755509.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { tag:'Detay', title:'İşlem kalitesi ve detay odaklı çalışma düzeni.', image:'https://images.pexels.com/photos/3993321/pexels-photo-3993321.jpeg?auto=compress&cs=tinysrgb&w=1200' },
  { tag:'Ambiyans', title:'Sıcak, ferah ve davetkar mekan kurgusu.', image:'https://images.pexels.com/photos/3993448/pexels-photo-3993448.jpeg?auto=compress&cs=tinysrgb&w=1200' }
];

const testimonials = [
  { quote:'“Randevu saatlerini görmek ve uzman seçebilmek çok profesyonel hissettirdi. Salon deneyimi de gerçekten premium.”', person:'Müşteri Yorumu · Saç Tasarım' },
  { quote:'“Özel gün hazırlığında hem zamanlama hem sonuç açısından çok rahat ettim. Web sitesi akışı da çok pratik.”', person:'Müşteri Yorumu · Bridal Experience' },
  { quote:'“Bakım paketlerinin net sunulması ve WhatsApp teyidi süreci ciddi bir kolaylık sağlıyor.”', person:'Müşteri Yorumu · Cilt Bakımı' }
];

const faqs = [
  { q:'Randevu sonrası onay süreci nasıl ilerliyor?', a:'Online seçtiğiniz saat ve hizmet bilgisi kayıt altına alınır. Ardından WhatsApp üzerinden teyit mesajı hazırlanarak salon ile hızlı iletişim kurulabilir.' },
  { q:'Aynı gün için boş saat görebilir miyim?', a:'Evet. Takvimde uygun olarak görünen slotlar seçilebilir. Demo akışta görünür müsaitlik mantığı canlıya yakın şekilde hazırlanmıştır.' },
  { q:'Uzman seçimi her hizmet için açık mı?', a:'Hayır. Hizmet türüne göre uygun uzmanlar listelenir. Böylece randevu planlama daha doğru ve profesyonel ilerler.' },
  { q:'Beauty Club ne işe yarar?', a:'Sadakat programı; düzenli müşteriye avantaj, öncelikli randevu, paket fırsatı ve kampanya erişimi sağlayan güçlü bir CRM katmanıdır.' }
];

const serviceExpertMap = {
  haircut:['bahar','selin'],
  color:['bahar','selin'],
  balayage:['bahar','selin'],
  repair:['bahar','selin','melis'],
  skinbasic:['melis'],
  glow:['melis','buse'],
  nail:['naz'],
  manicure:['naz'],
  makeup:['buse'],
  bridal:['bahar','buse','dila']
};

const serviceSlots = {
  haircut:['10:00','11:30','13:00','14:30','16:00','17:30','19:00'],
  color:['10:30','13:00','15:30','18:00'],
  balayage:['10:00','14:00','17:30'],
  repair:['10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00'],
  skinbasic:['10:30','12:00','13:30','15:00','16:30','18:00'],
  glow:['11:00','13:00','15:30','17:30'],
  nail:['10:00','11:30','13:00','14:30','16:00','17:30'],
  manicure:['10:30','12:00','13:30','15:00','16:30','18:30'],
  makeup:['11:00','13:00','15:30','18:00'],
  bridal:['10:00','14:30','17:30']
};

const hardBooked = {
  'day0_bahar_haircut':['13:00','17:30'],
  'day0_melis_skinbasic':['12:00'],
  'day1_selin_color':['13:00'],
  'day2_buse_makeup':['15:30'],
  'day3_naz_nail':['14:30'],
  'day4_bahar_balayage':['14:00'],
  'day5_bahar_bridal':['10:00']
};

const state = {
  activeCategory:'all',
  favorites:new Set(),
  selectedService:'haircut',
  selectedExpert:'bahar',
  selectedDay:0,
  selectedSlot:null,
  heroIndex:0,
  testimonialIndex:0
};

const userBookings = JSON.parse(localStorage.getItem('bahar-bookings') || '[]');
const dates = buildDates(7);

const serviceFilters = document.getElementById('serviceFilters');
const serviceGrid = document.getElementById('serviceGrid');
const serviceSelect = document.getElementById('serviceSelect');
const expertSelect = document.getElementById('expertSelect');
const dateStrip = document.getElementById('dateStrip');
const slotGrid = document.getElementById('slotGrid');
const bookingSummary = document.getElementById('bookingSummary');
const bookingSuccess = document.getElementById('bookingSuccess');
const packageGrid = document.getElementById('packageGrid');
const teamGrid = document.getElementById('teamGrid');
const galleryGrid = document.getElementById('galleryGrid');
const testimonialCard = document.getElementById('testimonialCard');
const faqList = document.getElementById('faqList');
const occupancyRate = document.getElementById('occupancyRate');
const peakHour = document.getElementById('peakHour');
const availableCount = document.getElementById('availableCount');

function buildDates(length){
  const weekday = new Intl.DateTimeFormat('tr-TR',{ weekday:'short' });
  const dayMonth = new Intl.DateTimeFormat('tr-TR',{ day:'2-digit', month:'2-digit' });
  return Array.from({ length }, (_, index) => {
    const d = new Date();
    d.setDate(d.getDate() + index);
    return {
      index,
      key:`day${index}`,
      label:weekday.format(d).replace('.','').toUpperCase(),
      sub:dayMonth.format(d),
      full:d.toLocaleDateString('tr-TR',{ weekday:'long', day:'numeric', month:'long' })
    };
  });
}

function bookingKey(day, expert, service){
  return `day${day}_${expert}_${service}`;
}

function init(){
  renderFilters();
  renderServices();
  renderSelectors();
  renderDates();
  renderSlots();
  renderPackages();
  renderTeam();
  renderGallery();
  renderTestimonials();
  renderFaqs();
  bindEvents();
  setupHero();
  setupReveal();
  setupCounters();
  setupProgress();
  setupMenu();
  setupTestimonials();
  setupFaqs();
  setupCompare();
  setupIntro();
}

function renderFilters(){
  serviceFilters.innerHTML = serviceCategories.map(item => `<button type="button" class="filter-chip ${item.id === state.activeCategory ? 'active' : ''}" data-filter="${item.id}">${item.label}</button>`).join('');
}

function renderServices(){
  const filtered = state.activeCategory === 'all' ? services : services.filter(item => item.category === state.activeCategory);
  serviceGrid.innerHTML = filtered.map(item => `
    <article class="service-card reveal visible">
      <div class="service-top">
        <div>
          <small>${serviceCategories.find(cat => cat.id === item.category)?.label || 'HİZMET'}</small>
          <h3>${item.title}</h3>
        </div>
        <button type="button" class="service-fav ${state.favorites.has(item.id) ? 'active' : ''}" data-fav="${item.id}" aria-label="Favori">${state.favorites.has(item.id) ? '♥' : '♡'}</button>
      </div>
      <p>${item.desc}</p>
      <div class="service-meta">
        <span>${item.duration}</span>
        <span>${item.price}</span>
        <span>${item.mood}</span>
      </div>
    </article>
  `).join('');
}

function renderSelectors(){
  serviceSelect.innerHTML = services.map(item => `<option value="${item.id}">${item.title}</option>`).join('');
  serviceSelect.value = state.selectedService;
  syncExperts();
}

function syncExperts(){
  const allowed = serviceExpertMap[state.selectedService] || [];
  if(!allowed.includes(state.selectedExpert)) state.selectedExpert = allowed[0];
  expertSelect.innerHTML = experts.filter(item => allowed.includes(item.id)).map(item => `<option value="${item.id}">${item.name} · ${item.focus}</option>`).join('');
  expertSelect.value = state.selectedExpert;
}

function renderDates(){
  dateStrip.innerHTML = dates.map(item => `
    <button type="button" class="date-chip ${item.index === state.selectedDay ? 'active' : ''}" data-day="${item.index}">
      <strong>${item.label}</strong>
      <small>${item.sub}</small>
    </button>
  `).join('');
}

function getSlots(){
  const base = serviceSlots[state.selectedService] || [];
  const blocked = new Set([...(hardBooked[bookingKey(state.selectedDay, state.selectedExpert, state.selectedService)] || [])]);
  userBookings
    .filter(item => item.dayIndex === state.selectedDay && item.expertId === state.selectedExpert && item.serviceId === state.selectedService)
    .forEach(item => blocked.add(item.time));
  return base.map(time => ({ time, booked: blocked.has(time) }));
}

function renderSlots(){
  const slots = getSlots();
  if(state.selectedSlot && slots.some(slot => slot.time === state.selectedSlot && slot.booked)) state.selectedSlot = null;
  slotGrid.innerHTML = slots.map(slot => `<button type="button" class="slot ${slot.booked ? 'booked' : ''} ${state.selectedSlot === slot.time ? 'selected' : ''}" data-slot="${slot.time}" ${slot.booked ? 'disabled' : ''}>${slot.time}</button>`).join('');
  refreshBookingSummary();
  refreshBookingStats(slots);
}

function refreshBookingStats(slots){
  const total = slots.length || 1;
  const booked = slots.filter(slot => slot.booked).length;
  const available = total - booked;
  occupancyRate.textContent = `%${Math.round((booked / total) * 100)}`;
  availableCount.textContent = String(available);
  peakHour.textContent = slots.find(slot => slot.booked)?.time || slots[0]?.time || '--';
}

function refreshBookingSummary(){
  const service = services.find(item => item.id === state.selectedService);
  const expert = experts.find(item => item.id === state.selectedExpert);
  if(!state.selectedSlot){
    bookingSummary.textContent = `Seçilen hizmet: ${service.title} · Uzman: ${expert.name} · Tarih: ${dates[state.selectedDay].fullLabel}. Uygun bir saat seçtiğinizde özet burada güncellenecek.`;
    return;
  }
  bookingSummary.innerHTML = `<strong>${dates[state.selectedDay].fullLabel}</strong> tarihinde <strong>${state.selectedSlot}</strong> saati için <strong>${service.title}</strong> ve <strong>${expert.name}</strong> seçildi.`;
}

function renderPackages(){
  packageGrid.innerHTML = packages.map(item => `
    <article class="package-card reveal visible">
      <small>${item.label}</small>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
      <div class="package-meta">${item.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
    </article>
  `).join('');
}

function renderTeam(){
  teamGrid.innerHTML = experts.map(item => `
    <article class="team-card reveal visible">
      <img src="${item.image}" alt="${item.name}">
      <div class="team-body">
        <small>${item.role}</small>
        <h3>${item.name}</h3>
        <p>${item.text}</p>
        <div class="team-meta">
          <article><span>Odak</span><strong>${item.focus}</strong></article>
          <article><span>Çalışma</span><strong>Randevu ile</strong></article>
          <article><span>Salon</span><strong>Bahar Beauty</strong></article>
          <article><span>İletişim</span><strong>WhatsApp Destek</strong></article>
        </div>
      </div>
    </article>
  `).join('');
}

function renderGallery(){
  galleryGrid.innerHTML = galleryItems.map(item => `
    <article class="gallery-card reveal visible">
      <img src="${item.image}" alt="${item.title}">
      <div class="gallery-copy">
        <small>${item.tag}</small>
        <strong>${item.title}</strong>
      </div>
    </article>
  `).join('');
}

function renderTestimonials(){
  const item = testimonials[state.testimonialIndex];
  testimonialCard.innerHTML = `<div class="quote">${item.quote}</div><div class="person">${item.person}</div>`;
}

function renderFaqs(){
  faqList.innerHTML = faqs.map((item, index) => `
    <article class="faq-item ${index === 0 ? 'open' : ''}">
      <button type="button" class="faq-trigger" data-faq="${index}"><span>${item.q}</span><span>${index === 0 ? '−' : '+'}</span></button>
      <div class="faq-content"><p>${item.a}</p></div>
    </article>
  `).join('');
}

function bindEvents(){
  serviceFilters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if(!button) return;
    state.activeCategory = button.dataset.filter;
    renderFilters();
    renderServices();
  });

  serviceGrid.addEventListener('click', event => {
    const fav = event.target.closest('[data-fav]');
    if(!fav) return;
    const id = fav.dataset.fav;
    if(state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
    renderServices();
  });

  serviceSelect.addEventListener('change', () => {
    state.selectedService = serviceSelect.value;
    state.selectedSlot = null;
    syncExperts();
    renderSlots();
  });

  expertSelect.addEventListener('change', () => {
    state.selectedExpert = expertSelect.value;
    state.selectedSlot = null;
    renderSlots();
  });

  dateStrip.addEventListener('click', event => {
    const button = event.target.closest('[data-day]');
    if(!button) return;
    state.selectedDay = Number(button.dataset.day);
    state.selectedSlot = null;
    renderDates();
    renderSlots();
  });

  slotGrid.addEventListener('click', event => {
    const button = event.target.closest('[data-slot]');
    if(!button || button.disabled) return;
    state.selectedSlot = button.dataset.slot;
    renderSlots();
  });

  document.getElementById('resetBooking').addEventListener('click', () => {
    state.selectedSlot = null;
    document.getElementById('bookingForm').reset();
    bookingSuccess.hidden = true;
    renderSlots();
  });

  document.getElementById('bookingForm').addEventListener('submit', event => {
    event.preventDefault();
    if(!state.selectedSlot){
      alert('Lütfen önce uygun bir saat seçin.');
      return;
    }
    const formData = Object.fromEntries(new FormData(event.currentTarget).entries());
    const service = services.find(item => item.id === state.selectedService);
    const expert = experts.find(item => item.id === state.selectedExpert);
    const date = dates[state.selectedDay];

    const booking = {
      dayIndex: state.selectedDay,
      expertId: state.selectedExpert,
      serviceId: state.selectedService,
      time: state.selectedSlot,
      name: formData.name,
      phone: formData.phone,
      note: formData.note || ''
    };
    userBookings.push(booking);
    localStorage.setItem('bahar-bookings', JSON.stringify(userBookings));

    bookingSuccess.hidden = false;
    bookingSuccess.innerHTML = `<strong>Demo randevu kaydı oluşturuldu.</strong>${date.fullLabel} · ${state.selectedSlot} · ${service.title} · ${expert.name}<br>WhatsApp mesajı yeni sekmede hazırlanıyor.`;

    const message = [
      'Merhaba Bahar Beauty Company,',
      '',
      'Web sitesi üzerinden randevu talebi bırakıyorum.',
      `Ad Soyad: ${formData.name}`,
      `Telefon: ${formData.phone}`,
      `Hizmet: ${service.title}`,
      `Uzman: ${expert.name}`,
      `Tarih: ${date.fullLabel}`,
      `Saat: ${state.selectedSlot}`,
      `Not: ${formData.note || '-'}`
    ].join('\n');
    window.open(`https://wa.me/${salonPhone}?text=${encodeURIComponent(message)}`, '_blank');

    event.currentTarget.reset();
    state.selectedSlot = null;
    renderSlots();
  });

  document.getElementById('contactForm').addEventListener('submit', event => {
    event.preventDefault();
    const formData = Object.fromEntries(new FormData(event.currentTarget).entries());
    const message = [
      'Merhaba Bahar Beauty Company,',
      '',
      `Ad Soyad: ${formData.name}`,
      `Telefon: ${formData.phone}`,
      `Konu: ${formData.topic}`,
      `Mesaj: ${formData.message || '-'}`
    ].join('\n');
    window.open(`https://wa.me/${salonPhone}?text=${encodeURIComponent(message)}`, '_blank');
  });
}

function setupHero(){
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dotsRoot = document.getElementById('heroDots');
  let timer;

  function go(index, manual = false){
    state.heroIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === state.heroIndex));
    [...dotsRoot.children].forEach((dot, i) => dot.classList.toggle('active', i === state.heroIndex));
    if(manual){
      clearInterval(timer);
      timer = setInterval(() => go(state.heroIndex + 1), 5200);
    }
  }

  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    if(index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => go(index, true));
    dotsRoot.appendChild(dot);
  });

  document.getElementById('heroPrev').addEventListener('click', () => go(state.heroIndex - 1, true));
  document.getElementById('heroNext').addEventListener('click', () => go(state.heroIndex + 1, true));

  timer = setInterval(() => go(state.heroIndex + 1), 5200);
}

function setupReveal(){
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold:.14 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function setupCounters(){
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const isDecimal = String(el.dataset.count).includes('.');
      let current = 0;
      const step = isDecimal ? 0.1 : Math.max(1, Math.ceil(target / 30));
      const tick = setInterval(() => {
        current = isDecimal ? +(current + step).toFixed(1) : current + step;
        if(current >= target){ current = target; clearInterval(tick); }
        el.textContent = isDecimal ? current.toFixed(1) : current;
      }, 36);
      observer.unobserve(el);
    });
  }, { threshold:.4 });
  counters.forEach(item => observer.observe(item));
}

function setupProgress(){
  const progress = document.getElementById('pageProgress');
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  update();
  document.addEventListener('scroll', update, { passive:true });
}

function setupMenu(){
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
  }));
}

function setupTestimonials(){
  const move = offset => {
    state.testimonialIndex = (state.testimonialIndex + offset + testimonials.length) % testimonials.length;
    renderTestimonials();
  };
  document.getElementById('testimonialPrev').addEventListener('click', () => move(-1));
  document.getElementById('testimonialNext').addEventListener('click', () => move(1));
  setInterval(() => move(1), 6200);
}

function setupFaqs(){
  faqList.addEventListener('click', event => {
    const trigger = event.target.closest('[data-faq]');
    if(!trigger) return;
    const index = Number(trigger.dataset.faq);
    [...faqList.children].forEach((item, i) => {
      const open = i === index ? !item.classList.contains('open') : false;
      item.classList.toggle('open', open);
      item.querySelector('.faq-trigger span:last-child').textContent = open ? '−' : '+';
    });
  });
}

function setupCompare(){
  const range = document.getElementById('compareRange');
  const beforeWrap = document.getElementById('compareBeforeWrap');
  const line = document.getElementById('compareLine');
  const update = () => {
    beforeWrap.style.width = `${range.value}%`;
    line.style.left = `${range.value}%`;
  };
  range.addEventListener('input', update);
  update();
}

function setupIntro(){
  setTimeout(() => document.getElementById('introScreen').classList.add('hide'), 1600);
}

init();
