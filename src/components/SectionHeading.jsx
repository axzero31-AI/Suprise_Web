export default function SectionHeading({ eyebrow, title, highlight, description, align = 'center' }) {
  return (
    <div className={`section-heading align-${align} reveal`}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="display-title">{title} <em>{highlight}</em></h2>
      {description && <p>{description}</p>}
    </div>
  )
}
