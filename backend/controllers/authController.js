import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { createAccessToken, createRefreshToken, hashToken, refreshCookieOptions } from '../utils/tokens.js';

const safeUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone, address: user.address });
const issueTokens = async (user, res) => {
  const refresh = createRefreshToken(user);
  user.refreshTokenHash = hashToken(refresh);
  await user.save();
  res.cookie('pawhome_refresh', refresh, refreshCookieOptions());
  return createAccessToken(user);
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone, address } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
  if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters.' });
  if (role && !['adopter', 'shelter'].includes(role)) return res.status(400).json({ message: 'Invalid registration role.' });
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ message: 'Email is already registered.' });
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: passwordHash, role: role || 'adopter', phone, address });
  const accessToken = await issueTokens(user, res);
  res.status(201).json({ user: safeUser(user), accessToken });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || '').toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
  const accessToken = await issueTokens(user, res);
  res.json({ user: safeUser(user), accessToken });
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies.pawhome_refresh;
  if (!token) return res.status(401).json({ message: 'Refresh session missing.' });
  let payload;
  try { payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET); }
  catch { return res.status(401).json({ message: 'Refresh session expired. Please log in again.' }); }
  const user = await User.findById(payload.sub).select('+refreshTokenHash');
  if (!user || !user.refreshTokenHash || user.refreshTokenHash !== hashToken(token)) {
    return res.status(401).json({ message: 'Refresh session is no longer valid.' });
  }
  const accessToken = await issueTokens(user, res);
  res.json({ accessToken, user: safeUser(user) });
});

export const logout = asyncHandler(async (req, res) => {
  const token = req.cookies.pawhome_refresh;
  if (token) {
    try {
      const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
      const user = await User.findById(payload.sub).select('+refreshTokenHash');
      if (user && user.refreshTokenHash === hashToken(token)) {
        user.refreshTokenHash = null;
        await user.save();
      }
    } catch {}
  }
  res.clearCookie('pawhome_refresh', { ...refreshCookieOptions(), maxAge: undefined });
  res.json({ message: 'Logged out successfully.' });
});

export const me = asyncHandler(async (req, res) => res.json({ user: safeUser(req.user) }));
