import io from "socket.io-client";
import { ENV } from "./contants";

export let socket = null;

export const initSocket = () => (socket = io(ENV.SOCKET_URL, { transports: ["websocket"] }));


