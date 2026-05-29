import { loginByApi } from '../../utils/apiHelpers';

// API tests validate backend behavior without using the browser UI.
// Keep endpoint paths in reusable helpers when multiple tests need the same request.
describe('Login API Test', () => {
  it('returns a successful response for valid login credentials', () => {
    loginByApi().then((response) => {
      expect(response.status).to.be.oneOf([200, 201]);
      expect(response.body).to.exist;
    });
  });

  it('rejects invalid login credentials', () => {
    loginByApi('invalid-user@example.com', 'wrong-password').then((response) => {
      expect(response.status).to.be.oneOf([400, 401, 403]);
    });
  });
});
