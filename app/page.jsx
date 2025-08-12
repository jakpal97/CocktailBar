import React from "react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";


gsap.registerPlugin(ScrollTrigger, SplitText);

const App = ()=>{

    return(
        <div>
            <div className="text-3xl text-indigo-500">AlicjBar</div>
        </div>
    )
}

export default App;