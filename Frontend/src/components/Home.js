import React from "react";

const Home = () => {
  return (
    <div className="container my-5">
      {/* Hero Section */}
      <section className="bg-light text-dark p-5 rounded-3 mb-5 shadow-lg">
        <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
          <h1 className="fw-bold display-4 mb-0 text-center">
            Welcome to <span className="text-warning">NewsHUB</span>
          </h1>
          <img
            src="https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/a2/2f/6a/a22f6a8a-b242-e44f-5502-7149c05e75b6/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/1200x630wa.jpg"
            alt="GlobalPoint Logo"
            width="70"
            height="70"
            className="rounded-circle border border-warning"
          />
        </div>
        <p className="lead mt-3 text-center">
          Staright from the source.
        </p>
      </section>

      {/* Summary Section */}
      <section className="mb-5">
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-4">
            <h2 className="card-title fw-bold text-secondary mb-3">Summary</h2>
            <p className="card-text fs-5 text-muted">
              delivers real-time, reliable, and personalized news updates from trusted sources across the globe. Built with a clean and modern interface, it allows users to quickly browse top headlines, explore news categories, and view detailed stories with smooth navigation.
Users can follow trending topics, search for articles, and stay informed with continuously refreshed content. Optimized for speed and readability, the app ensures a seamless news-reading experience on any device
            </p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="mb-5">
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-4">
            <h2 className="card-title fw-bold text-secondary mb-3">About Us</h2>
            <p className="card-text fs-6 text-muted mb-2">
              Our News App is built to keep you informed with the latest headlines and breaking updates from across the world. Covering categories like Technology, Sports, Politics, Business, Entertainment, and Health, the app organizes news in a clean and user-friendly layout.
With smooth navigation, real-time updates, and visually rich cards, this app ensures that users stay updated anytime, anywhere. Whether you're scanning top stories or diving deep into full articles, the experience remains fast, reliable, and distraction-free.
            </p>
            <p className="card-text fs-6 text-muted mb-2">
              We gather trusted reports and present them in a clean and
              user-friendly format, helping readers stay informed without
              confusion or distraction. Whether it's breaking updates or important
              global events, GlobalPoint ensures you never miss what matters.
            </p>
            <p className="card-text fs-6 text-muted">
              At GlobalPoint, we believe news should be truthful, reliable, and
              easy to reach — and that’s exactly what we aim to provide.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section>
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-4">
            <h2 className="card-title fw-bold text-secondary mb-3">Contact Us</h2>
            <p className="card-text fs-6">
              📧 <strong>Email:</strong> connect@newshub.com
            </p>
            <address className="card-text fs-6 mb-0">
              <strong>Address:</strong> <br />
               Sunset Boulevard<br />
              18501 
Los Angeles, CA 90069
United States
            </address>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
