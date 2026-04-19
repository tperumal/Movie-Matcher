import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

import type { ListSortKey } from "@/utils/sort";

const VALID: ListSortKey[] = ["recent", "critic", "audience", "year", "title"];

export function useSortPreference(storageKey: string): [
  ListSortKey,
  (key: ListSortKey) => void,
] {
  const [sort, setSort] = useState<ListSortKey>("recent");

  useEffect(() => {
    AsyncStorage.getItem(storageKey).then((data) => {
      if (data && (VALID as string[]).includes(data)) {
        setSort(data as ListSortKey);
      }
    });
  }, [storageKey]);

  const update = (key: ListSortKey) => {
    setSort(key);
    AsyncStorage.setItem(storageKey, key);
  };

  return [sort, update];
}
