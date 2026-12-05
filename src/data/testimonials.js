/*
 * Client testimonials shown on the home page.
 *
 * Replace the SAMPLE entries below with real quotes from real clients
 * (get their permission to publish their name and organisation).
 * Then remove `sample: true` from each one: the yellow "Sample" badge
 * disappears and the quote shows as a normal testimonial.
 *
 * Fields:
 *   quote        what the client said (keep it to 2–3 sentences)
 *   name         the person's name
 *   role         their job title
 *   organisation their school, business or SACCO
 *   product      slug of the product they use: 'school', 'accounting', 'pos' or 'sacco'
 *   sample       true = placeholder, shows a "Sample" badge. Delete this line for real quotes.
 */
export const testimonials = [
  {
    quote: 'Replace this with a real quote from a school client. For example, what changed for the bursar or for parents after they started using the system.',
    name: 'Client name',
    role: 'Head teacher',
    organisation: 'School name',
    product: 'school',
    sample: true,
  },
  {
    quote: 'Replace this with a real quote from a business using Nolima Accounting or Nolima POS. A specific result, such as time saved, reads best.',
    name: 'Client name',
    role: 'Owner',
    organisation: 'Business name',
    product: 'pos',
    sample: true,
  },
  {
    quote: 'Replace this with a real quote from a SACCO client, for example about loans, member statements or reports for the board.',
    name: 'Client name',
    role: 'Manager',
    organisation: 'SACCO name',
    product: 'sacco',
    sample: true,
  },
];
