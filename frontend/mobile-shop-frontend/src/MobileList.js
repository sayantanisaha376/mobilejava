import React, { useEffect, useState } from "react";
import axios from "axios";
function MobileList() {
 const [mobiles, setMobiles] = useState([]);
 useEffect(() => {
 axios.get("http://localhost:8080/api/mobiles")
 .then(res => setMobiles(res.data))
 .catch(err => console.error(err));
 }, []);
 return (
 <section>
 <h2 className="section-title">Available Mobiles</h2>
 <ul className="mobile-list">
 {mobiles.map(m => (
 <li key={m.id} className="mobile-card">
 <div className="mobile-card__header">
  <span className="mobile-card__brand">{m.brand}</span>
  <span className="mobile-card__model">{m.model}</span>
 </div>
 <div className="mobile-card__meta">
  <span className="mobile-card__price">₹{m.price}</span>
  <span className="mobile-card__stock">{m.stock} in stock</span>
 </div>
 </li>
 ))}
 </ul>
 </section>
 );
}
export default MobileList;