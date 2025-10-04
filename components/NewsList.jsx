/** NewsList: рендерит массив новостных элементов (items = [{icon,text,href}]). */
import React from 'react';
import NewsItem from './NewsItem';
export default function NewsList({ items }){
  return <div>{items.map((it,i)=>(<NewsItem key={i} {...it} />))}</div>;
}