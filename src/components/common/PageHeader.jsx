import "../../styles/common/PageHeader.css";

export function PageHeader({ title, description, children }) {
  return (
    <div className="page-header">
      <div className="page-header-content">
        <h1 className="page-header-title">{title}</h1>
        <p className="page-header-description">{description}</p>
      </div>

      <div className="page-header-actions">
        {children}
      </div>
    </div>
  );
}


