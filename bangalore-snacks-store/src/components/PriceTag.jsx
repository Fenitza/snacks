
import "../App.css";

export const PriceTag = ({ price, discount = 0 }) => {

    const originalPrice = discount > 0
        ? price / (1 - discount / 100)
        : null;

    return (
        <div className="priceTag">
            <span className="sellingPrice">
                ₹{price}
            </span>

            {discount > 0 && (
                <>
                    <span className="originalPrice">
                        ₹{originalPrice.toFixed(2)}
                    </span>

                    <span className="discountPercent">
                        {discount}% OFF
                    </span>
                </>
            )}
        </div>
    );
};
