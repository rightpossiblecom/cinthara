import { MarketingFooter } from "@/components/MarketingFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="elementor-kit-5">
      <SiteHeader />
      {children}
      <MarketingFooter />
    </div>
  );
}
