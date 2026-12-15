import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reassignCameraMode {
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
    farClipDistance: {
      displayName: 'FarClipDistance';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    fieldOfViewDegrees: {
      displayName: 'FieldOfViewDegrees';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inputWiringEnabled: {
      displayName: 'InputWiringEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modeIdentifier: {
      displayName: 'ModeIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nearClipDistance: {
      displayName: 'NearClipDistance';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Updates the modeIdentifier on the target camera mode configuration to a new named mode.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly farClipDistance?: ActionParam.PrimitiveType<'double'> | null;

    readonly fieldOfViewDegrees: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputWiringEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modeIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly nearClipDistance: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the modeIdentifier on the target camera mode configuration to a new named mode.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reassignCameraMode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reassignCameraMode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the modeIdentifier on the target camera mode configuration to a new named mode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [farClipDistance]
 * @param {ActionParam.PrimitiveType<"double">} fieldOfViewDegrees
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [inputWiringEnabled]
 * @param {ActionParam.PrimitiveType<"string">} modeIdentifier
 * @param {ActionParam.PrimitiveType<"double">} nearClipDistance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reassignCameraMode extends ActionDefinition<reassignCameraMode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reassignCameraMode';
    description: 'Updates the modeIdentifier on the target camera mode configuration to a new named mode.';
    displayName: 'Reassign Camera Mode';
    modifiedEntities: {
      CameraModeConfig: {
        created: true;
        modified: false;
      };
    };
    parameters: reassignCameraMode.ParamsDefinition;
    rid: 'ri.action.reassign-camera-mode';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reassign-camera-mode';

    signatures: reassignCameraMode.Signatures;
  };
  apiName: 'reassignCameraMode';
  type: 'action';
  unsanitizedApiName: 'reassign-camera-mode';
  osdkMetadata: typeof $osdkMetadata;
}

export const reassignCameraMode: reassignCameraMode = {
  apiName: 'reassignCameraMode',
  type: 'action',
  unsanitizedApiName: 'reassign-camera-mode',
  osdkMetadata: $osdkMetadata,
};
