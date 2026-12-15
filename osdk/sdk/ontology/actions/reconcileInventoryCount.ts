import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileInventoryCount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentStock: {
      displayName: 'CurrentStock';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isControlledSubstance: {
      displayName: 'IsControlledSubstance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCountedAt: {
      displayName: 'LastCountedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productCode: {
      displayName: 'ProductCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reorderLevel: {
      displayName: 'ReorderLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Updates the current stock level of an inventory item based on a completed counting task.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStock: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isControlledSubstance?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCountedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productCode: ActionParam.PrimitiveType<'string'>;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly reorderLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the current stock level of an inventory item based on a completed counting task.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileInventoryCount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileInventoryCount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the current stock level of an inventory item based on a completed counting task.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentStock
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isControlledSubstance]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCountedAt]
 * @param {ActionParam.PrimitiveType<"string">} productCode
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"integer">} [reorderLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileInventoryCount extends ActionDefinition<reconcileInventoryCount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileInventoryCount';
    description: 'Updates the current stock level of an inventory item based on a completed counting task.';
    displayName: 'Reconcile Inventory Count';
    modifiedEntities: {
      PharmacyInventoryItem: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileInventoryCount.ParamsDefinition;
    rid: 'ri.action.reconcile-inventory-count';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-inventory-count';

    signatures: reconcileInventoryCount.Signatures;
  };
  apiName: 'reconcileInventoryCount';
  type: 'action';
  unsanitizedApiName: 'reconcile-inventory-count';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileInventoryCount: reconcileInventoryCount = {
  apiName: 'reconcileInventoryCount',
  type: 'action',
  unsanitizedApiName: 'reconcile-inventory-count',
  osdkMetadata: $osdkMetadata,
};
