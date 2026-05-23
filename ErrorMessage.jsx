import styles from './ErrorMessage.module.css';
import Button from './Button';
function ErrorMessage({ message='Something went wrong.', onRetry }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.icon}>⚠️</div>
      <p className={styles.msg}>{message}</p>
      {onRetry && <Button text="Try Again" variant="outline" size="sm" onClick={onRetry} />}
    </div>
  );
}
export default ErrorMessage;
