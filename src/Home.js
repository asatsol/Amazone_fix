import "./Home.css";
import Product from "./Product";

function Home() {
  return (
    <div className="home">
      <div className="home_container">
        <img
          className="home_image"
          src="https://images-eu.ssl-images-amazon.com/images/G/02/digital/video/merch2016/Hero/Covid19/Generic/GWBleedingHero_ENG_COVIDUPDATE__XSite_1500x600_PV_en-GB._CB428684220_.jpg"
          alt="Home Banner"
        />

        <div className="home_row">
          <Product
            Title="lerem eposn"
            price={20}
            image="https://m.media-amazon.com/images/I/81t0b-K-XQL._AC_SL1500_.jpg"
          />
          <Product
            Title="lorem ipsum"
            price={70}
            image="https://m.media-amazon.com/images/I/71bk1kYeXKL._AC_SL1500_.jpg"
          />
        </div>

        <div className="home_row">
          <Product
            Title="lorem ipsum"
            price={30}
            image="https://m.media-amazon.com/images/I/81WASEVX-xL._AC_SL1500_.jpg"
          />
          <Product
            Title="lorem ipsum"
            price={40}
            image="https://m.media-amazon.com/images/I/61joDoUjxYL._AC_SL1500_.jpg"
          />
          <Product
            Title="lorem ipsum"
            price={50}
            image="https://m.media-amazon.com/images/I/71g2ednj0JL._AC_SL1500_.jpg"
          />
        </div>

        <div className="home_row">
          <Product
            Title="lorem ipsum"
            price={80}
            image="https://m.media-amazon.com/images/I/71mgrfFMeqL._AC_SL1500_.jpg"
          />
          <Product
            Title="lorem ipsum"
            price={90}
            image="https://m.media-amazon.com/images/I/61jL2GCuKLL._AC_SL1000_.jpg"
          />
        </div>
        <div className="home_row">
          <Product
            Title="lorem ipsum"
            price={100}
            image="https://m.media-amazon.com/images/I/71mgrfFMeqL._AC_SL1500_.jpg"
          />

          <Product
            Title="lorem ipsum"
            price={110}
            image="https://m.media-amazon.com/images/I/71mgrfFMeqL._AC_SL1500_.jpg"
          />
          <Product
            Title="lorem ipsum"
            price={120}
            image="https://m.media-amazon.com/images/I/71g2ednj0JL._AC_SL1500_.jpg"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
