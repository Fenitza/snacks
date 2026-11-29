import "../App.css"

export const Header = () => {
  return (
    <header className="header">
        <div className="header_logo">
            <img src="/logo.webp" alt="Bangalore Snacks Store Logo" />
        </div>
        <nav className="header_nav">   
        <ul className="nav_links">
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
        </ul>
    </nav>
</header>
    )
}