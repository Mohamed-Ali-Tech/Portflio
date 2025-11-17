import "./about.css";
import IMG from "../../assets/nour.png";
import { FaAward } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";
import { LuFolderCode } from "react-icons/lu";

const AboutData = [
  {
    icon: <FaAward className="about_icon" />,
    title: "Experience",
    disc: "+5 years",
  },

  {
    icon: <FaUserGroup className="about_icon" />,
    title: "Clients",
    disc: "+200 worldwide",
  },
  {
    icon: <LuFolderCode className="about_icon" />,
    title: "Projects",
    disc: "+200 completed",
  },
];
function About() {
  return (
    <div className="page" id="about">
      <section className="container" id="about_container">
        <div className="top_section top_about">
          <h5>who i'm ?</h5>
          <h1>ABOUT ME</h1>
        </div>

        <div className="about_container">
          <div className="about_img">
            <img src={IMG} />
          </div>

          <div className="about_content">
            <div className="cards">
              {AboutData.map(({ icon, title, disc }) => {
                return (
                  <article>
                    {icon}
                    <h2>{title}</h2>
                    <small>{disc}</small>
                  </article>
                );
              })}
            </div>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Non
              numquam facilis beatae sint ex dolorum at distinctio amet,
              quibusdam perferendis illo nisi ducimus ea accusamus culpa
              praesentium tempore accusantium fugit!
            </p>

            <a href="#contact" className="btn ">
              Lets Talk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
