
export const getDemoCredentials = (userType: 'admin' | 'user') => {
  if (userType === 'admin') {
    return {
      email: 'admin@netvision.fr',
      password: 'Admin123'
    };
  } else {
    return {
      email: 'jean.dupont@netvision.fr',
      password: 'User123'
    };
  }
};
