import { ProductCard } from "./components/ProductCard";
import Layout  from "./components/Layout"
import './App.css';

function App() {
  return (
    <div className="App">
      <Layout>
        <div className="product-grid">
          <ProductCard 
            name="Mixture"
            image_url="/products/snack1.webp"
            price={95}
            weight={100}
            discount={10}
            stock_qty={100}
            badge="Hot Seller"
            
          />

          <ProductCard 
            name="Kaara Sev"
            image_url="/products/snack1.webp"
            price={55}
            weight={250}
            discount={0}
            stock_qty={0}
            badge="New Arrival"
          />

          <ProductCard 
            name="Bombay Bhel Mix"
            image_url="/products/snack1.webp"
            price={95}
            weight={100}
            discount={0}
            stock_qty={100}
            badge="Best Seller"
          />
        </div>
      </Layout>
    </div>
  );
}

export default App;
