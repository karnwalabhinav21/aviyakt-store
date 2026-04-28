import { useNavigate } from "react-router-dom";
// import "./CuratedCollections.css";

export default function CuratedCollections() {
  const navigate = useNavigate();

  return (
    <section className="curated-section">
      <div className="curated-grid">
        
        {/* Banarasi Silks */}
        <div
          className="curated-card"
          onClick={() => navigate("/collections/banarasi")}
        >
          <img
            src="/images/banarasi.jpg"
            alt="Banarasi Silks"
          />
          <div className="curated-overlay">
            <h3>Banarasi Silks</h3>
            <p>Woven in Varanasi</p>
            <span>Explore</span>
          </div>
        </div>

        {/* Handloom Classics */}
        <div
          className="curated-card"
          onClick={() => navigate("/collections/handloom")}
        >
          <img
            src="/images/handloom.jpg"
            alt="Handloom Classics"
          />
          <div className="curated-overlay">
            <h3>Handloom Classics</h3>
            <p>Crafted by Indian artisans</p>
            <span>Explore</span>
          </div>
        </div>

      </div>
    </section>
  );
}
