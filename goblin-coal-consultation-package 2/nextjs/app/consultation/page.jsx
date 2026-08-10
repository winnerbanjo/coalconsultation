import ConsultationForm from '../../components/ConsultationForm';

export const metadata = {
  title: 'Book a Private Consultation — Goblin & Coal',
};

export default function ConsultationPage() {
  return (
    <main>
      <section style={{padding:'72px 6vw 28px'}}>
        <p style={{letterSpacing:'.25em',fontSize:12}}>CONSULTATION</p>
        <h1 style={{fontFamily:'serif',fontSize:'clamp(46px,7vw,88px)',fontWeight:400}}>
          Book a Private Consultation
        </h1>
      </section>
      <ConsultationForm />
    </main>
  );
}
