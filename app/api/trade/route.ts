import db from '@/lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

export async function POST(req: Request) {
  const auth = req.headers.get('authorization');
  if (!auth) return Response.json({ error: 'No token' }, { status: 401 });
  const token = auth.replace('Bearer ', '');
  let username: string;
  try {
    username = (jwt.verify(token, JWT_SECRET) as { username: string }).username;
  } catch {
    return Response.json({ error: 'Invalid token' }, { status: 401 });
  }
  const { action, stock, quantity, price } = await req.json();
  if (!action || !stock || !quantity || !price) {
    return Response.json({ error: 'Missing trade fields' }, { status: 400 });
  }
  type UserRow = { balance: number };
  const user = db.prepare('SELECT balance FROM users WHERE username = ?').get(username) as UserRow | undefined;
  if (!user) return Response.json({ error: 'User not found' }, { status: 404 });
  let newBalance = user.balance;
  if (action === 'BUY') {
    const cost = quantity * price;
    if (cost > user.balance) return Response.json({ error: 'Insufficient balance' }, { status: 400 });
    newBalance -= cost;
  } else if (action === 'SELL') {
    newBalance += quantity * price;
  }
  db.prepare('UPDATE users SET balance = ? WHERE username = ?').run(newBalance, username);
  db.prepare('INSERT INTO trades (username, action, stock, quantity, price) VALUES (?, ?, ?, ?, ?)')
    .run(username, action, stock, quantity, price);
  return Response.json({ success: true, balance: newBalance });
}
