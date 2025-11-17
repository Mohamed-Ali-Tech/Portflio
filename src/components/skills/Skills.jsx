import React from "react";
import "./skills.css";
import OCTUPOSIMG from "../../assets/octupos.png";

const graphicSkills = [
  {
    title: "Core Graphic Skills",
    items: [
      "Visual Communication",
      "Branding & Identity Design",
      "Logo Design",
      "Typography",
    ],
  },

  {
    title: "Design Tools",
    items: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
      "Figma",
      "Canva",
      "Procreate",
    ],
  },

  {
    title: "Specialized Skills",
    items: [
      "UI/UX Visual Design",
      "Social Media Design",
      "Print Design",
      "Illustration / Digital Art",
      "Icon Design",
    ],
  },

  {
    title: "Additional Skills",
    items: ["Style Guides ", "Wireframing", "Prototyping", "Asset Preparation"],
  },
];

function Skills() {
  return (
    <div className="page" id="skills">
      <section className="container" id="skills_container">
        <div className="top_section">
          <h5>what skills i have?</h5>
          <h1>My Skills</h1>
        </div>

        <div className="skills_content">
          <div className="skills_image">
            <img src={OCTUPOSIMG} />
          </div>

          <div className="skills_cards">
            {graphicSkills.map((skill, index) => (
              <article className="card" key={index}>
                <h3>{skill.title}</h3>
                <ul>
                  {skill.items.map((item, index) => (
                    <li key={index}>
                      <small>{item}</small>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Skills;
