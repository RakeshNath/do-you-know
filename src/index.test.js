import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';

jest.mock('react-dom/client', () => ({
  createRoot: jest.fn(() => ({
    render: jest.fn(),
  })),
}));

jest.mock('./reportWebVitals', () => jest.fn());

jest.mock('./App', () => () => null);

test('boots app by creating root, rendering app, and calling web vitals', () => {
  document.body.innerHTML = '<div id="root"></div>';

  jest.isolateModules(() => {
    require('./index');
  });

  expect(ReactDOM.createRoot).toHaveBeenCalledWith(document.getElementById('root'));

  const rootApi = ReactDOM.createRoot.mock.results[0].value;
  expect(rootApi.render).toHaveBeenCalledTimes(1);
  expect(reportWebVitals).toHaveBeenCalledTimes(1);
});
