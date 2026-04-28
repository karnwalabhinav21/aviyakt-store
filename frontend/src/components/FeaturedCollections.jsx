export default function FeaturedCollections() {
  return (
    <section className="collections">
      <h2 className="section-title">Curated Collections</h2>

      <div className="collection-grid">
        <div className="collection-card">
          <img src="https://folzzrzezgmcxlzsirwq.supabase.co/storage/v1/object/public/products/photo-1727430228383-aa1fb59db8bf.avif" />
          <div className="overlay">
            <h3>Banarasi Silks</h3>
            <p>From Varanasi · Handwoven</p>
          </div>
        </div>

        <div className="collection-card">
          <img src="https://folzzrzezgmcxlzsirwq.supabase.co/storage/v1/object/public/products/photo-1727430228383-aa1fb59db8bf.avif" />
          <div className="overlay">
            <h3>Everyday Elegance</h3>
            <p>Light drapes · Modern living</p>
          </div>
        </div>

        <div className="collection-card wide">
          <img src="https://folzzrzezgmcxlzsirwq.supabase.co/storage/v1/object/public/products/photo-1727430228383-aa1fb59db8bf.avif" />
          <div className="overlay">
            <h3>Menswear</h3>
            <p>Coming Soon</p>
          </div>
        </div>
      </div>
    </section>
  );
}