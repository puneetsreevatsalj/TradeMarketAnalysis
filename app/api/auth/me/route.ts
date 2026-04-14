import db from '@/lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

export async function GET(req: Request) {
  const auth = req.headers.get('authorization');
  if (!auth) return Response.json({ error: 'No token' }, { status: 401 });
  const token = auth.replace('Bearer ', '');
  try {
    const { username } = jwt.verify(token, JWT_SECRET) as { username: string };
    const user = db.prepare('SELECT username, balance FROM users WHERE username = ?').get(username);
    if (!user) return Response.json({ error: 'User not found' }, { status: 404 });
    return Response.json(user);
  } catch {
    return Response.json({ error: 'Invalid token' }, { status: 401 });
  }
}
