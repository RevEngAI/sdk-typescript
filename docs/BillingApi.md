# .BillingApi

All URIs are relative to *https://api.reveng.ai*

Method | HTTP request | Description
------------- | ------------- | -------------
[**v3GetCreditEstimates**](BillingApi.md#v3GetCreditEstimates) | **GET** /v3/credit-estimates | Get credit estimates.
[**v3ListUserCreditTransactions**](BillingApi.md#v3ListUserCreditTransactions) | **GET** /v3/users/{user_id}/credit-transactions | List a user\&#39;s credit transactions


# **v3GetCreditEstimates**
> GetCreditEstimatesOutputBody v3GetCreditEstimates()

Returns the table for estimating, before a binary is analysed, the credits creating an analysis of it will use. Find the size bucket the binary\'s size in bytes falls in; each requested operation, plus `binary-analysis`, is estimated to cost `base_credits + credits_per_function × functions`. The estimate is calibrated to come in at or above most real runs, but it is not a quote: what is charged depends on the binary.

### Example


```typescript
import { createConfiguration, BillingApi } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request = {};

const data = await apiInstance.v3GetCreditEstimates(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters
This endpoint does not need any parameter.


### Return type

**GetCreditEstimatesOutputBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3ListUserCreditTransactions**
> ListUserCreditTransactionsOutputBody v3ListUserCreditTransactions()

Returns every movement of the user\'s credits, newest first: charges, refunds of charges, and balance sets such as sign-up grants, subscription payments, monthly resets and admin adjustments. Amounts and balances are in units; 1000 units are 1 credit. Only the user themself, or a superadmin, may call it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request

### Example


```typescript
import { createConfiguration, BillingApi } from '@revengai/sdk';
import type { BillingApiV3ListUserCreditTransactionsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiV3ListUserCreditTransactionsRequest = {
    // User whose credit history to list
  userId: 1,
    // Maximum number of entries in the page (optional)
  pageSize: 100,
    // Opaque cursor from a previous response\'s next_page_token. Send the same filters with it (optional)
  nextPageToken: "next_page_token_example",
    // Only entries for this analysis. Cannot be combined with without_analysis (optional)
  analysisId: 1,
    // Only entries with no analysis: user-level charges, their refunds, and balance sets. Cannot be combined with analysis_id (optional)
  withoutAnalysis: true,
    // Only entries in one of these directions. Leave empty for all (optional)
  direction: [
    "charge",
  ],
    // Only entries of one of these kinds. A refund has the kind of the charge it refunds. Leave empty for all (optional)
  kind: [
    "binary-analysis",
  ],
    // refunded keeps only refunded charges and their refunds; not_refunded drops them (optional)
  refundStatus: "any",
    // Only entries at or after this time, in RFC 3339 (optional)
  _from: new Date('1970-01-01T00:00:00.00Z'),
    // Only entries before this time, in RFC 3339. Must be after from (optional)
  to: new Date('1970-01-01T00:00:00.00Z'),
};

const data = await apiInstance.v3ListUserCreditTransactions(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **userId** | [**number**] | User whose credit history to list | defaults to undefined
 **pageSize** | [**number**] | Maximum number of entries in the page | (optional) defaults to 100
 **nextPageToken** | [**string**] | Opaque cursor from a previous response\&#39;s next_page_token. Send the same filters with it | (optional) defaults to undefined
 **analysisId** | [**number**] | Only entries for this analysis. Cannot be combined with without_analysis | (optional) defaults to undefined
 **withoutAnalysis** | [**boolean**] | Only entries with no analysis: user-level charges, their refunds, and balance sets. Cannot be combined with analysis_id | (optional) defaults to undefined
 **direction** | **Array<&#39;charge&#39; &#124; &#39;refund&#39; &#124; &#39;set&#39; &#124; &#39;11184809&#39;>** | Only entries in one of these directions. Leave empty for all | (optional) defaults to undefined
 **kind** | **Array<&#39;binary-analysis&#39; &#124; &#39;ai-decomp&#39; &#124; &#39;agent-run&#39; &#124; &#39;chat&#39; &#124; &#39;opening-balance&#39; &#124; &#39;signup-grant&#39; &#124; &#39;admin-set&#39; &#124; &#39;tier-reset&#39; &#124; &#39;stripe-invoice&#39; &#124; &#39;stripe-subscription&#39; &#124; &#39;stripe-cancellation&#39; &#124; &#39;trial-grant&#39; &#124; &#39;trial-end&#39; &#124; &#39;11184809&#39;>** | Only entries of one of these kinds. A refund has the kind of the charge it refunds. Leave empty for all | (optional) defaults to undefined
 **refundStatus** | [**&#39;any&#39; | &#39;refunded&#39; | &#39;not_refunded&#39;**]**Array<&#39;any&#39; &#124; &#39;refunded&#39; &#124; &#39;not_refunded&#39; &#124; &#39;11184809&#39;>** | refunded keeps only refunded charges and their refunds; not_refunded drops them | (optional) defaults to 'any'
 **_from** | [**Date**] | Only entries at or after this time, in RFC 3339 | (optional) defaults to undefined
 **to** | [**Date**] | Only entries before this time, in RFC 3339. Must be after from | (optional) defaults to undefined


### Return type

**ListUserCreditTransactionsOutputBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


