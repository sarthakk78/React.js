 import { useRouteError } from "react-router-dom";
 
 const Error=()=>{
   const err=useRouteError();
    return(
<main className="nf-page" role="main" aria-labelledby="nf-title">
    <div className="nf-bg-shape nf-bg-shape--1" aria-hidden="true"></div>
    <div className="nf-bg-shape nf-bg-shape--2" aria-hidden="true"></div>

    <section className="nf-card">
  <h3>{err.status} :{ err.statusText}</h3>
     
      <div className="cat-stage" aria-hidden="true">
        <div className="cat-question">?</div>
        <div className="cat-question cat-question--small">?</div>

        <div className="cat">
          <div className="cat-ear cat-ear--left">
            <div className="cat-ear-inner"></div>
          </div>
          <div className="cat-ear cat-ear--right">
            <div className="cat-ear-inner"></div>
          </div>

          <div className="cat-head">
            <div className="cat-stripe cat-stripe--1"></div>
            <div className="cat-stripe cat-stripe--2"></div>
            <div className="cat-stripe cat-stripe--3"></div>

            <div className="cat-eyes">
              <div className="cat-eye">
                <div className="cat-pupil">
                  <div className="cat-sparkle"></div>
                </div>
              </div>
              <div className="cat-eye">
                <div className="cat-pupil">
                  <div className="cat-sparkle"></div>
                </div>
              </div>
            </div>

            <div className="cat-cheek cat-cheek--left"></div>
            <div className="cat-cheek cat-cheek--right"></div>

            <div className="cat-nose"></div>
            <div className="cat-mouth">
              <span className="cat-mouth-left"></span>
              <span className="cat-mouth-right"></span>
            </div>

            <div className="cat-whiskers cat-whiskers--left">
              <span></span>
              <span></span>
            </div>
            <div className="cat-whiskers cat-whiskers--right">
              <span></span>
              <span></span>
            </div>
          </div>

          <div className="cat-body">
            <div className="cat-belly"></div>
          </div>

          <div className="cat-tail"></div>

          <div className="cat-paws">
            <div className="cat-paw"></div>
            <div className="cat-paw"></div>
          </div>
        </div>

        <div className="cat-shadow"></div>
      </div>

      
      <div className="nf-code" aria-label="404">
        <span>4</span>
        <span className="nf-code-zero">0</span>
        <span>4</span>
      </div>

      <h1 id="nf-title" className="nf-title">Oops! Our cat couldn't find that page.</h1>
      <p className="nf-description">
        It looks like this page wandered off somewhere or never existed in the
        first place.
      </p>

      <a href="/" className="nf-btn">Back to Safety</a>
    </section>
  </main>
    )
 }


 export default Error;