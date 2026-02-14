export const AboutDiv = (props) => {
    return (

        <div id="aboutDiv" className="col-sm-3  text-center p-4">
            <img id="aboutImg" className="my-4" src={props.Img} alt="" />
            <h4 id="aboutTitle">{props.title}</h4>
            <small style={{color:"black"}} className="text-center">{props.pera}</small>
        </div>


    )
}
