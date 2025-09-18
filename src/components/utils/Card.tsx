type CardProps = {
    titolo: string;
    categoria: string;
    descrizione: string;
    autore: string;
    email: string;
};

export const Card = ({
    titolo,
    categoria,
    descrizione,
    autore,
    email
}: CardProps) => {
    return (
        <div
            className="card"
            style={{ width: "18rem" }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "scale(1.05)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 8px 24px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.1)";
            }}
        >
            <div className="card-body d-flex flex-column">
                <h4 className="card-title">{titolo}</h4>
                <h6>{categoria}</h6>
                <p className="card-text mb-3">{descrizione}</p>
                <h6>{autore}</h6>
                <p className="card-text mb-3">{email}</p>
            </div>
        </div>
    );
};
