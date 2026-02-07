import "./styles.css";
import { startApp } from "./app";
import { connectWs } from "./api/ws";

connectWs("ws://127.0.0.1:4000");
startApp();