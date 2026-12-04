
import { useState } from 'react'

function Products() {
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')

    const products = [
        {
            id: 1,
            name: 'Wireless Headphones',
            price: 1999,
            category: 'Electronics',
            image: 'https://placehold.co/300x200?text=Headphones'
        },
        {
            id: 2,
            name: 'Smart Watch',
            price: 2499,
            category: 'Electronics',
            image: 'https://placehold.co/300x200?text=Smart+Watch'
        },
        {
            id: 3,
            name: 'Running Shoes',
            price: 1799,
            category: 'Fashion',
            image: 'https://placehold.co/300x200?text=Shoes'
        },
        {
            id: 4,
            name: 'Handbag',
            price: 1299,
            category: 'Accessories',
            image: 'https://placehold.co/300x200?text=Handbag'
        }
    ]

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesCategory =
            category === 'All' || product.category === category

        return matchesSearch && matchesCategory
    })

    return (
        <div className="container mt-5 mb-5">
            <h2 className="text-center">Our Products - Task 04</h2>

            <div className="row mb-4">
                <div className="col-md-6 mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <select
                        className="form-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Fashion">Fashion</option>
                        <option value="Accessories">Accessories</option>
                    </select>
                </div>
            </div>

            <div className="row">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <div className="col-md-3 mb-4" key={product.id}>
                            <div className="card h-100 shadow-sm">
                                <img
                                    src={product.image}
                                    className="card-img-top"
                                    alt={product.name}
                                />

                                <div className="card-body">
                                    <h5 className="card-title">
                                        {product.name}
                                    </h5>

                                    <p className="text-muted">
                                        {product.category}
                                    </p>

                                    <h5>₹{product.price}</h5>

                                    <button className="btn btn-primary w-100">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center">No products found.</p>
                )}
            </div>
        </div>
    )
}

export default Products
