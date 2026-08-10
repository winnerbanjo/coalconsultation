'use client';
import {useMemo, useState} from 'react';

const TYPES = {
  virtual: 'Virtual Consultation',
  home: 'Home Call',
  studio: 'Studio Walk-In'
};

export default function ConsultationForm(){
  const [type,setType] = useState('virtual');
  const [duration,setDuration] = useState('60');
  const [payment,setPayment] = useState('now');
  const [date,setDate] = useState('');
  const [time,setTime] = useState('');
  const [status,setStatus] = useState('');

  const price = useMemo(()=>{
    if(duration === '30') return 25000;
    if(duration === '60') return 50000;
    return 0;
  },[duration]);

  async function submit(e){
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    payload.consultationType = type;
    payload.duration = duration;
    payload.paymentPreference = payment;

    setStatus('Submitting…');
    const r = await fetch('/api/consultations',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload)
    });
    const data = await r.json();
    if(payment === 'now' && data.paymentUrl) location.href = data.paymentUrl;
    else setStatus('Booking request received.');
  }

  return (
    <form onSubmit={submit} style={{maxWidth:980,margin:'0 auto',padding:'28px 6vw 70px'}}>
      <div style={{display:'grid',gap:12}}>
        <input name="fullName" placeholder="Full Name" required/>
        <input name="phone" placeholder="Phone Number" required/>
        <input name="email" type="email" placeholder="Email Address" required/>
        <input name="address" placeholder="Residential Address" required/>
      </div>

      <h3>Consultation Type</h3>
      <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        {Object.entries(TYPES).map(([k,v])=>(
          <button key={k} type="button" onClick={()=>{setType(k); if(k!=='virtual'&&duration==='30')setDuration('60')}}>
            {v}
          </button>
        ))}
      </div>

      <h3>Date & Time</h3>
      <input name="date" type="date" value={date} onChange={e=>setDate(e.target.value)} required/>
      <input name="time" type="time" value={time} onChange={e=>setTime(e.target.value)} required/>

      <h3>Project Note</h3>
      <textarea name="message" rows="5"/>

      <h3>Session</h3>
      <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        {type==='virtual' && <button type="button" onClick={()=>setDuration('30')}>30 min — ₦25,000</button>}
        <button type="button" onClick={()=>setDuration('60')}>1 hour — ₦50,000</button>
        <button type="button" onClick={()=>setDuration('extended')}>1 hour+ — Custom quotation</button>
      </div>

      <h3>Payment</h3>
      <button type="button" onClick={()=>setPayment('now')}>Pay Now</button>
      <button type="button" onClick={()=>setPayment('final')}>Pay with Final Order</button>

      <p><strong>Summary:</strong> {TYPES[type]} · {duration==='30'?'30 min':duration==='60'?'1 hour':'1 hour+'} · {price?`₦${price.toLocaleString()}`:'Custom'} · {payment==='now'?'Pay Now':'Final Order'}</p>

      <button type="submit">Confirm Booking</button>
      <p>{status}</p>
    </form>
  );
}
