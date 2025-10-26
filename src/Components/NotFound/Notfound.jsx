
import notFoundImg from "../../assets/download.jpg";


export default function NotFound() {


  return (
    <>
      <section className=" min-vh-100 py-5 d-flex justify-content-center align-items-center">
        <div className="container mt-5 d-flex flex-column justify-content-center align-items-center">
          <img src={notFoundImg} alt="" className=" d-block w-100" />
         
        </div>
        
      </section>
    </>
  );
}
