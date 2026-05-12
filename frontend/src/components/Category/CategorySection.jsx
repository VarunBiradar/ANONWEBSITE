import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/api';

const CategorySection = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/categories').then(res => {
      setCategories(res.data);
    }).catch(err => console.error(err));
  }, []);

  return (
    <div className="category">
      <div className="container">
        <div className="category-item-container has-scrollbar">
          {categories.map((cat) => (
            <div className="category-item" key={cat.id}>
              <div className="category-img-box">
                <img src={cat.iconUrl.replace('./assets', '')} alt={cat.name} width="30" />
              </div>

              <div className="category-content-box">
                <div className="category-content-flex">
                  <h3 className="category-item-title">
                    <Link to={`/category/${cat.name}`} style={{ color: 'inherit', textDecoration: 'none' }}>{cat.name}</Link>
                  </h3>
                  <p className="category-item-amount">({cat.itemCount})</p>
                </div>
                <Link to={`/category/${cat.name}`} className="category-btn">Show all</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
