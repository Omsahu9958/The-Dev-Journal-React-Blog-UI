import { useState, useMemo } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import PostCard from './components/PostCard';
import Modal from './components/Modal';
import postsData from './data/posts.json';
import './App.css';

function App() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [sort, setSort] = useState('newest');
  const [likedPosts, setLikedPosts] = useState({});
  const [openPost, setOpenPost] = useState(null);

  const filteredPosts = useMemo(() => {
    let posts = [...postsData];

    if (activeTag !== 'All') {
      posts = posts.filter((p) => p.tag === activeTag);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tag.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q)
      );
    }

    if (sort === 'popular') {
      posts.sort((a, b) => (b.likes + (likedPosts[b.id] ? 1 : 0)) - (a.likes + (likedPosts[a.id] ? 1 : 0)));
    } else if (sort === 'newest') {
      posts.sort((a, b) => b.id - a.id);
    } else if (sort === 'oldest') {
      posts.sort((a, b) => a.id - b.id);
    }

    return posts;
  }, [search, activeTag, sort, likedPosts]);

  const handleLike = (id) => {
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isFeatured = (index) =>
    index === 0 && !search.trim() && activeTag === 'All' && sort === 'newest';

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar
            activeTag={activeTag}
            onTagChange={setActiveTag}
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        <div className="results-bar">
          <span>
            {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
            {activeTag !== 'All' ? ` in ${activeTag}` : ''}
            {search.trim() ? ` matching "${search}"` : ''}
          </span>
          <span>{postsData.length} total</span>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h2 className="empty-title">No posts found</h2>
            <p className="empty-sub">Try a different search term or clear the filters.</p>
          </div>
        ) : (
          <div className="posts-grid">
            {filteredPosts.map((post, index) => (
              <PostCard
                key={post.id}
                post={post}
                liked={!!likedPosts[post.id]}
                onLike={() => handleLike(post.id)}
                onClick={() => setOpenPost(post)}
                featured={isFeatured(index)}
              />
            ))}
          </div>
        )}
      </main>

      {openPost && (
        <Modal post={openPost} onClose={() => setOpenPost(null)} />
      )}
    </div>
  );
}

export default App;
