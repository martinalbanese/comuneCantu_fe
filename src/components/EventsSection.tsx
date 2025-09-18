import { useGetEventiApprovati } from "@/hooks/useGetEventiApprovati";
import { Card } from "./utils/Card";
import { GridDisplay } from "./utils/GridDisplay";

export const EventsSection = () => {
    const { eventi, loading, error } = useGetEventiApprovati();

    if (loading)
        return <p style={{ textAlign: "center", marginTop: "20px" }}>Caricamento in corso...</p>;
    if (error) return <p style={{ textAlign: "center", marginTop: "20px" }}>Errore: {error}</p>;
    if (!eventi || eventi.length === 0)
        return <p style={{ textAlign: "center", marginTop: "20px" }}>Nessun evento trovato.</p>;

    return (
        <section id="events">
            <h2 style={{ textAlign: "center", marginBottom: "20px", marginTop: "40px" }}>
                Eventi in programma
            </h2>

            <GridDisplay gap="20px" maxW="1200px">
                {eventi.map((e) => (
                    <Card
                        key={e.titolo}
                        titolo={e.titolo}
                        categoria={e.categoria}
                        descrizione={e.descrizione}
                        autore={e.autore}
                        email={e.email}
                    />
                ))}
            </GridDisplay>
        </section>
    )
};
