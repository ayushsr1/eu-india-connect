export const ebsiConfig = {
  hosts: ["api-pilot.ebsi.eu"],          // change to api-test.ebsi.eu or production later
  scheme: "ebsi",
  network: {
    name: "pilot",
    isOptional: false,
  },
  services: {
    "did-registry": "v5",
    "trusted-issuers-registry": "v5",
    "trusted-policies-registry": "v3",
    "trusted-schemas-registry": "v3",
  },
};