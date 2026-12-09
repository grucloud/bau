import createQuery from "./query.js";
import createMutation from "./mutation.js";

export default function BauQuery(context) {
  return {
    query: createQuery(context),
    mutation: createMutation(context),
  };
}
