import { useState, useEffect, useRef, useMemo, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Card from '../components/Card';
import Button from '../components/Button';
import styles from './ApiExplorer.module.css';

const TABS = [
  { key:'posts', label:'📝 Posts', url:'https://jsonplaceholder.typicode.com/posts' },
  { key:'users', label:'👤 Users', url:'https://jsonplaceholder.typicode.com/users' },
];
const PAGE_SIZE = 5;

const UserCard = memo(function UserCard({ user, onClick }) {
  return (
    <div className={styles.userCard} onClick={onClick} role="button" tabIndex={0} onKeyDown={(e)=>e.key==='Enter'&&onClick()}>
      <div className={styles.userAvatar}>{user.name.split(' ').map((n)=>n[0]).slice(0,2).join('')}</div>
      <div className={styles.userInfo}>
        <div className={styles.userName}>{user.name}</div>
        <div className={styles.userMeta}>@{user.username}</div>
        <div className={styles.userDetail}><span>📧</span>{user.email}</div>
        <div className={styles.userDetail}><span>🏢</span>{user.company.name}</div>
        <div className={styles.userDetail}><span>📍</span>{user.address.city}</div>
        <div className={styles.viewBtn}>View Details →</div>
      </div>
    </div>
  );
});

function ApiExplorer() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('posts');
  const [search, setSearch]       = useState('');
  const [page, setPage]           = useState(1);
  const searchRef = useRef(null);
  const currentTab = TABS.find((t)=>t.key===activeTab);
  const { data, loading, error, refetch } = useFetch(currentTab.url);

  useEffect(() => { setSearch(''); setPage(1); searchRef.current?.focus(); }, [activeTab]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = search.toLowerCase().trim();
    if (!q) return data;
    return data.filter((item) => {
      if (activeTab === 'posts') return item.title.toLowerCase().includes(q) || item.body.toLowerCase().includes(q);
      return item.name.toLowerCase().includes(q) || item.email.toLowerCase().includes(q) || item.username?.toLowerCase().includes(q) || item.company?.name?.toLowerCase().includes(q);
    });
  }, [data, search, activeTab]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>API <span className={styles.accent}>Explorer</span></h1>
        <p className={styles.sub}>Live data via <code>useFetch</code> · filtered with <code>useMemo</code> · search focused via <code>useRef</code></p>
      </div>
      <div className={styles.tabRow}>
        {TABS.map((t)=>(
          <button key={t.key} className={`${styles.tabBtn} ${activeTab===t.key?styles.tabActive:''}`} onClick={()=>setActiveTab(t.key)}>{t.label}</button>
        ))}
      </div>
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>🔍</span>
        <input ref={searchRef} className={styles.searchInput} type="text" placeholder={`Search ${activeTab} by name, email, title...`} value={search} onChange={(e)=>{setSearch(e.target.value);setPage(1);}} />
        {search && <button className={styles.clearBtn} onClick={()=>setSearch('')}>✕</button>}
      </div>
      {!loading && !error && data && (
        <div className={styles.metaBar}>
          <span>Showing <strong>{paginated.length}</strong> of <strong>{filtered.length}</strong> {activeTab}{search && ` matching "${search}"`}</span>
          <span className={styles.metaUrl}>{currentTab.url}</span>
        </div>
      )}
      {loading && <Loader message={`Fetching ${activeTab}...`} />}
      {error   && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && filtered.length===0 && data && (
        <div className={styles.noResults}><div>🔍</div><p>No {activeTab} match "<strong>{search}</strong>"</p><Button text="Clear Search" variant="outline" size="sm" onClick={()=>setSearch('')} /></div>
      )}
      {!loading && !error && activeTab==='posts' && paginated.length>0 && (
        <div className={styles.grid}>
          {paginated.map((post)=>(
            <Card key={post.id} title={`#${post.id} — ${post.title.charAt(0).toUpperCase()+post.title.slice(1)}`} description={post.body} badge={`User ${post.userId}`} buttonText="Read Post" onButtonClick={()=>navigate(`/post/${post.id}`)} />
          ))}
        </div>
      )}
      {!loading && !error && activeTab==='users' && paginated.length>0 && (
        <div className={styles.usersGrid}>
          {paginated.map((user)=><UserCard key={user.id} user={user} onClick={()=>navigate(`/user/${user.id}`)} />)}
        </div>
      )}
      {!loading && !error && totalPages>1 && (
        <div className={styles.pagination}>
          <Button text="← Prev" variant="outline" size="sm" disabled={page===1} onClick={()=>setPage((p)=>p-1)} />
          <span className={styles.pageInfo}>Page <strong>{page}</strong> of <strong>{totalPages}</strong></span>
          <Button text="Next →" variant="outline" size="sm" disabled={page===totalPages} onClick={()=>setPage((p)=>p+1)} />
        </div>
      )}
    </div>
  );
}
export default ApiExplorer;
