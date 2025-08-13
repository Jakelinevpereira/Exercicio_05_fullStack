import React from 'react';
import '../styles/Error.css'; // Crie este arquivo CSS

function Error({ message }) {
  return (
    <div className="error-container">
      <p>⚠️ {message}</p>
    </div>
  );
}

export default Error;