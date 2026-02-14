import "./service.css"
import Simg1 from "./images/Rectangle 12.png"
import Simg2 from "./images/Rectangle 13.png"
import { TiTick } from "react-icons/ti"
export const Service = () => {
    return (
        <div id="serviceDiv" className="container py-5">
            <div className="container row pt-5" >
                <div className="col-sm-5 div container">
                    <div>
                        <h1 className="py-3" id="serviceTitle">Services and Panel</h1>
                        <p>It is a long estabspanshed fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look spanke readable Engspansh. Many desktop pubspanshing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose injected humour and the spanke.</p>
                    </div>
                <div>
                    <div id="tickDiv">
                        <span><TiTick style={{ backgroundColor: "orange", marginRight: "10px" }} />It is a long estabspanshed fact that a reader will be distracted</span>
                        <span><TiTick style={{ backgroundColor: "orange", marginRight: "10px" }} />It is a long estabspanshed fact that a reader</span>
                        <span><TiTick style={{ backgroundColor: "orange", marginRight: "10px" }} />It is a long estabspanshed fact that a reader will be distracted</span>
                        <span><TiTick style={{ backgroundColor: "orange", marginRight: "10px" }} />It is a long estabspanshed fact that a reader</span>
                    </div>
                    <button id="contactUs" className="btn mt-4">Contect Us</button>
                </div>
                </div>

                <div className="col-sm-6">
                    <img className="img-fluid" id="serviceImg2" src={Simg2} alt="" />
                    <img className="img-fluid" id="serviceImg1" src={Simg1} alt="" />   
                </div>
            </div>

        </div>
    )
}