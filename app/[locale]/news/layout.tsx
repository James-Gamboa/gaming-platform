import type { ReactNode } from "react";

type NewsLayoutProps = {
  children: ReactNode;
};

const NewsLayout = async ({ children }: NewsLayoutProps) => {
  return <>{children}</>;
};

export default NewsLayout;
