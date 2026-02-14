import "./about.css"
import { AboutDiv } from "./AboutDiv"
import Img1 from "./images/market essentials 1.png"
import Img2 from "./images/Connecting people 1.png"
import Img3 from "./images/market connections 1.png"
export const About = () => {
    return (
        <>
        <div id="aboutBigDiv" className="container">
            <h2 id="aboutTitle" className="text-center py-4">Our Expertise</h2>
        <div id="aboutMainDiv" className="d-flex justify-content-around ">
            <AboutDiv Img={Img1} title={"Market Essentials"} pera={"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look."} />
            <AboutDiv Img={Img2} title={"Market Connections"} pera={"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look."} />
            <AboutDiv Img={Img3} title={"Connecting People"} pera={"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look ."} />
        </div>
        </div>
        </>
    )
}