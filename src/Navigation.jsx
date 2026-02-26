import { Link } from 'react-router-dom';

export default function Navigation() {
  return (
    <nav>
      <Link to="/home">Home</Link> |{' '}
      <Link to="/price-checker">Price Checker</Link>
    </nav>
  );
}
