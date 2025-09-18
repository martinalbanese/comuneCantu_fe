import type { EventoType } from "@/types/EventoType";
import { API_BASE_URL } from "./config";

export const postSubmitEvent = async (evento: EventoType) => {
    const response = await fetch(`${API_BASE_URL}/eventi/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(evento)
    });

    if(!response.ok) {
        throw new Error("Errore nell'invio dell'evento. Riprova più tardi.");
    };

    const data = response.json();

    return data;
}