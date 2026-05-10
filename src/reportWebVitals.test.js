import reportWebVitals from './reportWebVitals';

test('can be called with a function callback', () => {
  expect(() => reportWebVitals(jest.fn())).not.toThrow();
});

test('can be called without a callback', () => {
  expect(() => reportWebVitals()).not.toThrow();
});
