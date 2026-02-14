import CaseImg1 from "./images/Rectangle 9.png"
import CaseImg2 from "./images/Rectangle 10.png"
import CaseImg3 from "./images/Rectangle 11.png"
import { CaseCart } from "./CaseCard"
import "./casesRes.css"
export const CaseRes = () => {
    return (
        <div className="container-fluid d-flex mt-5 ">
            <div className="row justify-content-center">
                <CaseCart img={CaseImg1} title={"Contrary to popular belief"} pera={"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. "} />
                <CaseCart img={CaseImg2} title={"Contrary to popular belief"} pera={"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. "} />
                <CaseCart img={CaseImg3} title={"Contrary to popular belief"} pera={"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. "} />
            </div>
        </div>
    )
}