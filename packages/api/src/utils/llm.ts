import { maistro_v1 } from 'maistro_v1-data-provider';
import type { DynamicSettingProps } from 'maistro_v1-data-provider';

type Maistro_v1Keys = keyof typeof maistro_v1;

type Maistro_v1Params = {
  modelOptions: Omit<NonNullable<DynamicSettingProps['conversation']>, Maistro_v1Keys>;
  resendFiles: boolean;
  promptPrefix?: string | null;
  maxContextTokens?: number;
  fileTokenLimit?: number;
  modelLabel?: string | null;
};

/**
 * Separates Maistro_v1-specific parameters from model options
 * @param options - The combined options object
 */
export function extractMaistro_v1Params(
  options?: DynamicSettingProps['conversation'],
): Maistro_v1Params {
  if (!options) {
    return {
      modelOptions: {} as Omit<NonNullable<DynamicSettingProps['conversation']>, Maistro_v1Keys>,
      resendFiles: maistro_v1.resendFiles.default as boolean,
    };
  }

  const modelOptions = { ...options };

  const resendFiles =
    (delete modelOptions.resendFiles, options.resendFiles) ??
    (maistro_v1.resendFiles.default as boolean);
  const promptPrefix = (delete modelOptions.promptPrefix, options.promptPrefix);
  const maxContextTokens = (delete modelOptions.maxContextTokens, options.maxContextTokens);
  const fileTokenLimit = (delete modelOptions.fileTokenLimit, options.fileTokenLimit);
  const modelLabel = (delete modelOptions.modelLabel, options.modelLabel);

  return {
    modelOptions: modelOptions as Omit<
      NonNullable<DynamicSettingProps['conversation']>,
      Maistro_v1Keys
    >,
    maxContextTokens,
    fileTokenLimit,
    promptPrefix,
    resendFiles,
    modelLabel,
  };
}
