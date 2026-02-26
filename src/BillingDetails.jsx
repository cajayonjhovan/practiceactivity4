import { useEffect } from 'react';

export default function BillingDetails({ productName, quantity, unitPrice, total }) {
  useEffect(() => {
  
    document.title = 'Price Checker';
  }, []);


  return (
    <div className="billing-details">
      <h2>Billing Details</h2>
      <p>Product: {productName}</p>
      <p>Quantity: {quantity}</p>
      <p>Unit Price: ₱{unitPrice.toFixed(2)}</p>
      <p>
        <strong>Total: ₱{total.toFixed(2)}</strong>
      </p>
    </div>
  );
}
