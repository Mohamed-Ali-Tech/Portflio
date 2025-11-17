import "./home.css";
import HOMEIMG from "../../assets/home.png";
import NOURIMG from "../../assets/nour.png";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { TiSocialYoutube } from "react-icons/ti";

function Home() {
  return (
    <div className="container page" id="home">
      <div className="home_container">
        <div className="text_content">
          <img src={NOURIMG} />
          <h3>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste
            repellat deserunt nobis, est, ut quam recusandae ab repudiandae ea
          </h3>

          <div className="buttons">
            <a href="#about" className="btn">
              About me
            </a>

            <a href="#contact" className="btn btn_primary">
              Lets Talk
            </a>
          </div>

          {/* <div className="icons">
            <FaInstagram className="icon" />
            <FaLinkedin className="icon" />
            <TiSocialYoutube className="icon" />
          </div> */}
        </div>
        <div className="home_img">
          <img src={HOMEIMG} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Home;
