import { createHubDeskExports } from "@/lib/hub-route";

const { Page, generateMetadata } = createHubDeskExports("reviews");
export { generateMetadata };
export default Page;
