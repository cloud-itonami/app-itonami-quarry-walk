import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QuarryWalkBlueprint } from './QuarryWalkBlueprint.js';
import type { BiomeSelection } from './BiomeSelection.js';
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

export namespace SpawnPosition {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'spawnEnabled'
    | 'updatedAt'
    | 'validationDigest'
    | 'xCoordinate'
    | 'yawAngle'
    | 'yCoordinate'
    | 'zCoordinate';

  export interface Links {
    readonly constrainingBiome: $SingleLinkAccessor<BiomeSelection>;
    readonly parentBlueprint: $SingleLinkAccessor<QuarryWalkBlueprint>;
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
     *   display name: 'SpawnEnabled'
     */
    readonly spawnEnabled: $PropType['boolean'] | undefined;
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
     *   display name: 'XCoordinate'
     */
    readonly xCoordinate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YawAngle'
     */
    readonly yawAngle: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YCoordinate'
     */
    readonly yCoordinate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ZCoordinate'
     */
    readonly zCoordinate: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SpawnPosition, SpawnPosition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpawnPosition.Props = keyof SpawnPosition.Props,
  > = $Osdk.Instance<SpawnPosition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpawnPosition.Props = keyof SpawnPosition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SpawnPosition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SpawnPosition';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SpawnPosition.ObjectSet;
    props: SpawnPosition.Props;
    linksType: SpawnPosition.Links;
    strictProps: SpawnPosition.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SpawnPosition';
    description: 'Typed scalar export defining the initial spawn coordinates and orientation for the quarry-walk entity.';
    displayName: 'Spawn Position';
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
      constrainingBiome: $ObjectMetadata.Link<BiomeSelection, false>;
      parentBlueprint: $ObjectMetadata.Link<QuarryWalkBlueprint, false>;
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
       *   display name: 'SpawnEnabled'
       */
      spawnEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'XCoordinate'
       */
      xCoordinate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YawAngle'
       */
      yawAngle: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YCoordinate'
       */
      yCoordinate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZCoordinate'
       */
      zCoordinate: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.SpawnPosition';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SpawnPosition = {
  type: 'object',
  apiName: 'SpawnPosition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SpawnPosition',
  },
} satisfies SpawnPosition & { internalDoNotUseMetadata: { rid: string } } as SpawnPosition;
