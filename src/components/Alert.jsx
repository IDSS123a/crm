
import React from 'react';

function Alert({ type, message }) {
  if (!message) {
    return null;
  }

  const baseClasses = 'p-4 mb-4 text-sm rounded-lg';
  const typeClasses = {
    error: 'bg-red-100 text-red-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    info: 'bg-blue-100 text-blue-700',
  };

  const alertClasses = `${baseClasses} ${typeClasses[type] || typeClasses.info}`;

  return (
    <div className={alertClasses} role="alert">
      <span className="font-medium">{type.charAt(0).toUpperCase() + type.slice(1)}!</span> {message}
    </div>
  );
}

export default Alert;
