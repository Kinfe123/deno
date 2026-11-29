import dgram from "node:dgram";
import net from "node:net";

const report = (e) => console.log("error event:", e.name);

switch (Deno.args[0]) {
  case "tcp":
    net.createServer().on("error", report).listen(0);
    break;
  case "tcp_host":
    net.createServer().on("error", report).listen(0, "127.0.0.1");
    break;
  case "udp":
    dgram.createSocket("udp4").on("error", report).bind(0, "127.0.0.1");
    break;
  case "unix":
    net.createServer().on("error", report).listen("test.sock");
    break;
}
