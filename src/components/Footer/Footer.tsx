import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo-section">
            <div className="logo-placeholder">
              {/* <span className="logo-text">MaxWay</span> */}
              <img className="logo-text" src="maxway-logo.svg" alt="MaxWay Logo" />

            </div>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Asosiy</h4>
            <ul> 
              <li><a href="#">Kompaniya haqida</a></li>
              <li><a href="#">Filiallar</a></li>
              <li><a href="#">Bolalar uchun</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Qo'shimcha</h4>
            <ul>
              <li><a href="#">Menyu</a></li>
              <li><a href="#">Bonusli karta</a></li>
              <li><a href="#">Bu qanday ishlaydi?</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-heading">Biz bilan aloqa</h4>
            <a href="tel:+998712005400" className="phone-number">(+998 71) 200-54-00</a>
            <p className="address">
              100011, Toshkent sh. Shayxontohur tumani,
              Zarqaynar ko'chasi, 3B-uy
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© Maxway, 2020</p>
          <div className="social-icons">
            <a href="#" aria-label="YouTube">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.582 6.186C21.328 5.235 20.582 4.489 19.631 4.235C17.904 3.774 12 3.774 12 3.774C12 3.774 6.09599 3.774 4.36899 4.235C3.41799 4.489 2.67199 5.235 2.41799 6.186C1.95699 7.913 1.95699 11.515 1.95699 11.515C1.95699 11.515 1.95699 15.116 2.41799 16.844C2.67199 17.795 3.41799 18.541 4.36899 18.795C6.09599 19.256 12 19.256 12 19.256C12 19.256 17.904 19.256 19.631 18.795C20.582 18.541 21.328 17.795 21.582 16.844C22.043 15.116 22.043 11.515 22.043 11.515C22.043 11.515 22.043 7.913 21.582 6.186ZM9.59999 15.02V8.00901L15.765 11.515L9.59999 15.02Z" fill="#757575" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.15 5.96C15.21 5.96 16.12 6.04 16.39 6.08V8.7H14.86C13.63 8.7 13.39 9.29 13.39 10.1V12.06H16.27L15.81 14.96H13.39V21.96C18.16 21.21 22 17.06 22 12.06C22 6.53 17.5 2.04 12 2.04Z" fill="#757575" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 19.4 19.4 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2ZM7.6 4C5.6 4 4 5.6 4 7.6V16.4C4 18.4 5.6 20 7.6 20H16.4C18.4 20 20 18.4 20 16.4V7.6C20 5.6 18.4 4 16.4 4H7.6Z" fill="#757575" />
                <path d="M12 7C9.2 7 7 9.2 7 12C7 14.8 9.2 17 12 17C14.8 17 17 14.8 17 12C17 9.2 14.8 7 12 7ZM12 15C10.3 15 9 13.7 9 12C9 10.3 10.3 9 12 9C13.7 9 15 10.3 15 12C15 13.7 13.7 15 12 15Z" fill="#757575" />
                <path d="M18 5C17.4 5 17 5.4 17 6C17 6.6 17.4 7 18 7C18.6 7 19 6.6 19 6C19 5.4 18.6 5 18 5Z" fill="#757575" />
              </svg>
            </a>
            <a href="#" aria-label="Telegram">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.665 3.717L2.45501 10.741C1.21201 11.24 1.21701 11.934 2.22601 12.243L6.89901 13.702L17.712 6.87801C18.223 6.53601 18.69 6.71901 18.307 7.05901L9.54401 14.966V14.965L9.54301 14.966L8.85101 19.123C9.35801 19.123 9.58201 18.89 9.86601 18.616L12.302 16.248L17.368 19.991C18.303 20.506 18.975 20.241 19.207 19.126L21.872 6.57401C22.145 5.48501 21.439 4.98901 20.665 3.717Z" fill="#757575" />
              </svg>
            </a>
            <a href="#" aria-label="TikTok">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.59 6.69C18.27 6.13 17.22 5.08 16.66 3.76V3H13.78V15.76C13.78 17.42 12.44 18.76 10.78 18.76C9.12 18.76 7.78 17.42 7.78 15.76C7.78 14.1 9.12 12.76 10.78 12.76V9.88C7.54 9.88 4.9 12.52 4.9 15.76C4.9 19 7.54 21.64 10.78 21.64C14.02 21.64 16.66 19 16.66 15.76V9.08C17.7 9.87 19.01 10.34 20.43 10.34V7.46C19.59 7.46 19.59 6.69 19.59 6.69Z" fill="#757575" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
