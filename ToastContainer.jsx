import Toast from './Toast';
import styles from './ToastContainer.module.css';
function ToastContainer({ toasts, onRemove }) {
  if (!toasts.length) return null;
  return (
    <div className={styles.container}>
      {toasts.map((t) => <Toast key={t.id} message={t.message} type={t.type} duration={t.duration} onClose={() => onRemove(t.id)} />)}
    </div>
  );
}
export default ToastContainer;
