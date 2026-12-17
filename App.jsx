import { useEffect, useMemo, useState } from "react";
import DataForm from "./components/DataForm.jsx";
import { createPost, fetchPosts } from "./services/api.js";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchPosts();
        if (active) setPosts(data);
      } catch (err) {
        if (active) setError(err.message || "Something went wrong.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  async function handleSave(values) {
    setError("");
    setNotice("");
    if (editingPost) {
      setPosts((current) =>
        current.map((post) =>
          post.id === editingPost.id ? { ...post, ...values } : post
        )
      );
      setEditingPost(null);
      setNotice("Record updated in this session.");
      return;
    }

    try {
      setSaving(true);
      const created = await createPost(values);
      setPosts((current) => [{ ...values, id: created.id ?? Date.now() }, ...current]);
      setNotice("Record added successfully.");
    } catch (err) {
      setError(err.message || "Could not add record.");
    } finally {
      setSaving(false);
    }
  }

  function handleDelete(id) {
    setPosts((current) => current.filter((post) => post.id !== id));
    if (editingPost?.id === id) setEditingPost(null);
    setNotice("Record removed from this session.");
    setError("");
  }

  const filteredPosts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return posts;
    return posts.filter((post) =>
      `${post.title} ${post.body}`.toLowerCase().includes(term)
    );
  }, [posts, search]);

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-inner">
          <span className="hero-tag">REACT • API • CRUD</span>
          <h1>Interactive Data Manager</h1>
          <p>Manage records with forms, validation and dynamic API data.</p>
          <div className="hero-stats">
            <div><strong>{posts.length}</strong><span>Total records</span></div>
            <div><strong>{filteredPosts.length}</strong><span>Showing</span></div>
          </div>
        </div>
      </header>

      <main className="content">
        <DataForm
          editingPost={editingPost}
          onSave={handleSave}
          onCancel={() => setEditingPost(null)}
        />

        {saving && <div className="notice">Saving record...</div>}
        {notice && <div className="notice success" role="status">{notice}</div>}
        {error && (
          <div className="notice error-banner" role="alert">
            {error} <button className="text-button" onClick={() => setError("")}>Dismiss</button>
          </div>
        )}

        <section className="records-section">
          <div className="records-heading">
            <div>
              <p className="eyebrow">YOUR WORKSPACE</p>
              <h2>Dynamic records</h2>
            </div>
            <input
              className="search-input"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search records..."
              aria-label="Search records"
            />
          </div>

          {loading ? (
            <div className="panel empty-state">Loading records from API...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="panel empty-state">
              <strong>No records found</strong>
              <p>Try another search term or add a new record.</p>
            </div>
          ) : (
            <div className="record-grid">
              {filteredPosts.map((post) => (
                <article className="panel record-card" key={post.id}>
                  <div className="record-topline">
                    <span className="pill">Record #{post.id}</span>
                    <span className="record-dot" aria-hidden="true" />
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                  <div className="record-actions">
                    <button className="secondary-button" onClick={() => setEditingPost(post)}>
                      Edit
                    </button>
                    <button className="danger-button" onClick={() => handleDelete(post.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <footer>Demo app • React state management and API integration</footer>
      </main>
    </div>
  );
}
