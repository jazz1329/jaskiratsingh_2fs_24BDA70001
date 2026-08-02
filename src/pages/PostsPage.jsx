import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FiEdit2, FiEye, FiFileText, FiPlus, FiTrash2 } from "react-icons/fi";
import { deletePost, fetchPosts, selectAllPosts, updatePost } from "../features/posts/postSlice";
import SearchBar from "../components/SearchBar";
import SectionCard from "../components/SectionCard";

const PER_PAGE = 6;
const PostsPage = React.memo(() => {
  const dispatch = useDispatch(); const posts = useSelector(selectAllPosts); const status = useSelector((s) => s.posts.status);
  const [query, setQuery] = useState(""); const [filter, setFilter] = useState("All"); const [page, setPage] = useState(1);
  useEffect(() => { if (status === "idle") dispatch(fetchPosts()); }, [dispatch, status]);
  const normalized = useMemo(() => posts.map((post) => ({...post, author: post.author || `Editor ${post.userId || "Team"}`, category: post.category || ["Technology", "Design", "Marketing"][post.id % 3], status: post.status || (post.id % 4 === 0 ? "Draft" : "Published")})), [posts]);
  const filtered = useMemo(() => normalized.filter((post) => (filter === "All" || post.status === filter) && `${post.title} ${post.author} ${post.category}`.toLowerCase().includes(query.toLowerCase())), [normalized, filter, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE)); const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const remove = useCallback((id) => dispatch(deletePost(id)), [dispatch]);
  const toggleStatus = useCallback((post) => dispatch(updatePost({id: post.id, changes: {status: post.status === "Published" ? "Draft" : "Published"}})), [dispatch]);
  useEffect(() => setPage(1), [query, filter]);
  return <div className="page-grid"><div className="page-heading"><div><p className="eyebrow">Content library</p><h1>Posts management</h1><p>Review, publish, and organize every piece of content.</p></div><Link to="/add-post" className="primary-btn"><FiPlus /> Add new post</Link></div>
    <SectionCard title="All posts" subtitle={`${filtered.length} posts found`}><div className="table-toolbar"><SearchBar value={query} onChange={setQuery} placeholder="Search posts, author, category..."/><select aria-label="Filter post status" value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option><option>Published</option><option>Draft</option><option>Scheduled</option></select></div>
      <div className="table-wrap"><table className="data-table"><thead><tr><th>Post</th><th>Author</th><th>Category</th><th>Status</th><th>Updated</th><th aria-label="Actions" /></tr></thead><tbody>{status === "loading" ? <tr><td colSpan="6" className="empty-state">Loading posts…</td></tr> : visible.map((post) => <tr key={post.id}><td><div className="post-title"><span><FiFileText /></span><div><strong>{post.title}</strong><small>{(post.body || "No description provided").slice(0, 52)}…</small></div></div></td><td><span className="author-avatar">{post.author.slice(0, 1)}</span>{post.author}</td><td><span className="category-badge">{post.category}</span></td><td><button onClick={() => toggleStatus(post)} className={`status-badge ${post.status.toLowerCase()}`}>{post.status}</button></td><td>Aug {String((post.id % 28) + 1).padStart(2, "0")}, 2026</td><td><div className="row-actions"><button title="View"><FiEye /></button><button title="Edit" onClick={() => toggleStatus(post)}><FiEdit2 /></button><button title="Delete" className="danger" onClick={() => remove(post.id)}><FiTrash2 /></button></div></td></tr>)}{!visible.length && <tr><td colSpan="6" className="empty-state">No posts match your search.</td></tr>}</tbody></table></div>
      <div className="pagination"><span>Showing {visible.length ? (page - 1) * PER_PAGE + 1 : 0}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}</span><div><button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Previous</button><span>{page} / {pages}</span><button disabled={page === pages} onClick={() => setPage((p) => p + 1)}>Next</button></div></div>
    </SectionCard></div>;
});
export default PostsPage;
