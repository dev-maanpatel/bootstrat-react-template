const Footer = () => {
  return (
    <footer className="footer pt-5 pb-3">
      <div className="container">
        <div className="row gy-4">

          <div className="col-md-3">
            <h6 className="footer-title">QUICK LINKS</h6>
            <ul className="footer-list">
              <li>About us</li>
              <li>Faq</li>
              <li>Help</li>
              <li>My account</li>
              <li>Blog</li>
              <li>Contacts</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="footer-title">CATEGORIES</h6>
            <ul className="footer-list">
              <li>Clothes</li>
              <li>Electronics</li>
              <li>Furniture</li>
              <li>Glasses</li>
              <li>Shoes</li>
              <li>Watches</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="footer-title">CONTACTS</h6>
            <ul className="footer-list">
              <li>
                <i className="ri-home-8-line pe-2 fs-4"/>
                97845 Baker st. 567 Los Angeles - US</li>
              <li>
                <i class="ri-headphone-line pe-2 fs-4"></i>
                +94 423-23-221</li>
              <li>
                <i class="ri-mail-check-line pe-2 fs-4"></i>
                info@allaia.com</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="footer-title">KEEP IN TOUCH</h6>

            <div className="input-group mb-3">
              <input
                type="email"
                className="form-control footer-input"
                placeholder="Your email" />
              <button className="btn btn-primary">››</button>
            </div>
            <h6 className="mt-3">Follow Us</h6>
            <div className="social-icons fs-4">
              <i class="ri-instagram-line pe-2"></i>
              <i class="ri-facebook-line pe-2"></i>
              <i class="ri-twitter-x-line pe-2"></i>
              <i class="ri-linkedin-box-line pe-2"></i>
              <i class="ri-whatsapp-line pe-2"></i>
            </div>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small">
          <div className="mb-2 mb-md-0">
            Terms and conditions | Privacy | © 2024 Allaia
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
