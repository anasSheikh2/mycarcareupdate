import { Link } from "react-router-dom"
import {HiOutlineArrowNarrowRight} from "react-icons/hi"
export const CaseCart = (props) => {
    return (
        <div className="col-sm-3">
            <div class="card" style={{border:"none"}}>
                <img id="caseImg" src={props.img } alt="" />
                <div class="card-body">
                    <h6 class="card-title">{props.title}</h6>
                    <small class="card-text py-4">{props.pera}</small>
                    <br />
                  <Link  style={{textDecoration:"none",color:"darkcyan",fontWeight:"bold",marginTop:"20px"}} class="">Read More</Link>
                  <HiOutlineArrowNarrowRight/>
                </div>
            </div>
        </div>

    )
}