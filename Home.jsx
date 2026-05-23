import Card from '../components/Card';
import Button from '../components/Button';
import destinations from '../data/destinations';
import styles from './Home.module.css';
function Home() {
  return (
    <>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroTag}>✦ Your World Awaits</div>
          <h1 className={styles.heroTitle}>Discover <span className={styles.accent}>Extraordinary</span><br/>Destinations</h1>
          <p className={styles.heroText}>Curated travel experiences tailored to your wanderlust. From tropical beaches to snow-capped peaks.</p>
          <Button text="Start Exploring" variant="primary" size="lg" onClick={() => document.getElementById('cards').scrollIntoView({behavior:'smooth'})} />
        </div>
        <div className={styles.heroStats}>
          {[{num:'120+',label:'Destinations'},{num:'50K+',label:'Travellers'},{num:'4.9★',label:'Rating'}].map((s) => (
            <div className={styles.stat} key={s.label}><div className={styles.statNum}>{s.num}</div><div className={styles.statLabel}>{s.label}</div></div>
          ))}
        </div>
      </div>
      <section className={styles.section} id="cards">
        <h2 className={styles.sectionTitle}>Popular <span className={styles.accent}>Destinations</span></h2>
        <p className={styles.sectionSub}>Handpicked places loved by thousands of wanderers</p>
        <div className={styles.cardsGrid}>
          {destinations.map((d) => <Card key={d.id} {...d} onButtonClick={() => alert(`Opening ${d.title}...`)} />)}
        </div>
      </section>
    </>
  );
}
export default Home;
