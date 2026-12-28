import { DubaiLandingPage } from "@/components/DubaiLandingPage";
import { seoCompanyDubai as page } from "@/lib/dubai-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function SeoCompanyDubaiPage() {
  return <DubaiLandingPage page={page} />;
}
