import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeClaimsCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseReference: {
      displayName: 'CaseReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimAmount: {
      displayName: 'ClaimAmount';
      multiplicity: false;
      nullable: false;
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
    incidentDate: {
      displayName: 'IncidentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    llmDraftComplete: {
      displayName: 'LlmDraftComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyNumber: {
      displayName: 'PolicyNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Create a new claims case from raw intake data, triggering Claims-LLM normalization and drafting.
   */
  export interface Params {
    readonly caseReference: ActionParam.PrimitiveType<'string'>;

    readonly claimAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly llmDraftComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyNumber: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new claims case from raw intake data, triggering Claims-LLM normalization and drafting.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeClaimsCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeClaimsCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new claims case from raw intake data, triggering Claims-LLM normalization and drafting.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseReference
 * @param {ActionParam.PrimitiveType<"double">} claimAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [incidentDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [llmDraftComplete]
 * @param {ActionParam.PrimitiveType<"string">} policyNumber
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeClaimsCase extends ActionDefinition<intakeClaimsCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeClaimsCase';
    description: 'Create a new claims case from raw intake data, triggering Claims-LLM normalization and drafting.';
    displayName: 'Intake Claims Case';
    modifiedEntities: {
      ClaimsCase: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeClaimsCase.ParamsDefinition;
    rid: 'ri.action.intake-claims-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-claims-case';

    signatures: intakeClaimsCase.Signatures;
  };
  apiName: 'intakeClaimsCase';
  type: 'action';
  unsanitizedApiName: 'intake-claims-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeClaimsCase: intakeClaimsCase = {
  apiName: 'intakeClaimsCase',
  type: 'action',
  unsanitizedApiName: 'intake-claims-case',
  osdkMetadata: $osdkMetadata,
};
