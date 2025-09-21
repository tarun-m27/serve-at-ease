import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import heroImage from "../../assets/hero.jpg";

export default function LandingPage() {
  /* ---------- fade-in on scroll ---------- */
  const animated = useRef([]);
  const navigate = useNavigate();


  useEffect(() => {
    const io = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
          }
        }),
      { threshold: 0.25 }
    );

    // Filter out null refs before observing
    const elementsToObserve = animated.current.filter(el => el !== null);
    elementsToObserve.forEach(el => io.observe(el));

    return () => io.disconnect();
  }, []);

  /* register elements but skip null refs (React 19 double-mount) */
  const setAnim = el => {
    if (el && !animated.current.includes(el)) {
      animated.current.push(el);
    }
  };

  const handleGetStarted = () => {
    navigate("/login");
  };

  const handleLogin = () => {
    // Navigate to login page
    navigate("/login");
  };

  const handleSignup = () => {
    // Navigate to signup page
    navigate("/login");
  };

  return (
    <div className="landing-root">
      {/* ========== NAVBAR ========== */}
      <header className="nav">
        <div className="container">
          <h1 className="logo">Serve&nbsp;at&nbsp;Ease</h1>

          <nav className="links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#how">How it Works</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="auth">
            <button className="ghost" onClick={handleLogin}>Login</button>
            <button className="filled" onClick={handleSignup}>Sign&nbsp;Up</button>
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* ========== HERO ========== */}
      <section id="home" className="hero gradient">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h2 ref={setAnim}>
                Bridging Local <br /> Vendors and <br /> Customers Digitally
              </h2>
              <p ref={setAnim}>
                Connect with trusted local service providers in your area. Book
                services, make secure payments, and get assistance through our AI
                chatbot – all in one platform.
              </p>
              <button className="cta" ref={setAnim} onClick={handleGetStarted}>
                Get Started
              </button>
            </div>

            <div className="hero-img" ref={setAnim}>
              <div className="hero-image-container">
                <img
                  src={heroImage}
                  alt="Serve at Ease - Local Service Platform"
                  className="hero-image"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="hero-bg-elements">
          <div className="floating-element element-1"></div>
          <div className="floating-element element-2"></div>
          <div className="floating-element element-3"></div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section id="features" className="features">
        <div className="container">
          <h3 ref={setAnim}>Everything You Need in One Platform</h3>
          <p className="sub" ref={setAnim}>
            Discover how Serve at Ease makes connecting with local services
            simple and secure.
          </p>

          <div className="grid">
            {[
              [
                "Vendor Profiles & Service Listings",
                "Browse detailed profiles of local vendors with comprehensive service listings and customer reviews.",
                "👤",
              ],
              [
                "Easy Service Booking",
                "Schedule appointments with just a few clicks. Choose your preferred time and date that works for you.",
                "🗓️",
              ],
              [
                "Secure Online Payments",
                "Pay safely through our encrypted payment system. Multiple payment options available for your convenience.",
                "🛡️",
              ],
              [
                "AI Chatbot Assistance",
                "Get instant help and answers to your questions with our intelligent AI assistant available 24/7.",
                "💬",
              ],
            ].map(([title, body, icon], index) => (
              <article key={title} className="card" ref={setAnim}>
                <span className="icon">{icon}</span>
                <h4>{title}</h4>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section id="how" className="how">
        <div className="container">
          <h3 ref={setAnim}>How It Works</h3>
          <p className="sub" ref={setAnim}>
            Getting the service you need is as easy as 1-2-3
          </p>

          <div className="grid three">
            {[
              [
                "Step 1: Search Local Service",
                "Browse through our extensive directory of local service providers in your area. Filter by category, rating, and availability.",
                "🔍",
              ],
              [
                "Step 2: Book & Pay Online",
                "Select your preferred time slot and make secure payment online. Receive instant confirmation and booking details.",
                "💳",
              ],
              [
                "Step 3: Get Service at Ease",
                "Relax while our verified professionals provide quality service at your doorstep. Rate and review after completion.",
                "✅",
              ],
            ].map(([title, body, icon], index) => (
              <article key={title} className="card" ref={setAnim}>
                <div className="step-number">{`0${index + 1}`}</div>
                <span className="icon">{icon}</span>
                <h4>{title}</h4>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATS SECTION ========== */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {[
              ["10K+", "Happy Customers"],
              ["500+", "Verified Vendors"],
              ["50+", "Service Categories"],
              ["98%", "Customer Satisfaction"],
            ].map(([number, label], index) => (
              <div key={label} className="stat-item" ref={setAnim}>
                <div className="stat-number">{number}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section className="ctaBanner gradient">
        <div className="container">
          <h1 ref={setAnim}>
            Ready to Transform Your <br /> Local Service Experience?
          </h1>
          <h3 className="sub white" ref={setAnim}>
            Join thousands of customers and vendors who are already using Serve
            at Ease to connect and grow their businesses.
          </h3>
          <div className="btnRow" ref={setAnim}>
            <button className="filled" onClick={() => console.log('Customer signup')}>
              Get Started as Customer
            </button>
            <button className="ghost light" onClick={() => console.log('Vendor signup')}>
              Join as Vendor
            </button>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-grid">
            <div className="footer-brand">
              <h4>Serve at Ease</h4>
              <p>
                Connecting local vendors with customers through our digital
                platform. Making local services accessible, reliable, and
                convenient.
              </p>
              <div className="social">
                <a href="#!" aria-label="Facebook">👍</a>
                <a href="#!" aria-label="Twitter">🐦</a>
                <a href="#!" aria-label="LinkedIn">💼</a>
                <a href="#!" aria-label="Instagram">📷</a>
              </div>
            </div>

            <div className="footer-links">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#how">How It Works</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h5>Services</h5>
              <ul>
                <li><a href="#cleaning">Cleaning</a></li>
                <li><a href="#plumbing">Plumbing</a></li>
                <li><a href="#electrical">Electrical</a></li>
                <li><a href="#gardening">Gardening</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h5>Support</h5>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
                <li><a href="#safety">Safety</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copy">© 2025 Serve at Ease. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
              <a href="#cookies">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
