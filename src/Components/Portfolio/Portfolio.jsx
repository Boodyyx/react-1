
import port1 from '../../assets/port1.png'
import port2 from '../../assets/port2.png'
import port3 from '../../assets/port3.png'
import './portfolio.css'
function Portfolio() {
       

const openImage = (src, alt = "") => {
  const overlay = document.createElement("div");
  overlay.className = "image-overlay";
  overlay.innerHTML = `
    <div class="image-box">
      <img src="${src}" alt="${alt}" />
    </div>
  `;

  // close on click or ESC
  const close = () => {
    document.removeEventListener("keydown", onKey);
    overlay.remove();
    document.body.classList.remove("no-scroll");
  };
  const onKey = (e) => e.key === "Escape" && close();

  overlay.addEventListener("click", close);
  document.addEventListener("keydown", onKey);

  document.body.classList.add("no-scroll");
  document.body.appendChild(overlay);
};

    
    return (
     <section className="py-5 min-vh-100 mt-5 portfolio-section">
  <div className="container-xl pt-5">
    {/* Title + star divider */}
    <h2 className="text-center fw-bold display-6 mb-2">PORTFOLIO COMPONENT</h2>
    <div className="d-flex align-items-center justify-content-center gap-3 mb-5">
      <span className="divider-line"></span>
      <i className="fa-solid fa-star"></i>
      <span className="divider-line"></span>
    </div>

    {/* Grid */}
    <div className="row g-4">
      {/* Card 1 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <div className="card portfolio-card rounded-4 border-0 bg-rose">
          <div className="card-body d-flex align-items-center justify-content-center p-4 position-relative">
           <img
  src={port1}
  alt="Cabin"
  className="portfolio-img"
  onClick={() => openImage(port1, "Cabin")}
/>

             <div
            className="img-layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center"
            
          >
            <i className="text-white fa-solid fa-plus fa-6x"></i>
          </div>
          </div>
         
        </div>
      </div>

      {/* Card 2 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <div className="card portfolio-card rounded-4 border-0 bg-teal">
          <div className="card-body d-flex align-items-center justify-content-center p-4">
            <img src={port2} alt={port2} className="portfolio-img"  onClick={() => openImage(port2, "Cabin")}/>
             <div
            className="img-layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center"
            
          >
            <i className="text-white fa-solid fa-plus fa-6x"></i>
          </div>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <div className="card portfolio-card rounded-4 border-0 bg-ink">
          <div className="card-body d-flex align-items-center justify-content-center p-4">
            <img src={port3} alt={port3} className="portfolio-img"  onClick={() => openImage(port3, "Cabin")}/>
             <div
            className="img-layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center"
            
          >
            <i className="text-white fa-solid fa-plus fa-6x"></i>
          </div>
          </div>
        </div>
      </div>

      <div className="col-12 col-sm-6 col-lg-4">
        <div className="card portfolio-card rounded-4 border-0 bg-rose">
          <div className="card-body d-flex align-items-center justify-content-center p-4">
            <img src={port1} alt={port1} className="portfolio-img"  onClick={() => openImage(port1, "Cabin")} />
             <div
            className="img-layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center"
            
          >
            <i className="text-white fa-solid fa-plus fa-6x"></i>
          </div>
          </div>
        </div>
      </div>

      <div className="col-12 col-sm-6 col-lg-4">
        <div className="card portfolio-card rounded-4 border-0 bg-teal">
          <div className="card-body d-flex align-items-center justify-content-center p-4">
            <img src={port2} alt={port2} className="portfolio-img"  onClick={() => openImage(port2, "Cabin")} />
             <div
            className="img-layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center"
            
          >
            <i className="text-white fa-solid fa-plus fa-6x"></i>
          </div>
          </div>
        </div>
      </div>

      <div className="col-12 col-sm-6 col-lg-4">
        <div className="card portfolio-card rounded-4 border-0 bg-ink">
          <div className="card-body d-flex align-items-center justify-content-center p-4">
            <img src={port3} alt={port3} className="portfolio-img"  onClick={() => openImage(port3, "Cabin")} />
             <div
            className="img-layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center"
            
          >
            <i className="text-white fa-solid fa-plus fa-6x"></i>
          </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
    )
}

export default Portfolio
