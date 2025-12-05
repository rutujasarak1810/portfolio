import React,{Suspense,lazy} from "react";
import "./App.css";

import About from "./component/About";
import Projects from "./component/Projects";
import Skills from "./component/Skills";
import Resume from "./component/Resume";
import Contact from "./component/Contact";


function App(){
    return(
        <div className="App">
            <h1>Hello i'am Rutuja</h1>

            <Suspense fallback={<p>Loading...</p>}>
            <About/>
            <Projects/>
            <Skills/>
            <Resume/>
            <Contact/>

            </Suspense>
        </div>
    );
}
export default App;