export default function PageHeader({ eyebrow, title, description, isPageTitle = false, children }) {
  return (
    <section className={`welcome-row ${isPageTitle ? 'page-title-row' : ''}`}>
      <div>
        <div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div>
        <h1>{title}</h1>
        <p className="welcome-subtitle">{description}</p>
      </div>
      {children}
    </section>
  )
}
