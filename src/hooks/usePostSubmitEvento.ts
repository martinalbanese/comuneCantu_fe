import { postSubmitEvent } from "@/api/postSubmitEvent";
import type { EventoType } from "@/types/EventoType";
import { useState } from "react";

export const usePostSubmitEvento = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const submit = async (evento: EventoType) => {
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            await postSubmitEvent(evento);
            setSuccess(true);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    }

    return { submit, loading, error, success }
}