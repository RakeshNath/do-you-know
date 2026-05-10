import { waitFor } from '@testing-library/react';
import reportWebVitals from './reportWebVitals';
import { getCLS, getFCP, getFID, getLCP, getTTFB } from 'web-vitals';

jest.mock('web-vitals', () => ({
  getCLS: jest.fn(),
  getFID: jest.fn(),
  getFCP: jest.fn(),
  getLCP: jest.fn(),
  getTTFB: jest.fn(),
}));

test('registers all web-vitals handlers when callback is provided', async () => {
  const onPerfEntry = jest.fn();

  reportWebVitals(onPerfEntry);

  await waitFor(() => {
    expect(getCLS).toHaveBeenCalledWith(onPerfEntry);
    expect(getFID).toHaveBeenCalledWith(onPerfEntry);
    expect(getFCP).toHaveBeenCalledWith(onPerfEntry);
    expect(getLCP).toHaveBeenCalledWith(onPerfEntry);
    expect(getTTFB).toHaveBeenCalledWith(onPerfEntry);
  });
});

test('does nothing when callback is not a function', () => {
  reportWebVitals(undefined);

  expect(getCLS).toHaveBeenCalledTimes(0);
  expect(getFID).toHaveBeenCalledTimes(0);
  expect(getFCP).toHaveBeenCalledTimes(0);
  expect(getLCP).toHaveBeenCalledTimes(0);
  expect(getTTFB).toHaveBeenCalledTimes(0);
});
