import { Link } from 'react-router'
export default function ErrorPage() {
  return (
    <div>
        <h1>Error</h1>
        <p>Put url carefully</p>
        <Link to="/">
        <h1>Home</h1>
        </Link>
        
    </div>
  )
}
