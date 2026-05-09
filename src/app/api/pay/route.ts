import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // basic body validation
    if (!body.transactionId || !body.amount) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    // gateway simulation logic
    const rand = Math.random();

    // 15% Timeout (delay 8 seconds)
    if (rand < 0.15) {
      await new Promise(resolve => setTimeout(resolve, 8000));
      return NextResponse.json({ error: 'Gateway timeout' }, { status: 504 });
    }

    // 25% Failed
    if (rand < 0.40) { // 0.15 to 0.40
      await new Promise(resolve => setTimeout(resolve, 1500)); // normal processing time
      return NextResponse.json({ 
        status: 'Failed',
        reason: 'Insufficient funds'
      }, { status: 400 });
    }

    // 60% Success
    await new Promise(resolve => setTimeout(resolve, 1500)); // normal processing time
    return NextResponse.json({ 
      status: 'Success',
      transactionId: body.transactionId,
      timestamp: new Date().toISOString()
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
