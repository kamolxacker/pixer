import "./Header.scss";

// images
import Logo from "../../assets/logo.svg";

function Header() {
  return (
    <>
      <header class="header">
        <img src={Logo} width={52} alt="" />
        <ul class="header__list">
          <li class="header__list__item">
            <a href="" class="header__list__item__link">Bosh sahifa</a>
          </li>
          <li class="header__list__item">
            <a href="" class="header__list__item__link">Xizmatlar</a>
          </li>
          <li class="header__list__item">
            <a href="" class="header__list__item__link">Portfolio</a>
          </li>
          <li class="header__list__item">
            <a href="" class="header__list__item__link">Jamoa</a>
          </li>
          <li class="header__list__item">
            <a href="" class="header__list__item__link">Blog</a>
          </li>
          <li class="header__list__item">
            <a href="" class="header__list__item__link">Kontaktlar</a>
          </li>
        </ul>
        <a href="tel:+998909213711" class="header__link">+998 90 921 37 11</a>
      </header>
    </>
  );
}

export default Header;