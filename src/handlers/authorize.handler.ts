import { authorizeTag } from "../services/authorization.service.js";
import { AuthorizeResponse, OcppCall } from "../types/ocpp.js";
import { isValidIdTag } from "../utils/validation.js";

export const handleAuthorize = (message: OcppCall): AuthorizeResponse => {
  if (message.action !== "Authorize") {
    throw new Error("Invalid action for Authorize handler");
  }
  const idTag = message.payload.idTag;
  if (!isValidIdTag(idTag)) {
    throw new Error("Invalid idTag");
  }
  const status = authorizeTag(idTag);

  return { idTagInfo: { status } };
};
