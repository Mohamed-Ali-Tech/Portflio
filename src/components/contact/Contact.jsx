import React from "react";
import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";

const ContactData = [
  {
    id: 1,
    icon: <MdOutlineEmail className="icon" />,
    title: "Email",
    info: "test@gmail.com",
    link: "mailto:test@gmail.com",
  },
  {
    id: 2,
    icon: <RiMessengerLine className="icon" />,
    title: "Messenger",
    info: "RedaTech",
    link: "https://m.me/MoAlilou",
  },
  {
    id: 3,
    icon: <BsWhatsapp className="icon" />,
    title: "WhatsApp",
    info: "0123456789",
    link: "https://api.whatsapp.com/send?phone=201112119676",
  },
];

function Contact() {
  return (
    <section className="page" id="contact">
      <div className="container " id="contact_container">
        <div className="top_section">
          <h5>Get In Touch</h5>
          <h2>Contact</h2>
        </div>

        <div className="contact_option">
          <div className="contact_messages">
            {ContactData.map(({ id, icon, title, info, link }) => (
              <article key={id}>
                {icon}
                <h4>{title}</h4>
                <h5>{info} </h5>
                <a href={link} target="_blank">
                  send Message
                </a>
              </article>
            ))}
          </div>
          <form action="">
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Your Email" name="email" />
            <textarea
              name=""
              id=""
              placeholder="Your message"
              rows={10}
            ></textarea>
            <button className="btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
