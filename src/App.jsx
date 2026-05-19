import "./App.css";

function App() {
  const projects = [
    {
      title: "Banksights",
      desc: "Bank customer analytics dashboard system",
      link: "https://github.com/nathiyaashok0428-prog/banksight",
    },
    {
      title: "Estate Investment Advisor",
      desc: "Predict property profitability & future value",
      link:
        "https://github.com/nathiyaashok0428-prog/real-estate-streamlit-app",
    },
    {
      title: "Garbage Image Classification",
      desc: "Deep learning image classifier",
      link:
        "https://github.com/nathiyaashok0428-prog/garbage-image-classification-app",
    },
    {
      title: "Audible Insights",
      desc: "Book recommendation system",
      link:
        "https://github.com/nathiyaashok0428-prog/audible-book-recommendation",
    },
    {
      title: "RAG Analytics Assistant",
      desc: "Final Project: RAG + LLM + SQL + FAISS",
      link:
        "https://github.com/nathiyaashok0428-prog/rag-analytics-assistant_new",
    },
  ];

  return (
    <div className="container">

      <section className="hero">

        <h1>Nathiya M</h1>

        <h2>AI/ML Engineer | NLP | RAG</h2>

        <p>
          Software Engineer with 9+ years of experience.
          Recently completed AI/ML program from GUVI.
          Strong Java background with transition into AI/ML.
        </p>

        <div className="buttons">

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            📄 Resume
          </a>

          <a
            href="https://github.com/nathiyaashok0428-prog"
            target="_blank"
            rel="noreferrer"
          >
            💻 Github
          </a>

        </div>

      </section>


      <section>

        <h2>🚀 Projects</h2>

        <div className="grid">

          {projects.map((p, index) => (

            <div className="card" key={index}>

              <h3>{p.title}</h3>

              <p>{p.desc}</p>

              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
              >
                View Project →
              </a>

            </div>

          ))}

        </div>

      </section>


      <section>

        <h2>💼 Experience</h2>

        <div className="card">

          <h3>Wipro Technologies</h3>

          <p>May 2025 – Present</p>

          <p>
            Working on SCB Credit Mate application using
            Spring Boot, REST APIs, Oracle and backend services.
          </p>

          <p>
            Contributed to AI/ML initiatives involving
            predictive analytics and intelligent insights.
          </p>

        </div>

      </section>


      <section>

        <h2>🛠 Skills</h2>

        <div className="grid">

          <div className="card skillCard">

            <h3>AI / ML</h3>

            <ul>
              <li>Python</li>
              <li>Machine Learning</li>
              <li>Deep Learning</li>
              <li>NLP</li>
              <li>RAG</li>
            </ul>

          </div>


          <div className="card skillCard">

            <h3>Java</h3>

            <ul>
              <li>Spring Boot</li>
              <li>REST APIs</li>
              <li>Microservices</li>
              <li>Oracle</li>
            </ul>

          </div>


          <div className="card skillCard">

            <h3>Tools</h3>

            <ul>
              <li>Git</li>
              <li>SQL</li>
              <li>Streamlit</li>
              <li>FAISS</li>
            </ul>

          </div>

        </div>

      </section>


      <section>

        <h2>🏆 Certification</h2>

        <div className="card">

          <h3>
            Artificial Intelligence & Machine Learning Program
          </h3>

          <p>GUVI | IIT-M Pravartak</p>

          <a
            href="/certificate.png"
            target="_blank"
            rel="noreferrer"
            className="downloadBtn"
          >
            📜 View Certificate
          </a>

        </div>

      </section>

    </div>
  );
}

export default App;