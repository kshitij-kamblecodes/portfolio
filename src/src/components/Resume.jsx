function Resume() {
  return (
    <section id="resume" style={{ padding: "40px", maxWidth: "1000px", margin: "auto" }}>
      <h2>My Resume</h2>

      {/* Resume PDF View */}
      <iframe
        src="/resume.pdf"
        title="Kshitij Kamble Resume"
        width="100%"
        height="900px"
        style={{ border: "1px solid #ccc", borderRadius: "8px" }}
      ></iframe>

      {/* Download Button */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <a
          href="/resume.pdf"
          download
          style={{
            padding: "10px 20px",
            backgroundColor: "#0f172a",
            color: "white",
            textDecoration: "none",
            borderRadius: "6px",
          }}
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default Resume;
