import { PortfolioLayout, portfolioMetadata } from "../portfolio-layout";

export const metadata = portfolioMetadata("id");

export default function Layout({ children }: LayoutProps<"/id">) {
  return <PortfolioLayout locale="id">{children}</PortfolioLayout>;
}
