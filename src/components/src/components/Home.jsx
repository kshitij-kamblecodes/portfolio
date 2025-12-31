function Home() {
  return (
    <section id="home" className="section home">
      <h1>Hi, I'm Kshitij 👋</h1>
      <p>PG-DAI Student | Machine Learning | AI Enthusiast</p>

      <div className="buttons">
        <a href="/resume.pdf" download className="btn">
          Download Resume
        </a>
        <a href="#projects" className="btn secondary">
          View Projects
        </a>
      </div>
    </section>
  );
}

export default Home;
