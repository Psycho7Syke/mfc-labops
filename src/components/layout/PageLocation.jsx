import '../../styles/layout/PageLocation.css';


export function PageLocation({ section, page }) {
  return (
    <div className="page-location">
      <span className="page-location-section">{section}</span>
      <span className="page-location-separator">/</span>
      <strong className="page-location-name">{page}</strong>
    </div>
  );
}

