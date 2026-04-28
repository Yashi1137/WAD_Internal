import '../css/card.css'

export default function Card({ student }) {
  return (
    <article className="student-card">
      <h3>{student.name}</h3>
      <p>{student.major}</p>
      <div>{student.year} • {student.grade}</div>
    </article>
  )
}
