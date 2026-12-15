import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket,faTags } from "@fortawesome/free-solid-svg-icons";
import { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css"



const Header=()=>
{
    return(

        <header  className="header">
       
          <button className='btn  btn-secondary'>hello</button>
        <div className="container">
            <a className="link" href="/"> 
                <FontAwesomeIcon icon={faTags}  className="fa-icon"/>
              <span className="brand-title">
                eazystore
              </span>
            </a>
        <nav className="eazynav">
             <ul>
                <li>
                    <a href="/home" className="navLink"> 
                    home 
                    </a>

                </li>
                 <li>
                    <a href="/about" className="navLink" > 
                    about
                    </a>

                </li>
                 <li>
                    <a href="/contact" className="navLink"> 
                    contact
                    </a>

                </li>
                 <li>
                    <a href="/login" className="navLink"> 
                    login
                    </a>

                </li>
                 <li>
                    <a href="/cart" className="navLink"> 
                    <FontAwesomeIcon icon={faShoppingBasket} />
                    </a>

                </li>
             </ul>
        </nav>
        </div>

        </header>
    );



}



export default Header;

