import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import styles from './DetailPage.module.css';

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user, loading, error, refetch } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const { data: posts } = useFetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);

  if (loading) return <Loader message="Fetching user details..." />;
  if (error)   return <ErrorMessage message={error} onRetry={refetch} />;
  if (!user)   return null;

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={()=>navigate(-1)}>← Back</button>
      <div className={styles.hero}>
        <div className={styles.avatar}>{user.name.split(' ').map((n)=>n[0]).slice(0,2).join('')}</div>
        <div><h1 className={styles.name}>{user.name}</h1><div className={styles.username}>@{user.username}</div></div>
      </div>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>📬 Contact</h3>
          <div className={styles.row}><span>Email</span><strong>{user.email}</strong></div>
          <div className={styles.row}><span>Phone</span><strong>{user.phone}</strong></div>
          <div className={styles.row}><span>Website</span><a href={`https://${user.website}`} target="_blank" rel="noreferrer" className={styles.link}>{user.website}</a></div>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>📍 Address</h3>
          <div className={styles.row}><span>Street</span><strong>{user.address.street}, {user.address.suite}</strong></div>
          <div className={styles.row}><span>City</span><strong>{user.address.city}</strong></div>
          <div className={styles.row}><span>Zipcode</span><strong>{user.address.zipcode}</strong></div>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🏢 Company</h3>
          <div className={styles.row}><span>Name</span><strong>{user.company.name}</strong></div>
          <div className={styles.row}><span>Catchphrase</span><em className={styles.muted}>"{user.company.catchPhrase}"</em></div>
        </div>
      </div>
      {posts && posts.length > 0 && (
        <div className={styles.postsSection}>
          <h3 className={styles.postsTitle}>Posts by {user.name.split(' ')[0]}</h3>
          <div className={styles.postsList}>
            {posts.slice(0,5).map((post)=>(
              <div key={post.id} className={styles.postItem} onClick={()=>navigate(`/post/${post.id}`)}>
                <div className={styles.postTitle}>{post.title}</div>
                <div className={styles.postBody}>{post.body.slice(0,80)}...</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
export default UserDetail;
