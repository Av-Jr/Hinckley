import { useEffect, useRef, useState } from "react";
import { aV } from "../assets/utils/aV.js";
import "./LP.scss";

const videos = [
    aV("LP/vid2"),
    aV("LP/vid1"),
    aV("LP/vid3")
];

const LP = () => {
    const videoRef = useRef(null);

    const [current, setCurrent] = useState(0);
    const [opacity, setOpacity] = useState(1);


    return (
        <div id="LPmc">
            <video
                className="hero"
                autoPlay
                muted
                playsInline
                loop
                style={{ opacity }}
            >
                <source src={videos[1]} type="video/mp4" />
            </video>
        </div>
    );
};

export default LP;