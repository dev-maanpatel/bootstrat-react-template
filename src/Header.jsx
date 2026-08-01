const Header = () => {
    return (
        <header className="bg-primary">
            <div className="container">
                <nav className="navbar navbar-expand-lg navbar-dark py-3">
                    <a className="navbar-brand" href="#">
                        <img src="./img/logo.svg" alt="logo" height="40" />
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNavbar">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="mainNavbar">
                        <ul className="navbar-nav mx-auto gap-lg-4 text-center">
                            <li className="nav-item">
                                <a className="nav-link" href="#">HOME</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">PAGES</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">EXTRA PAGES</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">BLOG</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">BUY TEMPLATE</a>
                            </li>
                        </ul>
                        <div className="d-flex justify-content-center gap-3 fs-4 mt-3 mt-lg-0">
                            <i className="ri-user-fill"></i>
                            <i className="ri-poker-hearts-fill"></i>
                            <i className="ri-shopping-bag-3-fill"></i>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
