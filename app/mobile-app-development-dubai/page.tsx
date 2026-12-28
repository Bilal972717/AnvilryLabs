import { DubaiLandingPage } from "@/components/DubaiLandingPage";
import { mobileAppDevelopmentDubai as page } from "@/lib/dubai-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function MobileAppDevelopmentDubaiPage() {
  return <DubaiLandingPage page={page} />;
}
