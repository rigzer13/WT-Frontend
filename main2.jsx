import React from "react";
import ReactDOM from "react-dom/client";
import All from "./tryouts.jsx";

let root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<All/>);

import React from "react";
import ReactDOM from "react-dom/client";
import All from "./qork.jsx";
let prop = { name: "One Piece ", id: 123 };
let root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<All {...prop}/>);