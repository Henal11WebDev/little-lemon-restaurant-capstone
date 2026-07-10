import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './components/BookingForm';
import { initializeTimes, updateTimes } from './components/Main';

test('Renders the BookingForm heading label correctly', () => {
    const mockTimes = ['17:00', '18:00'];
    render(<BookingForm availableTimes={mockTimes} dispatch={jest.fn()} submitForm={jest.fn()} />);
    const headingElement = screen.getByText(/Book Your Table/i);
    expect(headingElement).toBeInTheDocument();
});

test('initializeTimes communicates with fetchAPI and returns a populated array of slots', () => {
    const results = initializeTimes();
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);
});

test('updateTimes receives date arguments and updates slot matrices from fetchAPI', () => {
    const mockPreviousState = ['17:00', '18:00'];
    const mockAction = { type: 'UPDATE_TIMES', payload: '2026-07-10' };
    const results = updateTimes(mockPreviousState, mockAction);
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);
});

test('Form inputs enforce required attributes and numerical constraints natively', () => {
    render(<BookingForm availableTimes={['17:00']} dispatch={jest.fn()} submitForm={jest.fn()} />);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const guestsInput = screen.getByLabelText(/Number of Diners/i);
    expect(emailInput).toBeRequired();
    expect(guestsInput).toBeRequired();
    expect(guestsInput).toHaveAttribute('min', '1');
    expect(guestsInput).toHaveAttribute('max', '10');
});
