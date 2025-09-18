export const Footer = () => {
    return (
        <footer className="main-color fixed-bottom">
            <ul className="nav justify-content-center border-bottom p-2 mb-3 align-items-center w-100">
                <li className='nav-item'>
                    <a className='nav-link text-white' href='#'>Home</a>
                </li>
                <li className='nav-item'>
                    <a className='nav-link text-white' href='#events'>Eventi in programma</a>
                </li>

                <div className="ms-auto d-flex">
                    <li className='nav-item m-1'>
                        <a className='btn btn-primary' href='#form'>Proponi un evento</a>
                    </li>
                </div>
            </ul>
            <p className="text-center text-white">© 2025 Company, Inc</p>
        </footer >

    )
}

