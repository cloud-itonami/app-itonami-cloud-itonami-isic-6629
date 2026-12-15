import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureSuperstepCheckpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    checkpointId: {
      displayName: 'CheckpointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    graphState: {
      displayName: 'GraphState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interrupted: {
      displayName: 'Interrupted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    storageBackend: {
      displayName: 'StorageBackend';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    superstepIndex: {
      displayName: 'SuperstepIndex';
      multiplicity: false;
      nullable: false;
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
   * Snapshot the langgraph-clj StateGraph state at a superstep boundary for recovery or audit.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly checkpointId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphState: ActionParam.PrimitiveType<'string'>;

    readonly interrupted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly storageBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly superstepIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Snapshot the langgraph-clj StateGraph state at a superstep boundary for recovery or audit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureSuperstepCheckpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureSuperstepCheckpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Snapshot the langgraph-clj StateGraph state at a superstep boundary for recovery or audit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"string">} checkpointId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphState
 * @param {ActionParam.PrimitiveType<"boolean">} [interrupted]
 * @param {ActionParam.PrimitiveType<"string">} [storageBackend]
 * @param {ActionParam.PrimitiveType<"integer">} superstepIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureSuperstepCheckpoint extends ActionDefinition<captureSuperstepCheckpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureSuperstepCheckpoint';
    description: 'Snapshot the langgraph-clj StateGraph state at a superstep boundary for recovery or audit.';
    displayName: 'Capture Superstep Checkpoint';
    modifiedEntities: {
      SuperstepCheckpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: captureSuperstepCheckpoint.ParamsDefinition;
    rid: 'ri.action.capture-superstep-checkpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-superstep-checkpoint';

    signatures: captureSuperstepCheckpoint.Signatures;
  };
  apiName: 'captureSuperstepCheckpoint';
  type: 'action';
  unsanitizedApiName: 'capture-superstep-checkpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureSuperstepCheckpoint: captureSuperstepCheckpoint = {
  apiName: 'captureSuperstepCheckpoint',
  type: 'action',
  unsanitizedApiName: 'capture-superstep-checkpoint',
  osdkMetadata: $osdkMetadata,
};
