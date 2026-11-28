// @ts-check
import { appRoot } from "@prisma/composer";
import nodeBotService from "./service.mjs";

export default appRoot("codered-xhttp-eu-par", ({ provision }) => {
  provision(nodeBotService, { id: "nodebot" });
});
