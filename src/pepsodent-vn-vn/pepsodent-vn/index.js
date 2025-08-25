import '../styles/stylesheet.scss';
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { commonConfig } from "../configs/common";

// Q&A component //
ReactDOM.createRoot(document.getElementById('pepsodentvn')).render(
    <App campaignConfig={commonConfig} />
)