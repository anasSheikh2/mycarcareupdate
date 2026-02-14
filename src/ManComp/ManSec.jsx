import "./man.css"

import ManImg from "./images/Rectangle 6.png"

export const ManSec=()=>{
    return(
        <div className="container-fluid p-5 d-flex mt-5">
            <img id="manImg" className="img-fluid" src={ManImg} alt="" />
        </div>
    )
}