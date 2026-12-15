export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-numbering" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-numberin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonaminumbering" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiNumbering" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cloud Itonami Numbering" as const;
export const ONTOLOGY_SUMMARY = "Ontology for provisioning Telnyx phone numbers to agents and bots through Passkey consent and named-operator approval gates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-numbering-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NumberInventory": "entityId",
  "PasskeyConsent": "entityId",
  "OperatorApproval": "entityId",
  "NumberOrder": "entityId",
  "NumberAssignment": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "search-available-numbers": {
    "objectType": "NumberInventory",
    "primaryKey": "entityId"
  },
  "record-passkey-consent": {
    "objectType": "PasskeyConsent",
    "primaryKey": "entityId"
  },
  "decide-operator-proposal": {
    "objectType": "OperatorApproval",
    "primaryKey": "entityId"
  },
  "place-telnyx-order": {
    "objectType": "NumberOrder",
    "primaryKey": "entityId"
  },
  "assign-number-to-actor": {
    "objectType": "NumberAssignment",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
