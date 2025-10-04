/** Header: верхняя область с логотипом, поиском и навигацией. */
import React from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import NavLink from './NavLink';

export default function Header(){
  return (
    <header className="header">
      <Logo />
      <SearchBar />
      <nav className="nav">
        <NavLink label="Видео" />
        <NavLink label="Картинки" />
        <NavLink label="Новости" />
        <NavLink label="Карты" />
        <NavLink label="Маркет" />
      </nav>
    </header>
  );
}