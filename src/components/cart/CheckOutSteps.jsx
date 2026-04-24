import React from "react";
import { Link } from "react-router-dom";

const CheckOutSteps = ({ shipping, confirmOrder, paymentMethod }) => {
  const steps = [
    {
      id: 1,
      name: "Shipping",
      icon: "fas fa-shipping-fast",
      isActive: shipping,
      isCompleted: shipping,
      link: "/shipping",
      description: "Delivery Details",
    },
    {
      id: 2,
      name: "Confirm Order",
      icon: "fas fa-check-circle",
      isActive: confirmOrder,
      isCompleted: confirmOrder,
      link: "/confirm_order",
      description: "Review Order",
    },
    {
      id: 3,
      name: "Payment",
      icon: "fas fa-credit-card",
      isActive: paymentMethod,
      isCompleted: paymentMethod,
      link: "/payment_method",
      description: "Complete Payment",
    },
  ];

  return (
    <div className="container-fluid px-4 py-5">
      <div className="row justify-content-center">
        <div className="col-12">
          {/* Desktop/Tablet Progress Bar */}
          <div className="d-none d-md-block">
            <div className="checkout-progress-container">
              <div className="progress-wrapper">
                {steps.map((step, index) => (
                  <div key={step.id} className="step-container">
                    {/* Step Circle */}
                    <div className="step-circle-wrapper">
                      {step.isCompleted ? (
                        <Link to={step.link} className="step-link">
                          <div className="step-circle completed">
                            <i className={`${step.icon} step-icon`}></i>
                          </div>
                        </Link>
                      ) : step.isActive ? (
                        <Link to={step.link} className="step-link">
                          <div className="step-circle active">
                            <i className={`${step.icon} step-icon`}></i>
                          </div>
                        </Link>
                      ) : (
                        <div className="step-circle inactive">
                          <i className={`${step.icon} step-icon`}></i>
                        </div>
                      )}
                    </div>

                    {/* Step Label */}
                    <div className="step-label">
                      <h6
                        className={`mb-1 ${
                          step.isActive
                            ? "text-primary"
                            : step.isCompleted
                            ? "text-success"
                            : "text-muted"
                        }`}
                      >
                        {step.name}
                      </h6>
                      <small className="text-muted">{step.description}</small>
                    </div>

                    {/* Connecting Line */}
                    {index < steps.length - 1 && (
                      <div
                        className={`connecting-line ${
                          step.isCompleted ? "completed" : "incomplete"
                        }`}
                      ></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Progress Steps */}
          <div className="d-md-none">
            <div className="mobile-progress-container">
              <div className="mobile-progress-header mb-4">
                <h5 className="text-center text-dark fw-bold mb-2">
                  Checkout Progress
                </h5>
                <div className="progress-bar-container">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${
                          steps.filter((step) => step.isCompleted).length *
                          33.33
                        }%`,
                      }}
                    ></div>
                  </div>
                  <div className="progress-text">
                    Step {steps.filter((step) => step.isCompleted).length} of{" "}
                    {steps.length}
                  </div>
                </div>
              </div>

              <div className="mobile-steps">
                {steps.map((step, index) => (
                  <div key={step.id} className="mobile-step-item">
                    <div className="mobile-step-content">
                      <div className="mobile-step-icon-wrapper">
                        {step.isCompleted ? (
                          <Link to={step.link} className="mobile-step-link">
                            <div className="mobile-step-icon completed">
                              <i className={`${step.icon} mobile-icon`}></i>
                            </div>
                          </Link>
                        ) : step.isActive ? (
                          <Link to={step.link} className="mobile-step-link">
                            <div className="mobile-step-icon active">
                              <i className={`${step.icon} mobile-icon`}></i>
                            </div>
                          </Link>
                        ) : (
                          <div className="mobile-step-icon inactive">
                            <i className={`${step.icon} mobile-icon`}></i>
                          </div>
                        )}
                      </div>

                      <div className="mobile-step-info">
                        <h6
                          className={`mb-1 ${
                            step.isActive
                              ? "text-primary"
                              : step.isCompleted
                              ? "text-success"
                              : "text-muted"
                          }`}
                        >
                          {step.name}
                        </h6>
                        <small className="text-muted">{step.description}</small>
                      </div>

                      {step.isActive && (
                        <div className="mobile-step-indicator">
                          <span className="badge bg-primary">Current</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Desktop/Tablet Styles */
        .checkout-progress-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .progress-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          padding: 2rem 0;
        }

        .step-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          flex: 1;
        }

        .step-circle-wrapper {
          margin-bottom: 1rem;
        }

        .step-link {
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .step-link:hover {
          transform: scale(1.1);
        }

        .step-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .step-circle.completed {
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: white;
        }

        .step-circle.active {
          background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
          color: white;
          animation: pulse 2s infinite;
        }

        .step-circle.inactive {
          background: #e9ecef;
          color: #6c757d;
        }

        .step-icon {
          font-size: 1.2rem;
        }

        .step-label {
          text-align: center;
        }

        .step-label h6 {
          font-weight: 600;
          font-size: 0.9rem;
        }

        .connecting-line {
          position: absolute;
          top: 30px;
          left: 50%;
          width: 100%;
          height: 3px;
          background: #e9ecef;
          z-index: -1;
        }

        .connecting-line.completed {
          background: linear-gradient(90deg, #28a745 0%, #20c997 100%);
        }

        .connecting-line.incomplete {
          background: #e9ecef;
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(0, 123, 255, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(0, 123, 255, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(0, 123, 255, 0);
          }
        }

        /* Mobile Styles */
        .mobile-progress-container {
          padding: 1rem;
        }

        .mobile-progress-header {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .progress-bar-container {
          margin-top: 1rem;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background: #e9ecef;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #007bff 0%, #0056b3 100%);
          border-radius: 4px;
          transition: width 0.5s ease;
        }

        .progress-text {
          text-align: center;
          font-size: 0.8rem;
          color: #6c757d;
          font-weight: 500;
        }

        .mobile-steps {
          margin-top: 1rem;
        }

        .mobile-step-item {
          background: white;
          border-radius: 12px;
          margin-bottom: 1rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .mobile-step-content {
          display: flex;
          align-items: center;
          padding: 1rem;
        }

        .mobile-step-icon-wrapper {
          margin-right: 1rem;
        }

        .mobile-step-link {
          text-decoration: none;
        }

        .mobile-step-icon {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .mobile-step-icon.completed {
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: white;
        }

        .mobile-step-icon.active {
          background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
          color: white;
        }

        .mobile-step-icon.inactive {
          background: #e9ecef;
          color: #6c757d;
        }

        .mobile-icon {
          font-size: 1rem;
        }

        .mobile-step-info {
          flex: 1;
        }

        .mobile-step-info h6 {
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 0.2rem;
        }

        .mobile-step-indicator {
          margin-left: auto;
        }

        /* Responsive adjustments */
        @media (max-width: 576px) {
          .mobile-step-content {
            padding: 0.8rem;
          }

          .mobile-step-icon {
            width: 40px;
            height: 40px;
          }

          .mobile-icon {
            font-size: 0.9rem;
          }
        }

        @media (min-width: 768px) and (max-width: 991px) {
          .step-circle {
            width: 50px;
            height: 50px;
          }

          .step-icon {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default CheckOutSteps;
