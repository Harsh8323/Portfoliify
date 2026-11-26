import Portfolio from "../portfolio/Portfolio";
import styles from "../portfolio/portfolio.css?raw";
import { generatePortfolioFiles } from "../portfolio/export";

// The template registry consumes both the preview and export API.
// eslint-disable-next-line react-refresh/only-export-components
export const generateFiles = (data) =>
  generatePortfolioFiles(data, "instrumentMinimal");

export function LivePreview({ data }) {
  return (
    <>
      <style>{styles}</style>
      <Portfolio data={data} variant="instrumentMinimal" />
    </>
  );
}
