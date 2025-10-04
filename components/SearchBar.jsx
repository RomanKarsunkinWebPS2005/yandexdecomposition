/** SearchBar: поисковая строка; принимает placeholder через props. */
import React from 'react';
export default function SearchBar({ placeholder = 'Найдётся всё. Например, фаза луны сегодня' }){
  return (
    <div className="search card">
      <input aria-label="Поиск" placeholder={placeholder} />
    </div>
  );
}
