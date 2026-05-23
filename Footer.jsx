import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
const links = [{ to:'/', label:'Home' },{ to:'/about', label:'About' },{ to:'/services', label:'Services' },{ to:'/api-explorer', label:'API Explorer' },{ to:'/contact', label:'Contact' }];
function Footer() {
  return (
    <footer className={styles.footer}>
      <div><div className={styles.brand}>✈ WanderScape</div><p className={styles.copy}>Your world, explored beautifully.</p></div>
      <p className={styles.copy}>© 2026 WanderScape. All rights reserved.</p>
      <div className={styles.links}>{links.map((l) => <Link key={l.to} to={l.to} className={styles.link}>{l.label}</Link>)}</div>
    </footer>
  );
}
export default Footer;
