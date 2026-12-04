import { useEffect } from 'react';

const BASE = 'Nolima Tech Consultants';

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE}` : `${BASE} · Software for Malawi`;
  }, [title]);
}
