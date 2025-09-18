export const Navbar = () => {
    return (
        <nav className='navbar navbar-expand-lg navbar-dark main-color py-3 fixed-top'>
            <div className='container-fluid'>
                <h2 className='navbar-brand'>Comune di Cantù</h2>

                <button
                    className='navbar-toggler'
                    type='button'
                    data-bs-toggle='collapse'
                    data-bs-target='#navbarNavDropdown'
                    aria-controls='navbarNavDropdown'
                    aria-expanded='false'
                    aria-label='Toggle navigation'
                >
                    <span className='navbar-toggler-icon'></span>
                </button>

                <div className='collapse navbar-collapse' id='navbarNavDropdown'>
                    <ul className='navbar-nav'>
                        <li className='nav-item'>
                            <a className='nav-link' href='#'>Home</a>
                        </li>
                        <li className='nav-item'>
                            <a className='nav-link' href='#events'>Eventi in programma</a>
                        </li>
                    </ul>

                    <ul className='navbar-nav ms-auto'>
                        <li className='nav-item m-1'>
                            <a className='btn btn-primary ' href='#form'>Proponi un evento</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}