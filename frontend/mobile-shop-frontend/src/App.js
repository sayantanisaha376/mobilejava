import React from "react";
import MobileList from "./MobileList";
import PurchaseForm from "./PurchaseForm";
import "./App.css";
function App() {
 return (
 <div className="app-shell">
  <div className="app-container App">
   <div className="brand-header">
    <div className="brand-logo">📱 Mobile Shop</div>
    <h1>Online Mobile Shop</h1>
   </div>
   <MobileList />
   <PurchaseForm />
  </div>
 </div>
 );
}
export default App;
