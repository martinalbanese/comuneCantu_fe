import { getEventiApprovati } from "@/api/getEventiApprovati";
import type { EventoType } from "@/types/EventoType";
import { useEffect, useState } from "react";

export const useGetEventiApprovati = () => {
    const [eventi, setEventi] = useState<EventoType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getEventiApprovati();
                setEventi(data);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false)
            }
        };

        fetchData();
    }, [])

    return { eventi, loading, error }
}