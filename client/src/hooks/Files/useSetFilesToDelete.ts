import { LocalStorageKeys } from 'maistro_v1-data-provider';

export default function useSetFilesToDelete() {
  const setFilesToDelete = (files: Record<string, unknown>) =>
    localStorage.setItem(LocalStorageKeys.FILES_TO_DELETE, JSON.stringify(files));
  return setFilesToDelete;
}
