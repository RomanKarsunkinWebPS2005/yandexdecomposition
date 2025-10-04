/** NewsSection: контейнер для списка новостей с заголовком. */
import React from 'react';
import NewsList from './NewsList';

export default function NewsSection(){
  const items = [
    { icon: '📰', text: 'Путин упростил получение автомобильных номеров', href: '#' },
    { icon: '🔥', text: 'В команде Зеленского раскрыли план реформ', href: '#' },
    { icon: '💬', text: '«Турпомощь» прокомментировала гибель россиян', href: '#' },
  ];
  return (
    <section className="card news-list">
      <h3>Новости</h3>
      <NewsList items={items} />
    </section>
  );
}
