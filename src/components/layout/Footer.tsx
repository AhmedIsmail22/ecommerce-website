import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-dark">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/products" className="text-sm text-text-muted hover:text-text">All Products</Link></li>
              <li><Link to="/products?sort=newest" className="text-sm text-text-muted hover:text-text">New Arrivals</Link></li>
              <li><Link to="/products?sort=rating" className="text-sm text-text-muted hover:text-text">Best Sellers</Link></li>
              <li><Link to="/products?sort=price-asc" className="text-sm text-text-muted hover:text-text">Sale</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-dark">Account</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/login" className="text-sm text-text-muted hover:text-text">Sign In</Link></li>
              <li><Link to="/register" className="text-sm text-text-muted hover:text-text">Register</Link></li>
              <li><Link to="/cart" className="text-sm text-text-muted hover:text-text">Cart</Link></li>
              <li><Link to="/wishlist" className="text-sm text-text-muted hover:text-text">Wishlist</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-dark">Help</h3>
            <ul className="mt-4 space-y-2">
              <li><span className="text-sm text-text-muted">FAQ</span></li>
              <li><span className="text-sm text-text-muted">Shipping</span></li>
              <li><span className="text-sm text-text-muted">Returns</span></li>
              <li><span className="text-sm text-text-muted">Contact Us</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-dark">Follow Us</h3>
            <ul className="mt-4 space-y-2">
              <li><span className="text-sm text-text-muted">Instagram</span></li>
              <li><span className="text-sm text-text-muted">Twitter</span></li>
              <li><span className="text-sm text-text-muted">Facebook</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-text-muted">
          &copy; {new Date().getFullYear()} Luxe. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
