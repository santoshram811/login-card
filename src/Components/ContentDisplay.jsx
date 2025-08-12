import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ContentDisplay = () => {
  const [res, setRes] = useState([]);

  useEffect(() => {
    axios.get('https://dummyjson.com/products').then((item) => {
      console.log(item.data);
      setRes(item.data.products);
    });
  }, []);

  return (
    <div>
      <div>
        <nav className="navbar" style={{ backgroundColor: 'blue', height: '50px' }}>
          <div className="container-fluid">
            <span className="navbar-brand mb-0 h1">Statc Data </span>
          </div>
        </nav>
      </div>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th>Image</th>
            <th>Show</th>
          </tr>
          description
        </thead>
        <tbody>
          {res.map((i) => {
            return (
              <tr key={i.id}>
                <td>{i.id}</td>
                <td>{i.title}</td>
                <td>{i.category}</td>
                <td>{i.price}</td>

                <td>
                  <img src={i.thumbnail} alt={i.title} style={{ width: '50px', height: '50px' }} />
                </td>
                <td>
                  <button onClick={showclick}>Show</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ContentDisplay;
