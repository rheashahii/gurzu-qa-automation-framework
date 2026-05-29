import { healthCheck } from '../../utils/apiHelpers';

// Health checks are lightweight API tests used to confirm that the backend is reachable.
// Update the expected status or response body to match the project API contract.
describe('Health Check API Test', () => {
  it('returns a healthy API response', () => {
    healthCheck().then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.exist;
    });
  });
});
