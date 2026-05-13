import { createHubDeskExports } from "@/lib/hub-route";

const { Page, generateMetadata } = createHubDeskExports("trending");
export { generateMetadata };
export default Page;
