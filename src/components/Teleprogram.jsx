/** Teleprogram: перечень ближайших передач с временем. */
import React from 'react';
export default function Teleprogram(){
  const items = [ {t:'02:00', title:'THT. Best'}, {t:'02:15', title:'Джинглики'} ];
  return (<div className="card"><h4>Телепрограмма</h4><ul>{items.map((it,i)=>(<li key={i}>{it.t} — {it.title}</li>))}</ul></div>);
}
