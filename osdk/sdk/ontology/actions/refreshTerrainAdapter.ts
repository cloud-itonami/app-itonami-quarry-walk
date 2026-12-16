import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshTerrainAdapter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterVersion: {
      displayName: 'AdapterVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isRefreshPending: {
      displayName: 'IsRefreshPending';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRefreshedAt: {
      displayName: 'LastRefreshedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lodDistanceMeters: {
      displayName: 'LodDistanceMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    waterLevelMeters: {
      displayName: 'WaterLevelMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Triggers a refresh of terrain and water adapter parameters for the quarry-walk scene.
   */
  export interface Params {
    readonly adapterVersion: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRefreshPending?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRefreshedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lodDistanceMeters: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waterLevelMeters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a refresh of terrain and water adapter parameters for the quarry-walk scene.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshTerrainAdapter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshTerrainAdapter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a refresh of terrain and water adapter parameters for the quarry-walk scene.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adapterVersion
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRefreshPending]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRefreshedAt]
 * @param {ActionParam.PrimitiveType<"double">} lodDistanceMeters
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} waterLevelMeters
 */
export interface refreshTerrainAdapter extends ActionDefinition<refreshTerrainAdapter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshTerrainAdapter';
    description: 'Triggers a refresh of terrain and water adapter parameters for the quarry-walk scene.';
    displayName: 'Refresh Terrain Adapter';
    modifiedEntities: {
      TerrainAdapterParams: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshTerrainAdapter.ParamsDefinition;
    rid: 'ri.action.refresh-terrain-adapter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-terrain-adapter';

    signatures: refreshTerrainAdapter.Signatures;
  };
  apiName: 'refreshTerrainAdapter';
  type: 'action';
  unsanitizedApiName: 'refresh-terrain-adapter';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshTerrainAdapter: refreshTerrainAdapter = {
  apiName: 'refreshTerrainAdapter',
  type: 'action',
  unsanitizedApiName: 'refresh-terrain-adapter',
  osdkMetadata: $osdkMetadata,
};
