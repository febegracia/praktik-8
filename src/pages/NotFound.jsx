// File: src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="page not-found-page">
      <h1>&#128549; 404 - Page Not Found</h1>
      <p>
        Maaf, halaman yang Anda cari tidak dapat ditemukan.
      </p>
      <Link to="/" className="btn btn-primary">
        Kembali ke Halaman Utama
      </Link>
    </div>
  );
};

export default NotFound;