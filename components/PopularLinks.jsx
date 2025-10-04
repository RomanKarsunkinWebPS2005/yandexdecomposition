/** PopularLinks: список часто посещаемых разделов/ссылок. */
import React from 'react';
export default function PopularLinks(){
  const links = [ 'Недвижимость — о сталинках', 'Маркет — люстры', 'Авто.ру — привод 4x4' ];
  return (
    <section className="card popular-links">
      <h4>Посещаемое</h4>
      <ul>{links.map((t,i)=>(<li key={i}><a href="#">{t}</a></li>))}</ul>
    </section>
  );
}