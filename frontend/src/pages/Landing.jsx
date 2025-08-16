import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import car1 from "../assets/car1.jpeg";
import car2 from "../assets/car2.jpeg";
import car3 from "../assets/car7.jpeg";
export default function Landing() {
  return (
    <div className="landing-page">

      {/* Hero Section */}
      <section className="vh-100 d-flex align-items-center bg-gradient" style={{ background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)", color: "black" }}>
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-4">Share Rides, Save Money, Go Green 🌱</h1>
          <p className="lead mb-5">
            Join our car sharing platform to connect drivers and riders, reduce traffic, and protect the environment.
          </p>
          <Link to="/register" className="btn btn-light btn-lg shadow">
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Why Choose Our Car Sharing System?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card shadow-sm h-100 text-center">
                <img src={car1}/>
                <div className="card-body">
                  <h5 className="card-title">Eco-Friendly</h5>
                  <p className="card-text">Reduce carbon footprint by sharing rides and contributing to a greener planet.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm h-100 text-center">
                <img src={car2} className="card-img-top" alt="Cost Savings"/>
                <div className="card-body">
                  <h5 className="card-title">Save Money</h5>
                  <p className="card-text">Cut your commuting expenses by sharing rides with fellow travelers.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm h-100 text-center">
                <img src={car3} className="card-img-top" alt="Community"/>
                <div className="card-body">
                  <h5 className="card-title">Connect & Socialize</h5>
                  <p className="card-text">Meet drivers and riders in your area and build a reliable transportation community.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 text-white" style={{ background: "linear-gradient(90deg, #ff416c 0%, #ff4b2b 100%)" }}>
        <div className="container text-center">
          <h3>Over 1,000 rides shared this month!</h3>
          <p className="lead">Be part of our growing car sharing community.</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2>Ready to Share a Ride?</h2>
          <p className="mb-4">Sign up now and start saving money while helping the environment!</p>
          <Link to="/register" className="btn btn-primary btn-lg shadow">Get Started</Link>
        </div>
      </section>
    </div>
  );
}
