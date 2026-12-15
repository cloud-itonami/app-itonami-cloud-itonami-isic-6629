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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6629 under ADR-2608130100 and ADR-0093.",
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

export const objClaimsCase = defineObject({
  apiName: "ClaimsCase",
  displayName: "Claims Case",
  pluralDisplayName: "Claims Cases",
  description: "An individual insurance claim processed by the Claims-LLM auxiliary actor, covering intake, normalization, and drafting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseReference: str(),
    claimAmount: dbl(),
    policyNumber: str(),
    incidentDate: ts(),
    status: str(),
    llmDraftComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeneralAverageAdjustment = defineObject({
  apiName: "GeneralAverageAdjustment",
  displayName: "General Average Adjustment",
  pluralDisplayName: "General Average Adjustments",
  description: "A marine general-average (GA) adjustment record for cargo loss sharing among stakeholders under maritime law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adjustmentReference: str(),
    vesselName: str(),
    voyageId: str(),
    totalLossValue: dbl(),
    apportionmentRatio: dbl(),
    adjustmentDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A governance directive issued by the Insurance Auxiliary Governor to control, approve, or halt actor operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveId: str(),
    directiveType: str(),
    issuedBy: str(),
    issuedAt: ts(),
    scope: str(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A licensed operator entity authorized to fork, deploy, and run the claims-administration actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    licenseNumber: str(),
    jurisdiction: str(),
    deploymentRegion: str(),
    registeredAt: ts(),
    compliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing state transitions, governor decisions, and LLM outputs for regulatory transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    eventType: str(),
    occurredAt: ts(),
    payloadHash: str(),
    supervised: bool(),
    chainIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuperstepCheckpoint = defineObject({
  apiName: "SuperstepCheckpoint",
  displayName: "Superstep Checkpoint",
  pluralDisplayName: "Superstep Checkpoints",
  description: "A Datomic or in-memory checkpoint of the langgraph-clj StateGraph runtime at a given superstep boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointId: str(),
    graphState: str(),
    superstepIndex: int(),
    interrupted: bool(),
    storageBackend: str(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseGovernedByDirective = defineLink({
  apiName: "caseGovernedByDirective",
  one: {
    object: objClaimsCase,
    metadata: {
      apiName: "governingDirectives",
      displayName: "governingDirectives",
      pluralDisplayName: "governingDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDirective,
    metadata: {
      apiName: "governedCases",
      displayName: "governedCases",
      pluralDisplayName: "governedCases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdjustmentApportionedToVoyage = defineLink({
  apiName: "adjustmentApportionedToVoyage",
  one: {
    object: objGeneralAverageAdjustment,
    metadata: {
      apiName: "relatedClaimsCases",
      displayName: "relatedClaimsCases",
      pluralDisplayName: "relatedClaimsCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimsCase,
    metadata: {
      apiName: "apportionmentAdjustment",
      displayName: "apportionmentAdjustment",
      pluralDisplayName: "apportionmentAdjustment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorDeploysActor = defineLink({
  apiName: "operatorDeploysActor",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "processedCases",
      displayName: "processedCases",
      pluralDisplayName: "processedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimsCase,
    metadata: {
      apiName: "deployingOperator",
      displayName: "deployingOperator",
      pluralDisplayName: "deployingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsCheckpoint = defineLink({
  apiName: "ledgerRecordsCheckpoint",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedCheckpoints",
      displayName: "recordedCheckpoints",
      pluralDisplayName: "recordedCheckpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuperstepCheckpoint,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDirectiveAuditedInLedger = defineLink({
  apiName: "directiveAuditedInLedger",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedDirective",
      displayName: "auditedDirective",
      pluralDisplayName: "auditedDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeClaimsCase = defineCreateObjectAction({
  objectType: objClaimsCase,
  apiName: "intake-claims-case",
  displayName: "Intake Claims Case",
  description: "Create a new claims case from raw intake data, triggering Claims-LLM normalization and drafting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseReference: reqStr(),
    claimAmount: reqDbl(),
    policyNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "approve-governor-directive",
  displayName: "Approve Governor Directive",
  description: "Activate a pending governor directive to approve or halt actor operations within scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveId: reqStr(),
    directiveType: reqStr(),
    issuedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeGaApportionment = defineCreateObjectAction({
  objectType: objGeneralAverageAdjustment,
  apiName: "compute-ga-apportionment",
  displayName: "Compute GA Apportionment",
  description: "Run the apportionment_mismatch WASM kernel to calculate cargo interest shares for a general-average adjustment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adjustmentReference: reqStr(),
    vesselName: reqStr(),
    voyageId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "register-operator-profile",
  displayName: "Register Operator Profile",
  description: "Onboard a new licensed operator with jurisdiction and compliance verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    licenseNumber: reqStr(),
    jurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Record an immutable, hash-chained audit entry for any state transition or governor decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureSuperstepCheckpoint = defineCreateObjectAction({
  objectType: objSuperstepCheckpoint,
  apiName: "capture-superstep-checkpoint",
  displayName: "Capture Superstep Checkpoint",
  description: "Snapshot the langgraph-clj StateGraph state at a superstep boundary for recovery or audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkpointId: reqStr(),
    graphState: reqStr(),
    superstepIndex: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
