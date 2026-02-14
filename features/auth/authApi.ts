
import { User } from './authTypes';

const MOCK_USERS: User[] = [
  { id: '1', name: 'John Employee', email: 'employee@company.com', role: 'EMPLOYEE', createdAt: new Date().toISOString() },
  { id: '2', name: 'Sarah Manager', email: 'manager@company.com', role: 'MANAGER', createdAt: new Date().toISOString() },
];

export const mockAuthApi = {
  login: async ({ email, password }: any) => {
    await new Promise(r => setTimeout(r, 800));
    const user = MOCK_USERS.find(u => u.email === email);
    if (!user) throw new Error('User not found');
    if (password !== 'password') throw new Error('Invalid credentials');
    
    return {
      user,
      accessToken: 'mock-at-' + Math.random(),
      refreshToken: 'mock-rt-' + Math.random(),
    };
  },
  me: async () => {
    await new Promise(r => setTimeout(r, 400));
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('No token');
    // For demo, return the employee by default
    return MOCK_USERS[0];
  }
};
