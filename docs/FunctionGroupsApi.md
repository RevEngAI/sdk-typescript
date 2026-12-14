# .FunctionGroupsApi

All URIs are relative to *https://api.reveng.ai*

Method | HTTP request | Description
------------- | ------------- | -------------
[**v3AddFunctionGroupFunctions**](FunctionGroupsApi.md#v3AddFunctionGroupFunctions) | **POST** /v3/function-groups/{function_group_id}/functions | Add functions to a function group.
[**v3CreateFunctionGroup**](FunctionGroupsApi.md#v3CreateFunctionGroup) | **POST** /v3/function-groups | Create a function group.
[**v3DeleteFunctionGroup**](FunctionGroupsApi.md#v3DeleteFunctionGroup) | **DELETE** /v3/function-groups/{function_group_id} | Delete a function group.
[**v3GetFunctionGroup**](FunctionGroupsApi.md#v3GetFunctionGroup) | **GET** /v3/function-groups/{function_group_id} | Get a function group.
[**v3ListFunctionGroups**](FunctionGroupsApi.md#v3ListFunctionGroups) | **GET** /v3/function-groups | List function groups.
[**v3RemoveFunctionGroupFunctions**](FunctionGroupsApi.md#v3RemoveFunctionGroupFunctions) | **DELETE** /v3/function-groups/{function_group_id}/functions | Remove functions from a function group.


# **v3AddFunctionGroupFunctions**
> void v3AddFunctionGroupFunctions(functionGroupFunctionsInputBody)

Adds functions to one of the caller\'s function groups. Functions already in the group are ignored. If any function does not exist or the caller cannot read it, nothing is added.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, FunctionGroupsApi } from '@revengai/sdk';
import type { FunctionGroupsApiV3AddFunctionGroupFunctionsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new FunctionGroupsApi(configuration);

const request: FunctionGroupsApiV3AddFunctionGroupFunctionsRequest = {
  
  functionGroupId: 1,
  
  functionGroupFunctionsInputBody: {
    functionIds: [
      1,
    ],
  },
};

const data = await apiInstance.v3AddFunctionGroupFunctions(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **functionGroupFunctionsInputBody** | **FunctionGroupFunctionsInputBody**|  |
 **functionGroupId** | [**number**] |  | defaults to undefined


### Return type

**void**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | No Content |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3CreateFunctionGroup**
> FunctionGroupBody v3CreateFunctionGroup(createFunctionGroupInputBody)

Creates an empty function group owned by the caller. Only the owner can read, change or delete it.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, FunctionGroupsApi } from '@revengai/sdk';
import type { FunctionGroupsApiV3CreateFunctionGroupRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new FunctionGroupsApi(configuration);

const request: FunctionGroupsApiV3CreateFunctionGroupRequest = {
  
  createFunctionGroupInputBody: {
    description: "description_example",
    name: "o",
  },
};

const data = await apiInstance.v3CreateFunctionGroup(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createFunctionGroupInputBody** | **CreateFunctionGroupInputBody**|  |


### Return type

**FunctionGroupBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3DeleteFunctionGroup**
> void v3DeleteFunctionGroup()

Deletes one of the caller\'s function groups and its memberships. The functions themselves are not deleted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, FunctionGroupsApi } from '@revengai/sdk';
import type { FunctionGroupsApiV3DeleteFunctionGroupRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new FunctionGroupsApi(configuration);

const request: FunctionGroupsApiV3DeleteFunctionGroupRequest = {
  
  functionGroupId: 1,
};

const data = await apiInstance.v3DeleteFunctionGroup(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **functionGroupId** | [**number**] |  | defaults to undefined


### Return type

**void**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | No Content |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3GetFunctionGroup**
> GetFunctionGroupOutputBody v3GetFunctionGroup()

Gets one of the caller\'s function groups with a page of its members, each with when it was added.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, FunctionGroupsApi } from '@revengai/sdk';
import type { FunctionGroupsApiV3GetFunctionGroupRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new FunctionGroupsApi(configuration);

const request: FunctionGroupsApiV3GetFunctionGroupRequest = {
  
  functionGroupId: 1,
    // Page number of members (1-indexed). (optional)
  page: 1,
    // Number of members per page. (optional)
  pageSize: 100,
};

const data = await apiInstance.v3GetFunctionGroup(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **functionGroupId** | [**number**] |  | defaults to undefined
 **page** | [**number**] | Page number of members (1-indexed). | (optional) defaults to 1
 **pageSize** | [**number**] | Number of members per page. | (optional) defaults to 100


### Return type

**GetFunctionGroupOutputBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3ListFunctionGroups**
> ListFunctionGroupsOutputBody v3ListFunctionGroups()

Lists the caller\'s function groups, paged.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, FunctionGroupsApi } from '@revengai/sdk';
import type { FunctionGroupsApiV3ListFunctionGroupsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new FunctionGroupsApi(configuration);

const request: FunctionGroupsApiV3ListFunctionGroupsRequest = {
    // Page number (1-indexed). (optional)
  page: 1,
  
  pageSize: 20,
};

const data = await apiInstance.v3ListFunctionGroups(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **page** | [**number**] | Page number (1-indexed). | (optional) defaults to 1
 **pageSize** | [**number**] |  | (optional) defaults to 20


### Return type

**ListFunctionGroupsOutputBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3RemoveFunctionGroupFunctions**
> void v3RemoveFunctionGroupFunctions(functionGroupFunctionsInputBody)

Removes functions from one of the caller\'s function groups. Functions not in the group are ignored.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, FunctionGroupsApi } from '@revengai/sdk';
import type { FunctionGroupsApiV3RemoveFunctionGroupFunctionsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new FunctionGroupsApi(configuration);

const request: FunctionGroupsApiV3RemoveFunctionGroupFunctionsRequest = {
  
  functionGroupId: 1,
  
  functionGroupFunctionsInputBody: {
    functionIds: [
      1,
    ],
  },
};

const data = await apiInstance.v3RemoveFunctionGroupFunctions(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **functionGroupFunctionsInputBody** | **FunctionGroupFunctionsInputBody**|  |
 **functionGroupId** | [**number**] |  | defaults to undefined


### Return type

**void**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | No Content |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


