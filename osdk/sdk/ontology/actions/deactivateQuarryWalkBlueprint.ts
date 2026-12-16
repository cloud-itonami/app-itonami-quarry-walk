import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateQuarryWalkBlueprint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintId: {
      displayName: 'BlueprintId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blueprintName: {
      displayName: 'BlueprintName';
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
    domainSlug: {
      displayName: 'DomainSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Deactivates a quarry-walk blueprint, revoking its execution admission and egress permission.
   */
  export interface Params {
    readonly blueprintId: ActionParam.PrimitiveType<'string'>;

    readonly blueprintName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainSlug: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivates a quarry-walk blueprint, revoking its execution admission and egress permission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateQuarryWalkBlueprint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateQuarryWalkBlueprint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivates a quarry-walk blueprint, revoking its execution admission and egress permission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blueprintId
 * @param {ActionParam.PrimitiveType<"string">} blueprintName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainSlug
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateQuarryWalkBlueprint extends ActionDefinition<deactivateQuarryWalkBlueprint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateQuarryWalkBlueprint';
    description: 'Deactivates a quarry-walk blueprint, revoking its execution admission and egress permission.';
    displayName: 'Deactivate Quarry Walk Blueprint';
    modifiedEntities: {
      QuarryWalkBlueprint: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateQuarryWalkBlueprint.ParamsDefinition;
    rid: 'ri.action.deactivate-quarry-walk-blueprint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-quarry-walk-blueprint';

    signatures: deactivateQuarryWalkBlueprint.Signatures;
  };
  apiName: 'deactivateQuarryWalkBlueprint';
  type: 'action';
  unsanitizedApiName: 'deactivate-quarry-walk-blueprint';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateQuarryWalkBlueprint: deactivateQuarryWalkBlueprint = {
  apiName: 'deactivateQuarryWalkBlueprint',
  type: 'action',
  unsanitizedApiName: 'deactivate-quarry-walk-blueprint',
  osdkMetadata: $osdkMetadata,
};
