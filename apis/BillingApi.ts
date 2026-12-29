// TODO: better import syntax?
import {BaseAPIRequestFactory, RequiredError, COLLECTION_FORMATS} from './baseapi';
import {Configuration} from '../configuration';
import {RequestContext, HttpMethod, ResponseContext, HttpFile, HttpInfo} from '../http/http';
import {ObjectSerializer} from '../models/ObjectSerializer';
import {ApiException} from './exception';
import {canConsumeForm, isCodeInRange} from '../util';
import {SecurityAuthentication} from '../auth/auth';


import { APIError } from '../models/APIError';
import { GetCreditEstimatesOutputBody } from '../models/GetCreditEstimatesOutputBody';
import { ListUserCreditTransactionsOutputBody } from '../models/ListUserCreditTransactionsOutputBody';

/**
 * no description
 */
export class BillingApiRequestFactory extends BaseAPIRequestFactory {

    /**
     * Returns the table for estimating, before a binary is analysed, the credits creating an analysis of it will use. Find the size bucket the binary\'s size in bytes falls in; each requested operation, plus `binary-analysis`, is estimated to cost `base_credits + credits_per_function × functions`. The estimate is calibrated to come in at or above most real runs, but it is not a quote: what is charged depends on the binary.
     * Get credit estimates.
     */
    public async v3GetCreditEstimates(_options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // Path Params
        const localVarPath = '/v3/credit-estimates';

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["bearerAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Returns every movement of the user\'s credits, newest first: charges, refunds of charges, and balance sets such as sign-up grants, subscription payments, monthly resets and admin adjustments. Amounts and balances are in units; 1000 units are 1 credit. Only the user themself, or a superadmin, may call it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * List a user\'s credit transactions
     * @param userId User whose credit history to list
     * @param pageSize Maximum number of entries in the page
     * @param nextPageToken Opaque cursor from a previous response\&#39;s next_page_token. Send the same filters with it
     * @param analysisId Only entries for this analysis. Cannot be combined with without_analysis
     * @param withoutAnalysis Only entries with no analysis: user-level charges, their refunds, and balance sets. Cannot be combined with analysis_id
     * @param direction Only entries in one of these directions. Leave empty for all
     * @param kind Only entries of one of these kinds. A refund has the kind of the charge it refunds. Leave empty for all
     * @param refundStatus refunded keeps only refunded charges and their refunds; not_refunded drops them
     * @param _from Only entries at or after this time, in RFC 3339
     * @param to Only entries before this time, in RFC 3339. Must be after from
     */
    public async v3ListUserCreditTransactions(userId: number, pageSize?: number, nextPageToken?: string, analysisId?: number, withoutAnalysis?: boolean, direction?: Array<'charge' | 'refund' | 'set'>, kind?: Array<'binary-analysis' | 'ai-decomp' | 'agent-run' | 'chat' | 'opening-balance' | 'signup-grant' | 'admin-set' | 'tier-reset' | 'stripe-invoice' | 'stripe-subscription' | 'stripe-cancellation' | 'trial-grant' | 'trial-end'>, refundStatus?: 'any' | 'refunded' | 'not_refunded', _from?: Date, to?: Date, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'userId' is not null or undefined
        if (userId === null || userId === undefined) {
            throw new RequiredError("BillingApi", "v3ListUserCreditTransactions", "userId");
        }











        // Path Params
        const localVarPath = '/v3/users/{user_id}/credit-transactions'
            .replace('{' + 'user_id' + '}', encodeURIComponent(String(userId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (pageSize !== undefined) {
            requestContext.setQueryParam("page_size", ObjectSerializer.serialize(pageSize, "number", "int64"));
        }

        // Query Params
        if (nextPageToken !== undefined) {
            requestContext.setQueryParam("next_page_token", ObjectSerializer.serialize(nextPageToken, "string", ""));
        }

        // Query Params
        if (analysisId !== undefined) {
            requestContext.setQueryParam("analysis_id", ObjectSerializer.serialize(analysisId, "number", "int64"));
        }

        // Query Params
        if (withoutAnalysis !== undefined) {
            requestContext.setQueryParam("without_analysis", ObjectSerializer.serialize(withoutAnalysis, "boolean", ""));
        }

        // Query Params
        if (direction !== undefined) {
            requestContext.setQueryParam("direction", ObjectSerializer.serialize(direction, "Array<'charge' | 'refund' | 'set'>", ""));
        }

        // Query Params
        if (kind !== undefined) {
            requestContext.setQueryParam("kind", ObjectSerializer.serialize(kind, "Array<'binary-analysis' | 'ai-decomp' | 'agent-run' | 'chat' | 'opening-balance' | 'signup-grant' | 'admin-set' | 'tier-reset' | 'stripe-invoice' | 'stripe-subscription' | 'stripe-cancellation' | 'trial-grant' | 'trial-end'>", ""));
        }

        // Query Params
        if (refundStatus !== undefined) {
            requestContext.setQueryParam("refund_status", ObjectSerializer.serialize(refundStatus, "'any' | 'refunded' | 'not_refunded'", ""));
        }

        // Query Params
        if (_from !== undefined) {
            requestContext.setQueryParam("from", ObjectSerializer.serialize(_from, "Date", "date-time"));
        }

        // Query Params
        if (to !== undefined) {
            requestContext.setQueryParam("to", ObjectSerializer.serialize(to, "Date", "date-time"));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["APIKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["bearerAuth"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

}

export class BillingApiResponseProcessor {

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to v3GetCreditEstimates
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async v3GetCreditEstimatesWithHttpInfo(response: ResponseContext): Promise<HttpInfo<GetCreditEstimatesOutputBody >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: GetCreditEstimatesOutputBody = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "GetCreditEstimatesOutputBody", ""
            ) as GetCreditEstimatesOutputBody;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: APIError = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "APIError", ""
            ) as APIError;
            throw new ApiException<APIError>(response.httpStatusCode, "Internal Server Error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: GetCreditEstimatesOutputBody = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "GetCreditEstimatesOutputBody", ""
            ) as GetCreditEstimatesOutputBody;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to v3ListUserCreditTransactions
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async v3ListUserCreditTransactionsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<ListUserCreditTransactionsOutputBody >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: ListUserCreditTransactionsOutputBody = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ListUserCreditTransactionsOutputBody", ""
            ) as ListUserCreditTransactionsOutputBody;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const body: APIError = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "APIError", ""
            ) as APIError;
            throw new ApiException<APIError>(response.httpStatusCode, "Bad Request", body, response.headers);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const body: APIError = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "APIError", ""
            ) as APIError;
            throw new ApiException<APIError>(response.httpStatusCode, "Forbidden", body, response.headers);
        }
        if (isCodeInRange("422", response.httpStatusCode)) {
            const body: APIError = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "APIError", ""
            ) as APIError;
            throw new ApiException<APIError>(response.httpStatusCode, "Unprocessable Entity", body, response.headers);
        }
        if (isCodeInRange("500", response.httpStatusCode)) {
            const body: APIError = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "APIError", ""
            ) as APIError;
            throw new ApiException<APIError>(response.httpStatusCode, "Internal Server Error", body, response.headers);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: ListUserCreditTransactionsOutputBody = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "ListUserCreditTransactionsOutputBody", ""
            ) as ListUserCreditTransactionsOutputBody;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        throw new ApiException<string | Blob | undefined>(response.httpStatusCode, "Unknown API Status Code!", await response.getBodyAsAny(), response.headers);
    }

}
