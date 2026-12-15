import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorDirective } from './GovernorDirective.js';
import type { GeneralAverageAdjustment } from './GeneralAverageAdjustment.js';
import type { OperatorProfile } from './OperatorProfile.js';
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

export namespace ClaimsCase {
  export type PropertyKeys =
    | 'caseReference'
    | 'claimAmount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'incidentDate'
    | 'llmDraftComplete'
    | 'policyNumber'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly apportionmentAdjustment: $SingleLinkAccessor<GeneralAverageAdjustment>;
    readonly deployingOperator: $SingleLinkAccessor<OperatorProfile>;
    readonly governingDirectives: GovernorDirective.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaseReference'
     */
    readonly caseReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimAmount'
     */
    readonly claimAmount: $PropType['double'] | undefined;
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
     *   display name: 'IncidentDate'
     */
    readonly incidentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LlmDraftComplete'
     */
    readonly llmDraftComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyNumber'
     */
    readonly policyNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ClaimsCase, ClaimsCase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClaimsCase.Props = keyof ClaimsCase.Props,
  > = $Osdk.Instance<ClaimsCase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClaimsCase.Props = keyof ClaimsCase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ClaimsCase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ClaimsCase';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ClaimsCase.ObjectSet;
    props: ClaimsCase.Props;
    linksType: ClaimsCase.Links;
    strictProps: ClaimsCase.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ClaimsCase';
    description: 'An individual insurance claim processed by the Claims-LLM auxiliary actor, covering intake, normalization, and drafting.';
    displayName: 'Claims Case';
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
      apportionmentAdjustment: $ObjectMetadata.Link<GeneralAverageAdjustment, false>;
      deployingOperator: $ObjectMetadata.Link<OperatorProfile, false>;
      governingDirectives: $ObjectMetadata.Link<GovernorDirective, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaseReference'
       */
      caseReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimAmount'
       */
      claimAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IncidentDate'
       */
      incidentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LlmDraftComplete'
       */
      llmDraftComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyNumber'
       */
      policyNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ClaimsCase';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ClaimsCase = {
  type: 'object',
  apiName: 'ClaimsCase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ClaimsCase',
  },
} satisfies ClaimsCase & { internalDoNotUseMetadata: { rid: string } } as ClaimsCase;
