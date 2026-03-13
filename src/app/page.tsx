import { PortfolioPage } from "@/components/portfolio-page";
import { portfolio } from "@/data/portfolio";

export default function Home() {
  return <PortfolioPage data={portfolio} />;
}
