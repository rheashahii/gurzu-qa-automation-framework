export const randomEmail = (prefix = 'qa') => {
  return `${prefix}+${Date.now()}@example.com`;
};

export const buildUser = (overrides = {}) => {
  return {
    email: randomEmail(),
    password: 'Password123!',
    ...overrides
  };
};
