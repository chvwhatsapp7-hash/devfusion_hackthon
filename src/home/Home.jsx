import React, { useEffect, useRef, useState } from "react";
import "./Home.css";

const programs = [
  {
    title: "AI Innovation Sprint",
    description:
      "Challenge yourself to build the next generation of intelligent systems. Focus on LLMs, Computer Vision, or Predictive Analytics within 24 hours.",
    img: "https://devfusion.thepixelleads.com/img/slide1.png",
    link: "#ai-hackathon",
  },
  {
    title: "Digital Marketing Blitz",
    description:
      "Develop and deploy high-conversion campaigns. Compete to build the best SEO, social media strategy, or dynamic ad platform in real-time.",
    img: "https://img.freepik.com/premium-vector/boy-holding-large-megaphone-surrounded-by-chaotic-social-media-digital-elements_517472-5843.jpg?semt=ais_hybrid&w=740&q=80",
    link: "#marketing-hackathon",
  },
  {
    title: "Cyber Security Defense",
    description:
      "Enter the ring to identify zero-day exploits, fortify vulnerable systems, or design innovative biometric authentication solutions under pressure.",
    img: "https://devfusion.thepixelleads.com/img/slide3.png",
    link: "#cyber-hackathon",
  },
  {
    title: "Mobile App Challenge",
    description:
      "Prototype and develop a functional mobile application (iOS/Android). Focus on utility, gaming, or accessibility features for a modern world.",
    img: "https://devfusion.thepixelleads.com/img/slide4.png",
    link: "#mobile-hackathon",
  },
];

function Home() {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === programs.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
  }, [currentIndex]);

  return (
    <div className="home-container">
      <div className="hero-carousel-container">
        {/* ===== HERO TEXT ===== */}
        <div className="text-container-mobile text-center md:text-left">
          <h1
            id="dev-fusion-container"
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-2 flex justify-center md:justify-start font-forma"
          >
            <span className="text-fusion-gradient">DEV FUSION</span>
          </h1>

          <p
            id="hackathon-container"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-hackathon mt-0 pt-0 font-samarkan"
          >
            H A C K A T H O N
          </p>

          <p
            id="description-container"
            className="mt-6 max-w-lg text-base text-description-color"
          >
            Join our hackathons to innovate, learn, and compete with the best
            minds in tech.
          </p>
        </div>

        {/* ===== CAROUSEL SLIDER ===== */}
        <div id="card-slider-container">
          <div className="card-wrapper" ref={sliderRef}>
            {programs.map((program, index) => (
              <div key={index} className="program-card">
                <img
                  src={program.img}
                  alt={program.title}
                  className="program-card-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/360x480/4F46E5/fff?text=IMAGE+MISSING";
                  }}
                />
                <div className="card-overlay-gradient"></div>
                <div className="program-card-content">
                  <h3 className="program-card-title">
                    {program.title}
                  </h3>
                  <p className="program-card-description">
                    {program.description}
                  </p>
                  <a href={program.link} className="program-card-link">
                    Explore Programs
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pillars-section">

  <h2 className="pillars-heading">
    The 7 Pillars of Participation
  </h2>
      <div className="pillars-slider">
  <div className="pillars-track">

    {/* ORIGINAL 7 CARDS */}
    <div className="pillar-card pillar-green">
      <div className="pillar-icon">👥</div>
      <h3>About Us</h3>
      <p>
        A community-first platform dedicated to fostering collaboration,
        innovation, and skill development.
      </p>
    </div>

    <div className="pillar-card pillar-teal">
      <div className="pillar-icon">🎯</div>
      <h3>Vision</h3>
      <p>
        Accelerating technological progress through impactful hackathons.
      </p>
    </div>

    <div className="pillar-card pillar-blue">
      <div className="pillar-icon">📊</div>
      <h3>Targeted Audience</h3>
      <p>
        Developers, designers, and strategists building cutting-edge projects.
      </p>
    </div>

    <div className="pillar-card pillar-orange">
      <div className="pillar-icon">💼</div>
      <h3>Internships & Jobs</h3>
      <p>
        Exclusive internships and direct job offers from sponsors.
      </p>
    </div>

    <div className="pillar-card pillar-purple">
      <div className="pillar-icon">🤝</div>
      <h3>Networking & Collaboration</h3>
      <p>
        Build strong industry connections with mentors and peers.
      </p>
    </div>

    <div className="pillar-card pillar-red">
      <div className="pillar-icon">🎓</div>
      <h3>Learning & Upskilling</h3>
      <p>
        Rapidly learn and refine your skills under pressure.
      </p>
    </div>

    <div className="pillar-card pillar-darkblue">
      <div className="pillar-icon">🏢</div>
      <h3>Partnerships</h3>
      <p>
        Strategic alliances with industry leaders.
      </p>
    </div>

    {/* DUPLICATE SAME 7 AGAIN FOR INFINITE SLIDE */}

    <div className="pillar-card pillar-green">
      <div className="pillar-icon">👥</div>
      <h3>About Us</h3>
      <p>
        A community-first platform dedicated to fostering collaboration,
        innovation, and skill development.
      </p>
    </div>

    <div className="pillar-card pillar-teal">
      <div className="pillar-icon">🎯</div>
      <h3>Vision</h3>
      <p>
        Accelerating technological progress through impactful hackathons.
      </p>
    </div>

    <div className="pillar-card pillar-blue">
      <div className="pillar-icon">📊</div>
      <h3>Targeted Audience</h3>
      <p>
        Developers, designers, and strategists building cutting-edge projects.
      </p>
    </div>

    <div className="pillar-card pillar-orange">
      <div className="pillar-icon">💼</div>
      <h3>Internships & Jobs</h3>
      <p>
        Exclusive internships and direct job offers from sponsors.
      </p>
    </div>

    <div className="pillar-card pillar-purple">
      <div className="pillar-icon">🤝</div>
      <h3>Networking & Collaboration</h3>
      <p>
        Build strong industry connections with mentors and peers.
      </p>
    </div>

    <div className="pillar-card pillar-red">
      <div className="pillar-icon">🎓</div>
      <h3>Learning & Upskilling</h3>
      <p>
        Rapidly learn and refine your skills under pressure.
      </p>
    </div>

    <div className="pillar-card pillar-darkblue">
      <div className="pillar-icon">🏢</div>
      <h3>Partnerships</h3>
      <p>
        Strategic alliances with industry leaders.
      </p>
    </div>

  </div>
</div>

</div>

    </div>
    
  );
}

export default Home;
