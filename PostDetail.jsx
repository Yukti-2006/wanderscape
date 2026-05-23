import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import styles from './DetailPage.module.css';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: post, loading, error, refetch } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const { data: comments } = useFetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`);
  const { data: user } = useFetch(post ? `https://jsonplaceholder.typicode.com/users/${post.userId}` : null);

  if (loading) return <Loader message="Fetching post details..." />;
  if (error)   return <ErrorMessage message={error} onRetry={refetch} />;
  if (!post)   return null;

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={()=>navigate(-1)}>← Back</button>
      <div className={styles.postHero}>
        <div className={styles.badge}>Post #{post.id}</div>
        <h1 className={styles.postHeading}>{post.title.charAt(0).toUpperCase()+post.title.slice(1)}</h1>
        {user && (
          <div className={styles.authorRow} onClick={()=>navigate(`/user/${user.id}`)} style={{cursor:'pointer'}}>
            <div className={styles.authorAvatar}>{user.name.split(' ').map((n)=>n[0]).slice(0,2).join('')}</div>
            <div><div className={styles.authorName}>{user.name}</div><div className={styles.authorEmail}>{user.email}</div></div>
          </div>
        )}
        <p className={styles.postBodyText}>{post.body}</p>
      </div>
      {comments && (
        <div className={styles.commentsSection}>
          <h3 className={styles.commentsTitle}>💬 Comments ({comments.length})</h3>
          <div className={styles.commentsList}>
            {comments.map((c)=>(
              <div key={c.id} className={styles.comment}>
                <div className={styles.commentHead}><strong className={styles.commentName}>{c.name}</strong><span className={styles.commentEmail}>{c.email}</span></div>
                <p className={styles.commentBody}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
export default PostDetail;
