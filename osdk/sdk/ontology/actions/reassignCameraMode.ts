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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastReassignedAt: {
      displayName: 'LastReassignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    modeCode: {
      displayName: 'ModeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Reassigns the active camera mode for a quarry-walk blueprint, respecting lock constraints.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldOfViewDegrees: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked: ActionParam.PrimitiveType<'boolean'>;

    readonly lastReassignedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly modeCode: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reassigns the active camera mode for a quarry-walk blueprint, respecting lock constraints.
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
 * Reassigns the active camera mode for a quarry-walk blueprint, respecting lock constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fieldOfViewDegrees
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isLocked
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReassignedAt]
 * @param {ActionParam.PrimitiveType<"string">} modeCode
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reassignCameraMode extends ActionDefinition<reassignCameraMode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reassignCameraMode';
    description: 'Reassigns the active camera mode for a quarry-walk blueprint, respecting lock constraints.';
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
