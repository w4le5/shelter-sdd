import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section>
      <h1>Не нашли</h1>
      <p>
        <Link to="/">В каталог</Link>
      </p>
    </section>
  )
}
