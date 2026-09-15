import "../styles/Services.css";


const services = [
  {
    title: "Frontend Development",
    description:
      "Building responsive and modern websites using HTML, CSS, JavaScript, and React.",
  },
  {
    title: "UI/UX Design",
    description:
      "Creating clean, attractive, and user-friendly website designs.",
  },
  {
    title: "Responsive Design",
    description:
      "Making websites look perfect on desktop, tablet, and mobile devices.",
  },
  {
    title: "Portfolio Websites",
    description:
      "Developing modern and professional portfolio websites.",
  },
  {
    title: "Web Development",
    description:
      "Creating fast, responsive, and interactive web applications.",
  },
  {
    title: "Website Maintenance",
    description:
      "Updating, fixing bugs, and improving website performance.",
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="section-title">
          <h2>
            My <span>Services</span>
          </h2>
          <p>
            I provide modern web solutions with clean design, responsive layouts,
            and high performance.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;