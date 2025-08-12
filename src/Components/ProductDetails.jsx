import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div>Loading product details...</div>;
  }

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div>
      <nav className="navbar" style={{ backgroundColor: 'blue', height: '50px' }}>
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Product Details</span>
          <button
            onClick={() => navigate(-1)}
            style={{
              float: 'right',
              padding: '5px 10px',
              backgroundColor: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Back to List
          </button>
        </div>
      </nav>

      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <h2>{product.title}</h2>
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              width: '300px',
              height: '300px',
              objectFit: 'contain',
              border: '1px solid #ddd',
              borderRadius: '8px'
            }}
          />
          <div>
            <p>
              <strong>Description:</strong> {product.description}
            </p>
            <p>
              <strong>Price:</strong> ${product.price}
            </p>
            <p>
              <strong>Discount:</strong> {product.discountPercentage}%
            </p>
            <p>
              <strong>Rating:</strong> {product.rating}/5
            </p>
            <p>
              <strong>Brand:</strong> {product.brand}
            </p>
            <p>
              <strong>Category:</strong> {product.category}
            </p>
            <p>
              <strong>Stock:</strong> {product.stock} available
            </p>
          </div>
        </div>

        <h3>Product Gallery</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: '10px',
            marginTop: '20px'
          }}
        >
          {product.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${product.title} ${index + 1}`}
              style={{
                width: '100%',
                height: '150px',
                objectFit: 'cover',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
