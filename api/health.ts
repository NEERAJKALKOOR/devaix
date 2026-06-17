import { getSignupHealth } from "../lib/early-access";

export default {
  async fetch() {
    return Response.json(getSignupHealth());
  },
};
