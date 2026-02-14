import "./sign.css"
export const SignSec = () => {
    return (
        <div id="signBigDiv" className="container-fluid mt-5 pt-5">
            <div id="signDiv" className="container d-flex justify-content-center mt-5">
                <div id="signDiv2">
                    <h2 id="signTitle" className="text-center pb-3">Sign Up To Our Newsletter</h2>
                    <div className="">
                        <input type="text" />
                        <button className="px-5 py-4" id="signButton">subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    )
}