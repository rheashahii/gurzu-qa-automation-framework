const getApiBaseUrl = () => Cypress.env('API_BASE_URL') || Cypress.config('baseUrl');

const buildApiUrl = (endpoint) => {
  if (endpoint.startsWith('http')) {
    return endpoint;
  }

  const baseUrl = getApiBaseUrl().replace(/\/$/, '');
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  return `${baseUrl}${path}`;
};

export const apiRequest = ({ method = 'GET', endpoint, body, headers = {}, failOnStatusCode = false }) => {
  return cy.request({
    method,
    url: buildApiUrl(endpoint),
    body,
    headers,
    failOnStatusCode
  });
};

export const loginByApi = (email = Cypress.env('TEST_EMAIL'), password = Cypress.env('TEST_PASSWORD')) => {
  return apiRequest({
    method: 'POST',
    endpoint: '/auth/login',
    body: {
      email,
      password
    }
  });
};

export const healthCheck = () => {
  return apiRequest({
    method: 'GET',
    endpoint: '/health'
  });
};
