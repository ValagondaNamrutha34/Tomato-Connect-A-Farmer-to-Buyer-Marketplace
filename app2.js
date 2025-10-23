const API = 'http://localhost:3000/api';

// Helper
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Network error');
  return res.json();
}

// Prices
async function loadPrices() {
  const tbody = document.querySelector('#pricesTable tbody');
  try {
    const data = await getJSON(API + '/prices');
    tbody.innerHTML = '';
    data.prices.forEach(p => {
      tbody.innerHTML += `<tr><td>${p.market}</td><td>₹${p.price}</td></tr>`;
    });
    document.getElementById('lastUpdated').textContent = new Date(data.timestamp).toLocaleString();
  } catch {
    tbody.innerHTML = '<tr><td colspan="2">Failed to load prices</td></tr>';
  }
}
document.getElementById('refreshPrices').addEventListener('click', loadPrices);
loadPrices();

// Buyers
async function loadBuyers() {
  const list = document.getElementById('buyersList');
  try {
    const { buyers } = await getJSON(API + '/buyers');
    list.innerHTML = buyers.map(b =>
      `<li>${b.name} — ${b.location} — ${b.quantityNeededKg} kg @ ₹${b.priceOffer} — ${b.contact}</li>`
    ).join('');
  } catch { list.innerHTML = '<li>Error loading buyers</li>'; }
}
loadBuyers();

// Add Buyer
document.getElementById('postBuyerForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  const body = {
    name: f.name.value, location: f.location.value,
    quantityNeededKg: +f.quantityNeededKg.value,
    priceOffer: +f.priceOffer.value, contact: f.contact.value
  };
  await fetch(API + '/buyers', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
  f.reset(); loadBuyers();
});

// Storage
async function loadStorage() {
  const list = document.getElementById('storageList');
  try {
    const { storage } = await getJSON(API + '/storage');
    list.innerHTML = storage.map(s =>
      `<li>${s.name} — ${s.location} — Capacity ${s.capacityKg}kg — ₹${s.rentPerDay}/day — ${s.contact}</li>`
    ).join('');
  } catch { list.innerHTML = '<li>Error loading storage</li>'; }
}
loadStorage();

// Registration
document.getElementById('registerForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  const body = { name:f.name.value, village:f.village.value, phone:f.phone.value, approxAreaHa:f.approxAreaHa.value };
  const r = await fetch(API + '/register', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
  if (r.ok) { f.reset(); document.getElementById('registerStatus').textContent = 'Registered!'; }
});

// Contact
document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  const body = { name:f.name.value, email:f.email.value, message:f.message.value };
  const r = await fetch(API + '/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
  if (r.ok) { f.reset(); document.getElementById('contactStatus').textContent = 'Message sent!'; }
});
