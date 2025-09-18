import { useEventForm } from "@/hooks/useEventForm";


export const FormEvent = () => {
    const {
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
    } = useEventForm();

    return (
        <section id="form" className="d-flex justify-content-center align-items-center py-5" >
            <div className="container" style={{ maxWidth: "800px" }}>
                <div className="card shadow">
                    <div className="card-body">
                        <h2 className="text-center mb-4" style={{ color: "#415A77" }}>Proponi un evento</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Nome e cognome</label>
                                <input type="text" className="form-control rounded-pill w-100" style={{ borderColor: "#415A77" }} value={autore} onChange={e => setAutore(e.target.value)} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input type="email" className={`form-control rounded-pill w-100 ${emailError && "is-invalid"}`} style={{ borderColor: "#415A77" }} value={email} onChange={e => setEmail(e.target.value)} required />
                                {emailError && <div className="text-danger mt-1">{emailError}</div>}
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Titolo evento</label>
                                <input type="text" className="form-control rounded-pill w-100" style={{ borderColor: "#415A77" }} value={titolo} onChange={e => setTitolo(e.target.value)} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Categoria</label>
                                <input type="text" className="form-control rounded-pill w-100" style={{ borderColor: "#415A77" }} value={categoria} onChange={e => setCategoria(e.target.value)} required />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Messaggio</label>
                                <textarea className={`form-control rounded-pill w-100 ${descriptionError && "is-invalid"}`} style={{ borderColor: "#415A77" }} value={descrizione} onChange={e => setDescrizione(e.target.value)} rows={3} required />
                                {descriptionError && <div className="text-danger mt-1">{descriptionError}</div>}
                            </div>

                            <button type="submit" className="btn btn-secondary w-100 rounded-pill text-white mt-2" disabled={!isFormValid || loading}>
                                {loading ? "Invio in corso..." : "Proponi un evento"}
                            </button>

                            {formMessage && <p className="text-center mt-3" style={{ color: formMessage.type === 'error' ? 'red' : 'green' }}>{formMessage.text}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}