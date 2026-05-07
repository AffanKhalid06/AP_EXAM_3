import { Link } from 'react-router-dom'
// import "../../../design/index.css"
//change the <a/> to <Link/> and add the correct link to the login and signup pages
//minlenght should be a number minlength = {6} instead of minlength="6"
//no body no divs in the form, just the form groups and the button
import "../index.css"
export default function Landing() {
    return (
        <div className="page">
                        <Link to="/login" className="option-button signup-button">✨ Login</Link>
        </div>
    )
}



