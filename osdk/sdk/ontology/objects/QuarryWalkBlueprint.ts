import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SpawnPosition } from './SpawnPosition.js';
import type { CameraModeConfig } from './CameraModeConfig.js';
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

export namespace QuarryWalkBlueprint {
  export type PropertyKeys =
    | 'blueprintId'
    | 'blueprintName'
    | 'createdAt'
    | 'domainSlug'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cameraConfigs: CameraModeConfig.ObjectSet;
    readonly spawnPositions: SpawnPosition.ObjectSet;
    readonly terrainParams: TerrainAdapterParams.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintId'
     */
    readonly blueprintId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BlueprintName'
     */
    readonly blueprintName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainSlug'
     */
    readonly domainSlug: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<QuarryWalkBlueprint, QuarryWalkBlueprint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuarryWalkBlueprint.Props = keyof QuarryWalkBlueprint.Props,
  > = $Osdk.Instance<QuarryWalkBlueprint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuarryWalkBlueprint.Props = keyof QuarryWalkBlueprint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QuarryWalkBlueprint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QuarryWalkBlueprint';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QuarryWalkBlueprint.ObjectSet;
    props: QuarryWalkBlueprint.Props;
    linksType: QuarryWalkBlueprint.Links;
    strictProps: QuarryWalkBlueprint.StrictProps;
    requiredProps: 'entityId';
    apiName: 'QuarryWalkBlueprint';
    description: 'Top-level configuration contract artifact that binds together spawn, camera, terrain, and biome settings for a quarry-walk session.';
    displayName: 'Quarry Walk Blueprint';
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
      cameraConfigs: $ObjectMetadata.Link<CameraModeConfig, true>;
      spawnPositions: $ObjectMetadata.Link<SpawnPosition, true>;
      terrainParams: $ObjectMetadata.Link<TerrainAdapterParams, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintId'
       */
      blueprintId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlueprintName'
       */
      blueprintName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainSlug'
       */
      domainSlug: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.QuarryWalkBlueprint';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const QuarryWalkBlueprint = {
  type: 'object',
  apiName: 'QuarryWalkBlueprint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QuarryWalkBlueprint',
  },
} satisfies QuarryWalkBlueprint & { internalDoNotUseMetadata: { rid: string } } as QuarryWalkBlueprint;
