import { Component } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket,faTags } from "@fortawesome/free-solid-svg-icons";


class ClassHeader extends Component
{
    render() 
    {
        return(
         <header  className="header">
        <div className="container">
            <a className="link" href="/"> 
                <FontAwesomeIcon icon={faTags}  className="fa-icon"/>
              <span className="brand-title">
                eazystore
              </span>
            </a>
        <nav className="nav">
             <ul>
                <li>
                    <a href="/home" className="nav-link"> 
                    home 
                    </a>

                </li>
                 <li>
                    <a href="/about" className="nav-link" > 
                    about
                    </a>

                </li>
                 <li>
                    <a href="/contact" className="nav-link"> 
                    contact
                    </a>

                </li>
                 <li>
                    <a href="/login" className="nav-link"> 
                    login
                    </a>

                </li>
                 <li>
                    <a href="/cart" className="nav-link"> 
                    <FontAwesomeIcon icon={faShoppingBasket} />
                    </a>

                </li>
             </ul>
        </nav>
        </div>

        </header>
   ); }
}

export default ClassHeader;