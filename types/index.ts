import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type SidebarItem = {
  title: string;
  icon: React.FC<IconSvgProps>;
  href: string;
  badge?: string;
};

export interface Generator {
  id: number;
  title: string;
  color: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  csvRequirements: {
    structure: string[];
    delimiter: string;
  };
  categories?: Array<{ id: number; name: string }>;
}

export type ExtendedFile = {
  id: string;
  name: string;
  size: number;
  type: string;
  thumbnail: string;
  file: File;
  metadata: FileMetadata;
};

export type FileMetadata = {
  title: string;
  keywords: string[];
  status: null | boolean;
};

export type PostData = {
  generatorId: number;
  files: ExtendedFile[];
};
