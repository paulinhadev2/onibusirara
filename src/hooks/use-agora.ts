import { useEffect, useState } from "react";

/** Relógio que só inicia após a hidratação, evitando divergência SSR/cliente. */
export function useAgora() {
  const [agora, setAgora] = useState<Date | null>(null);

  useEffect(() => {
    setAgora(new Date());
    const id = setInterval(() => setAgora(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  return agora;
}
