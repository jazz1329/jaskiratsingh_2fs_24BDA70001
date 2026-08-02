import React, { useCallback, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { FiImage, FiSend, FiRotateCcw } from "react-icons/fi";
import SectionCard from "../components/SectionCard";
import { addPost } from "../features/posts/postSlice";

const categories = ["Technology", "Design", "Marketing", "Business"];

const AddPostPage = React.memo(() => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Technology",
    author: "",
    tags: "",
    status: "Published", image: "",
  });

  const isValid = useMemo(() => form.title.trim() && form.description.trim() && form.author.trim(), [form]);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }, []);

  const resetForm = useCallback(() => setForm({ title: "", description: "", category: "Technology", author: "", tags: "", status: "Published", image: "" }), []);
  const handleSubmit = useCallback((event) => {
    event.preventDefault();
    if (!isValid) return;

    dispatch(
      addPost({
        id: Date.now(),
        title: form.title,
        body: form.description,
        category: form.category,
        author: form.author,
        tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        status: form.status,
      })
    );

    resetForm();
  }, [dispatch, form, isValid, resetForm]);

  return (
    <div className="page-grid"><div className="page-heading"><div><p className="eyebrow">Content editor</p><h1>Create a new post</h1><p>Give your audience something valuable to read.</p></div></div><SectionCard title="Post details" subtitle="Fields marked with an asterisk are required.">
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            <span>Title *</span>
            <input name="title" placeholder="Enter a strong title" value={form.title} onChange={handleChange} />
          </label>
          <label>
            <span>Author *</span>
            <input name="author" placeholder="Author name" value={form.author} onChange={handleChange} />
          </label>
        </div>

        <label>
          <span>Description *</span>
          <textarea name="description" rows="5" placeholder="Write your post summary" value={form.description} onChange={handleChange} />
        </label>

        <div className="form-grid">
          <label>
            <span>Category</span>
            <select name="category" value={form.category} onChange={handleChange}>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Tags</span>
            <input name="tags" placeholder="react, redux, ui" value={form.tags} onChange={handleChange} />
          </label>
        </div>

        <label>
          <span>Status</span>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Scheduled">Scheduled</option>
          </select>
        </label>

        <label className="upload-field">
          <span>Featured image</span>
          <div><FiImage /><input name="image" type="file" accept="image/*" onChange={(event) => setForm((current) => ({ ...current, image: event.target.files?.[0]?.name || "" }))} /><strong>{form.image || "Choose an image"}</strong><small>PNG, JPG, or WEBP up to 5 MB</small></div>
        </label>

        <div className="form-actions">
          <button className="primary-btn" type="submit" disabled={!isValid}>
            <FiSend /> Publish
          </button>
          <button className="ghost-btn" type="button" onClick={resetForm}>
            <FiRotateCcw /> Reset
          </button>
        </div>
      </form>
    </SectionCard></div>
  );
});

export default AddPostPage;
