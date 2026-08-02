import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import AddPost from "../components/AddPost";
import PostCard from "../components/PostCard";

import {
  fetchPosts,
  selectAllPosts,
} from "../features/posts/postSlice";

import { selectTotalPosts } from "../selectors/postSelector";

function Home() {

  const dispatch = useDispatch();

  const posts = useSelector(selectAllPosts);

  const total = useSelector(selectTotalPosts);

  const status = useSelector(
    (state) => state.posts.status
  );

  useEffect(() => {

    if (status === "idle") {
      dispatch(fetchPosts());
    }

  }, [status, dispatch]);

  return (

    <div>

      <Navbar />

      <div className="container">

        <div className="stats">

          <div className="box">
            <h2>{total}</h2>
            <p>Total Posts</p>
          </div>

          <div className="box">
            <h2>Redux</h2>
            <p>Toolkit</p>
          </div>

          <div className="box">
            <h2>Async</h2>
            <p>Thunk</p>
          </div>

        </div>

        <AddPost />

        <div className="post-grid">

          {posts.map((post) => (

            <PostCard
              key={post.id}
              post={post}
            />

          ))}

        </div>

      </div>

    </div>

  );

}

export default Home;