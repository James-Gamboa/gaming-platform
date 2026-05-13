import { createHubDeskExports } from "@/lib/hub-route";

const { Page, generateMetadata } = createHubDeskExports("topGames");
export { generateMetadata };
export default Page;
