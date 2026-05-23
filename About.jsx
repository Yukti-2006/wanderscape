import styles from './About.module.css';
const features = [
  {icon:'🌍',title:'Our Mission',desc:"To connect curious souls with the world's most breathtaking places, one trip at a time."},
  {icon:'🧭',title:'Expert Curation',desc:'Every destination is hand-verified by our team of seasoned travellers and local guides.'},
  {icon:'💛',title:'Community First',desc:'50,000+ happy travellers who trust WanderScape for their dream vacations.'},
  {icon:'🔒',title:'Safe Travel',desc:'Real-time safety updates, 24/7 support, and verified booking partners worldwide.'},
];
const team = [{initials:'AR',name:'Aryan Rao',role:'CEO & Co-founder'},{initials:'PM',name:'Priya Mehta',role:'Head of Curation'},{initials:'SK',name:'Sahil Khan',role:'Lead Developer'},{initials:'NJ',name:'Neha Joshi',role:'Travel Specialist'}];
function About() {
  return (
    <>
      <div className={styles.hero}>
        <h1 className={styles.title}>About <span className={styles.accent}>WanderScape</span></h1>
        <p className={styles.sub}>We are a passionate team of travel lovers dedicated to making every journey unforgettable.</p>
        <div className={styles.featureGrid}>
          {features.map((f) => <div className={styles.featureCard} key={f.title}><div className={styles.featureIcon}>{f.icon}</div><h3 className={styles.featureTitle}>{f.title}</h3><p className={styles.featureDesc}>{f.desc}</p></div>)}
        </div>
      </div>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Meet the <span className={styles.accent}>Team</span></h2>
        <p className={styles.sectionSub}>The explorers behind WanderScape</p>
        <div className={styles.teamGrid}>
          {team.map((m) => <div className={styles.teamCard} key={m.name}><div className={styles.avatar}>{m.initials}</div><h4 className={styles.memberName}>{m.name}</h4><p className={styles.memberRole}>{m.role}</p></div>)}
        </div>
      </section>
    </>
  );
}
export default About;
