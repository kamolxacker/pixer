import "./Steps.scss";

// images
import StepsItem1 from "../../assets/steps__item-img1.png";
import StepsItem2 from "../../assets/steps__item-img2.png";
import StepsItem3 from "../../assets/steps__item-img3.png";
import StepsItem4 from "../../assets/steps__item-img4.png";

function Steps() {
  return (
    <>
        <div className="steps">
            <h2 className="steps__title">Biz qanday ishlaymiz?</h2>
            <p className="steps__text">Nullam laoreet nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis lacinia ex, eget sollicitudin massa pellentesque in. Vivamus mattis eros at sem pulvinar</p>

            {/* items */}
            <div className="steps__item">
                {/* right */}
                <img src={StepsItem1} alt="img" width={300} className="steps__item__right__img" />
                {/* left */}
                <div className="steps__item__left">
                    <h3 className="steps__item__left__title">Talablarni aniqlab chiqamiz</h3>
                    <p className="steps__item__left__text">Nullam laoreet nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis</p>
                </div>
            </div>

            <div className="steps__item">
                {/* right */}
                <div className="steps__item__left">
                    <h3 className="steps__item__left__title">Bir necha yechimlarni taklif qilamiz</h3>
                    <p className="steps__item__left__text">nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis</p>
                </div>
                {/* left */}
                <img src={StepsItem2} alt="img" width={300} className="steps__item__right__img" />
            </div>

            <div className="steps__item">
                {/* right */}
                <img src={StepsItem3} alt="img" width={300} className="steps__item__right__img" />
                {/* left */}
                <div className="steps__item__left">
                    <h3 className="steps__item__left__title">Loyiha uchun vaqt belgilaymiz</h3>
                    <p className="steps__item__left__text">nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis</p>
                </div>
            </div>

            <h4 className="steps__bottom__title">A’lo sifat bilan bajarib topshiramiz</h4>
            <p className="steps__bottom__text">nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis</p>

            <div className="steps__item">
                {/* right */}
                <img src={StepsItem4} alt="img" width={300} className="steps__item__right__img" />
                {/* left */}
                <div className="steps__item__left">
                    <h3 className="steps__item__left__title">Qo’llab-quvvatlab boramiz</h3>
                    <p className="steps__item__left__text">nec turpis et ultrices. Duis sit amet quam arcu. Nam facilisis</p>
                </div>
            </div>
        </div>
    </>
  )
}
export default Steps;