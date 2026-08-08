import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="flex gap-6 p-4 bg-gray-900 text-white">
      <Link to="/">Marketplace</Link>
      <Link to="/feed">Community Feed</Link>
      <Link to="/collection">My Collection</Link>
    </nav>
  )
}