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
    chunkSizeMeters: {
      displayName: 'ChunkSizeMeters';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lodLevel: {
      displayName: 'LodLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    terrainStreamingEnabled: {
      displayName: 'TerrainStreamingEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    waterSurfaceHeight: {
      displayName: 'WaterSurfaceHeight';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Updates the lastUpdated timestamp and lodLevel on the target terrain adapter record.
   */
  export interface Params {
    readonly chunkSizeMeters?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lodLevel: ActionParam.PrimitiveType<'integer'>;

    readonly terrainStreamingEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waterSurfaceHeight: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the lastUpdated timestamp and lodLevel on the target terrain adapter record.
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
 * Updates the lastUpdated timestamp and lodLevel on the target terrain adapter record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [chunkSizeMeters]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} lodLevel
 * @param {ActionParam.PrimitiveType<"boolean">} terrainStreamingEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} waterSurfaceHeight
 */
export interface refreshTerrainAdapter extends ActionDefinition<refreshTerrainAdapter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshTerrainAdapter';
    description: 'Updates the lastUpdated timestamp and lodLevel on the target terrain adapter record.';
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
