import styles from './Card.module.css';
import Button from './Button';
function Card({ title, description, badge, rating, img, buttonText='Explore', onButtonClick }) {
  return (
    <div className={styles.card}>
      <div className={styles.imgWrap}>
        {img && <img src={img} alt={title} loading="lazy" className={styles.img} />}
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.footer}>
          {rating && <span className={styles.rating}>{rating}</span>}
          <Button text={buttonText} variant="outline" size="sm" onClick={onButtonClick} />
        </div>
      </div>
    </div>
  );
}
export default Card;
