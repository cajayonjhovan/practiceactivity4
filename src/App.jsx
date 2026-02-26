import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import './App.css';
import Homepage from './Homepage';
import PriceChecker from './PriceChecker';

import Navigation from './Navigation';

function Layout() {
  return (
    <div>
      <Navigation />
      <hr />
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}> 
          <Route path="home" element={<Homepage />} />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;