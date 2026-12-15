export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3213" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-321-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pharmacysupportpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3213" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pharmacy Support Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent pharmaceutical technician practice where a dispensing-support robot performs counting, labeling and inventory tasks under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pharmacy-support-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DispensingTask": "entityId",
  "PharmacyInventoryItem": "entityId",
  "PharmacySupportGovernor": "entityId",
  "DispensingRobotActor": "entityId",
  "PharmacistSupervisionRecord": "entityId",
  "PracticeAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-dispensing-task": {
    "objectType": "DispensingTask",
    "primaryKey": "entityId"
  },
  "approve-governed-task": {
    "objectType": "DispensingTask",
    "primaryKey": "entityId"
  },
  "sign-off-safety-critical": {
    "objectType": "PharmacistSupervisionRecord",
    "primaryKey": "entityId"
  },
  "reconcile-inventory-count": {
    "objectType": "PharmacyInventoryItem",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "PracticeAuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
