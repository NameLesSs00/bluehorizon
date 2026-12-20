import { UtmAttribution } from "@/shared/utils/utmTracker";

export interface CrmLeadWebhookPayload {
  name: string;
  phone: string;
  email?: string;
  bestTimeToContact?: string;
  budget?: string;
  timeframe?: string;
  notes?: string;
  projectName?: string;
  sourceSection: string;
  locale: string;
  utm: UtmAttribution;
  submittedAt: string;
}

export function buildFullNotes(payload: CrmLeadWebhookPayload): string {
  const utmParts = [
    payload.utm.utm_source ? `utm_source=${payload.utm.utm_source}` : null,
    payload.utm.utm_medium ? `utm_medium=${payload.utm.utm_medium}` : null,
    payload.utm.utm_campaign ? `utm_campaign=${payload.utm.utm_campaign}` : null,
    payload.utm.utm_term ? `utm_term=${payload.utm.utm_term}` : null,
    payload.utm.utm_content ? `utm_content=${payload.utm.utm_content}` : null,
    payload.utm.utm_id ? `utm_id=${payload.utm.utm_id}` : null,
    payload.utm.fbclid ? `fbclid=${payload.utm.fbclid}` : null,
    payload.utm.gclid ? `gclid=${payload.utm.gclid}` : null,
  ].filter(Boolean);

  return [
    payload.notes?.trim() ? `Notes: ${payload.notes.trim()}` : null,
    payload.budget ? `Budget: ${payload.budget}` : null,
    payload.timeframe ? `Timeframe: ${payload.timeframe}` : null,
    payload.bestTimeToContact ? `Best Time: ${payload.bestTimeToContact}` : null,
    payload.projectName ? `Project: ${payload.projectName}` : null,
    `Section: ${payload.sourceSection}`,
    `Lang: ${payload.locale.toUpperCase()}`,
    utmParts.length ? `UTM: ${utmParts.join("&")}` : null,
    payload.utm.landing_page ? `Page: ${payload.utm.landing_page}` : null,
  ]
    .filter(Boolean)
    .join(" | ");
}

export function buildMinimalCrmBody(
  payload: CrmLeadWebhookPayload
): Record<string, string> {
  return {
    full_name: payload.name.trim(),
    mobile: payload.phone.trim(),
  };
}

export function buildExtendedCrmBody(
  payload: CrmLeadWebhookPayload
): Record<string, string> {
  const fullNotes = buildFullNotes(payload);
  const body: Record<string, string> = {
    full_name: payload.name.trim(),
    mobile: payload.phone.trim(),
  };

  if (fullNotes) body.notes = fullNotes;
  if (payload.email?.trim()) body.email = payload.email.trim();
  if (payload.projectName?.trim()) body.project = payload.projectName.trim();
  if (payload.budget?.trim()) body.budget = payload.budget.trim();
  if (payload.timeframe?.trim()) body.timeframe = payload.timeframe.trim();
  if (payload.utm.utm_source) body.utm_source = payload.utm.utm_source;
  if (payload.utm.utm_medium) body.utm_medium = payload.utm.utm_medium;
  if (payload.utm.utm_campaign) body.utm_campaign = payload.utm.utm_campaign;
  if (payload.utm.utm_term) body.utm_term = payload.utm.utm_term;
  if (payload.utm.utm_content) body.utm_content = payload.utm.utm_content;
  if (payload.utm.utm_id) body.utm_id = payload.utm.utm_id;
  if (payload.utm.fbclid) body.fbclid = payload.utm.fbclid;
  if (payload.utm.gclid) body.gclid = payload.utm.gclid;
  if (payload.utm.landing_page) body.landing_page = payload.utm.landing_page;

  return body;
}
