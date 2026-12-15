import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeGaApportionment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adjustmentDate: {
      displayName: 'AdjustmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    adjustmentReference: {
      displayName: 'AdjustmentReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    apportionmentRatio: {
      displayName: 'ApportionmentRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    totalLossValue: {
      displayName: 'TotalLossValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    vesselName: {
      displayName: 'VesselName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voyageId: {
      displayName: 'VoyageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run the apportionment_mismatch WASM kernel to calculate cargo interest shares for a general-average adjustment.
   */
  export interface Params {
    readonly adjustmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly adjustmentReference: ActionParam.PrimitiveType<'string'>;

    readonly apportionmentRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalLossValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;

    readonly voyageId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the apportionment_mismatch WASM kernel to calculate cargo interest shares for a general-average adjustment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeGaApportionment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeGaApportionment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the apportionment_mismatch WASM kernel to calculate cargo interest shares for a general-average adjustment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [adjustmentDate]
 * @param {ActionParam.PrimitiveType<"string">} adjustmentReference
 * @param {ActionParam.PrimitiveType<"double">} [apportionmentRatio]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [totalLossValue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 * @param {ActionParam.PrimitiveType<"string">} voyageId
 */
export interface computeGaApportionment extends ActionDefinition<computeGaApportionment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeGaApportionment';
    description: 'Run the apportionment_mismatch WASM kernel to calculate cargo interest shares for a general-average adjustment.';
    displayName: 'Compute GA Apportionment';
    modifiedEntities: {
      GeneralAverageAdjustment: {
        created: true;
        modified: false;
      };
    };
    parameters: computeGaApportionment.ParamsDefinition;
    rid: 'ri.action.compute-ga-apportionment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-ga-apportionment';

    signatures: computeGaApportionment.Signatures;
  };
  apiName: 'computeGaApportionment';
  type: 'action';
  unsanitizedApiName: 'compute-ga-apportionment';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeGaApportionment: computeGaApportionment = {
  apiName: 'computeGaApportionment',
  type: 'action',
  unsanitizedApiName: 'compute-ga-apportionment',
  osdkMetadata: $osdkMetadata,
};
