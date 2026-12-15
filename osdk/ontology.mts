import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-numbering under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNumberInventory = defineObject({
  apiName: "NumberInventory",
  displayName: "Number Inventory",
  pluralDisplayName: "Number Inventorys",
  description: "A Telnyx-available phone number record discovered via the Telnyx API v2 search.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    telnyxNumber: str(),
    countryCode: str(),
    areaCode: str(),
    numberType: str(),
    availableAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPasskeyConsent = defineObject({
  apiName: "PasskeyConsent",
  displayName: "Passkey Consent",
  pluralDisplayName: "Passkey Consents",
  description: "A Passkey-based consent hand-off from cloud-itonami-app confirming the owner subject agrees to receive a number assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerSubjectId: str(),
    consentStatus: str(),
    consentTimestamp: ts(),
    passkeyFingerprint: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorApproval = defineObject({
  apiName: "OperatorApproval",
  displayName: "Operator Approval",
  pluralDisplayName: "Operator Approvals",
  description: "A named-operator decision gate that approves or rejects a pending number order proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    decision: str(),
    decidedAt: ts(),
    proposalRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNumberOrder = defineObject({
  apiName: "NumberOrder",
  displayName: "Number Order",
  pluralDisplayName: "Number Orders",
  description: "A Telnyx order to provision a specific phone number after consent and operator approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    telnyxOrderId: str(),
    orderStatus: str(),
    orderedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNumberAssignment = defineObject({
  apiName: "NumberAssignment",
  displayName: "Number Assignment",
  pluralDisplayName: "Number Assignments",
  description: "The final binding of a provisioned phone number to an assignee agent or bot with a routing destination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assigneeId: str(),
    routeDid: str(),
    routeTopic: str(),
    assignedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy record managed by the numbering governor that constrains number provisioning behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    maxNumbersPerAssignee: int(),
    requireOperatorApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInventoryHasConsent = defineLink({
  apiName: "inventoryHasConsent",
  one: {
    object: objNumberInventory,
    metadata: {
      apiName: "consents",
      displayName: "consents",
      pluralDisplayName: "consents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasskeyConsent,
    metadata: {
      apiName: "inventoryRecord",
      displayName: "inventoryRecord",
      pluralDisplayName: "inventoryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsentTriggersApproval = defineLink({
  apiName: "consentTriggersApproval",
  one: {
    object: objPasskeyConsent,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorApproval,
    metadata: {
      apiName: "consentRecord",
      displayName: "consentRecord",
      pluralDisplayName: "consentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApprovalYieldsOrder = defineLink({
  apiName: "approvalYieldsOrder",
  one: {
    object: objOperatorApproval,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNumberOrder,
    metadata: {
      apiName: "approvalRecord",
      displayName: "approvalRecord",
      pluralDisplayName: "approvalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderBecomesAssignment = defineLink({
  apiName: "orderBecomesAssignment",
  one: {
    object: objNumberOrder,
    metadata: {
      apiName: "assignments",
      displayName: "assignments",
      pluralDisplayName: "assignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNumberAssignment,
    metadata: {
      apiName: "orderRecord",
      displayName: "orderRecord",
      pluralDisplayName: "orderRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsApproval = defineLink({
  apiName: "policyGovernsApproval",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedApprovals",
      displayName: "governedApprovals",
      pluralDisplayName: "governedApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorApproval,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSearchAvailableNumbers = defineCreateObjectAction({
  objectType: objNumberInventory,
  apiName: "search-available-numbers",
  displayName: "Search Available Numbers",
  description: "Query Telnyx API v2 for available phone numbers and create inventory records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    telnyxNumber: reqStr(),
    countryCode: reqStr(),
    areaCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPasskeyConsent = defineCreateObjectAction({
  objectType: objPasskeyConsent,
  apiName: "record-passkey-consent",
  displayName: "Record Passkey Consent",
  description: "Record a Passkey consent hand-off from cloud-itonami-app for a number assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ownerSubjectId: reqStr(),
    consentStatus: reqStr(),
    consentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDecideOperatorProposal = defineCreateObjectAction({
  objectType: objOperatorApproval,
  apiName: "decide-operator-proposal",
  displayName: "Decide Operator Proposal",
  description: "A named operator approves or rejects a pending number order proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    decision: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceTelnyxOrder = defineCreateObjectAction({
  objectType: objNumberOrder,
  apiName: "place-telnyx-order",
  displayName: "Place Telnyx Order",
  description: "Submit a number provisioning order to Telnyx after consent and approval gates pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    telnyxOrderId: reqStr(),
    orderStatus: reqStr(),
    orderedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignNumberToActor = defineCreateObjectAction({
  objectType: objNumberAssignment,
  apiName: "assign-number-to-actor",
  displayName: "Assign Number to Actor",
  description: "Bind a completed number order to an agent or bot assignee with a route destination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assigneeId: reqStr(),
    routeDid: reqStr(),
    routeTopic: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modify constraints on number provisioning behavior managed by the governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    maxNumbersPerAssignee: reqInt(),
    requireOperatorApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
