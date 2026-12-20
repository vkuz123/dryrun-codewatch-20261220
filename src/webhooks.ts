/** Delivery settings for order webhooks. */
export const WEBHOOK_TIMEOUT_SECONDS = 5;

/** Only Owners may create webhook endpoints. */
export const WEBHOOK_CREATOR_ROLE = "owner";

export function deliveryDeadline(sentAt: Date): Date {
  return new Date(sentAt.getTime() + WEBHOOK_TIMEOUT_SECONDS * 1000);
}
