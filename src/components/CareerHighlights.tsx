type CareerHighlightsProps = {
  items: readonly { value: string; label: string }[]
}

export function CareerHighlights({ items }: CareerHighlightsProps) {
  return (
    <section className="career-highlights" aria-labelledby="career-highlights-title">
      <h2 id="career-highlights-title" className="sr-only">Career Highlights</h2>
      <ul role="list">
        {items.map(({ value, label }) => (
          <li key={label}>
            <p className="stat-value">{value}</p>
            <p>{label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
