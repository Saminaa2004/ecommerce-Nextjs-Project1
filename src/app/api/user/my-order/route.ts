import { auth } from '@/auth';
import connectDb from '@/lib/db';
import Order from '@/models/order.model';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    await connectDb();
    const session = await auth();
    const order = await Order.find({
      user: session.user.id,
    })
      .populate('user')
      .sort({ createdAt: -1 });
    if (!order) {
      return NextResponse.json({ message: 'order not Found' }, { status: 400 });
    }
    return NextResponse.json(order, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: `Order fetch error ${error}` },
      { status: 500 },
    );
  }
}
