import React, { useState } from "react";
import axios from "axios";
function PurchaseForm() {
 const [mobileId, setMobileId] = useState("");
 const [customerName, setCustomerName] = useState("");
 const [quantity, setQuantity] = useState(1);
 const [message, setMessage] = useState("");
 const handlePurchase = () => {
 axios.post("http://localhost:8080/api/mobiles/purchase", {
 mobileId,
 customerName,
 quantity
 })
 .then(res => setMessage(res.data))
 .catch(err => {
 if (err.response && err.response.data) {
 setMessage(JSON.stringify(err.response.data));
 } else {
 setMessage("Error: " + err.message);
 }
 });
 };
 return (
 <form className="purchase-form" onSubmit={(e) => { e.preventDefault(); handlePurchase(); }}>
 <h2>Purchase Mobile</h2>
 <input type="number" placeholder="Mobile ID"
 value={mobileId} onChange={e => setMobileId(e.target.value)} />
 <input type="text" placeholder="Your Name"
 value={customerName} onChange={e => setCustomerName(e.target.value)} />
 <input type="number" placeholder="Quantity"
 value={quantity} min={1} onChange={e => setQuantity(e.target.value)} />
 <button type="submit">Purchase</button>
 {message && <p className="form-message">{message}</p>}
 </form>
 );
}
export default PurchaseForm;