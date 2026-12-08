import './Hero.scss';

// images
import heroImg from "../../assets/hero-youtube.png";

function Hero() {
  return (
    <>
        <div className="hero">
            {/* Right */}
            <div className="hero__right">
                <h1 className="hero__right__title">Biznesingizni keyingi bosqichga olib chiqing</h1>
                <p className="hero__right__text">Nullam laoreet nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis lacinia ex, eget sollicitudin massa pellentesque in. Vivamus mattis eros at sem pulvinar</p>
                <a href="" className="hero__right__link">Xizmatlar bilan tanishish</a>
            </div>
            {/* Left */}
            <img src={heroImg} alt="Youtube-embed" width={458} className="hero__left__img" />
        </div>
    </>
  )
}
export default Hero;