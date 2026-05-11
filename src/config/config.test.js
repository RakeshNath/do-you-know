describe('config', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  test('uses fallback values when env vars are not provided', () => {
    delete process.env.REACT_APP_APP_NAME;
    const config = require('./config').default;

    expect(config.appName).toBe('Do You Know');
  });

  test('uses env values when provided', () => {
    process.env.REACT_APP_APP_NAME = 'Do You Know Test';
    const config = require('./config').default;

    expect(config.appName).toBe('Do You Know Test');
  });
});
