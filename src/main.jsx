import React from "react";
import {createRoot} from "react-dom/client";
import App from "./App"
import "./style.css"

const RootContainer=createRoot(document.getElementById("root"));
RootContainer.render(<App/>);