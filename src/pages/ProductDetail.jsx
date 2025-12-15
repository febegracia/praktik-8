// File: src/pages/ProductDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetail = () => {
  // Mengambil parameter ID dari URL
  const { id } = useParams();

  // Data dummy produk yang sama (Anda harus memindahkannya ke tempat yang lebih baik nanti)
  const products = [
    { id: 1, name: 'Laptop', price: 12000000, category: 'Electronics' },
    { id: 2, name: 'Smartphone', price: 5000000, category: 'Electronics' },
    { id: 3, name: 'Headphones', price: 800000, category: 'Electronics' },
    { id: 4, name: 'Book', price: 150000, category: 'Education' },
    { id: 5, name: 'Desk Lamp', price: 300000, category: 'Home' },
  ];

  // Cari produk berdasarkan ID dari URL
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="page product-detail-page">
        <h1>Product Not Found</h1>
        <p>Produk dengan ID: {id} tidak ditemukan.</p>
        <Link to="/products" className="btn btn-primary">
          Kembali ke Daftar Produk
        </Link>
      </div>
    );
  }

  return (
    <div className="page product-detail-page">
      <h1>&#128717;&#65039; Detail Produk</h1>
      <div className="detail-content">
        <h2>{product.name}</h2>
        <p className="price-detail">
          **Harga:** Rp {product.price.toLocaleString('id-ID')}
        </p>
        <p className="category-detail">
          **Kategori:** {product.category}
        </p>
        <p>Ini adalah detail lengkap untuk {product.name}.</p>
        <Link to="/products" className="btn btn-secondary">
          &larr; Kembali ke Daftar Produk
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;