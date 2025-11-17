import React from "react";
import "./projects.css";
import LOGO1 from "../../assets/logo1.jpg";
import LOGO2 from "../../assets/logo2.jpg";
import LOGO3 from "../../assets/logo3.jpg";
import BILUX1 from "../../assets/bilux1.jpg";

const ProjectsData = [
  {
    id: 1,
    title: "Logo1",
    disc: "Akfnlkrr erjkfnrjfnjrn erfjnrj fjkekjrnfkj r ejnfkjr j ejfn erjkke ejnf kj",
    image: LOGO1,
  },
  {
    id: 2,
    title: "Logo2",
    disc: "Akfnlkrr erjkfnrjfnjrn erfjnrj fjkekjrnfkj r ejnfkjr j ejfn erjkke ejnf kj",
    image: LOGO2,
  },
  {
    id: 3,
    title: "Logo3",
    disc: "Akfnlkrr erjkfnrjfnjrn erfjnrj fjkekjrnfkj r ejnfkjr j ejfn erjkke ejnf kj",
    image: LOGO3,
  },
  {
    id: 4,
    title: "Logo1",
    disc: "Akfnlkrr erjkfnrjfnjrn erfjnrj fjkekjrnfkj r ejnfkjr j ejfn erjkke ejnf kj",
    image: BILUX1,
  },
];

function Projects() {
  return (
    <div className="projects page" id="projects">
      <section className="container" id="projects_container">
        <div className="top_section top_project">
          <h5>LOOk</h5>
          <h1>Projects</h1>
        </div>

        <div className="projects_cards">
          {ProjectsData.map(({ id, title, disc, image }) => (
            <article className="card" key={id}>
              <img src={image} className="project_image" />
              <h2>{title}</h2>
              <p>{disc}</p>
              <a href="" className="btn_project">
                view
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;
