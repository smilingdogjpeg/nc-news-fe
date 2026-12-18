import { Link } from 'react-router-dom'
import './Header.css'
import logo from '../Images/NC-news-header.png'

function Header() {
    return (
        <header>
            <Link to="/">
                <img id="header-logo" src={logo} alt="NC News – home" />
            </Link>
        </header>
    )
}

export default Header