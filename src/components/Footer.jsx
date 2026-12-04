
function Footer() {
    return (
        <footer className="bg-dark text-white text-center py-4 mt-5">
            <div className="container">
                <h5>E-Commerce</h5>

                <p className="mb-2">
                    Your one-stop online shopping destination.
                </p>

                <small>
                    © {new Date().getFullYear()} E-Commerce. All Rights Reserved.
                </small>
            </div>
        </footer>
    )
}

export default Footer
