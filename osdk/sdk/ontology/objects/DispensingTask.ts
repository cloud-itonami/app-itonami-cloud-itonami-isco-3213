import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PharmacySupportGovernor } from './PharmacySupportGovernor.js';
import type { DispensingRobotActor } from './DispensingRobotActor.js';
import type { PharmacistSupervisionRecord } from './PharmacistSupervisionRecord.js';
import type { PharmacyInventoryItem } from './PharmacyInventoryItem.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DispensingTask {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorStatus'
    | 'isSafetyCritical'
    | 'medicationCode'
    | 'quantity'
    | 'taskType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly countedItems: PharmacyInventoryItem.ObjectSet;
    readonly governingGovernor: $SingleLinkAccessor<PharmacySupportGovernor>;
    readonly proposingRobot: $SingleLinkAccessor<DispensingRobotActor>;
    readonly supervisionRecord: $SingleLinkAccessor<PharmacistSupervisionRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorStatus'
     */
    readonly governorStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSafetyCritical'
     */
    readonly isSafetyCritical: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MedicationCode'
     */
    readonly medicationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskType'
     */
    readonly taskType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DispensingTask, DispensingTask.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DispensingTask.Props = keyof DispensingTask.Props,
  > = $Osdk.Instance<DispensingTask, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DispensingTask.Props = keyof DispensingTask.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DispensingTask extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DispensingTask';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DispensingTask.ObjectSet;
    props: DispensingTask.Props;
    linksType: DispensingTask.Links;
    strictProps: DispensingTask.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DispensingTask';
    description: 'A unit of dispensing work (pill counting, labeling, or inventory reconciliation) proposed by the robot actor and gated by the Pharmacy Support Governor.';
    displayName: 'Dispensing Task';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      countedItems: $ObjectMetadata.Link<PharmacyInventoryItem, true>;
      governingGovernor: $ObjectMetadata.Link<PharmacySupportGovernor, false>;
      proposingRobot: $ObjectMetadata.Link<DispensingRobotActor, false>;
      supervisionRecord: $ObjectMetadata.Link<PharmacistSupervisionRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorStatus'
       */
      governorStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSafetyCritical'
       */
      isSafetyCritical: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MedicationCode'
       */
      medicationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskType'
       */
      taskType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DispensingTask';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DispensingTask = {
  type: 'object',
  apiName: 'DispensingTask',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DispensingTask',
  },
} satisfies DispensingTask & { internalDoNotUseMetadata: { rid: string } } as DispensingTask;
