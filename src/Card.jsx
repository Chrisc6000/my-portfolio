function Card({ eyebrow, title, description, children, className = '', link, linkText }) {
  return (
    <article className={`card ${className}`}>
      {eyebrow && <p className="card-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="card-description">{description}</p>}
      {children}
      {link && (
        <a className="card-link" href={link} target="_blank" rel="noreferrer">
          {linkText || 'View project'}
          <span aria-hidden="true">→</span>
        </a>
      )}
    </article>
  )
}

export default Card
