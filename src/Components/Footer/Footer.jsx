import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart} from "@fortawesome/free-solid-svg-icons";
import "./Footer.css";
export default function Footer()
{
 return(
    <footer className="footer">
        bulit by 
        <FontAwesomeIcon icon={faHeart} className="footer-icon"  aria-hidden="true"/>
        by 
        <a href="http://aniketchavan.xyz"> Aniket </a>
    </footer>
 );
}