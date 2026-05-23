import styles from './Button.module.css';
function Button({ text, onClick, variant='primary', size='md', disabled=false, fullWidth=false }) {
  const cls = [styles.btn, styles[`btn_${variant}`], styles[`btn_${size}`], fullWidth?styles.btn_full:'', disabled?styles.btn_disabled:''].filter(Boolean).join(' ');
  return <button className={cls} onClick={onClick} disabled={disabled} type="button">{text}</button>;
}
export default Button;
