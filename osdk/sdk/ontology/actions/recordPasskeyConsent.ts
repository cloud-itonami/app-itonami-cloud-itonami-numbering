import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPasskeyConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentStatus: {
      displayName: 'ConsentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentTimestamp: {
      displayName: 'ConsentTimestamp';
      multiplicity: false;
      nullable: false;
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
    ownerSubjectId: {
      displayName: 'OwnerSubjectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passkeyFingerprint: {
      displayName: 'PasskeyFingerprint';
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
   * Record a Passkey consent hand-off from cloud-itonami-app for a number assignment.
   */
  export interface Params {
    readonly consentStatus: ActionParam.PrimitiveType<'string'>;

    readonly consentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ownerSubjectId: ActionParam.PrimitiveType<'string'>;

    readonly passkeyFingerprint?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a Passkey consent hand-off from cloud-itonami-app for a number assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPasskeyConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPasskeyConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a Passkey consent hand-off from cloud-itonami-app for a number assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} consentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ownerSubjectId
 * @param {ActionParam.PrimitiveType<"string">} [passkeyFingerprint]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPasskeyConsent extends ActionDefinition<recordPasskeyConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPasskeyConsent';
    description: 'Record a Passkey consent hand-off from cloud-itonami-app for a number assignment.';
    displayName: 'Record Passkey Consent';
    modifiedEntities: {
      PasskeyConsent: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPasskeyConsent.ParamsDefinition;
    rid: 'ri.action.record-passkey-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-passkey-consent';

    signatures: recordPasskeyConsent.Signatures;
  };
  apiName: 'recordPasskeyConsent';
  type: 'action';
  unsanitizedApiName: 'record-passkey-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPasskeyConsent: recordPasskeyConsent = {
  apiName: 'recordPasskeyConsent',
  type: 'action',
  unsanitizedApiName: 'record-passkey-consent',
  osdkMetadata: $osdkMetadata,
};
