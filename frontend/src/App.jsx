
import { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring
} from "motion/react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [researchData, setResearchData] = useState(null);
  const [researchHistory, setResearchHistory] = useState(() => {
  return JSON.parse(localStorage.getItem("researchHistory")) || [];
  });
  useEffect(() => {
  localStorage.setItem(
    "researchHistory",
    JSON.stringify(researchHistory)
  );
  }, [researchHistory]);
  const [error, setError] = useState("");

  const { scrollYProgress, scrollY } = useScroll();

  const backgroundY = useTransform(scrollY, [0, 1200], [0, 250]);
  const backgroundY2 = useTransform(scrollY, [0, 1200], [0, -200]);

  const carouselRotation = useTransform(
    scrollY,
    [700, 1900],
    [0, 360]
  );

  const smoothRotation = useSpring(carouselRotation, {
    stiffness: 35,
    damping: 22
  });

  const startResearch = async () => {
  if (!question.trim()) return;

  setLoading(true);
  setError("");
  setResearchData(null);

  try {
    const response = await fetch("http://127.0.0.1:8000/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: question
      })
    });

    if (!response.ok) {
      throw new Error("Research request failed. Please try again.");
    }

    const data = await response.json();

    setResearchData(data);
    setResearchHistory((previousHistory) => [
  data,
  ...previousHistory.filter(
    (item) => item.query !== data.query
  )
].slice(0, 10));

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
  };
  
  
  
  const topics = [
    "Artificial Intelligence",
    "Climate Change",
    "Healthcare",
    "Space Technology"
  ];

  const features = [
    {
      number: "01",
      icon: "⌕",
      title: "Smart Research Search",
      description:
        "Discover relevant information and explore useful sources from across the web.",
      color: "purple"
    },
    {
      number: "02",
      icon: "✧",
      title: "Deep Research",
      description:
        "Turn your research question into a structured report with key findings.",
      color: "blue"
    },
    {
      number: "03",
      icon: "↗",
      title: "Evidence & Sources",
      description:
        "Explore original sources and trace the information behind your findings.",
      color: "green"
    }
  ];

  const carouselCards = [
    {
      number: "01",
      icon: "⌕",
      title: "Discover",
      description:
        "Find useful information and reliable sources across the web.",
      color: "purple"
    },
    {
      number: "02",
      icon: "✧",
      title: "Research",
      description:
        "Explore complex topics and uncover meaningful insights.",
      color: "blue"
    },
    {
      number: "03",
      icon: "↗",
      title: "Understand",
      description:
        "Turn research into clear findings backed by evidence.",
      color: "green"
    }
  ];

  return (
    <div className="app">
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollYProgress }}
      />

      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">R</span>
          ResearchMate
        </div>

        <div className="nav-right">
          <a href="#features">Features</a>
          <a href="#workflow">How it works</a>
        </div>
      </nav>

      <main>

        {/* HERO SECTION */}
        <section className="hero">

          <motion.div
            className="floating-orb orb-one"
            style={{ y: backgroundY }}
            animate={{ x: [0, 40, -20, 0] }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <motion.div
            className="floating-orb orb-two"
            style={{ y: backgroundY2 }}
            animate={{ x: [0, -40, 20, 0] }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="eyebrow">
              ✦ YOUR AI RESEARCH COMPANION
            </div>

            <h1>
              Research smarter.
              <br />
              <span>Discover deeper.</span>
            </h1>

            <p className="hero-description">
              Turn complex questions into clear insights.
              Explore reliable sources and understand what matters.
            </p>
          </motion.div>

          {/* SEARCH CARD */}
          <motion.div
            className="search-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="search-heading">
              <span className="search-symbol">✧</span>
              Start a new research project
            </div>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask anything... What would you like to explore today?"
            />

            <div className="search-bottom">
              <span>✦ Powered by live web research</span>

              <button
                disabled={!question.trim() || loading}
                onClick={startResearch}
              >
                {loading ? "Researching..." : "Start Research ↗"}
              </button>
            </div>
          </motion.div>

          {/* RESEARCH HISTORY */}
<section className="research-history">
  <h2>Research History</h2>

  <button
    className="clear-history"
    onClick={() => {
      setResearchHistory([]);
      localStorage.removeItem("researchHistory");
    }}
  >
    Clear History
  </button>

  {researchHistory.length > 0 ? (
    researchHistory.map((item, index) => (
      <button
        key={index}
        onClick={() => setResearchData(item)}
      >
        {item.query}
      </button>
    ))
  ) : (
    <p>Your previous research reports will appear here.</p>
  )}
</section>
          {/* RESEARCH RESULTS */}
{error && (
  <div className="research-error">
    {error}
  </div>
)}

{researchData && (
  <section className="research-results">

    <h2>Research Report</h2>
    <button
      onClick={() =>
        navigator.clipboard.writeText(
      `   Research Question:\n${researchData.query}\n\nResearch Findings:\n${researchData.answer}\n\nSources:\n${(researchData.research_sources || []).map(s => s.title || s.url).join("\n")}\n\nAdditional Web Results:\n${(researchData.web_results || []).map(s => s.title || s.url).join("\n")}\n\nLatest News:\n${(researchData.news_results || []).map(s => s.title || s.url).join("\n")}`
        )
      }
    >
   
<div className="report-actions">

  <button
    onClick={() =>
      navigator.clipboard.writeText(
        `Research Question:\n${researchData.query}\n\nResearch Findings:\n${researchData.answer}\n\nSources:\n${(researchData.research_sources || []).map(s => s.title || s.url).join("\n")}\n\nAdditional Web Results:\n${(researchData.web_results || []).map(s => s.title || s.url).join("\n")}\n\nLatest News:\n${(researchData.news_results || []).map(s => s.title || s.url).join("\n")}`
      )
    }
  >
    Copy Report
  </button>

  <button
    onClick={() => {
      const report = `Research Question:
${researchData.query}

Research Findings:
${researchData.answer}`;

      const blob = new Blob([report], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "ResearchMate-Report.txt";
      link.click();

      URL.revokeObjectURL(url);
    }}
  >
    Download Report
  </button>

</div>

      </button>

    <h3>Your Question</h3>
    <p>{researchData.query}</p>

    <h3>Research Findings</h3>
    <div className="research-answer">
      {researchData.answer}
    </div>

    <h3>Research Sources</h3>

    {researchData.research_sources?.map((source, index) => (
      <div key={index} className="source-item">
        <a href={source.url} target="_blank" rel="noopener noreferrer">
          {source.title || source.url}
        </a>
        <p>{source.snippet || source.description}</p>
      </div>
    ))}

    <h3>Additional Web Results</h3>

    {researchData.web_results?.map((source, index) => (
    <div key={index} className="source-item">
      <a href={source.url} target="_blank" rel="noopener noreferrer">
        {source.title || source.url}
      </a>

      <p>{source.description}</p>

      {source.page_age && (
        <small className="source-date">
          Published/updated: {source.page_age}
        </small>
      )}
    </div>
  ))}

    <h3>Latest News</h3>

    {researchData.news_results?.length > 0 ? (
      researchData.news_results.map((source, index) => (
        <div key={index} className="source-item">
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.title || source.url}
          </a>
          <p>{source.description}</p>
        </div>
      ))
      ) : (
    <p>No separate news articles were returned for this search.</p>
    )}

  </section>
)}
          
          {/* TOPIC PILLS */}
          <div className="suggestions">
            <span>EXPLORE TOPICS</span>

            <div className="topic-list">
              {topics.map((topic) => (
                <button
                  key={topic}
                  onClick={() =>
                    setQuestion(
                      `Research the latest developments in ${topic}`
                    )
                  }
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features" id="features">

          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">
              YOUR RESEARCH WORKSPACE
            </span>

            <h2>
              Everything you need to understand more.
            </h2>

            <p>
              Powerful research tools, brought together in one place.
            </p>
          </motion.div>

          <div className="feature-grid">
            {features.map((feature, index) => (
              <motion.div
                className="feature-card"
                key={feature.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15
                }}
              >
                <div className={`feature-icon ${feature.color}`}>
                  {feature.icon}
                </div>

                <span className="feature-number">
                  {feature.number}
                </span>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3D CAROUSEL */}
        <section className="carousel-section">

          <div className="carousel-heading">
            <span className="section-label">
              THE RESEARCH JOURNEY
            </span>

            <h2>One question. Endless discoveries.</h2>

            <p>
              Discover how ResearchMate transforms your research journey.
            </p>
          </div>

          <div className="carousel-stage">
            <motion.div
              className="carousel-wheel"
              style={{ rotateY: smoothRotation }}
            >
              {carouselCards.map((card, index) => (
                <div
                  className={`carousel-card ${card.color}`}
                  key={card.number}
                  style={{
                    transform:
                      `rotateY(${index * 120}deg) translateZ(210px)`
                  }}
                >
                  <span className="carousel-number">
                    {card.number}
                  </span>

                  <div className="carousel-icon">
                    {card.icon}
                  </div>

                  <h3>{card.title}</h3>

                  <p>{card.description}</p>

                  <span className="carousel-decoration">
                    RESEARCHMATE
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="carousel-hint">
            ↓ SCROLL TO EXPLORE ↓
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="workflow" id="workflow">

          <span className="section-label">
            A CLEARER WAY TO RESEARCH
          </span>

          <h2>From question to understanding.</h2>

          <div className="workflow-steps">

            <div className="workflow-step">
              <span>01</span>
              <h3>Ask</h3>
              <p>Enter your research question.</p>
            </div>

            <div className="workflow-step">
              <span>02</span>
              <h3>Explore</h3>
              <p>Discover sources and investigate.</p>
            </div>

            <div className="workflow-step">
              <span>03</span>
              <h3>Understand</h3>
              <p>Read findings with traceable sources.</p>
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer>
          <div className="footer-logo">
            <span className="logo-icon">R</span>
            ResearchMate
          </div>

          <p>Research with clarity. Discover with confidence.</p>
        </footer>

      </main>
    </div>
  );
}

export default App;
