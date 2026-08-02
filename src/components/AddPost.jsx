import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPost } from "../features/posts/postSlice";

function AddPost() {

  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const submitPost = () => {

    if (!title || !body) return;

    dispatch(
      addPost({
        id: Date.now(),
        title,
        body,
      })
    );

    setTitle("");
    setBody("");
  };

  return (
    <div className="add-post">

      <h2>Add New Post</h2>

      <input
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Post Description"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button onClick={submitPost}>
        Add Post
      </button>

    </div>
  );
}

export default AddPost;