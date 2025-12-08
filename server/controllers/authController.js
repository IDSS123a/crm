import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('Login attempt:', { email });

    // Validation
    if (!email || !password) {
      console.warn('Missing email or password');
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Mock user database (replace with real DB query)
    const users = [
      { id: 1, email: 'admin@idss.com', password: 'password123', role: 'admin' },
      { id: 2, email: 'user@idss.com', password: 'password123', role: 'user' }
    ];

    const user = users.find(u => u.email === email);
    
    if (!user) {
      console.warn('User not found:', email);
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (user.password !== password) {
      console.warn('Password mismatch for:', email);
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('Login successful for:', email);
    
    return res.status(200).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error.message, error.stack);
    return res.status(500).json({ 
      error: 'Login failed', 
      message: error.message 
    });
  }
};

export const logout = async (req, res) => {
  try {
    console.log('Logout request');
    return res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error.message);
    return res.status(500).json({ error: 'Logout failed' });
  }
};
