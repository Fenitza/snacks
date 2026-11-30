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
            image_url="/products/snack2.jpg"
            price={55}
            weight={250}
            discount={0}
            stock_qty={0}
            badge="New Arrival"
          />

          <ProductCard 
            name="Bombay Bhel Mix"
            image_url="/products/snack3.jpg"
            price={95}
            weight={100}
            discount={0}
            stock_qty={100}
            badge="Best Seller"
          />

          <ProductCard 
            name="Pakoda"
            image_url="/products/snack4.jpg"
            price={45}
            weight={50}
            discount={15}
            stock_qty={105}
            
            
          />

          <ProductCard 
            name="Murrukku"
            image_url="/products/snack5.jpg"
            price={50}
            weight={100}
            discount={20}
            stock_qty={100}
            badge="Best Seller"
            
          />

          <ProductCard 
            name="Banana Chips"
            image_url="/products/snack6.jpg"
            price={95}
            weight={100}
            discount={10}
            stock_qty={0}
            badge="Hot Seller"
            
          />
        </div>
      </Layout>
    </div>
  );
}

export default App;
