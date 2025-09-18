import { API_BASE_URL } from "./config"

export const getEventiApprovati = async () => {
    const response = await fetch(`${API_BASE_URL}/eventi`);

    if(!response.ok) {
        throw new Error("Errore nel recupero degli eventi. Riprova più tardi.");
    }

    const data = response.json();

    return data;
}