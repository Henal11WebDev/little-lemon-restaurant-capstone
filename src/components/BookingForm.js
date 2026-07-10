import React, { useState } from 'react';

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState('None');
  const [seating, setSeating] = useState('Indoor');
  const [email, setEmail] = useState('');
  const [comments, setComments] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);

  const handleDateChange = (e) => {
    const chosenDate = e.target.value;
    setDate(chosenDate);
    dispatch({ type: 'UPDATE_TIMES', payload: chosenDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && date && time && guests >= 1) {
      submitForm({ date, time, guests, occasion, seating, email, comments });
    }
  };

  const isEmailInvalid = emailTouched && (!email || !email.includes('@'));

  return (
    <form onSubmit={handleSubmit} className="res-form" aria-label="Table Reservation Form">
      <h3>Book Your Table</h3>
      
      <div className="form-group">
        <label htmlFor="res-email">Email Address</label>
        <input 
          type="email" id="res-email" required placeholder="you@example.com" 
          value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setEmailTouched(true)}
          aria-required="true" aria-invalid={isEmailInvalid ? "true" : "false"}
          style={{ borderColor: isEmailInvalid ? '#FF4D4D' : '#CCD0CF' }}
        />
        {isEmailInvalid && <span style={{ color: '#FF4D4D', fontSize: '0.85rem' }}>⚠️ Enter a valid email address.</span>}
      </div>

      <div className="form-group">
        <label htmlFor="res-date">Choose Date</label>
        <input type="date" id="res-date" required value={date} onChange={handleDateChange} aria-required="true" />
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose Time</label>
        <select id="res-time" required value={time} onChange={(e) => setTime(e.target.value)} aria-required="true">
          <option value="">Select a time slot</option>
          {availableTimes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of Diners</label>
        <input type="number" id="guests" min="1" max="10" required value={guests} onChange={(e) => setGuests(parseInt(e.target.value))} aria-required="true" />
      </div>

      <div className="form-group">
        <label htmlFor="seating">Seating Preference</label>
        <select id="seating" value={seating} onChange={(e) => setSeating(e.target.value)}>
          <option value="Indoor">Standard Indoor</option>
          <option value="Outdoor">Outdoor Terrace</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
          <option value="None">Select occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
        </select>
      </div>

      <button type="submit" aria-label="On Click" className="submit-btn" disabled={isEmailInvalid}>
        Confirm Reservation
      </button>
    </form>
  );
}

export default BookingForm;
