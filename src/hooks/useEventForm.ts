import { useEffect, useState, type FormEvent } from "react";
import { usePostSubmitEvento } from "./usePostSubmitEvento";
import type { EventoType } from "@/types/EventoType";

export const useEventForm = () => {
    const [titolo, setTitolo] = useState("");
    const [categoria, setCategoria] = useState("");
    const [autore, setAutore] = useState("");

    const [descrizione, setDescrizione] = useState("");
    const [descriptionError, setDescriptionError] = useState("");

    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");

    const [formMessage, setFormMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const { submit, loading, error, success } = usePostSubmitEvento();

    // Funzione per validare la buona forma dell'email
    const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const countWords = (text: string) => text.trim().split(/\s+/).length;

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setFormMessage(null);

        let valid = true;
        setEmailError("");

        if (!validateEmail(email)) {
            setEmailError("Inserisci un'email valida.");
            valid = false;
        }

        if (countWords(descrizione) > 3000) {
            setDescriptionError("La descrizione non può superare le 3000 parole.");
            valid = false;
        }

        if (valid) {
            const formData: EventoType = {
                titolo,
                categoria,
                descrizione,
                autore,
                email,
            };
            await submit(formData);
        }
    };

    useEffect(() => {
        if (success) {
            setFormMessage({ type: 'success', text: 'Evento inviato con successo! Il tuo evento verrà sottoposto alla valutazione del nostro esperto.' })

            // Reset form
            setTitolo(""); setCategoria(""); setDescrizione(""); setAutore(""); setEmail("");
        } else if (error) {
            setFormMessage({ type: 'error', text: "Errore nell'invio dell'evento. Riprova più tardi!" })
        }
    }, [success, error]);

    const isFormValid =
        titolo &&
        categoria &&
        descrizione &&
        autore &&
        email &&
        validateEmail(email) &&
        countWords(descrizione) <= 3000

    return {
        titolo, setTitolo,
        categoria, setCategoria,
        descrizione, setDescrizione,
        autore, setAutore,
        email, setEmail,
        emailError,
        descriptionError,
        formMessage,
        handleSubmit,
        isFormValid,
        loading
    }
}