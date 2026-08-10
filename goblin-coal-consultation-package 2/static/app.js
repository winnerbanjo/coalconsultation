const money = n => n ? `₦${Number(n).toLocaleString('en-NG')}` : 'Custom quotation';
const typeLabels = {virtual:'Virtual Consultation',home:'Home Call',studio:'Studio Walk-In'};
const durationLabels = {'30':'30 Minutes','60':'1 Hour','extended':'Extended Consultation (1 Hour+)'};
const paymentLabels = {now:'Pay Now',final:'Pay with Final Order'};

let state = {type:'virtual',duration:'60',price:50000,payment:'now'};

function refreshSummary(){
  document.getElementById('sumType').textContent = typeLabels[state.type];
  document.getElementById('sumDuration').textContent = durationLabels[state.duration];
  document.getElementById('sumPayment').textContent = paymentLabels[state.payment];
  document.getElementById('sumPrice').textContent = money(state.price);
  document.getElementById('sumDate').textContent = document.getElementById('date').value || 'Not selected';
  document.getElementById('sumTime').textContent = document.getElementById('time').value || 'Not selected';
}

document.querySelectorAll('#typeCards .choice').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('#typeCards .choice').forEach(x=>x.classList.remove('selected'));
  btn.classList.add('selected');
  state.type = btn.dataset.type;
  document.getElementById('consultationType').value = state.type;
  // 30 mins is virtual-only
  if(state.type !== 'virtual' && state.duration === '30'){
    document.querySelector('[data-duration="60"]').click();
  }
  refreshSummary();
}));

document.querySelectorAll('#durationCards .choice').forEach(btn => btn.addEventListener('click', () => {
  if(btn.dataset.duration === '30' && state.type !== 'virtual'){
    alert('30-minute sessions are available for virtual consultations only.');
    return;
  }
  document.querySelectorAll('#durationCards .choice').forEach(x=>x.classList.remove('selected'));
  btn.classList.add('selected');
  state.duration = btn.dataset.duration;
  state.price = Number(btn.dataset.price);
  document.getElementById('duration').value = state.duration;
  refreshSummary();
}));

document.querySelectorAll('#paymentCards .choice').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('#paymentCards .choice').forEach(x=>x.classList.remove('selected'));
  btn.classList.add('selected');
  state.payment = btn.dataset.payment;
  document.getElementById('paymentPreference').value = state.payment;
  refreshSummary();
}));

document.getElementById('date').addEventListener('change',refreshSummary);
document.getElementById('time').addEventListener('change',refreshSummary);

document.getElementById('consultationForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const status = document.getElementById('formStatus');
  const fd = new FormData(e.target);
  const payload = Object.fromEntries(fd.entries());
  payload.price = state.price;
  payload.currency = 'NGN';

  status.textContent = 'Submitting booking request…';

  try{
    // Replace this endpoint with your live backend route.
    const response = await fetch('/api/consultations', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload)
    });

    if(!response.ok) throw new Error('Request failed');
    const data = await response.json();

    if(state.payment === 'now' && data.paymentUrl){
      window.location.href = data.paymentUrl;
      return;
    }
    status.textContent = 'Booking request received. We will confirm your appointment shortly.';
  }catch(err){
    // Development fallback: logs payload without losing the form
    console.log('Consultation payload:', payload);
    status.textContent = 'Developer mode: booking payload created successfully. Connect /api/consultations to activate submissions.';
  }
});

refreshSummary();
