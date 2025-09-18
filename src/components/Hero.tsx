type HeroProps = {
    titolo: string;
    sottotitolo: string;
    button?: string;
}
export const Hero = ({titolo, sottotitolo, button}: HeroProps) => {
    return (
        <div className="p-5 bg-dark header" id="hero">
            <div className="container-fluid py-5 text-white d-flex justify-content-start">
                <div>
                    <h1 className="display-5 fw-bold">{titolo}</h1>
                    <p className="col-md-8 fs-4">
                        {sottotitolo}
                        
                    </p>
                    {button && <a type="button" href="#form" className="btn main-color btn-lg text-white">{button}</a>}
                </div>
            </div>
        </div>
    )
}