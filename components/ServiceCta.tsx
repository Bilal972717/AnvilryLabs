import { CtaPanel } from "@/components/site/kit";

export function ServiceCta({
  title = "Not sure this is the right fit?",
  body = "Book a free consultation, or claim a written audit of your current site.",
  location = "service_cta",
}: {
  title?: string;
  body?: string;
  location?: string;
}) {
  return <CtaPanel title={title} body={body} location={location} />;
}
