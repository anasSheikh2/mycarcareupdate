import "./whowe.css"
import WhoImg1 from "./images/Rectangle 17.png"
import WhoImg2 from "./images/Rectangle 20.png"
import { Link } from "react-router-dom"

export const WhoweSec = () => {
    return (
        <div className="container-fluid my-5 pb-5">
            <div className="row weDiv">
                <div className="col-sm-6 d-flex justify-content-center">
                    <img id="whoWeImg2" src={WhoImg2} alt="" />
                    <img id="whoWeImg1" src={WhoImg1} alt="" />
                </div>
                <div className="col-sm-5">
                    <h2 id="weTitle">Who We Are</h2>
                    <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose .</p>
                    <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.</p>
                <button id="weButton" className="mt-4 btn">Read More</button>
                </div>
            </div>
        </div>
    )
}