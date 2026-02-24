import "./AnimalSkeleton.css";

const AnimalSkeleton = () => {
  return (
    <div className="animal-card skeleton-card">
      <div className="skeleton-image"></div>
      <div className="animal-card-content">
        <div className="skeleton-line title"></div>
        <div className="skeleton-line badge-row"></div>
        <div className="skeleton-line text"></div>
        <div className="skeleton-line text short"></div>
        <div className="skeleton-button"></div>
      </div>
    </div>
  );
};

export default AnimalSkeleton;