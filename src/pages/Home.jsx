
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div>
            {/* Hero Section */}
            <section className="container py-5">
                <div className="row align-items-center">

                    <div className="col-md-6">
                        <h1 className="display-4 fw-bold">
                            Discover Your
                            <span className="text-primary"> Favorite Products</span>
                        </h1>

                        <p className="lead text-muted mt-3">
                            Shop the latest products at amazing prices.
                            Find everything you need in one place.
                        </p>

                        <Link to="/products" className="btn btn-primary btn-lg mt-3">
                            Shop Now
                        </Link>
                    </div>

                    <div className="col-md-6 text-center mt-4 mt-md-0">
                        <img
                            src="https://placehold.co/600x400?text=Online+Shopping"
                            alt="Online Shopping"
                            className="img-fluid rounded"
                        />
                    </div>

                </div>
            </section>
            {/* Featured Categories */}
            <section className="container py-5">
                <h2 className="text-center fw-bold mb-4">
                    Shop By Category
                </h2>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card text-center h-100 shadow-sm">
                            <div className="card-body">
                                <h4>Electronics</h4>
                                <p className="text-muted">
                                    Explore electronic products.
                                </p>
                                <Link to="/products" className="btn btn-outline-primary">
                                    Explore
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card text-center h-100 shadow-sm">
                            <div className="card-body">
                                <h4>Fashion</h4>
                                <p className="text-muted">
                                    Discover the latest fashion.
                                </p>
                                <Link to="/products" className="btn btn-outline-primary">
                                    Explore
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card text-center h-100 shadow-sm">
                            <div className="card-body">
                                <h4>Accessories</h4>
                                <p className="text-muted">
                                    Find your favorite accessories.
                                </p>
                                <Link to="/products" className="btn btn-outline-primary">
                                    Explore
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
            {/* Featured Products */}
            <section className="container py-5">

                <h2 className="text-center fw-bold mb-4">
                    Featured Products
                </h2>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm">
                            <img
                                src="https://placehold.co/400x300?text=Headphones"
                                className="card-img-top"
                                alt="Headphones"
                            />
                            <div className="card-body text-center">
                                <h5>Wireless Headphones</h5>
                                <p className="text-primary fw-bold">₹1,999</p>
                                <Link to="/products" className="btn btn-primary">
                                    View Product
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm">
                            <img
                                src="https://placehold.co/400x300?text=Smart+Watch"
                                className="card-img-top"
                                alt="Smart Watch"
                            />
                            <div className="card-body text-center">
                                <h5>Smart Watch</h5>
                                <p className="text-primary fw-bold">₹2,499</p>
                                <Link to="/products" className="btn btn-primary">
                                    View Product
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm">
                            <img
                                src="https://placehold.co/400x300?text=Shoes"
                                className="card-img-top"
                                alt="Shoes"
                            />
                            <div className="card-body text-center">
                                <h5>Running Shoes</h5>
                                <p className="text-primary fw-bold">₹1,799</p>
                                <Link to="/products" className="btn btn-primary">
                                    View Product
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default Home
