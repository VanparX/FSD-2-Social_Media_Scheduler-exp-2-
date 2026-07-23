import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addPost,
  changePostStatus,
  deletePost,
} from './features/posts/postsSlice'
import { setActivePlatform } from './features/platforms/platformsSlice'

function formatDate(dateString) {
  if (!dateString) return 'Not scheduled'

  return new Date(`${dateString}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function isWithinNextSevenDays(dateString) {
  if (!dateString) return false

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const nextSevenDays = new Date(today)
  nextSevenDays.setDate(today.getDate() + 7)

  const scheduledDate = new Date(`${dateString}T00:00:00`)

  return scheduledDate >= today && scheduledDate <= nextSevenDays
}

function App() {
  const dispatch = useDispatch()

  const posts = useSelector((state) => state.posts)
  const platforms = useSelector((state) => state.platforms)

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [scheduledDate, setScheduledDate] = useState('')

  const activePlatform = platforms.activePlatform

  const allPosts = posts.allIds.map((id) => posts.byId[id])

  const visiblePosts = allPosts.filter(
    (post) => post.platform === activePlatform,
  )

  const upcomingPosts = allPosts
    .filter(
      (post) =>
        post.status === 'Scheduled' &&
        isWithinNextSevenDays(post.scheduledDate),
    )
    .sort(
      (firstPost, secondPost) =>
        new Date(firstPost.scheduledDate) - new Date(secondPost.scheduledDate),
    )

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim() || !content.trim()) return

    dispatch(
      addPost({
        title,
        content,
        platform: activePlatform,
        scheduledDate,
      }),
    )

    setTitle('')
    setContent('')
    setScheduledDate('')
  }

  function handleStatusChange(post, status) {
    dispatch(
      changePostStatus({
        id: post.id,
        status,
      }),
    )
  }

  return (
    <main className="app">
      <header>
        <p className="label">EXPERIMENT 02 · REDUX TOOLKIT</p>
        <h1>Social Media Scheduler</h1>
        <p>Manage posts, platforms, and schedules from one Redux store.</p>
      </header>

      <section className="platforms">
        <h2>Platforms</h2>

        <div className="platform-list">
          {platforms.allIds.map((id) => {
            const platform = platforms.byId[id]
            const postCount = allPosts.filter(
              (post) => post.platform === platform.id,
            ).length

            return (
              <button
                key={platform.id}
                className={activePlatform === platform.id ? 'active' : ''}
                onClick={() => dispatch(setActivePlatform(platform.id))}
                style={{ borderColor: platform.color }}
              >
                <span>{platform.name}</span>
                <small>
                  {platform.domain} · {postCount} posts
                </small>
              </button>
            )
          })}
        </div>
      </section>

      <section className="create-post">
        <h2>Create a post</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Post title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <textarea
            placeholder="Write your post content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />

          <label className="date-label">
            Schedule date <span>(optional)</span>
            <input
              type="date"
              value={scheduledDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(event) => setScheduledDate(event.target.value)}
            />
          </label>

          <button type="submit">
            {scheduledDate ? 'Schedule Post' : 'Add Draft'}
          </button>
        </form>
      </section>

      <section className="posts">
        <div className="section-heading">
          <div>
            <h2>{platforms.byId[activePlatform].name} Posts</h2>
            <p className="domain">
              {platforms.byId[activePlatform].domain}
            </p>
          </div>

          <span>{visiblePosts.length} posts</span>
        </div>

        {visiblePosts.length === 0 ? (
          <p className="empty">No posts for this platform yet.</p>
        ) : (
          <div className="post-list">
            {visiblePosts.map((post) => (
              <article className="post-card" key={post.id}>
                <div className="post-card-top">
                  <span className={`status ${post.status.toLowerCase()}`}>
                    {post.status}
                  </span>

                  <span className="post-domain">
                    {platforms.byId[post.platform].domain}
                  </span>
                </div>

                <h3>{post.title}</h3>
                <p>{post.content}</p>

                <div className="post-details">
                  <small>Created: {post.createdAt}</small>
                  <small>Scheduled: {formatDate(post.scheduledDate)}</small>
                </div>

                <div className="post-actions">
                  <select
                    value={post.status}
                    onChange={(event) =>
                      handleStatusChange(post, event.target.value)
                    }
                  >
                    <option value="Draft">Draft</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Published">Published</option>
                  </select>

                  <button onClick={() => dispatch(deletePost(post.id))}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="upcoming-posts">
        <div className="section-heading">
          <div>
            <h2>Upcoming Posts</h2>
            <p className="domain">Scheduled for the next 7 days</p>
          </div>

          <span>{upcomingPosts.length} scheduled</span>
        </div>

        {upcomingPosts.length === 0 ? (
          <p className="empty">No posts are scheduled for the next 7 days.</p>
        ) : (
          <div className="upcoming-list">
            {upcomingPosts.map((post) => {
              const platform = platforms.byId[post.platform]

              return (
                <article className="upcoming-card" key={post.id}>
                  <div
                    className="platform-dot"
                    style={{ backgroundColor: platform.color }}
                  />

                  <div>
                    <h3>{post.title}</h3>
                    <p>
                      {platform.name} · {platform.domain}
                    </p>
                  </div>

                  <strong>{formatDate(post.scheduledDate)}</strong>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}

export default App