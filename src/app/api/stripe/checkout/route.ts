import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getPlanById } from '@/lib/plans';
import { CheckoutSessionRequest } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body: CheckoutSessionRequest = await req.json();
    const { planId, mode, vesselCount = 1 } = body;

    const plan = getPlanById(planId);
    if (!plan) {
      return NextResponse.json({ error: 'Invalid plan selected.' }, { status: 400 });
    }
    if (plan.comingSoon) {
      return NextResponse.json(
        { error: 'This waterway is not yet available for purchase.' },
        { status: 400 }
      );
    }

    const isOpsManager = mode === 'ops-manager';
    const unitAmountCents = isOpsManager
      ? plan.opsManagerPrice * 100
      : plan.agentProPrice * 100;

    const planLabel = isOpsManager
      ? `${plan.flag} ${plan.name} — Ops Manager`
      : `${plan.flag} ${plan.name} — Agent Pro`;

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `CanalClear · ${planLabel}`,
              description: isOpsManager
                ? `Maritime compliance automation · ${plan.name} · billed per vessel/month`
                : `Maritime compliance automation · ${plan.name} · unlimited clients`,
              metadata: { planId, mode },
            },
            unit_amount: unitAmountCents,
            recurring: { interval: 'month' },
          },
          // Ops Manager: quantity = vessel count so total = unitPrice × vessels
          quantity: isOpsManager ? Math.max(1, vesselCount) : 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/pricing?canceled=true`,
      allow_promotion_codes: true,
      billing_address_collection: 'required',
      metadata: { planId, mode, vesselCount: String(vesselCount) },
      subscription_data: {
        metadata: { planId, mode, vesselCount: String(vesselCount) },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const error = err as Error;
    console.error('[stripe/checkout] error:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
