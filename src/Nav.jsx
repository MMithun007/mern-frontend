// mern-frontend/src/Nav.jsx

import React from 'react';
import { Link } from 'react-router-dom'; 
import './ProductStyles.css'; // CRITICAL: Ensure this import is present

function Nav() {
	return (
		<nav className="nav-bar">
			<div className="nav-container">
				<div style={{display:'flex',alignItems:'center',gap:12}}>
					<Link to="/" className="brand-name">MITHUN'S MART</Link>
				</div>

				<div className="nav-links-right" aria-label="Primary Navigation">
					<Link to="/" className="nav-link">Home</Link>
					<Link to="/cart" className="nav-link cart-link">Cart</Link>
					<Link to="/contect" className="nav-link">Contact</Link>
				</div>
			</div>
		</nav>
	);
}

export default Nav;