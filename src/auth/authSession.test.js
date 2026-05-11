import { clearAuthenticatedUser, readAuthenticatedUser, setAuthenticatedUser } from './authSession';

beforeEach(() => {
  clearAuthenticatedUser();
});

test('returns null when storage has invalid json', () => {
  const getItemSpy = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => '{invalid-json');

  expect(readAuthenticatedUser()).toBeNull();

  getItemSpy.mockRestore();
});

test('stores and clears authenticated user', () => {
  const user = { email: 'demo@doyouknow.app', role: 'host' };

  setAuthenticatedUser(user);
  expect(readAuthenticatedUser()).toEqual(user);

  clearAuthenticatedUser();
  expect(readAuthenticatedUser()).toBeNull();
});
