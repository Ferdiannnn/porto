import { PortfolioLayout, portfolioMetadata } from "../portfolio-layout";

export const metadata = portfolioMetadata("en");

export default function Layout({ children }: LayoutProps<"/">) {
  return <PortfolioLayout locale="en">{children}</PortfolioLayout>;
}
