import './Main.scss';

// images
import CardImg1 from "../../assets/cards-img1.png"
import CardImg2 from "../../assets/cards-img2.png"
import CardImg3 from "../../assets/cards-img3.png"
import CardImg4 from "../../assets/cards-img4.png"
import CardImg5 from "../../assets/cards-img5.png"

function Main() {
  return (
    <>
      <div class="main">
        <h2 className="main__title">Xizmatlar</h2>
        <p className="main__text">Nullam laoreet nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis lacinia ex, eget sollicitudin massa pellentesque in. Vivamus mattis eros at sem pulvinar</p>
        {/* Cards */}
        <div className="cards">
          <div className="cards__item">
            <img src={CardImg1} alt="Img" width={202} className="cards__item__img" />
            <h3 className="cards__item__title">Vebsayt tuzish</h3>
            <span className="cards__item__span">lorem ipsum</span>
          </div>
          <div className="cards__item">
            <img src={CardImg2} alt="img" width={222} className="cards__item__img" />
            <h3 className="cards__item__title">Telegram bot</h3>
            <span className="cards__item__span">lorem ipsum</span>
          </div>
          <div className="cards__item">
            <img src={CardImg3} alt="img" width={176} className="cards__item__img" />
            <h3 className="cards__item__title">SMM</h3>
            <span className="cards__item__span">lorem ipsum</span>
          </div>
          <div className="cards__item">
            <img src={CardImg4} alt="img" width={178} className="cards__item__img" />
            <h3 className="cards__item__title">Grafik dizayn</h3>
            <span className="cards__item__span">lorem ipsum</span>
          </div>
          <div className="cards__item">
            <img src={CardImg5} alt="img" width={169} className="cards__item__img" />
            <h3 className="cards__item__title">CRM tizimlar</h3>
            <span className="cards__item__span">lorem ipsum</span>
          </div>
        </div>
        {/* Main item */}
        <div className="main__item">
          <a href="" className="main__item__link1">Buyurtma berish</a>
          <a href="" className="main__item__link2">Xizmatlar sahifasiga o’tish</a>
        </div>
      </div>
    </>
  )
}
export default Main;