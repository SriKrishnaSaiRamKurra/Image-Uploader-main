import React, { useState,useEffect } from "react";
import axios from "axios"
const Feed = () => {

  const [posts, setPost] = useState([
    {
      _id: "1",
     image:"https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
      caption: "Demo Post"
    }
  ]);
    useEffect(()=>{
            axios.get("http://localhost:3000/get-image").then((res)=>{
                setPost(res.data.post)
            })
    },[])
  return (
    <section className="feed-section panel">
      <div className="panel-header">
        <p className="panel-kicker">Community feed</p>
        <h2>Recent uploads</h2>
        <p className="panel-subtitle">Fresh posts appear here as soon as they are published.</p>
      </div>

      {posts.length > 0 ? (
        <div className="post-grid">
          {posts.map((post) => (
            <article key={post._id} className="post-card">
              <img src={post.image} alt={post.caption} />
              <p>{post.caption}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No posts available</h3>
          <p>Your uploaded images will show up here.</p>
        </div>
      )}

    </section>
  );
};

export default Feed;