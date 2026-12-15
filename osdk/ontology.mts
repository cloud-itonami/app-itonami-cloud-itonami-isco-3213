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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3213 under ADR-2608130100 and ADR-0093.",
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

export const objDispensingTask = defineObject({
  apiName: "DispensingTask",
  displayName: "Dispensing Task",
  pluralDisplayName: "Dispensing Tasks",
  description: "A unit of dispensing work (pill counting, labeling, or inventory reconciliation) proposed by the robot actor and gated by the Pharmacy Support Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    medicationCode: str(),
    quantity: int(),
    governorStatus: str(),
    isSafetyCritical: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPharmacyInventoryItem = defineObject({
  apiName: "PharmacyInventoryItem",
  displayName: "Pharmacy Inventory Item",
  pluralDisplayName: "Pharmacy Inventory Items",
  description: "A tracked pharmaceutical product in the practice's own inventory ledger, maintained independently of any closed SaaS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productCode: str(),
    productName: str(),
    currentStock: int(),
    reorderLevel: int(),
    isControlledSubstance: bool(),
    lastCountedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPharmacySupportGovernor = defineObject({
  apiName: "PharmacySupportGovernor",
  displayName: "Pharmacy Support Governor",
  pluralDisplayName: "Pharmacy Support Governors",
  description: "The independent governance actor that gates robot-proposed actions; never dispatches hardware itself but enforces safety-critical sign-off rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorLevel: str(),
    requiresHumanSignOff: bool(),
    activeRules: int(),
    lastPolicyUpdate: ts(),
    auditTrailEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispensingRobotActor = defineObject({
  apiName: "DispensingRobotActor",
  displayName: "Dispensing Robot Actor",
  pluralDisplayName: "Dispensing Robot Actors",
  description: "The robotic actor that proposes dispensing actions under pharmacist supervision; performs physical domain work but cannot self-authorize.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    capabilities: str(),
    currentAssignment: str(),
    operationalStatus: str(),
    uptimeHours: dbl(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPharmacistSupervisionRecord = defineObject({
  apiName: "PharmacistSupervisionRecord",
  displayName: "Pharmacist Supervision Record",
  pluralDisplayName: "Pharmacist Supervision Records",
  description: "An audit record of human pharmacist oversight over robot-proposed actions, including sign-offs for safety-critical dispensing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pharmacistId: str(),
    supervisedTaskId: str(),
    signOffGranted: bool(),
    supervisionNotes: str(),
    supervisedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeAuditLedgerEntry = defineObject({
  apiName: "PracticeAuditLedgerEntry",
  displayName: "Practice Audit Ledger Entry",
  pluralDisplayName: "Practice Audit Ledger Entrys",
  description: "An immutable entry in the practice's own dispensing and inventory audit ledger, ensuring records are kept independently of closed SaaS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryType: str(),
    relatedEntityId: str(),
    actorIdentity: str(),
    ledgerTimestamp: ts(),
    hashChain: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorGatedTasks = defineLink({
  apiName: "governorGatedTasks",
  one: {
    object: objPharmacySupportGovernor,
    metadata: {
      apiName: "governedTasks",
      displayName: "governedTasks",
      pluralDisplayName: "governedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispensingTask,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotProposedTasks = defineLink({
  apiName: "robotProposedTasks",
  one: {
    object: objDispensingRobotActor,
    metadata: {
      apiName: "proposedTasks",
      displayName: "proposedTasks",
      pluralDisplayName: "proposedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispensingTask,
    metadata: {
      apiName: "proposingRobot",
      displayName: "proposingRobot",
      pluralDisplayName: "proposingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPharmacistSupervisedTasks = defineLink({
  apiName: "pharmacistSupervisedTasks",
  one: {
    object: objPharmacistSupervisionRecord,
    metadata: {
      apiName: "supervisedTasks",
      displayName: "supervisedTasks",
      pluralDisplayName: "supervisedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispensingTask,
    metadata: {
      apiName: "supervisionRecord",
      displayName: "supervisionRecord",
      pluralDisplayName: "supervisionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInventoryCountedItems = defineLink({
  apiName: "inventoryCountedItems",
  one: {
    object: objDispensingTask,
    metadata: {
      apiName: "countedItems",
      displayName: "countedItems",
      pluralDisplayName: "countedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPharmacyInventoryItem,
    metadata: {
      apiName: "countingTask",
      displayName: "countingTask",
      pluralDisplayName: "countingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntriesForGovernor = defineLink({
  apiName: "ledgerEntriesForGovernor",
  one: {
    object: objPharmacySupportGovernor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeAuditLedgerEntry,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeDispensingTask = defineCreateObjectAction({
  objectType: objDispensingTask,
  apiName: "propose-dispensing-task",
  displayName: "Propose Dispensing Task",
  description: "Allows the robot actor to propose a new dispensing task for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    medicationCode: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernedTask = defineCreateObjectAction({
  objectType: objDispensingTask,
  apiName: "approve-governed-task",
  displayName: "Approve Governed Task",
  description: "Records a governor approval decision on a pending dispensing task.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    medicationCode: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignOffSafetyCritical = defineCreateObjectAction({
  objectType: objPharmacistSupervisionRecord,
  apiName: "sign-off-safety-critical",
  displayName: "Sign Off Safety-Critical Action",
  description: "Creates a pharmacist supervision record with sign-off for a safety-critical dispensing task.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pharmacistId: reqStr(),
    supervisedTaskId: reqStr(),
    signOffGranted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileInventoryCount = defineCreateObjectAction({
  objectType: objPharmacyInventoryItem,
  apiName: "reconcile-inventory-count",
  displayName: "Reconcile Inventory Count",
  description: "Updates the current stock level of an inventory item based on a completed counting task.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productCode: reqStr(),
    productName: reqStr(),
    currentStock: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objPracticeAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the practice's audit ledger with hash-chain linkage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryType: reqStr(),
    relatedEntityId: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
