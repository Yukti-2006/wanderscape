import styles from './Loader.module.css';
function Loader({ message='Loading...' }) {
  return <div className={styles.wrap}><div className={styles.spinner}></div><p className={styles.msg}>{message}</p></div>;
}
export default Loader;
