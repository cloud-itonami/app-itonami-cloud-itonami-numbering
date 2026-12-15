import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace searchAvailableNumbers {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaCode: {
      displayName: 'AreaCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    availableAt: {
      displayName: 'AvailableAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    countryCode: {
      displayName: 'CountryCode';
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
    numberType: {
      displayName: 'NumberType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    telnyxNumber: {
      displayName: 'TelnyxNumber';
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
   * Query Telnyx API v2 for available phone numbers and create inventory records.
   */
  export interface Params {
    readonly areaCode: ActionParam.PrimitiveType<'string'>;

    readonly availableAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly numberType?: ActionParam.PrimitiveType<'string'> | null;

    readonly telnyxNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Query Telnyx API v2 for available phone numbers and create inventory records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: searchAvailableNumbers.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<searchAvailableNumbers.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Query Telnyx API v2 for available phone numbers and create inventory records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} areaCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [availableAt]
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [numberType]
 * @param {ActionParam.PrimitiveType<"string">} telnyxNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface searchAvailableNumbers extends ActionDefinition<searchAvailableNumbers.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'searchAvailableNumbers';
    description: 'Query Telnyx API v2 for available phone numbers and create inventory records.';
    displayName: 'Search Available Numbers';
    modifiedEntities: {
      NumberInventory: {
        created: true;
        modified: false;
      };
    };
    parameters: searchAvailableNumbers.ParamsDefinition;
    rid: 'ri.action.search-available-numbers';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'search-available-numbers';

    signatures: searchAvailableNumbers.Signatures;
  };
  apiName: 'searchAvailableNumbers';
  type: 'action';
  unsanitizedApiName: 'search-available-numbers';
  osdkMetadata: typeof $osdkMetadata;
}

export const searchAvailableNumbers: searchAvailableNumbers = {
  apiName: 'searchAvailableNumbers',
  type: 'action',
  unsanitizedApiName: 'search-available-numbers',
  osdkMetadata: $osdkMetadata,
};
