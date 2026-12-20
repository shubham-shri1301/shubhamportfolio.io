import { ViteReactSSG } from "vite-react-ssg";
import { routes, ssgOptions } from "./App";
import "./index.css";

export const createRoot = ViteReactSSG({ routes });
