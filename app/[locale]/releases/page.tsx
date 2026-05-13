import { createHubDeskExports } from "@/lib/hub-route";

const { Page, generateMetadata } = createHubDeskExports("releases");
export { generateMetadata };
export default Page;
