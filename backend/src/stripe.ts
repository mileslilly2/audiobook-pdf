import Stripe from "stripe";

const stripeSecret = process.env.STRIPE_SECRET_KEY!;
export const stripe = new Stripe(stripeSecret, {
  apiVersion: "2024-06-20",
});

export async function createCheckoutSession(customerEmail: string, priceId: string) {
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: customerEmail,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: process.env.FRONTEND_URL + "/dashboard?session=success",
    cancel_url: process.env.FRONTEND_URL + "/dashboard?session=cancel",
  });
  return session;
}
