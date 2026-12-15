import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignNumberToActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedAt: {
      displayName: 'AssignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assigneeId: {
      displayName: 'AssigneeId';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    routeDid: {
      displayName: 'RouteDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeTopic: {
      displayName: 'RouteTopic';
      multiplicity: false;
      nullable: false;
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
   * Bind a completed number order to an agent or bot assignee with a route destination.
   */
  export interface Params {
    readonly assignedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assigneeId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly routeDid: ActionParam.PrimitiveType<'string'>;

    readonly routeTopic: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bind a completed number order to an agent or bot assignee with a route destination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignNumberToActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignNumberToActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Bind a completed number order to an agent or bot assignee with a route destination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assignedAt]
 * @param {ActionParam.PrimitiveType<"string">} assigneeId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} routeDid
 * @param {ActionParam.PrimitiveType<"string">} routeTopic
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignNumberToActor extends ActionDefinition<assignNumberToActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignNumberToActor';
    description: 'Bind a completed number order to an agent or bot assignee with a route destination.';
    displayName: 'Assign Number to Actor';
    modifiedEntities: {
      NumberAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignNumberToActor.ParamsDefinition;
    rid: 'ri.action.assign-number-to-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-number-to-actor';

    signatures: assignNumberToActor.Signatures;
  };
  apiName: 'assignNumberToActor';
  type: 'action';
  unsanitizedApiName: 'assign-number-to-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignNumberToActor: assignNumberToActor = {
  apiName: 'assignNumberToActor',
  type: 'action',
  unsanitizedApiName: 'assign-number-to-actor',
  osdkMetadata: $osdkMetadata,
};
