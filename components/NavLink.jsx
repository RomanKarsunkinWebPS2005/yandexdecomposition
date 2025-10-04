/** NavLink: элемент навигации; настраивается через label и href. */
import React from 'react';
export default function NavLink({ label, href = '#' }){ return <a className="nav-link" href={href}>{label}</a>; }