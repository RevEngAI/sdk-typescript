# .InvestigationsApi

All URIs are relative to *https://api.reveng.ai*

Method | HTTP request | Description
------------- | ------------- | -------------
[**v3AnalyseInvestigationEvidence**](InvestigationsApi.md#v3AnalyseInvestigationEvidence) | **POST** /v3/investigations/{investigation_id}/evidence/{evidence_id}/analyse | Analyse a file held as evidence of an investigation.
[**v3CreateInvestigation**](InvestigationsApi.md#v3CreateInvestigation) | **POST** /v3/investigations | Create an investigation.
[**v3CreateInvestigationConversation**](InvestigationsApi.md#v3CreateInvestigationConversation) | **POST** /v3/investigations/{investigation_id}/conversations | Get or start the conversation of an investigation.
[**v3DeleteInvestigation**](InvestigationsApi.md#v3DeleteInvestigation) | **DELETE** /v3/investigations/{investigation_id} | Delete an investigation.
[**v3DeleteInvestigationEvidence**](InvestigationsApi.md#v3DeleteInvestigationEvidence) | **DELETE** /v3/investigations/{investigation_id}/evidence/{evidence_id} | Remove a piece of evidence from an investigation.
[**v3DownloadInvestigationEvidence**](InvestigationsApi.md#v3DownloadInvestigationEvidence) | **GET** /v3/investigations/{investigation_id}/evidence/{evidence_id}/download | Download a piece of evidence of an investigation.
[**v3DownloadInvestigationExport**](InvestigationsApi.md#v3DownloadInvestigationExport) | **GET** /v3/investigations/{investigation_id}/export/{task_id} | Download an investigation export.
[**v3ExtractInvestigationEvidence**](InvestigationsApi.md#v3ExtractInvestigationEvidence) | **POST** /v3/investigations/{investigation_id}/evidence/{evidence_id}/extract | Extract an archive held as evidence of an investigation.
[**v3GetInvestigation**](InvestigationsApi.md#v3GetInvestigation) | **GET** /v3/investigations/{investigation_id} | Get an investigation.
[**v3GetInvestigationEvidence**](InvestigationsApi.md#v3GetInvestigationEvidence) | **GET** /v3/investigations/{investigation_id}/evidence/{evidence_id} | Get one piece of evidence of an investigation.
[**v3GetInvestigationExportOperation**](InvestigationsApi.md#v3GetInvestigationExportOperation) | **GET** /v3/operations/investigation-export/{task_id} | Get an investigation export operation.
[**v3GetInvestigationFinding**](InvestigationsApi.md#v3GetInvestigationFinding) | **GET** /v3/investigations/{investigation_id}/findings/{finding_id} | Get a finding of an investigation.
[**v3ListInvestigationAgentRuns**](InvestigationsApi.md#v3ListInvestigationAgentRuns) | **GET** /v3/investigations/agent-runs | List agent runs on investigations.
[**v3ListInvestigationConversations**](InvestigationsApi.md#v3ListInvestigationConversations) | **GET** /v3/investigations/{investigation_id}/conversations | List the conversations of an investigation.
[**v3ListInvestigationEvents**](InvestigationsApi.md#v3ListInvestigationEvents) | **GET** /v3/investigations/{investigation_id}/events | List an investigation\&#39;s events.
[**v3ListInvestigationEvidence**](InvestigationsApi.md#v3ListInvestigationEvidence) | **GET** /v3/investigations/{investigation_id}/evidence | List the evidence of an investigation.
[**v3ListInvestigationFindings**](InvestigationsApi.md#v3ListInvestigationFindings) | **GET** /v3/investigations/{investigation_id}/findings | List the findings of an investigation.
[**v3ListInvestigationSpend**](InvestigationsApi.md#v3ListInvestigationSpend) | **GET** /v3/investigations/{investigation_id}/spend | List what an investigation spent.
[**v3ListInvestigations**](InvestigationsApi.md#v3ListInvestigations) | **GET** /v3/investigations | List investigations.
[**v3PatchInvestigation**](InvestigationsApi.md#v3PatchInvestigation) | **PATCH** /v3/investigations/{investigation_id} | Update an investigation.
[**v3PatchInvestigationEvidence**](InvestigationsApi.md#v3PatchInvestigationEvidence) | **PATCH** /v3/investigations/{investigation_id}/evidence/{evidence_id} | Rename a piece of evidence of an investigation.
[**v3QueueInvestigationExport**](InvestigationsApi.md#v3QueueInvestigationExport) | **POST** /v3/investigations/{investigation_id}:export | Start exporting an investigation.
[**v3SetInvestigationBudget**](InvestigationsApi.md#v3SetInvestigationBudget) | **PUT** /v3/investigations/{investigation_id}/budget | Set the budget of an investigation.
[**v3UploadInvestigationEvidence**](InvestigationsApi.md#v3UploadInvestigationEvidence) | **POST** /v3/investigations/{investigation_id}/evidence | Upload a file as evidence of an investigation.
[**v3Websocket**](InvestigationsApi.md#v3Websocket) | **GET** /v3/ws | Open the WebSocket.


# **v3AnalyseInvestigationEvidence**
> EvidenceBody v3AnalyseInvestigationEvidence(analyseEvidenceRequest)

Creates a new analysis of a file held as evidence and records it on the same evidence, which keeps its ID, name, file and added time. Findings that cite the evidence keep citing it, and it is listed as the analysis while the analysis is active, and as the file again once the analysis is deleted. An unpack is always run too, and anything it unpacks is added as evidence under this one. The current model is used. The analysis is TEAM-scoped for an investigation shared with a team and PRIVATE otherwise, unless `analysis_scope` says otherwise. Credits and tier rules apply as on POST /v3/analyses. Only the owner can analyse evidence, and only evidence that is not already read as an analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3AnalyseInvestigationEvidenceRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3AnalyseInvestigationEvidenceRequest = {
  
  investigationId: 1,
  
  evidenceId: 1,
  
  analyseEvidenceRequest: {
    analysisScope: "PRIVATE",
    operations: [
      {
        config: {
          archiveEntryPath: "archiveEntryPath_example",
          archivePassword: "archivePassword_example",
          commandLineArgs: "commandLineArgs_example",
          startMethod: "standard_user_process",
          timeout: 120,
        },
        operation: "static-analysis",
      },
    ],
  },
};

const data = await apiInstance.v3AnalyseInvestigationEvidence(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **analyseEvidenceRequest** | **AnalyseEvidenceRequest**|  |
 **investigationId** | [**number**] |  | defaults to undefined
 **evidenceId** | [**number**] |  | defaults to undefined


### Return type

**EvidenceBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Bad Request |  -  |
**402** | Payment Required |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**413** | Request Entity Too Large |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3CreateInvestigation**
> InvestigationBody v3CreateInvestigation(createInvestigationInputBody)

Creates an investigation owned by the caller, initially open and empty.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3CreateInvestigationRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3CreateInvestigationRequest = {
  
  createInvestigationInputBody: {
    caseType: "REVERSE_ENGINEERING",
    name: "o",
    scope: "PRIVATE",
    severity: "CRITICAL",
  },
};

const data = await apiInstance.v3CreateInvestigation(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createInvestigationInputBody** | **CreateInvestigationInputBody**|  |


### Return type

**InvestigationBody**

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

# **v3CreateInvestigationConversation**
> ConversationBody v3CreateInvestigationConversation(createConversationInputBody)

Returns the investigation\'s chat conversation, starting it on the first call. An investigation has one conversation. Anyone who can see the investigation can call this. Send messages in it with the /v2/conversations endpoints; only users who can edit the investigation can send messages in it or control its runs, and each run acts as the user who sent its message. Deleting the investigation deletes its conversation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3CreateInvestigationConversationRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3CreateInvestigationConversationRequest = {
  
  investigationId: 1,
  
  createConversationInputBody: {
    title: "title_example",
  },
};

const data = await apiInstance.v3CreateInvestigationConversation(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **createConversationInputBody** | **CreateConversationInputBody**|  |
 **investigationId** | [**number**] |  | defaults to undefined


### Return type

**ConversationBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3DeleteInvestigation**
> void v3DeleteInvestigation()

Deletes an investigation with its evidence, findings and conversations. The analyses it held are not deleted. Only the owner can delete an investigation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3DeleteInvestigationRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3DeleteInvestigationRequest = {
  
  investigationId: 1,
};

const data = await apiInstance.v3DeleteInvestigation(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined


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
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3DeleteInvestigationEvidence**
> void v3DeleteInvestigationEvidence()

Takes an analysis or file out of the investigation, together with any evidence derived from it, such as the files extracted from an archive. Analyses are not deleted. Findings that cite removed evidence are kept and no longer refer to it. Only the owner can remove evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3DeleteInvestigationEvidenceRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3DeleteInvestigationEvidenceRequest = {
  
  investigationId: 1,
  
  evidenceId: 1,
};

const data = await apiInstance.v3DeleteInvestigationEvidence(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **evidenceId** | [**number**] |  | defaults to undefined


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
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3DownloadInvestigationEvidence**
> void v3DownloadInvestigationEvidence()

Streams the evidence\'s content as a zip protected with the password `infected`, holding one entry named after the file or the analysis\'s binary. Evidence that holds a file, analysed or not, can be downloaded by anyone who can see the investigation. Any other analysis\'s binary can only be downloaded by those who may download it from /v3/binaries/{binary_id}/download-zipped: its owner or an admin.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3DownloadInvestigationEvidenceRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3DownloadInvestigationEvidenceRequest = {
  
  investigationId: 1,
  
  evidenceId: 1,
};

const data = await apiInstance.v3DownloadInvestigationEvidence(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **evidenceId** | [**number**] |  | defaults to undefined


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
**200** | OK |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3DownloadInvestigationExport**
> void v3DownloadInvestigationExport()

Downloads a finished export as `investigation-{investigation_id}.zip`, protected with the password `infected`. Returns 404 if the export isn\'t finished, isn\'t yours or is no longer available; start the export again if it is gone.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3DownloadInvestigationExportRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3DownloadInvestigationExportRequest = {
  
  investigationId: 1,
    // Task ID returned by starting the export
  taskId: "task_id_example",
};

const data = await apiInstance.v3DownloadInvestigationExport(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **taskId** | [**string**] | Task ID returned by starting the export | defaults to undefined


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
**200** | OK |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3ExtractInvestigationEvidence**
> void v3ExtractInvestigationEvidence()

Starts extracting a .zip, .7z, .rar, .tar, .tgz, .tar.gz, .tar.xz or .tar.bz2 archive held as evidence and returns at once, setting the evidence\'s `extraction_status` to EXTRACTING. Each file inside, including those in nested archives, is added as file evidence under the archive; files it already has are not added again. An archive with over 500 files, or a file over the evidence size limit, adds nothing and ends TOO_LARGE. Give `password` for an archive that needs one; without it, the archive is tried with no password and then with the password `infected`. When it ends, `extraction_status` says how it went and you receive an INVESTIGATION.EVIDENCE_UPDATED notification. An archive can be extracted again whatever its status, except while it is being extracted. Only the owner can extract evidence, and only evidence with `can_extract` set.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3ExtractInvestigationEvidenceRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3ExtractInvestigationEvidenceRequest = {
  
  investigationId: 1,
  
  evidenceId: 1,
  
  extractEvidenceInputBody: {
    password: "password_example",
  },
};

const data = await apiInstance.v3ExtractInvestigationEvidence(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **extractEvidenceInputBody** | **ExtractEvidenceInputBody**|  |
 **investigationId** | [**number**] |  | defaults to undefined
 **evidenceId** | [**number**] |  | defaults to undefined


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
**202** | Accepted |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**409** | Conflict |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3GetInvestigation**
> GetInvestigationOutputBody v3GetInvestigation()

Gets a single investigation, including the IDs of the analyses in it that the caller may see.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3GetInvestigationRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3GetInvestigationRequest = {
  
  investigationId: 1,
};

const data = await apiInstance.v3GetInvestigation(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined


### Return type

**GetInvestigationOutputBody**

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

# **v3GetInvestigationEvidence**
> EvidenceBody v3GetInvestigationEvidence()

Returns one analysis or file held as evidence by the investigation, as the evidence list shows it. Visible to anyone who can see the investigation. Evidence that holds only a deleted analysis is not found.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3GetInvestigationEvidenceRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3GetInvestigationEvidenceRequest = {
  
  investigationId: 1,
  
  evidenceId: 1,
};

const data = await apiInstance.v3GetInvestigationEvidence(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **evidenceId** | [**number**] |  | defaults to undefined


### Return type

**EvidenceBody**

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

# **v3GetInvestigationExportOperation**
> OperationInvestigationExportMetadataInvestigationExportResult v3GetInvestigationExportOperation()

Returns the state of an export you started. `done` is the only readiness signal: while false, poll again; once true, exactly one of `response` or `error` is set. Returns 404 for an export that isn\'t yours or is no longer available; start the export again in that case.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3GetInvestigationExportOperationRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3GetInvestigationExportOperationRequest = {
    // Task ID returned by starting the export
  taskId: "task_id_example",
};

const data = await apiInstance.v3GetInvestigationExportOperation(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **taskId** | [**string**] | Task ID returned by starting the export | defaults to undefined


### Return type

**OperationInvestigationExportMetadataInvestigationExportResult**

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

# **v3GetInvestigationFinding**
> GetFindingOutputBody v3GetInvestigationFinding()

Gets a single finding, including the IDs of the evidence it cites and of the analyses it was derived from. Both include analyses the caller could not see on their own; opening such an analysis still requires access to it.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3GetInvestigationFindingRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3GetInvestigationFindingRequest = {
  
  investigationId: 1,
  
  findingId: 1,
};

const data = await apiInstance.v3GetInvestigationFinding(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **findingId** | [**number**] |  | defaults to undefined


### Return type

**GetFindingOutputBody**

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

# **v3ListInvestigationAgentRuns**
> ListAgentRunsOutputBody v3ListInvestigationAgentRuns()

Lists the runs of agents on the files of the investigations you can see, most recently updated first, each with a summary of its result once it is done. A run on a file held by several investigations is listed once for each. Only files you may see are included. Supports narrowing to one investigation, filtering by the investigations\' owner, status, severity and name, and pagination.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3ListInvestigationAgentRunsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3ListInvestigationAgentRunsRequest = {
    // Only return runs on the files of this investigation. 0 returns runs across every investigation you can see. (optional)
  investigationId: 0,
    // Only return runs in investigations owned by one of these user IDs. (optional)
  ownerId: [
    1,
  ],
    // Only return runs in investigations in one of these statuses. (optional)
  status: [
    "OPEN",
  ],
    // Only return runs in investigations with one of these severities. (optional)
  severity: [
    "CRITICAL",
  ],
    // Only return runs in investigations whose name contains this text, ignoring case. (optional)
  search: "search_example",
  
  limit: 20,
  
  offset: 0,
};

const data = await apiInstance.v3ListInvestigationAgentRuns(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] | Only return runs on the files of this investigation. 0 returns runs across every investigation you can see. | (optional) defaults to 0
 **ownerId** | **Array&lt;number&gt;** | Only return runs in investigations owned by one of these user IDs. | (optional) defaults to undefined
 **status** | **Array<&#39;OPEN&#39; &#124; &#39;IN_PROGRESS&#39; &#124; &#39;ON_HOLD&#39; &#124; &#39;CLOSED&#39; &#124; &#39;11184809&#39;>** | Only return runs in investigations in one of these statuses. | (optional) defaults to undefined
 **severity** | **Array<&#39;CRITICAL&#39; &#124; &#39;HIGH&#39; &#124; &#39;MEDIUM&#39; &#124; &#39;LOW&#39; &#124; &#39;11184809&#39;>** | Only return runs in investigations with one of these severities. | (optional) defaults to undefined
 **search** | [**string**] | Only return runs in investigations whose name contains this text, ignoring case. | (optional) defaults to undefined
 **limit** | [**number**] |  | (optional) defaults to 20
 **offset** | [**number**] |  | (optional) defaults to 0


### Return type

**ListAgentRunsOutputBody**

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

# **v3ListInvestigationConversations**
> ListConversationsOutputBody v3ListInvestigationConversations()

Lists the chat conversations held by the investigation, whoever started them, most recently active first. Visible to anyone who can see the investigation. Supports pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3ListInvestigationConversationsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3ListInvestigationConversationsRequest = {
  
  investigationId: 1,
  
  limit: 20,
  
  offset: 0,
};

const data = await apiInstance.v3ListInvestigationConversations(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **limit** | [**number**] |  | (optional) defaults to 20
 **offset** | [**number**] |  | (optional) defaults to 0


### Return type

**ListConversationsOutputBody**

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

# **v3ListInvestigationEvents**
> ListEventsOutputBody v3ListInvestigationEvents()

Lists the events of an investigation with a seq greater than after, in ascending seq. Events about analyses you can\'t see are left out, so seq can have gaps. Follow next_after to page through the rest; it is absent on the last page.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3ListInvestigationEventsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3ListInvestigationEventsRequest = {
  
  investigationId: 1,
    // Return events with a seq greater than this. Pass the previous page\'s next_after; 0 starts at the first event. (optional)
  after: 0,
    // Most events to return. (optional)
  limit: 100,
};

const data = await apiInstance.v3ListInvestigationEvents(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **after** | [**number**] | Return events with a seq greater than this. Pass the previous page\&#39;s next_after; 0 starts at the first event. | (optional) defaults to 0
 **limit** | [**number**] | Most events to return. | (optional) defaults to 100


### Return type

**ListEventsOutputBody**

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

# **v3ListInvestigationEvidence**
> ListEvidenceOutputBody v3ListInvestigationEvidence()

Lists every analysis and file held as evidence by the investigation, in the order they were added. Visible to anyone who can see the investigation, including analyses they could not see on their own; opening such an analysis still requires access to it. Deleted analyses are left out. Not paginated.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3ListInvestigationEvidenceRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3ListInvestigationEvidenceRequest = {
  
  investigationId: 1,
};

const data = await apiInstance.v3ListInvestigationEvidence(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined


### Return type

**ListEvidenceOutputBody**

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

# **v3ListInvestigationFindings**
> ListFindingsOutputBody v3ListInvestigationFindings()

Lists what the investigation has found, most severe first and then most recent first. Visible to anyone who can see the investigation. Supports filtering by finding type and severity, and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3ListInvestigationFindingsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3ListInvestigationFindingsRequest = {
  
  investigationId: 1,
    // Only return findings of one of these types. (optional)
  findingType: [
    "IOC",
  ],
    // Only return findings with one of these severities. (optional)
  severity: [
    "CRITICAL",
  ],
  
  limit: 20,
  
  offset: 0,
};

const data = await apiInstance.v3ListInvestigationFindings(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **findingType** | **Array<&#39;IOC&#39; &#124; &#39;CAPABILITY&#39; &#124; &#39;VULNERABILITY&#39; &#124; &#39;CROSS_FILE_FLOW&#39; &#124; &#39;11184809&#39;>** | Only return findings of one of these types. | (optional) defaults to undefined
 **severity** | **Array<&#39;CRITICAL&#39; &#124; &#39;HIGH&#39; &#124; &#39;MEDIUM&#39; &#124; &#39;LOW&#39; &#124; &#39;11184809&#39;>** | Only return findings with one of these severities. | (optional) defaults to undefined
 **limit** | [**number**] |  | (optional) defaults to 20
 **offset** | [**number**] |  | (optional) defaults to 0


### Return type

**ListFindingsOutputBody**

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

# **v3ListInvestigationSpend**
> ListSpendOutputBody v3ListInvestigationSpend()

Lists the credits charged for the investigation\'s conversation turns and the agents run from it, newest first. Visible to anyone who can see the investigation. Supports pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3ListInvestigationSpendRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3ListInvestigationSpendRequest = {
  
  investigationId: 1,
  
  limit: 20,
  
  offset: 0,
};

const data = await apiInstance.v3ListInvestigationSpend(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **limit** | [**number**] |  | (optional) defaults to 20
 **offset** | [**number**] |  | (optional) defaults to 0


### Return type

**ListSpendOutputBody**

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

# **v3ListInvestigations**
> ListInvestigationsOutputBody v3ListInvestigations()

Lists the investigations the caller owns or that are shared with the caller\'s team, most recently updated first by default. Supports filtering by status, severity, case type and owner, a name search, and pagination.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3ListInvestigationsRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3ListInvestigationsRequest = {
    // Only return investigations in one of these statuses. (optional)
  status: [
    "OPEN",
  ],
    // Only return investigations with one of these severities. (optional)
  severity: [
    "CRITICAL",
  ],
    // Only return investigations of one of these case types. (optional)
  caseType: [
    "REVERSE_ENGINEERING",
  ],
    // Only return investigations owned by one of these user IDs. (optional)
  ownerId: [
    1,
  ],
    // Only return investigations whose name contains this text, ignoring case. (optional)
  search: "search_example",
  
  orderBy: "updated",
  
  order: "DESC",
  
  limit: 20,
  
  offset: 0,
};

const data = await apiInstance.v3ListInvestigations(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **status** | **Array<&#39;OPEN&#39; &#124; &#39;IN_PROGRESS&#39; &#124; &#39;ON_HOLD&#39; &#124; &#39;CLOSED&#39; &#124; &#39;11184809&#39;>** | Only return investigations in one of these statuses. | (optional) defaults to undefined
 **severity** | **Array<&#39;CRITICAL&#39; &#124; &#39;HIGH&#39; &#124; &#39;MEDIUM&#39; &#124; &#39;LOW&#39; &#124; &#39;11184809&#39;>** | Only return investigations with one of these severities. | (optional) defaults to undefined
 **caseType** | **Array<&#39;REVERSE_ENGINEERING&#39; &#124; &#39;MALWARE_ANALYSIS&#39; &#124; &#39;VULNERABILITY_DISCOVERY&#39; &#124; &#39;11184809&#39;>** | Only return investigations of one of these case types. | (optional) defaults to undefined
 **ownerId** | **Array&lt;number&gt;** | Only return investigations owned by one of these user IDs. | (optional) defaults to undefined
 **search** | [**string**] | Only return investigations whose name contains this text, ignoring case. | (optional) defaults to undefined
 **orderBy** | [**&#39;updated&#39; | &#39;created&#39; | &#39;name&#39;**]**Array<&#39;updated&#39; &#124; &#39;created&#39; &#124; &#39;name&#39; &#124; &#39;11184809&#39;>** |  | (optional) defaults to 'updated'
 **order** | [**&#39;ASC&#39; | &#39;DESC&#39;**]**Array<&#39;ASC&#39; &#124; &#39;DESC&#39; &#124; &#39;11184809&#39;>** |  | (optional) defaults to 'DESC'
 **limit** | [**number**] |  | (optional) defaults to 20
 **offset** | [**number**] |  | (optional) defaults to 0


### Return type

**ListInvestigationsOutputBody**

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

# **v3PatchInvestigation**
> InvestigationBody v3PatchInvestigation(patchInvestigationInputBody)

Updates an investigation\'s name, case type, severity, status and/or scope. Omitted fields keep their existing values. Only the owner can update an investigation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3PatchInvestigationRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3PatchInvestigationRequest = {
  
  investigationId: 1,
  
  patchInvestigationInputBody: {
    caseType: "REVERSE_ENGINEERING",
    name: "o",
    scope: "PRIVATE",
    severity: "CRITICAL",
    status: "OPEN",
  },
};

const data = await apiInstance.v3PatchInvestigation(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchInvestigationInputBody** | **PatchInvestigationInputBody**|  |
 **investigationId** | [**number**] |  | defaults to undefined


### Return type

**InvestigationBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3PatchInvestigationEvidence**
> EvidenceBody v3PatchInvestigationEvidence(patchEvidenceInputBody)

Renames evidence that holds a file, analysed or not, and returns it as the evidence list shows it. The name belongs to the evidence in this investigation: the file\'s analysis and the same file held elsewhere keep their names. Evidence that holds only an analysis can\'t be renamed. Only the owner can rename evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3PatchInvestigationEvidenceRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3PatchInvestigationEvidenceRequest = {
  
  investigationId: 1,
  
  evidenceId: 1,
  
  patchEvidenceInputBody: {
    name: "jUR,rZ#UM/?R,Fp^l6$ARjQJk C>i H'qT\{<?'es#)#iK.YM{Rag2/!KB!k@5oXh.:Ts";mGL,i&z5[P@M"lzfB+Y,Twzfu~N^z"mfqecVU{S",
  },
};

const data = await apiInstance.v3PatchInvestigationEvidence(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **patchEvidenceInputBody** | **PatchEvidenceInputBody**|  |
 **investigationId** | [**number**] |  | defaults to undefined
 **evidenceId** | [**number**] |  | defaults to undefined


### Return type

**EvidenceBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3QueueInvestigationExport**
> OperationInvestigationExportMetadataInvestigationExportResult v3QueueInvestigationExport()

Starts preparing the investigation\'s export in the background and returns the operation to poll for it. The export is one zip protected with the password `infected`. It holds the evidence you can download, a PDF report for each analysis when your plan includes PDF reports, a transcript of each of the investigation\'s chats and a summary of them. Poll `GET /v3/{name}` with the returned operation\'s `name` until `done` is true, then download the zip from `GET /v3/investigations/{investigation_id}/export/{task_id}`. Starting again while your export of the investigation is still being prepared returns the same operation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3QueueInvestigationExportRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3QueueInvestigationExportRequest = {
  
  investigationId: 1,
};

const data = await apiInstance.v3QueueInvestigationExport(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined


### Return type

**OperationInvestigationExportMetadataInvestigationExportResult**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**202** | Accepted |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3SetInvestigationBudget**
> BudgetBody v3SetInvestigationBudget(setBudgetInputBody)

Sets the most credits the investigation may spend on its conversations and the agents run from it, or removes the limit with null. Once the budget is spent, no new message or agent run is started from the investigation; work already under way finishes, so spend can go a little past the budget. Only the owner can set the budget.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3SetInvestigationBudgetRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3SetInvestigationBudgetRequest = {
  
  investigationId: 1,
  
  setBudgetInputBody: {
    creditBudget: 0,
  },
};

const data = await apiInstance.v3SetInvestigationBudget(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **setBudgetInputBody** | **SetBudgetInputBody**|  |
 **investigationId** | [**number**] |  | defaults to undefined


### Return type

**BudgetBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3UploadInvestigationEvidence**
> EvidenceBody v3UploadInvestigationEvidence()

Adds one file of any type, up to 4 GiB, to the investigation as evidence named after the uploaded filename. The response gives the file\'s SHA-256 and media type. The same content can be added again, each time as new evidence. An archive with `can_extract` set starts extracting straight away, as with POST /v3/investigations/{investigation_id}/evidence/{evidence_id}/extract, and is returned with `extraction_status` EXTRACTING, or FAILED if its extraction could not start. Only the owner can upload evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3UploadInvestigationEvidenceRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3UploadInvestigationEvidenceRequest = {
  
  investigationId: 1,
    // The file\\\'s raw bytes. Its filename becomes the evidence\\\'s name.
  file: { data: Buffer.from(fs.readFileSync('/path/to/file', 'utf-8')), name: '/path/to/file' },
};

const data = await apiInstance.v3UploadInvestigationEvidence(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **investigationId** | [**number**] |  | defaults to undefined
 **file** | [**HttpFile**] | The file\\\&#39;s raw bytes. Its filename becomes the evidence\\\&#39;s name. | defaults to undefined


### Return type

**EvidenceBody**

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Bad Request |  -  |
**403** | Forbidden |  -  |
**404** | Not Found |  -  |
**413** | Request Entity Too Large |  -  |
**422** | Unprocessable Entity |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **v3Websocket**
> v3Websocket()

Opens the caller\'s WebSocket. This operation only documents the frames: the endpoint is a WebSocket upgrade, so the request body is the set of frames a client sends and the 101 response the set of frames the server sends about investigation subscriptions.  On connect the server sends `{\"type\":\"auth_success\"}`, then forwards the caller\'s notifications as they happen (`uuid`, `timestamp`, `event`, `data`). Neither is part of the documented unions.  `subscribe` sends every event of the investigation after `after_seq` in ascending seq, then `subscribed`, then each new event once as it happens. A connection holds at most 10 subscriptions. On reconnect, subscribe again with the last seq received.

### Example


```typescript
import { createConfiguration, InvestigationsApi } from '@revengai/sdk';
import type { InvestigationsApiV3WebsocketRequest } from '@revengai/sdk';

const configuration = createConfiguration();
const apiInstance = new InvestigationsApi(configuration);

const request: InvestigationsApiV3WebsocketRequest = {
  
  wSClientMessage: null,
};

const data = await apiInstance.v3Websocket(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **wSClientMessage** | **WSClientMessage**|  |


### Return type

void (empty response body)

### Authorization

[APIKey](README.md#APIKey), [bearerAuth](README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**101** | Switching Protocols |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


