import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeTelnyxOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    orderedAt: {
      displayName: 'OrderedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telnyxOrderId: {
      displayName: 'TelnyxOrderId';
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
   * Submit a number provisioning order to Telnyx after consent and approval gates pass.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly orderStatus: ActionParam.PrimitiveType<'string'>;

    readonly telnyxOrderId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a number provisioning order to Telnyx after consent and approval gates pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeTelnyxOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeTelnyxOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a number provisioning order to Telnyx after consent and approval gates pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} orderedAt
 * @param {ActionParam.PrimitiveType<"string">} orderStatus
 * @param {ActionParam.PrimitiveType<"string">} telnyxOrderId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeTelnyxOrder extends ActionDefinition<placeTelnyxOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeTelnyxOrder';
    description: 'Submit a number provisioning order to Telnyx after consent and approval gates pass.';
    displayName: 'Place Telnyx Order';
    modifiedEntities: {
      NumberOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeTelnyxOrder.ParamsDefinition;
    rid: 'ri.action.place-telnyx-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-telnyx-order';

    signatures: placeTelnyxOrder.Signatures;
  };
  apiName: 'placeTelnyxOrder';
  type: 'action';
  unsanitizedApiName: 'place-telnyx-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeTelnyxOrder: placeTelnyxOrder = {
  apiName: 'placeTelnyxOrder',
  type: 'action',
  unsanitizedApiName: 'place-telnyx-order',
  osdkMetadata: $osdkMetadata,
};
