import { saveLead } from "../lib/leads.mts";

const read = (data: Record<string, string>, field: string, limit: number) =>
  typeof data[field] === "string" ? data[field].trim().slice(0, limit) : "";

export default {
  async formSubmitted({ data }: { data: Record<string, string> }) {
    // The platform invokes this handler only for verified Netlify Forms submissions.
    const requestId = read(data, "nexiaRequestId", 37);
    if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(requestId) || read(data, "website", 1)) return;

    const firstName = read(data, "firstName", 80);
    const lastName = read(data, "lastName", 80);
    const email = read(data, "email", 160);
    const phone = read(data, "phone", 40);
    const message = read(data, "message", 4000);
    if (!firstName || !lastName || !message || (!email && !phone)) return;

    await saveLead({
      id: `form-${requestId}`,
      created_at: new Date().toISOString(),
      status: "new",
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      company: read(data, "company", 160),
      country_code: read(data, "countryCode", 8),
      service: read(data, "service", 80),
      client_profile: read(data, "clientProfile", 80),
      project_stage: read(data, "projectStage", 80),
      discovery_source: read(data, "discoverySource", 120),
      message,
      notes: read(data, "notes", 4000),
    }, { onlyIfNew: true });
  },
};
