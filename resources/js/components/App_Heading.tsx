import React from "react";
interface Heading{
  heading:string
}
const Heading: React.FC <Heading>= ({heading}) => {
    
  return(

      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="heading_left">
              <h1>{heading}</h1>
              <div className="head_border"></div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default Heading;