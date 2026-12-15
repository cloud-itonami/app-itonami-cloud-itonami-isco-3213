import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signOffSafetyCritical {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pharmacistId: {
      displayName: 'PharmacistId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signOffGranted: {
      displayName: 'SignOffGranted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    supervisedAt: {
      displayName: 'SupervisedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    supervisedTaskId: {
      displayName: 'SupervisedTaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supervisionNotes: {
      displayName: 'SupervisionNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a pharmacist supervision record with sign-off for a safety-critical dispensing task.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pharmacistId: ActionParam.PrimitiveType<'string'>;

    readonly signOffGranted: ActionParam.PrimitiveType<'boolean'>;

    readonly supervisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly supervisedTaskId: ActionParam.PrimitiveType<'string'>;

    readonly supervisionNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a pharmacist supervision record with sign-off for a safety-critical dispensing task.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signOffSafetyCritical.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signOffSafetyCritical.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a pharmacist supervision record with sign-off for a safety-critical dispensing task.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} pharmacistId
 * @param {ActionParam.PrimitiveType<"boolean">} signOffGranted
 * @param {ActionParam.PrimitiveType<"timestamp">} [supervisedAt]
 * @param {ActionParam.PrimitiveType<"string">} supervisedTaskId
 * @param {ActionParam.PrimitiveType<"string">} [supervisionNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signOffSafetyCritical extends ActionDefinition<signOffSafetyCritical.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signOffSafetyCritical';
    description: 'Creates a pharmacist supervision record with sign-off for a safety-critical dispensing task.';
    displayName: 'Sign Off Safety-Critical Action';
    modifiedEntities: {
      PharmacistSupervisionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: signOffSafetyCritical.ParamsDefinition;
    rid: 'ri.action.sign-off-safety-critical';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-off-safety-critical';

    signatures: signOffSafetyCritical.Signatures;
  };
  apiName: 'signOffSafetyCritical';
  type: 'action';
  unsanitizedApiName: 'sign-off-safety-critical';
  osdkMetadata: typeof $osdkMetadata;
}

export const signOffSafetyCritical: signOffSafetyCritical = {
  apiName: 'signOffSafetyCritical',
  type: 'action',
  unsanitizedApiName: 'sign-off-safety-critical',
  osdkMetadata: $osdkMetadata,
};
