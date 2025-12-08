function RepositoryLink() {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <a 
        href="https://drive.google.com/drive/folders/1lLw59_orLWNYVd3lg-vp9TyzGDwxo-_I?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
        title="Open Repository"
      >
        <div className="icon-folder text-lg"></div>
        <span className="hidden sm:inline">Repository</span>
      </a>
    </div>
  );
}

window.RepositoryLink = RepositoryLink;