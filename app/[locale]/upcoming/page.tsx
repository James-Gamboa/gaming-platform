import { createHubDeskExports } from "@/lib/hub-route";

const { Page, generateMetadata } = createHubDeskExports("upcoming");
export { generateMetadata };
export default Page;
