
const newsData = [
  {
    id: 1,
    title: "Pri oportere scribentur eu",
    author: "Mark Twain",
    date: "20.11.2017",
    img: "/img/blog-thumb-1.jpg",
  },
  {
    id: 2,
    title: "Duo eius postea suscipit ad",
    author: "Jhon Doe",
    date: "20.11.2017",
    img: "/img/blog-thumb-2.jpg",
  },
  {
    id: 3,
    title: "Elitr mandamus cu has",
    author: "Luca Robinson",
    date: "20.11.2017",
    img: "/img/blog-thumb-3.jpg",
  },
  {
    id: 4,
    title: "Id est adhuc ignota delenit",
    author: "Paula Rodriguez",
    date: "20.11.2017",
    img: "/img/blog-thumb-4.jpg",
  },
];

const NewsLatest = () => {
  return (
    <section className="latest-news py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Latest News</h2>
          <p className="text-muted">
            Cum doctus civibus efficiantur in imperdiet deterruisset
          </p>
        </div>

        <div className="row g-4">
          {newsData.map((news) => (
            <div className="col-md-6">
              <div className="d-flex news-card">

                <div className="position-relative">
                  <img src={news.img} alt="" className="news-img" />
                  <div className="date-box">
                    <span>28</span>
                    <small>Dec</small>
                  </div>
                </div>

                <div className="ms-3">
                  <p className="small text-muted mb-1">
                    By {news.author} - {news.date}
                  </p>
                  <h5 className="fw-bold">{news.title}</h5>
                  <p className="text-muted small">
                    Cu eum alia elit, usu in eius appareat, deleniti sapientem
                    honestatis eos ex. In ius esse ullum vidisse...
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default NewsLatest