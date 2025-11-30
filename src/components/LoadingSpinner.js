function LoadingSpinner({ size = 'md', text = 'Loading...' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`${sizeClasses[size]} border-4 border-[var(--primary-color)] border-t-transparent rounded-full animate-spin`}></div>
      {text && <p className="mt-4 text-[var(--text-secondary)] text-sm">{text}</p>}
    </div>
  );
}

// Export component globally
window.LoadingSpinner = LoadingSpinner;