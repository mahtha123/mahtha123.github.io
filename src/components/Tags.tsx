export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" role="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}
