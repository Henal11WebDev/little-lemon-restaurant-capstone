import React, { useReducer, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from './BookingForm';
import { fetchAPI, submitAPI } from '../api';

export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return fetchAPI(action.payload);
    default:
      return state;
  }
};

export const initializeTimes = () => {
  const todayString = new Date().toISOString().split('T')[0];
  return fetchAPI(todayString);
};

function Main() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const navigate = useNavigate();

  useEffect(() => {
    const todayString = new Date().toISOString().split('T')[0];
    dispatch({ type: 'UPDATE_TIMES', payload: todayString });
  }, []);

  const submitForm = (formData) => {
    const isSuccess = submitAPI(formData);
    if (isSuccess) { 
      navigate('/confirmed'); 
    }
  };

  return (
    <main className="main-content">
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
    </main>
  );
}

export default Main;
