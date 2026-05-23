import { useEffect } from 'react';
import styles from './Toast.module.css';
function Toast({ message, type='success', onClose, duration=3000 }) {
  useEffect(() => { const t = setTimeout(onClose, duration); return () => clearTimeout(t); }, [onClose, duration]);
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <span className={styles.icon}>{icons[type]}</span>
      <span className={styles.message}>{message}</span>
      <button className={styles.close} onClick={onClose}>✕</button>
    </div>
  );
}
export default Toast;
