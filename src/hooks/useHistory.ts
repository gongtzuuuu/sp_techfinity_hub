import { useState } from 'react';
import type { SearchRecord } from '../types/weather';
import { mockHistory } from '../mock/history';

export const useHistory = () => {
  const [history, setHistory] = useState<SearchRecord[]>(mockHistory);

  const addRecord = (record: SearchRecord) => {
    setHistory((prev) => [record, ...prev]);
  };

  const deleteRecord = (id: string) => {
    setHistory((prev) => prev.filter((r) => r.id !== id));
  };

  return { history, addRecord, deleteRecord };
};
