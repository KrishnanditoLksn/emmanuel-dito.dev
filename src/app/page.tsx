import EditorialPortfolio from "../components/editorial/EditorialPortfolio";
import { SeasonalSnowfall } from "../components/editorial/atoms/SeasonalSnowfall";

export default function Home() {
  return (
    <>
      <SeasonalSnowfall />
      <EditorialPortfolio initialSection="sec-about" />
    </>
  );
}
