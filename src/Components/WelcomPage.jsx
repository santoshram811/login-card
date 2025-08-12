import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const WelcomPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  useEffect(() => {
    if (isLoggedIn) {
      axios.get('https://dummyjson.com/products').then((res) => {
        setProducts(res.data.products);
      });
    }
  }, [isLoggedIn]);

  const handleShowClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar" style={{ backgroundColor: 'blue', height: '50px' }}>
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Welcome Page</span>
        </div>
      </nav>

      {!isLoggedIn ? (
        <div className="container mt-5" style={{ maxWidth: '400px' }}>
          <h2 className="text-center">Login</h2>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label>Email</label>
              <input type="text" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
          </form>
        </div>
      ) : (
        <div className="container mt-4">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Id</th>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Image</th>
                <th>Show</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>${item.price}</td>
                  <td>
                    <img src={item.thumbnail} alt={item.title} style={{ width: '50px', height: '50px' }} />
                  </td>
                  <td>
                    <button className="btn btn-info" onClick={() => handleShowClick(item.id)}>
                      Show
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default WelcomPage;
