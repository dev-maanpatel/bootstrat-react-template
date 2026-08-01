const Hero = () => {
    return (
        <div className="">
            <div className="row g-0">
                <div className="col-12 col-lg-4">
                    <div>
                        <img src="./img/hero-1.jpg" className="img-fluid" alt="" />
                    </div>
                </div>
                <div className="col-12 col-lg-4">
                    <div className="position-relative">
                        <img src="./img/hero-2.jpg" className="img-fluid" alt="" />
                    </div>
                    <div className="text-center position-absolute top-50 start-50 translate-middle text-center text-white">
                        <h1>Running Collection</h1>
                        <h3>Limited items available at this price</h3>
                        <button className="bg-primary py-2 px-3 border-0">Shop Now</button>
                    </div>
                </div>
                <div className="col-12 col-lg-4">
                    <div>
                        <img src="./img/hero-3.jpg" className="img-fluid" alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero