import './PostCard.css';

function PostCard({ post, liked, onLike, onClick, featured }) {
  return (
    <article
      className={`post-card ${featured ? 'featured' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      <div className="card-content">
        <div className="card-top">
          <span
            className="card-tag"
            style={{ background: post.color, color: post.textColor }}
          >
            {post.tag}
          </span>
          <span className="card-readtime">{post.readTime} read</span>
        </div>

        <h2 className="card-title">{post.title}</h2>
        <p className="card-excerpt">{post.excerpt}</p>
      </div>

      <div className="card-footer">
        <div
          className="avatar"
          style={{ background: post.avatarBg, color: post.avatarText }}
        >
          {post.initials}
        </div>
        <span className="card-author">{post.author}</span>
        <span className="card-date">{post.date}</span>
        <div className="card-likes">
          <button
            className={`like-btn ${liked ? 'liked' : ''}`}
            onClick={(e) => { e.stopPropagation(); onLike(); }}
            aria-label={liked ? 'Unlike post' : 'Like post'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
              fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <span>{post.likes + (liked ? 1 : 0)}</span>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
