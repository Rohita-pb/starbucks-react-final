function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo */}
        <div className="footer-logo">
          <img src="/Starbucks logo.png" alt="Coffee Logo" />
        </div>

        {/* About */}
        <div className="footer-column">
          <h4>About us</h4>
          <ul>
            <li>Our Story</li>
            <li>Coffeehouse</li>
            <li>Our Company</li>
          </ul>
        </div>

        {/* Responsibility */}
        <div className="footer-column">
          <h4>Responsibility</h4>
          <ul>
            <li>Diversity</li>
            <li>Community</li>
            <li>Ethical Sourcing</li>
            <li>Environmental Care</li>
          </ul>
        </div>

        {/* Legal */}
        <div className="footer-column">
          <h4>Legal</h4>
          <ul>
            <li>Disclaimer</li>
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li>FAQs</li>
            <li>Customer Support</li>
            <li>Delivery</li>
            <li>Loyalty Program</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">

        {/* Social Media */}
        <div className="social-media">
          <h4>SOCIAL MEDIA</h4>
          <div className="social-icons">
            <img src="/insta1.png" alt="Instagram" />
            <img src="/facebook.pnhg.svg" alt="Facebook" />
            <img src="/twitter.png" alt="Twitter" />
          </div>
        </div>

        {/* App Store Buttons */}
        <div className="app-links">
          <img src="/appstore.png" alt="App Store" />
          <img src="/googleplay.pmg.png" alt="Google Play" />
        </div>

      </div>

      <hr />

      <div className="footer-last">
        <p>
          Web Accessibility | Privacy Statement | Terms of Use | Contact Us
        </p>
        <p>© 2026 CoffeeHouse. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;