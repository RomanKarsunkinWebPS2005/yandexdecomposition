/** NewsItem: отдельная новость; настраивается через icon, text, href. */
import React from 'react';
export default function NewsItem({ icon, text, href = '#' }){
  return (
    <a className="news-item" href={href}>
      <div className="icon">{icon}</div>
      <div className="text">{text}</div>
    </a>
  );
}