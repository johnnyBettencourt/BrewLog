import { useEffect, useState } from "react";
import { getActiveBag } from "../dal";
import type { Bag } from "../types/domain";

export const useActiveBag = () => {
  const [activeBag, setActiveBagState] = useState<Bag | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      const bag = await getActiveBag();
      if (!mounted) return;
      setActiveBagState(bag);
      setLoading(false);
    };

    void load();
    return () => {
      mounted = false;
    };
  }, []);

  return { activeBag, loading };
};
