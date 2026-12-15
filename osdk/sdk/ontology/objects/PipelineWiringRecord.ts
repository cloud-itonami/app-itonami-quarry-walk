import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TerrainAdapterParams } from './TerrainAdapterParams.js';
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

export namespace PipelineWiringRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'sourceBuilder'
    | 'targetBuilder'
    | 'updatedAt'
    | 'validationDigest'
    | 'wiredAt'
    | 'wiringActive'
    | 'wiringSequence';

  export interface Links {
    readonly sourceTerrainParams: $SingleLinkAccessor<TerrainAdapterParams>;
  }

  export interface Props {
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
     *   display name: 'SourceBuilder'
     */
    readonly sourceBuilder: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetBuilder'
     */
    readonly targetBuilder: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WiredAt'
     */
    readonly wiredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WiringActive'
     */
    readonly wiringActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WiringSequence'
     */
    readonly wiringSequence: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PipelineWiringRecord, PipelineWiringRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipelineWiringRecord.Props = keyof PipelineWiringRecord.Props,
  > = $Osdk.Instance<PipelineWiringRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipelineWiringRecord.Props = keyof PipelineWiringRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PipelineWiringRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PipelineWiringRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PipelineWiringRecord.ObjectSet;
    props: PipelineWiringRecord.Props;
    linksType: PipelineWiringRecord.Links;
    strictProps: PipelineWiringRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PipelineWiringRecord';
    description: 'Record documenting the capability-gated wiring between KamiApp, kami_pipelines, and kami_terrain_scene builder calls.';
    displayName: 'Pipeline Wiring Record';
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
      sourceTerrainParams: $ObjectMetadata.Link<TerrainAdapterParams, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'SourceBuilder'
       */
      sourceBuilder: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetBuilder'
       */
      targetBuilder: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WiredAt'
       */
      wiredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WiringActive'
       */
      wiringActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WiringSequence'
       */
      wiringSequence: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.PipelineWiringRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PipelineWiringRecord = {
  type: 'object',
  apiName: 'PipelineWiringRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PipelineWiringRecord',
  },
} satisfies PipelineWiringRecord & { internalDoNotUseMetadata: { rid: string } } as PipelineWiringRecord;
