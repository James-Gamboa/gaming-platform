import { createHubDeskExports } from "@/lib/hub-route";

const { Page, generateMetadata } = createHubDeskExports("guides");
export { generateMetadata };
export default Page;
