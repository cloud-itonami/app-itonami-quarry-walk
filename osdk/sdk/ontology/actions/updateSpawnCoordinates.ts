import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSpawnCoordinates {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    spawnEnabled: {
      displayName: 'SpawnEnabled';
      multiplicity: false;
      nullable: true;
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
    xCoordinate: {
      displayName: 'XCoordinate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    yawAngle: {
      displayName: 'YawAngle';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    yCoordinate: {
      displayName: 'YCoordinate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    zCoordinate: {
      displayName: 'ZCoordinate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Modifies the x, y, z coordinate values on the target spawn position record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly spawnEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly xCoordinate: ActionParam.PrimitiveType<'double'>;

    readonly yawAngle?: ActionParam.PrimitiveType<'double'> | null;

    readonly yCoordinate: ActionParam.PrimitiveType<'double'>;

    readonly zCoordinate: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies the x, y, z coordinate values on the target spawn position record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSpawnCoordinates.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSpawnCoordinates.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies the x, y, z coordinate values on the target spawn position record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [spawnEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} xCoordinate
 * @param {ActionParam.PrimitiveType<"double">} [yawAngle]
 * @param {ActionParam.PrimitiveType<"double">} yCoordinate
 * @param {ActionParam.PrimitiveType<"double">} zCoordinate
 */
export interface updateSpawnCoordinates extends ActionDefinition<updateSpawnCoordinates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSpawnCoordinates';
    description: 'Modifies the x, y, z coordinate values on the target spawn position record.';
    displayName: 'Update Spawn Coordinates';
    modifiedEntities: {
      SpawnPosition: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSpawnCoordinates.ParamsDefinition;
    rid: 'ri.action.update-spawn-coordinates';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-spawn-coordinates';

    signatures: updateSpawnCoordinates.Signatures;
  };
  apiName: 'updateSpawnCoordinates';
  type: 'action';
  unsanitizedApiName: 'update-spawn-coordinates';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSpawnCoordinates: updateSpawnCoordinates = {
  apiName: 'updateSpawnCoordinates',
  type: 'action',
  unsanitizedApiName: 'update-spawn-coordinates',
  osdkMetadata: $osdkMetadata,
};
