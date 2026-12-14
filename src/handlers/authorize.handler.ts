import { authorizeTag } from "../services/authorization.service.js";
import { AuthorizeResponse, OcppCall } from "../types/ocpp.js";

export const handleAuthorize = (message: OcppCall): AuthorizeResponse => {
  if (message.action !== "Authorize") {
    throw new Error("Invalid action for Authorize handler");
  }
  const idTag = message.payload.idTag;
  if (!idTag || typeof idTag !== "string") {
    throw new Error("idTag does not exist or has an unsupported format");
  }
  const status = authorizeTag(idTag);

  return { idTagInfo: { status } };
};
