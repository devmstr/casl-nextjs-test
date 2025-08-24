export const routesConfig = {
  public: {
    home: '/',
    login: '/auth/login',
    register: '/auth/register',
    forgetPassword: '/auth/forgot-password',
    about: '/about',
    '404': '/404'
  },
  protected: {
    dashboard: '/dashboard'
  },
  permissions: {
    '/dashboard': ['ADMIN', 'USER'],
    '/admin': ['ADMIN'],
    '/reports': ['ADMIN', 'MANAGER'],
    '/finance': ['ADMIN', 'ACCOUNTANT']
  }
}
