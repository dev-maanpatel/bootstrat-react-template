const Lifestyle = () => {
    const items = [
        {
            img: "./img/img_cat_home_1.jpg",
            text: "LIFESTYLE"
        },
        {
            img: "./img/img_cat_home_2.jpg",
            text: "RUNNING"
        },
        {
            img: "./img/img_cat_home_3.jpg",
            text: "FOOTBALL"
        },
        {
            img: "./img/img_cat_home_4.jpg",
            text: "TRAINING"
        },
    ];
    const [life, run, foot, train] = items;
    return (
        <div className="bg-color-1">
            <div className="container py-5">
                <div className="row g-2">
                    <div className="col-12 col-md-6">
                        <div className="img-box">
                            <img src={life.img} alt="" />
                            <span className="life-text">{life.text}</span>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="row g-2">
                            <div className="col-6">
                                <div className="img-box">
                                    <img src={run.img} alt="" />
                                    <span className="life-text">{run.text}</span>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="img-box">
                                    <img src={foot.img} alt="" />
                                    <span className="life-text">{foot.text}</span>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="img-box">
                                    <img src={train.img} alt="" />
                                    <span className="life-text">{train.text}</span>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Lifestyle;
