import db from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  const { username, password } = await req.json();
  if (!username || !password) {
    return Response.json({ error: 'Username and password required.' }, { status: 400 });
  }
  const exists = db.prepare('SELECT 1 FROM users WHERE username = ?').get(username);
  if (exists) {
    return Response.json({ error: 'Username already exists.' }, { status: 409 });
  }
  const hash = await bcrypt.hash(password, 10);
  db.prepare('INSERT INTO users (username, password, balance) VALUES (?, ?, 100000)').run(username, hash);
  return Response.json({ success: true });
}
