import "./Footer.scss";

// images
import Telegram from "../../assets/footer-telegram.svg";
import Facebook from "../../assets/footer-facebook.svg";
import Instagram from "../../assets/footer-instagram.svg";

function Footer() {
  return (
    <>
        <footer className="footer">
            {/* item */}
            <div className="footer__item">
                <h1 className="footer__item__title">Copyright 2020</h1>
                <p className="footer__item__text">Nullam laoreet nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis lacinia ex, eget sollicitudin massa pellentesque in. Vivamus mattis eros at sem pulvinar tincidunt.</p>
            </div>

            {/* pages */}
            <div className="footer__pages">
                <h2 className="footer__item__title">Sayt sahifalari</h2>
                <a href="" className="footer__pages__link">Bosh sahifa</a>
                <a href="" className="footer__pages__link">Xizmatlar</a>
                <a href="" className="footer__pages__link">Portfolio</a>
                <a href="" className="footer__pages__link">Jamoa</a>
                <a href="" className="footer__pages__link">Blog</a>
                <a href="" className="footer__pages__link">Kontaktlar</a>
            </div>

            {/* social */}
            <div className="footer__social">
                <h2 className="footer__item__title">Biz internetda</h2>
                <a href="https://web.telegram.org/" className="footer__social__link" target="_blank">
                    <img src={Telegram} alt="Telegram" width={22} />
                    <span  className="footer__social__link">Telegram</span>
                </a>
                <a href="https://www.facebook.com/" className="footer__social__link" target="_blank">
                    <img src={Facebook} alt="Facebook" width={22} />
                    <span  className="footer__social__link">Facebook</span>
                </a>
                <a href="https://www.instagram.com/" className="footer__social__link" target="_blank"> 
                    <img src={Instagram} alt="Instagram" width={22} />
                    <span className="footer__social__link">Instagram</span>
                </a>
            </div>
        </footer>
    </>
  )
}
export default Footer;