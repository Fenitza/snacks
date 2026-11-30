# Bangalore Snacks Store – React Prototype

This is a simple product page prototype for a Bengaluru-based snacks brand. I built it using React 19 and Vite to practise creating reusable components and understand how props and conditional rendering work in React.

The page displays six snack products with their images, prices, weights, discounts, and stock availability.

## Technologies Used

- React 19
- Vite
- JavaScript
- HTML and CSS

## Components

I have split the UI into separate components so that each one handles a specific part of the page.

| Header | 
    Displays the logo and navigation links. 
    | None |

| Layout | 
    Holds the common page structure and displays its child content. 
    | children |

| ProductCard | 
    Displays individual product details and stock status. 
    | name, image_url, price, weight, discount, badge, stock_qty, additional props |

| PriceTag |
     Displays the price and discount. 
     | price, discount |

| Badge | 
    Displays product labels such as Best Seller and New. 
    | badge |


## React Concepts Used

- Props: Product details are passed from `App.jsx` to `ProductCard` and its child components.
- Default props: Default values are provided through parameter destructuring.
- Children: `Layout` uses the `children` prop to display the content placed inside it.
- Spread props: Additional props are passed to the product card's root element using `...props`.
- Conditional rendering:
  - Early return to display a different layout when a product is out of stock.
  - Ternary operator to display either a Best Seller or New badge.
  - Logical AND (`&&`) to display the discount badge only when a discount is available.

## Running the Project

Make sure Node.js and npm are installed.

Clone the repository:


git clone YOUR_GITHUB_REPOSITORY_URL


Go to the project folder:


cd bangalore-snacks-store


Install the dependencies:


npm install


Start the development server:


npm run dev


Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Current Status

This is a frontend-only prototype. Product details are currently added manually in `App.jsx`. There is no backend or database integration.

The main focus of this project was to practise React component structure, passing props, reusing components, and handling different product conditions.