import { useState, useEffect } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

export default function PriceChecker() {
    const [billingInfo, setBillingInfo] = useState(null);

    useEffect(() => {
        document.title = 'Price Checker';
    }, []);

    const handleCalculate = ({ productName, quantity, unitPrice }) => {
        const total = quantity * unitPrice;
        setBillingInfo({ productName, quantity, unitPrice, total });
    };

    const handleReset = () => {
        setBillingInfo(null);
    };

    return (
        <div className="price-checker">
            <h1>Price Checker</h1>
            <p>Check the latest prices of your favorite products here.</p>
            <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
            {/* billing section appears only after calculate */}
            {billingInfo && (
                <BillingDetails
                    productName={billingInfo.productName}
                    quantity={billingInfo.quantity}
                    unitPrice={billingInfo.unitPrice}
                    total={billingInfo.total}
                />
            )}
        </div>
    );
}