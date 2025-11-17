import "./nav.css";
import { GoHomeFill } from "react-icons/go";
import { FaUser } from "react-icons/fa";
import { FaPaintBrush } from "react-icons/fa";
import { GiOpenFolder } from "react-icons/gi";
import { useState, useEffect } from "react";
import { FaMessage } from "react-icons/fa6";

function Nav() {
  const [active, setActive] = useState("#home");
  const [navShow, setNavShow] = useState(true);

  // ---------------------------------------------------
  useEffect(() => {
    const pages = document.querySelectorAll(".page");
    const observer = new IntersectionObserver(
      (e) => {
        e.forEach((element) => {
          if (element.isIntersecting) setActive(`#${element.target.id}`);
        });
      },
      { threshold: 0.3 }
    );

    pages.forEach((page) => {
      observer.observe(page);
    });

    return () => {
      pages.forEach((page) => {
        observer.unobserve(page);
      });
    };
  }, []);

  // ---------------------------------------------------
  useEffect(() => {
    let lastScroll = 0;
    let timeoutId;

    const handleScroll = () => {
      const currentScroll = window.pageYOffset;

      if (timeoutId) clearTimeout(timeoutId);

      if (currentScroll > lastScroll) {
        setNavShow(false);
      } else {
        setNavShow(true);
      }

      timeoutId = setTimeout(() => {
        setNavShow(false);
      }, 3000);

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // ---------------------------------------------------

  return (
    <nav className={navShow === false ? "hide" : "show"}>
      <a
        href="#home"
        className={active === "#home" ? "active" : ""}
        onClick={() => setActive("#home")}
      >
        <GoHomeFill />
      </a>
      <a
        href="#about"
        className={active === "#about" ? "active" : ""}
        onClick={() => setActive("#about")}
      >
        <FaUser />
      </a>
      <a
        href="#skills"
        className={active === "#skills" ? "active" : ""}
        onClick={() => setActive("#skills")}
      >
        <FaPaintBrush />
      </a>
      <a
        href="#projects"
        className={active === "#projects" ? "active" : ""}
        onClick={() => setActive("#projects")}
      >
        <GiOpenFolder />
      </a>

      <a
        href="#contact"
        className={active === "#contact" ? "active" : ""}
        onClick={() => setActive("#contact")}
      >
        <FaMessage />
      </a>
    </nav>
  );
}

export default Nav;
