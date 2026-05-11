// components/App_Polecy.tsx
import React from "react";


const PolicyBoxes: React.FC = () => {
  return (
      <div className="container policyboxhead mt-5 mb-5">
        <div className="row">
          <div className="col-md-3">
            <div className="policybox">
              <div className="policyItem">
                <i className="fa fa-caret-right" aria-hidden="true"></i>
                <p>Fast Delivary</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policybox">
              <div className="policyItem">
                <i className="fa fa-laptop" aria-hidden="true"></i>
                <p>Custom Desgin</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policybox">
              <div className="policyItem">
                <i className="fa-solid fa-wallet"></i>
                <p>Money Save</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policybox">
              <div className="policyItem">
                <i className="fa-solid fa-headset"></i>
                <p>24/7 Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default PolicyBoxes;
