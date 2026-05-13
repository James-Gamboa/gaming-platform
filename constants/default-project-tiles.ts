import { HOME_MEDIA } from "@/constants/home-media";
import type { HomeProjectTile } from "@/types/home-project-tile";

export const getDefaultProjectTiles = (
  altPrefix: string,
): HomeProjectTile[] => {
  return HOME_MEDIA.projects.map((src, index) => ({
    id: `default-project-${index}`,
    imageSrc: src,
    imageAlt: `${altPrefix} ${index + 1}`,
  }));
};
