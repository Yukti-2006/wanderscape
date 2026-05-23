import { memo } from 'react';
import Button from '../components/Button';
import styles from './Services.module.css';
const services = [
  {icon:'🗺',title:'Trip Planning',desc:'Fully customised day-by-day itineraries built around your budget, pace, and passions.',price:'₹999',tag:'MOST POPULAR'},
  {icon:'🏨',title:'Hotel Booking',desc:'Hand-curated stays from budget hostels to luxury resorts — all verified by our team.',price:'₹499',tag:''},
  {icon:'✈️',title:'Flight Search',desc:'Smart fare alerts and multi-city routing to get you there for less.',price:'Free',tag:'FREE'},
  {icon:'🧭',title:'Local Guides',desc:'Connect with certified local guides who show you the side of a city tourists never see.',price:'₹1,499',tag:''},
  {icon:'📸',title:'Travel Photography',desc:'Professional photographers available in 50+ destinations to capture your memories.',price:'₹2,999',tag:'PREMIUM'},
  {icon:'🛡',title:'Travel Insurance',desc:'Comprehensive coverage for cancellations, medical emergencies, and lost luggage.',price:'₹299',tag:''},
];
const stats = [{num:'120+',label:'Destinations'},{num:'50K+',label:'Happy Travellers'},{num:'98%',label:'Satisfaction Rate'},{num:'24/7',label:'Support'}];
const ServiceCard = memo(function ServiceCard({icon,title,desc,price,tag}){
  return (
    <div className={styles.card}>
      {tag && <div className={styles.tag}>{tag}</div>}
      <div className={styles.icon}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
      <div className={styles.cardFooter}>
        <span className={styles.price}>Starting at <strong>{price}</strong></span>
        <Button text="Learn More" variant="outline" size="sm" onClick={()=>{}} />
      </div>
    </div>
  );
});
function Services(){
  return (
    <>
      <div className={styles.hero}>
        <div className={styles.heroTag}>✦ What We Offer</div>
        <h1 className={styles.title}>Our <span className={styles.accent}>Services</span></h1>
        <p className={styles.sub}>Everything you need for the perfect trip — all under one roof.</p>
      </div>
      <div className={styles.statsRow}>{stats.map((s)=><div className={styles.stat} key={s.label}><div className={styles.statNum}>{s.num}</div><div className={styles.statLabel}>{s.label}</div></div>)}</div>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Everything You <span className={styles.accent}>Need</span></h2>
        <p className={styles.sectionSub}>Premium services crafted by travel experts</p>
        <div className={styles.grid}>{services.map((s)=><ServiceCard key={s.title} {...s}/>)}</div>
      </section>
      <div className={styles.cta}>
        <h2 className={styles.ctaTitle}>Ready to Start Your Adventure?</h2>
        <p className={styles.ctaSub}>Join 50,000+ travellers who trust WanderScape</p>
        <Button text="Plan My Trip →" variant="primary" size="lg" onClick={()=>{}} />
      </div>
    </>
  );
}
export default Services;
