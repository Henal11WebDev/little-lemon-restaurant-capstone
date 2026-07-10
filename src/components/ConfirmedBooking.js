import React from 'react';

function ConfirmedBooking() {
  return (
    <div className="confirmation-page" style={{ padding: "5rem 2rem", textAlign: "center" }}>
      <h2 style={{ color: "#495E57", fontSize: "2.5rem" }}>Reservation Confirmed!</h2>
      <p style={{ fontSize: "1.2rem", maxWidth: "600px", margin: "1.5rem auto", lineHeight: "1.6" }}>
        Thank you for choosing Little Lemon! Your table has been successfully reserved. A detailed confirmation voucher has been dispatched to your email address.
      </p>
      <div style={{ fontSize: "5rem", margin: "2rem 0" }}>✅</div>
    </div>
  );
}

export default ConfirmedBooking;
