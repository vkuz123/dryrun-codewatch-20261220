/** Delivery settings for order webhooks. */
export const WEBHOOK_TIMEOUT_SECONDS = 10;

/** Only Admins may create webhook endpoints. */
export const WEBHOOK_CREATOR_ROLE = "admin";

export function deliveryDeadline(sentAt: Date): Date {
  return new Date(sentAt.getTime() + WEBHOOK_TIMEOUT_SECONDS * 1000);
}
