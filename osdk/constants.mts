export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6629" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-662-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.insuranceauxiliaryclaims" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6629" as const;
export const ONTOLOGY_DISPLAY_NAME = "Insurance Auxiliary Claims & General Average" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6629 — outsourced claims-administration and marine general-average adjustment execution actors governed by an Insurance Auxiliary Governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/insurance-auxiliary-claims-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClaimsCase": "entityId",
  "GeneralAverageAdjustment": "entityId",
  "GovernorDirective": "entityId",
  "OperatorProfile": "entityId",
  "AuditLedgerEntry": "entityId",
  "SuperstepCheckpoint": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-claims-case": {
    "objectType": "ClaimsCase",
    "primaryKey": "entityId"
  },
  "approve-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  },
  "compute-ga-apportionment": {
    "objectType": "GeneralAverageAdjustment",
    "primaryKey": "entityId"
  },
  "register-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "capture-superstep-checkpoint": {
    "objectType": "SuperstepCheckpoint",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
