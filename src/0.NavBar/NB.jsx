import "./NB.scss";
import { Search, Menu } from "lucide-react";

const NB = () =>{
    return(
        <div id="NBmc" className={"paddingC"}>
            <div className="navOpt">
                <Menu className={"icon"} size={17}></Menu>
                <Search className={"icon slideH"} size={17}></Search>
                <span className={"Raleway slideH"}>CATEGORIES</span>
                <span className={"Raleway slideH"}>ABOUT</span>
            </div>
            <span className={"Anton"}>TRIUMPH</span>
        </div>
    )
}

export default NB;