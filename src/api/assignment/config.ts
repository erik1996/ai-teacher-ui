import { ApiMethodDeclaration } from '../types';

type FocusArea = {
  id: number;
  name: string;
  category: string;
  description: string;
  cefr_levels: string[];
  is_active: boolean;
};

type CefrConfig = {
  cefr_level: string;
  default_complexity: {
    grammar: number;
    vocabulary: number;
  };
};

type ConfigResponseData = {
  focusAreas: {
    grammar: FocusArea[];
    vocabulary: FocusArea[];
  };
  cefrConfigs: CefrConfig[];
};

export const config: ApiMethodDeclaration<
  undefined,
  ConfigResponseData
> = () => ({
  url: `/config`,
  method: 'GET',
});
