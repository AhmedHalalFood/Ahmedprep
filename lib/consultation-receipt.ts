export type ConsultationReceipt = "confirmed" | "notification_failed" | "confirmation_pending"

/** A saved lead may have an incomplete delivery, including a concurrent duplicate.
 * Only an explicit notification failure warrants the notification warning; missing status is not proof of delivery.
 */
export function consultationReceipt(result: { notified?: unknown; confirmation?: unknown }): ConsultationReceipt {
  if (result.notified === false) return "notification_failed"
  if (result.confirmation === "sent") return "confirmed"
  return "confirmation_pending"
}
