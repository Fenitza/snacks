import "../App.css"
import {PriceTag} from "./PriceTag"
import { Badge } from "./Badge"

export const ProductCard = ({name= "Snacks Name", image_url= "/logo.webp", price= 50, weight, discount, badge= "New Arrival", stock_qty= 0, ...props}) => {
    if (stock_qty <= 0) {
        return (
            <div className="productCard outOfStockCard" {...props}>
                
                <div className="productImage">
                    <img src={image_url} alt={name} />
                </div>
                <h2 className="productName">{name}</h2>

                <p className="unavailableText">
                    Currently Unavailable
                </p>
            </div>
        );
    }
    return (
        <div className="productCard inStockCard" {...props}>
            

            <div className="productImage">
                <img src={image_url} alt={name} />
            </div>
            
            <h2 className="productName">{name}</h2>
            <span>
                <Badge badge={badge} />
            </span>

            <PriceTag price={price} discount={discount} />

            

            <p className="productWeight">Weight: {weight}g</p>

            <p className="stockStatus inStock">
                <span className="stockDot"></span>
                In Stock
            </p>
        </div>
    );

};