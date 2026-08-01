const products = [
    {
        img: "./img/1.jpg",
        title: "Armor Air x Fear",
        price: "$48.00",
        old: "$60.00",
        color: "danger",
    },
    {
        img: "./img/2.jpg",
        title: "Armor Okwahn II",
        price: "$90.00",
        old: "$170.00",
        color: "danger",
    },
    {
        img: "./img/3.jpg",
        title: "Armor Air Wildwood ACG",
        price: "$75.00",
        old: "$155.00",
        color: "danger",
    },
    {
        img: "./img/4.jpg",
        title: "Armor ACG React Terra",
        price: "$110.00",
        color: "primary",
    },
    {
        img: "./img/5.jpg",
        title: "Armor Air Zoom Alpha",
        price: "$140.00",
        color: "primary",
    },
    {
        img: "./img/6.jpg",
        title: "Armor Air Alpha",
        price: "$130.00",
        color: "primary",
    },
    {
        img: "./img/7.jpg",
        title: "Armor Air Max 98",
        price: "$115.00",
        color: "success",
    },
    {
        img: "./img/8.jpg",
        title: "Armor Air Max 720",
        price: "$120.00",
        color: "success",
    },
];

const Cart = () => {
    return (
        <div className="container py-5">
            <div className="text-center mb-4">
                <h2 className="fw-bold">Top Selling</h2>
                <p className="text-muted">
                    Cum doctus civibus efficiantur in imperdiet deterruisset
                </p>
            </div>
            <div className="row g-4">
                {products.map((product) => (
                    <div className="col-12 col-md-6 col-lg-3">
                        <div className="card border-0 h-100 text-center position-relative">
                            <img src={product.img} className="card-img-top p-3" alt="" />
                            <div className="card-body pt-0">
                                <h6 className="mb-1">{product.title}</h6>

                                <div className="fw-bold text-primary">
                                    {product.price}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Cart;
