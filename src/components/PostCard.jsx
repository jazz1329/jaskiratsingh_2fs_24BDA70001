import React from "react";

const PostCard = React.memo(({ post }) => {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 5px 15px rgba(0,0,0,.1)",
      }}
    >
      <h3>{post.title}</h3>

      <p>{post.body}</p>
    </div>
  );
});

export default PostCard;