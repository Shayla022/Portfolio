import "../styles/Contact.css";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "Shayla_service_022",
        "Shayla022_template_022",
        form.current,
        "xGJRLHhsVgS9eKJj4"
      )
      .then(
        () => {
          alert("Message Sent Successfully ✅");
          form.current.reset();
        },
        (error) => {
          console.log(error);
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Let's Work Together 🚀</h3>

          <p>
            I'm available for internships, freelance projects and
            frontend developer opportunities.
          </p>

          <div className="info-box">
            <h4>Email</h4>
            <p>chauhan28sk@gmail.com</p>
          </div>

          <div className="info-box">
            <h4>Phone-No</h4>
            <p>9311971259</p>
          </div>

          <div className="info-box">
            <h4>Location</h4>
            <p>India</p>
          </div>

          <div className="social-buttons">
            <a
              href="https://github.com/Shayla022"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/shayla-a-0aba98400/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;