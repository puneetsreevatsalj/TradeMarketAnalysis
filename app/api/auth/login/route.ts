import db from '@/lib/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

export async function POST(req: Request) {
  const { username, password } = await req.json();
  if (!username || !password) {
    return Response.json({ error: 'Username and password required.' }, { status: 400 });
  }
  type UserRow = { username: string; password: string; balance: number };
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username) as UserRow | undefined;
  if (!user) {
    return Response.json({ error: 'Invalid credentials.' }, { status: 401 });
  }
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return Response.json({ error: 'Invalid credentials.' }, { status: 401 });
  }
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '7d' });
  return Response.json({ token, username, balance: user.balance });
}
