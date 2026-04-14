import React, { useEffect, useState } from 'react';
import api from '../../api/api';

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    api.get('/blogs').then(res => {
      setBlogs(res.data);
    }).catch(err => console.error(err));
  }, []);

  return (
    <div className="blog">
      <div className="container">
        <div className="blog-container has-scrollbar">

          {blogs.map(blog => (
            <div className="blog-card" key={blog.id}>
              <a href="#">
                <img src={blog.imageUrl.replace('./assets', '')} alt={blog.title} width="300" className="blog-banner" />
              </a>
              <div className="blog-content">
                <a href="#" className="blog-category">{blog.category}</a>
                <a href="#">
                  <h3 className="blog-title">{blog.title}</h3>
                </a>
                <p className="blog-meta">
                  By <cite>{blog.author}</cite> / <time dateTime={blog.publishDate}>{blog.publishDate}</time>
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default BlogSection;
