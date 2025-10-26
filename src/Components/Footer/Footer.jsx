import React from 'react'
import './footer.css'

function Footer() {
    return (
    <section className="footer pt-5">
  <div className="container-fluid  text-white text-center py-5">
    <div className="row justify-content-center gy-4">
      <div className="col-md-3">
        <h3 >LOCATION</h3>
        <p className="mb-0">2215 John Daniel Drive</p>
        <p>Clark, MO 65243</p>
      </div>

      <div className="col-md-3">
        <h3 >AROUND THE WEB</h3>
        <div className="d-flex justify-content-center gap-3 mt-3">
          <span className="social-icon">
            <i className="fa-brands fa-facebook-f"></i>
          </span>
          <span className="social-icon">
            <i className="fa-brands fa-twitter"></i>
          </span>
          <span className="social-icon">
            <i className="fa-brands fa-linkedin-in"></i>
          </span>
          <span className="social-icon">
            <i className="fa fa-globe"></i>
          </span>
        </div>
      </div>

      <div className="col-md-3">
        <h3 >ABOUT FREELANCER</h3>
        <p className="mt-2">
          Freelance is a free to use, MIT licensed Bootstrap theme created by
          Route
        </p>
      </div>
    </div>
  </div>
  
<div className=" copy-write text-center text-white p-4">Copyright © Your Website 2021</div>  
</section>


    )
}

export default Footer
