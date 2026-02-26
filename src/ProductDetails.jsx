import { useState } from 'react';

export default function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');

  const handleCalculate = (e) => {
    e.preventDefault();
    // convert quantity and price to numbers
    const qty = parseFloat(quantity) || 0;
    const price = parseFloat(unitPrice) || 0;
    onCalculate({ productName, quantity: qty, unitPrice: price });
  };

  const handleReset = () => {
    setProductName('');
    setQuantity('');
    setUnitPrice('');
    onReset();
  };

  return (
    <form className="product-details" onSubmit={handleCalculate}>
      <h3>Product Details</h3>
      <div>
        <label>
          Product Name:
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Quantity:
          <input
            type="number"
            min="0"
            value={quantity}
            onChange={(e) => {
              const val = e.target.value;
              // Only allow numbers and decimal point
              if (val === '' || /^\d*\.?\d*$/.test(val)) {
                setQuantity(val);
              }
            }}
          />
        </label>
      </div>
      <div>
        <label>
          Unit Price:
          <input
            type="number"
            min="0"
            step="0.01"
            value={unitPrice}
            onChange={(e) => {
              const val = e.target.value;
              // Only allow numbers and decimal point
              if (val === '' || /^\d*\.?\d*$/.test(val)) {
                setUnitPrice(val);
              }
            }}
          />
        </label>
      </div>
      <button type="submit" className="btn green">Calculate</button>
      <button
        type="button"
        onClick={handleReset}
        className="btn red"
        style={{ marginLeft: '8px' }}
      >
        Reset
      </button>
    </form>
  );
}
