beforeEach(() => {
  jest.resetModules();
  jest.clearAllMocks();
});

test('boots app by creating root, rendering app, and calling web vitals', () => {
  const mockRender = jest.fn();
  const mockCreateRoot = jest.fn(() => ({ render: mockRender }));
  const mockReportWebVitals = jest.fn();

  document.body.innerHTML = '<div id="root"></div>';

  jest.doMock('react-dom/client', () => ({
    createRoot: mockCreateRoot,
  }));
  jest.doMock('./reportWebVitals', () => mockReportWebVitals);
  jest.doMock('./App', () => () => null);

  jest.isolateModules(() => {
    require('./index');
  });

  expect(mockCreateRoot).toHaveBeenCalledWith(document.getElementById('root'));
  expect(mockRender).toHaveBeenCalledTimes(1);
  expect(mockReportWebVitals).toHaveBeenCalledTimes(1);
});
