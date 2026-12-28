import { DubaiLandingPage } from "@/components/DubaiLandingPage";
import { webDevelopmentDubai as page } from "@/lib/dubai-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function WebDevelopmentDubaiPage() {
  return <DubaiLandingPage page={page} />;
}
