import "./footer.css"
import { MdLocationOn } from "react-icons/md"
import { BiPhoneCall } from "react-icons/bi"
import { AiOutlineMail } from "react-icons/ai"

export const Footer = () => {
    return (
        <div id="footerDiv" className="container-fluid  bg-dark">
            <div className="row">
                <div id="footerDiv2" className="col-sm-3">
                    <div>
                        <h5 className="pb-4">About us</h5>
                        <small className="pt-3">Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.</small>
                    </div>
                </div>
                <div id="footerDiv2" className="col-sm-3">
                    <div>
                        <h5>Quick Links</h5>
                        <ul className="pt-3">
                            <li><small>Home</small></li>
                            <li><small>Expertises</small></li>
                            <li><small>Panel</small> </li>
                            <li><small>Blog</small></li>
                            <li><small>About us</small></li>
                        </ul>
                    </div>
                </div>
                <div id="footerDiv2" className="col-sm-3">
                    <div>
                        <h5>Other Links</h5>
                        <ul className="pt-3">
                            <li><small>    Contact Us</small></li>
                            <li><small>Careers</small></li>
                            <li><small>FAQ’s</small></li>
                            <li><small>Privacy Policy</small></li>
                            <li><small>Terms and Conditions  </small></li>

                        </ul>
                    </div>
                </div>
                <div id="footerDiv2" className="col-sm-3">

                    <div>
                        <h5 className="ml-5">Connect With Us</h5>
                        <ul className="pt-3">
                            <li><MdLocationOn style={{marginRight:"5px"}} /> <small>Villa Plattenberg Amersfoortseweg <br /> 38 3951 LC Maarn</small></li>
                            <li><BiPhoneCall style={{marginRight:"5px"}} /> <small>0343 - 443570</small></li>
                            <li><AiOutlineMail style={{marginRight:"5px"}} /><small>indo@samhealth</small></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}