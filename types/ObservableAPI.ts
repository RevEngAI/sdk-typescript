import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions, mergeConfiguration } from '../configuration'
import type { Middleware } from '../middleware';
import { Observable, of, from } from '../rxjsStub';
import {mergeMap, map} from  '../rxjsStub';
import { APICombinationEvidence } from '../models/APICombinationEvidence';
import { APIError } from '../models/APIError';
import { AbortPostprocessOutputBody } from '../models/AbortPostprocessOutputBody';
import { AcceptTypeSuggestionsInputBody } from '../models/AcceptTypeSuggestionsInputBody';
import { AcceptTypeSuggestionsOutputBody } from '../models/AcceptTypeSuggestionsOutputBody';
import { AcceptedType } from '../models/AcceptedType';
import { AccessRuleBody } from '../models/AccessRuleBody';
import { ActivityBody } from '../models/ActivityBody';
import { AddCalleeInputBody } from '../models/AddCalleeInputBody';
import { AddCollectionBinariesInputBody } from '../models/AddCollectionBinariesInputBody';
import { AddIOCInputBody } from '../models/AddIOCInputBody';
import { AddIssuerDomainInputBody } from '../models/AddIssuerDomainInputBody';
import { AddOwnerInputBody } from '../models/AddOwnerInputBody';
import { AddTeamMemberInputBody } from '../models/AddTeamMemberInputBody';
import { AddTrialMembersInputBody } from '../models/AddTrialMembersInputBody';
import { AddUserStringInputBody } from '../models/AddUserStringInputBody';
import { AddUserStringToFunctionInputBody } from '../models/AddUserStringToFunctionInputBody';
import { AdditionalDetailsStatusResponse } from '../models/AdditionalDetailsStatusResponse';
import { AgentBody } from '../models/AgentBody';
import { AgentCompletedBody } from '../models/AgentCompletedBody';
import { AgentRunBody } from '../models/AgentRunBody';
import { AgentRunCardBody } from '../models/AgentRunCardBody';
import { AgentRunIOCBody } from '../models/AgentRunIOCBody';
import { AgentRunUpdateAgent } from '../models/AgentRunUpdateAgent';
import { AgentRunUpdateCard } from '../models/AgentRunUpdateCard';
import { AgentRunUpdateData } from '../models/AgentRunUpdateData';
import { AgentRunUpdateIOC } from '../models/AgentRunUpdateIOC';
import { AgentRunUpdatedData } from '../models/AgentRunUpdatedData';
import { AgentRunUpdatedEvent } from '../models/AgentRunUpdatedEvent';
import { AgentStatusCountsBody } from '../models/AgentStatusCountsBody';
import { AgentWorkflowUsageOutputBody } from '../models/AgentWorkflowUsageOutputBody';
import { AiDecompilationRating } from '../models/AiDecompilationRating';
import { AllAnalysesRecordBody } from '../models/AllAnalysesRecordBody';
import { AnalyseEvidenceOperation } from '../models/AnalyseEvidenceOperation';
import { AnalyseEvidenceRequest } from '../models/AnalyseEvidenceRequest';
import { AnalysisAccessBody } from '../models/AnalysisAccessBody';
import { AnalysisAccessInfo } from '../models/AnalysisAccessInfo';
import { AnalysisBasicInfoOutputBody } from '../models/AnalysisBasicInfoOutputBody';
import { AnalysisBulkAddTagsRequest } from '../models/AnalysisBulkAddTagsRequest';
import { AnalysisBulkAddTagsResponse } from '../models/AnalysisBulkAddTagsResponse';
import { AnalysisBulkAddTagsResponseItem } from '../models/AnalysisBulkAddTagsResponseItem';
import { AnalysisCapabilitiesOutputBody } from '../models/AnalysisCapabilitiesOutputBody';
import { AnalysisCapabilityBody } from '../models/AnalysisCapabilityBody';
import { AnalysisConfig } from '../models/AnalysisConfig';
import { AnalysisConfigSnapshot } from '../models/AnalysisConfigSnapshot';
import { AnalysisCreateRequest } from '../models/AnalysisCreateRequest';
import { AnalysisCreateResponse } from '../models/AnalysisCreateResponse';
import { AnalysisDataTypesGroup } from '../models/AnalysisDataTypesGroup';
import { AnalysisDataTypesOutputBody } from '../models/AnalysisDataTypesOutputBody';
import { AnalysisDetailOutputBody } from '../models/AnalysisDetailOutputBody';
import { AnalysisDetailResponse } from '../models/AnalysisDetailResponse';
import { AnalysisFunctionEntry } from '../models/AnalysisFunctionEntry';
import { AnalysisFunctionMapping } from '../models/AnalysisFunctionMapping';
import { AnalysisFunctionsList } from '../models/AnalysisFunctionsList';
import { AnalysisIOC } from '../models/AnalysisIOC';
import { AnalysisLogEntry } from '../models/AnalysisLogEntry';
import { AnalysisLogMessage } from '../models/AnalysisLogMessage';
import { AnalysisLogs } from '../models/AnalysisLogs';
import { AnalysisOperationBody } from '../models/AnalysisOperationBody';
import { AnalysisOperationsOutputBody } from '../models/AnalysisOperationsOutputBody';
import { AnalysisRecord } from '../models/AnalysisRecord';
import { AnalysisRecordBody } from '../models/AnalysisRecordBody';
import { AnalysisReport } from '../models/AnalysisReport';
import { AnalysisRequirement } from '../models/AnalysisRequirement';
import { AnalysisScope } from '../models/AnalysisScope';
import { AnalysisStringFunction } from '../models/AnalysisStringFunction';
import { AnalysisStringItem } from '../models/AnalysisStringItem';
import { AnalysisTagBody } from '../models/AnalysisTagBody';
import { AnalysisTags } from '../models/AnalysisTags';
import { AnalysisTagsOutputBody } from '../models/AnalysisTagsOutputBody';
import { AnalysisUpdateRequest } from '../models/AnalysisUpdateRequest';
import { AnalysisUpdateTagsRequest } from '../models/AnalysisUpdateTagsRequest';
import { AnalysisUpdateTagsResponse } from '../models/AnalysisUpdateTagsResponse';
import { AnalysisXrefOutputBody } from '../models/AnalysisXrefOutputBody';
import { ApiCall } from '../models/ApiCall';
import { ApiKeyBody } from '../models/ApiKeyBody';
import { AppApiRestV2AgentSchemaCapability } from '../models/AppApiRestV2AgentSchemaCapability';
import { AppApiRestV2AnalysesEnumsOrderBy } from '../models/AppApiRestV2AnalysesEnumsOrderBy';
import { AppApiRestV2CollectionsEnumsOrderBy } from '../models/AppApiRestV2CollectionsEnumsOrderBy';
import { AppApiRestV2InfoTypesCapability } from '../models/AppApiRestV2InfoTypesCapability';
import { ArchiveContentEntry } from '../models/ArchiveContentEntry';
import { ArrayDataType } from '../models/ArrayDataType';
import { ArrayDefinition } from '../models/ArrayDefinition';
import { Artifact } from '../models/Artifact';
import { AttemptFailedEvent } from '../models/AttemptFailedEvent';
import { AttemptStartedEvent } from '../models/AttemptStartedEvent';
import { AutoRunAgents } from '../models/AutoRunAgents';
import { AutoRunAgentsBody } from '../models/AutoRunAgentsBody';
import { AutoUnstripStatusOutputBody } from '../models/AutoUnstripStatusOutputBody';
import { BaseDataType } from '../models/BaseDataType';
import { BaseResponse } from '../models/BaseResponse';
import { BaseResponseAdditionalDetailsStatusResponse } from '../models/BaseResponseAdditionalDetailsStatusResponse';
import { BaseResponseAnalysisBulkAddTagsResponse } from '../models/BaseResponseAnalysisBulkAddTagsResponse';
import { BaseResponseAnalysisCreateResponse } from '../models/BaseResponseAnalysisCreateResponse';
import { BaseResponseAnalysisDetailResponse } from '../models/BaseResponseAnalysisDetailResponse';
import { BaseResponseAnalysisFunctionMapping } from '../models/BaseResponseAnalysisFunctionMapping';
import { BaseResponseAnalysisFunctionsList } from '../models/BaseResponseAnalysisFunctionsList';
import { BaseResponseAnalysisTags } from '../models/BaseResponseAnalysisTags';
import { BaseResponseAnalysisUpdateTagsResponse } from '../models/BaseResponseAnalysisUpdateTagsResponse';
import { BaseResponseBasic } from '../models/BaseResponseBasic';
import { BaseResponseBinariesRelatedStatusResponse } from '../models/BaseResponseBinariesRelatedStatusResponse';
import { BaseResponseBinaryAdditionalResponse } from '../models/BaseResponseBinaryAdditionalResponse';
import { BaseResponseBinaryDetailsResponse } from '../models/BaseResponseBinaryDetailsResponse';
import { BaseResponseBinaryExternalsResponse } from '../models/BaseResponseBinaryExternalsResponse';
import { BaseResponseBinarySearchResponse } from '../models/BaseResponseBinarySearchResponse';
import { BaseResponseBool } from '../models/BaseResponseBool';
import { BaseResponseCalleesCallerFunctionsResponse } from '../models/BaseResponseCalleesCallerFunctionsResponse';
import { BaseResponseCapabilities } from '../models/BaseResponseCapabilities';
import { BaseResponseCapabilitiesAgentResponse } from '../models/BaseResponseCapabilitiesAgentResponse';
import { BaseResponseChildBinariesResponse } from '../models/BaseResponseChildBinariesResponse';
import { BaseResponseCollectionBinariesUpdateResponse } from '../models/BaseResponseCollectionBinariesUpdateResponse';
import { BaseResponseCollectionResponse } from '../models/BaseResponseCollectionResponse';
import { BaseResponseCollectionSearchResponse } from '../models/BaseResponseCollectionSearchResponse';
import { BaseResponseCollectionTagsUpdateResponse } from '../models/BaseResponseCollectionTagsUpdateResponse';
import { BaseResponseCommentResponse } from '../models/BaseResponseCommentResponse';
import { BaseResponseConfigResponse } from '../models/BaseResponseConfigResponse';
import { BaseResponseDict } from '../models/BaseResponseDict';
import { BaseResponseFunctionBlocksResponse } from '../models/BaseResponseFunctionBlocksResponse';
import { BaseResponseFunctionCapabilityResponse } from '../models/BaseResponseFunctionCapabilityResponse';
import { BaseResponseFunctionSearchResponse } from '../models/BaseResponseFunctionSearchResponse';
import { BaseResponseFunctionsDetailResponse } from '../models/BaseResponseFunctionsDetailResponse';
import { BaseResponseGetPublicUserResponse } from '../models/BaseResponseGetPublicUserResponse';
import { BaseResponseListCalleesCallerFunctionsResponse } from '../models/BaseResponseListCalleesCallerFunctionsResponse';
import { BaseResponseListCollectionResults } from '../models/BaseResponseListCollectionResults';
import { BaseResponseListCommentResponse } from '../models/BaseResponseListCommentResponse';
import { BaseResponseListDieMatch } from '../models/BaseResponseListDieMatch';
import { BaseResponseListFunctionNameHistory } from '../models/BaseResponseListFunctionNameHistory';
import { BaseResponseListUserActivityResponse } from '../models/BaseResponseListUserActivityResponse';
import { BaseResponseLogs } from '../models/BaseResponseLogs';
import { BaseResponseModelsResponse } from '../models/BaseResponseModelsResponse';
import { BaseResponseParams } from '../models/BaseResponseParams';
import { BaseResponseProtocolsAgentResponse } from '../models/BaseResponseProtocolsAgentResponse';
import { BaseResponseQueuedWorkflowTaskResponse } from '../models/BaseResponseQueuedWorkflowTaskResponse';
import { BaseResponseRecent } from '../models/BaseResponseRecent';
import { BaseResponseRemediationAgentResponse } from '../models/BaseResponseRemediationAgentResponse';
import { BaseResponseReportAnalysisResponse } from '../models/BaseResponseReportAnalysisResponse';
import { BaseResponseSecretsAgentResponse } from '../models/BaseResponseSecretsAgentResponse';
import { BaseResponseStatus } from '../models/BaseResponseStatus';
import { BaseResponseTagSearchResponse } from '../models/BaseResponseTagSearchResponse';
import { BaseResponseTaskStatusResponse } from '../models/BaseResponseTaskStatusResponse';
import { BaseResponseTriageReportResponse } from '../models/BaseResponseTriageReportResponse';
import { BaseResponseUnionGetAiDecompilationRatingResponseNoneType } from '../models/BaseResponseUnionGetAiDecompilationRatingResponseNoneType';
import { BaseResponseUploadResponse } from '../models/BaseResponseUploadResponse';
import { BaseResponseXrefResponse } from '../models/BaseResponseXrefResponse';
import { Basic } from '../models/Basic';
import { BatchBinaryMatchResult } from '../models/BatchBinaryMatchResult';
import { BatchFunctionSignatureEntry } from '../models/BatchFunctionSignatureEntry';
import { BatchMatchingOutputBody } from '../models/BatchMatchingOutputBody';
import { BatchRenameInputBody } from '../models/BatchRenameInputBody';
import { BatchRenameItem } from '../models/BatchRenameItem';
import { BatchRenameOutputBody } from '../models/BatchRenameOutputBody';
import { BinariesRelatedStatusResponse } from '../models/BinariesRelatedStatusResponse';
import { Binary } from '../models/Binary';
import { BinaryAdditionalDetailsDataResponse } from '../models/BinaryAdditionalDetailsDataResponse';
import { BinaryAdditionalResponse } from '../models/BinaryAdditionalResponse';
import { BinaryConfig } from '../models/BinaryConfig';
import { BinaryDetailsResponse } from '../models/BinaryDetailsResponse';
import { BinaryExportMetadata } from '../models/BinaryExportMetadata';
import { BinaryExportResult } from '../models/BinaryExportResult';
import { BinaryExternalsBody } from '../models/BinaryExternalsBody';
import { BinaryExternalsResponse } from '../models/BinaryExternalsResponse';
import { BinarySearchResponse } from '../models/BinarySearchResponse';
import { BinarySearchResult } from '../models/BinarySearchResult';
import { BinarySearchResultBody } from '../models/BinarySearchResultBody';
import { BinaryTaskStatus } from '../models/BinaryTaskStatus';
import { BitfieldDataType } from '../models/BitfieldDataType';
import { BudgetBody } from '../models/BudgetBody';
import { BulkAddTagsInputBody } from '../models/BulkAddTagsInputBody';
import { BulkAddTagsOutputBody } from '../models/BulkAddTagsOutputBody';
import { BulkAddTagsResultBody } from '../models/BulkAddTagsResultBody';
import { BulkCreateUserResult } from '../models/BulkCreateUserResult';
import { BulkCreateUsersOutputBody } from '../models/BulkCreateUsersOutputBody';
import { BulkDeleteAnalysesInputBody } from '../models/BulkDeleteAnalysesInputBody';
import { BulkDeleteAnalysesRequest } from '../models/BulkDeleteAnalysesRequest';
import { BytesConstant } from '../models/BytesConstant';
import { CallChain } from '../models/CallChain';
import { CallChainEvidence } from '../models/CallChainEvidence';
import { CallEdge } from '../models/CallEdge';
import { CallEdgesOutputBody } from '../models/CallEdgesOutputBody';
import { CalleeFunctionInfo } from '../models/CalleeFunctionInfo';
import { CalleesCallerFunctionsResponse } from '../models/CalleesCallerFunctionsResponse';
import { CallerFunctionInfo } from '../models/CallerFunctionInfo';
import { CanonicalName } from '../models/CanonicalName';
import { CanonicalizeNamesInputBody } from '../models/CanonicalizeNamesInputBody';
import { CanonicalizeNamesOutputBody } from '../models/CanonicalizeNamesOutputBody';
import { Capabilities } from '../models/Capabilities';
import { CapabilitiesAgentResponse } from '../models/CapabilitiesAgentResponse';
import { CapabilitiesOutputBody } from '../models/CapabilitiesOutputBody';
import { CapabilitiesResult } from '../models/CapabilitiesResult';
import { Capability } from '../models/Capability';
import { CapabilityEntry } from '../models/CapabilityEntry';
import { CapabilityImplementation } from '../models/CapabilityImplementation';
import { ChangeTrialEndsAtInputBody } from '../models/ChangeTrialEndsAtInputBody';
import { ChatDelta } from '../models/ChatDelta';
import { ChatMessageData } from '../models/ChatMessageData';
import { ChatMessageEvent } from '../models/ChatMessageEvent';
import { ChatRunData } from '../models/ChatRunData';
import { ChatRunEvent } from '../models/ChatRunEvent';
import { ChatToolCallData } from '../models/ChatToolCallData';
import { ChatToolCallEvent } from '../models/ChatToolCallEvent';
import { ChatToolConfirmationData } from '../models/ChatToolConfirmationData';
import { ChatToolConfirmationEvent } from '../models/ChatToolConfirmationEvent';
import { ChatToolResultData } from '../models/ChatToolResultData';
import { ChatToolResultEvent } from '../models/ChatToolResultEvent';
import { ChildBinariesResponse } from '../models/ChildBinariesResponse';
import { CodeSignatureModel } from '../models/CodeSignatureModel';
import { CollectionBinariesUpdateRequest } from '../models/CollectionBinariesUpdateRequest';
import { CollectionBinariesUpdateResponse } from '../models/CollectionBinariesUpdateResponse';
import { CollectionBinaryResponse } from '../models/CollectionBinaryResponse';
import { CollectionCreateRequest } from '../models/CollectionCreateRequest';
import { CollectionListItem } from '../models/CollectionListItem';
import { CollectionListItemBody } from '../models/CollectionListItemBody';
import { CollectionResponse } from '../models/CollectionResponse';
import { CollectionResponseBinariesInner } from '../models/CollectionResponseBinariesInner';
import { CollectionScope } from '../models/CollectionScope';
import { CollectionSearchResponse } from '../models/CollectionSearchResponse';
import { CollectionSearchResult } from '../models/CollectionSearchResult';
import { CollectionTagsUpdateRequest } from '../models/CollectionTagsUpdateRequest';
import { CollectionTagsUpdateResponse } from '../models/CollectionTagsUpdateResponse';
import { CollectionUpdateRequest } from '../models/CollectionUpdateRequest';
import { CommentBase } from '../models/CommentBase';
import { CommentResponse } from '../models/CommentResponse';
import { CommentUpdateRequest } from '../models/CommentUpdateRequest';
import { CommentsData } from '../models/CommentsData';
import { Config } from '../models/Config';
import { ConfigResponse } from '../models/ConfigResponse';
import { ConfirmToolInputBody } from '../models/ConfirmToolInputBody';
import { Connection } from '../models/Connection';
import { ConsoleOutputEntry } from '../models/ConsoleOutputEntry';
import { Context } from '../models/Context';
import { ContextCompactedData } from '../models/ContextCompactedData';
import { Conversation } from '../models/Conversation';
import { ConversationBody } from '../models/ConversationBody';
import { ConversationContext } from '../models/ConversationContext';
import { ConversationWithEvents } from '../models/ConversationWithEvents';
import { CopyFunctionSignaturesInputBody } from '../models/CopyFunctionSignaturesInputBody';
import { CopyFunctionSignaturesOutputBody } from '../models/CopyFunctionSignaturesOutputBody';
import { CopySignatureItem } from '../models/CopySignatureItem';
import { CreateAIDecompOutputBody } from '../models/CreateAIDecompOutputBody';
import { CreateAnalysisDataTypesInputBody } from '../models/CreateAnalysisDataTypesInputBody';
import { CreateArrayDataType } from '../models/CreateArrayDataType';
import { CreateBaseDataType } from '../models/CreateBaseDataType';
import { CreateBitfieldDataType } from '../models/CreateBitfieldDataType';
import { CreateCheckoutSessionInputBody } from '../models/CreateCheckoutSessionInputBody';
import { CreateCollectionInputBody } from '../models/CreateCollectionInputBody';
import { CreateCollectionOutputBody } from '../models/CreateCollectionOutputBody';
import { CreateConversationInputBody } from '../models/CreateConversationInputBody';
import { CreateConversationRequest } from '../models/CreateConversationRequest';
import { CreateDataTypeEntry } from '../models/CreateDataTypeEntry';
import { CreateEnumDataType } from '../models/CreateEnumDataType';
import { CreateFunctionDataType } from '../models/CreateFunctionDataType';
import { CreateFunctionGroupInputBody } from '../models/CreateFunctionGroupInputBody';
import { CreateGroupInputBody } from '../models/CreateGroupInputBody';
import { CreateIdentityInputBody } from '../models/CreateIdentityInputBody';
import { CreateInvestigationInputBody } from '../models/CreateInvestigationInputBody';
import { CreateIssuerInputBody } from '../models/CreateIssuerInputBody';
import { CreateMetadata } from '../models/CreateMetadata';
import { CreateOrganisationInputBody } from '../models/CreateOrganisationInputBody';
import { CreatePointerDataType } from '../models/CreatePointerDataType';
import { CreatePortalSessionInputBody } from '../models/CreatePortalSessionInputBody';
import { CreateRequest } from '../models/CreateRequest';
import { CreateResult } from '../models/CreateResult';
import { CreateSecretStoreInputBody } from '../models/CreateSecretStoreInputBody';
import { CreateStructDataType } from '../models/CreateStructDataType';
import { CreateTeamInputBody } from '../models/CreateTeamInputBody';
import { CreateTypedefDataType } from '../models/CreateTypedefDataType';
import { CreateURLRequest } from '../models/CreateURLRequest';
import { CreateURLResponse } from '../models/CreateURLResponse';
import { CreateUnionDataType } from '../models/CreateUnionDataType';
import { CreateUnknownDataType } from '../models/CreateUnknownDataType';
import { CreateUserInputBody } from '../models/CreateUserInputBody';
import { CreditTransactionBody } from '../models/CreditTransactionBody';
import { CryptoCall } from '../models/CryptoCall';
import { CryptoDirectMatch } from '../models/CryptoDirectMatch';
import { CryptoExplainMetadata } from '../models/CryptoExplainMetadata';
import { CryptoExplainResult } from '../models/CryptoExplainResult';
import { CryptoExplainedFunction } from '../models/CryptoExplainedFunction';
import { CryptoFinding } from '../models/CryptoFinding';
import { CryptoScanMetadata } from '../models/CryptoScanMetadata';
import { CryptoScanResult } from '../models/CryptoScanResult';
import { CryptoVerification } from '../models/CryptoVerification';
import { CurrentUser } from '../models/CurrentUser';
import { DailyAnalysesCountOutputBody } from '../models/DailyAnalysesCountOutputBody';
import { DailyCountBody } from '../models/DailyCountBody';
import { DataTypeEntry } from '../models/DataTypeEntry';
import { DataTypeEnumValueEntry } from '../models/DataTypeEnumValueEntry';
import { DataTypeFunctionEntry } from '../models/DataTypeFunctionEntry';
import { DataTypeFunctionParameterEntry } from '../models/DataTypeFunctionParameterEntry';
import { DataTypeMemberEntry } from '../models/DataTypeMemberEntry';
import { DataTypeVersion } from '../models/DataTypeVersion';
import { DecompFailedEvent } from '../models/DecompFailedEvent';
import { DecompFinishedEvent } from '../models/DecompFinishedEvent';
import { DecompilationCommentContext } from '../models/DecompilationCommentContext';
import { DecompilationData } from '../models/DecompilationData';
import { DecompilerSummary } from '../models/DecompilerSummary';
import { DecompilerSummaryEvidence } from '../models/DecompilerSummaryEvidence';
import { DeleteMeBody } from '../models/DeleteMeBody';
import { DieMatch } from '../models/DieMatch';
import { DisassemblyOutputBody } from '../models/DisassemblyOutputBody';
import { DisassemblySummaryEvidence } from '../models/DisassemblySummaryEvidence';
import { Display } from '../models/Display';
import { DnsQuery } from '../models/DnsQuery';
import { DrakvufFileMetadata } from '../models/DrakvufFileMetadata';
import { DynamicExecutionMetadata } from '../models/DynamicExecutionMetadata';
import { DynamicExecutionResult } from '../models/DynamicExecutionResult';
import { DynamicExecutionRun } from '../models/DynamicExecutionRun';
import { DynamicExecutionRunConfig } from '../models/DynamicExecutionRunConfig';
import { DynamicExecutionStatus } from '../models/DynamicExecutionStatus';
import { DynamicExecutionSummary } from '../models/DynamicExecutionSummary';
import { DynamicExecutionSummaryMetadata } from '../models/DynamicExecutionSummaryMetadata';
import { DynamicExecutionSummaryResult } from '../models/DynamicExecutionSummaryResult';
import { ELFImportModel } from '../models/ELFImportModel';
import { ELFModel } from '../models/ELFModel';
import { ELFRelocation } from '../models/ELFRelocation';
import { ELFSection } from '../models/ELFSection';
import { ELFSecurity } from '../models/ELFSecurity';
import { ELFSegment } from '../models/ELFSegment';
import { ELFSymbol } from '../models/ELFSymbol';
import { ElfDynamicEntry } from '../models/ElfDynamicEntry';
import { Endianness } from '../models/Endianness';
import { EntityRef } from '../models/EntityRef';
import { EntityUpdate } from '../models/EntityUpdate';
import { EntrypointModel } from '../models/EntrypointModel';
import { EnumDataType } from '../models/EnumDataType';
import { EnumDefinition } from '../models/EnumDefinition';
import { ErrorBody } from '../models/ErrorBody';
import { ErrorMessage } from '../models/ErrorMessage';
import { ErrorModel } from '../models/ErrorModel';
import { Event } from '../models/Event';
import { EventAGENTRUNUPDATE } from '../models/EventAGENTRUNUPDATE';
import { EventActorBody } from '../models/EventActorBody';
import { EventAttemptFailed } from '../models/EventAttemptFailed';
import { EventAttemptStarted } from '../models/EventAttemptStarted';
import { EventCONTEXTCOMPACTED } from '../models/EventCONTEXTCOMPACTED';
import { EventData } from '../models/EventData';
import { EventDecompFailed } from '../models/EventDecompFailed';
import { EventDecompFinished } from '../models/EventDecompFinished';
import { EventMessage } from '../models/EventMessage';
import { EventNamesFinished } from '../models/EventNamesFinished';
import { EventProse } from '../models/EventProse';
import { EventRUNCANCELLED } from '../models/EventRUNCANCELLED';
import { EventRUNERROR } from '../models/EventRUNERROR';
import { EventRUNFINISHED } from '../models/EventRUNFINISHED';
import { EventRUNSTARTED } from '../models/EventRUNSTARTED';
import { EventRenameApplied } from '../models/EventRenameApplied';
import { EventSTEPFINISHED } from '../models/EventSTEPFINISHED';
import { EventSTEPSTARTED } from '../models/EventSTEPSTARTED';
import { EventSourceDelta } from '../models/EventSourceDelta';
import { EventSourceReset } from '../models/EventSourceReset';
import { EventTEXTMESSAGECONTENT } from '../models/EventTEXTMESSAGECONTENT';
import { EventTEXTMESSAGEEND } from '../models/EventTEXTMESSAGEEND';
import { EventTEXTMESSAGESTART } from '../models/EventTEXTMESSAGESTART';
import { EventTITLEUPDATED } from '../models/EventTITLEUPDATED';
import { EventTOOLCALLARGSDELTA } from '../models/EventTOOLCALLARGSDELTA';
import { EventTOOLCALLEND } from '../models/EventTOOLCALLEND';
import { EventTOOLCALLPROGRESS } from '../models/EventTOOLCALLPROGRESS';
import { EventTOOLCALLRESULT } from '../models/EventTOOLCALLRESULT';
import { EventTOOLCALLSTART } from '../models/EventTOOLCALLSTART';
import { EventTOOLCONFIRMATIONANSWERED } from '../models/EventTOOLCONFIRMATIONANSWERED';
import { EventTOOLCONFIRMATIONREQUIRED } from '../models/EventTOOLCONFIRMATIONREQUIRED';
import { EventTypesApplied } from '../models/EventTypesApplied';
import { EventTypesSuggested } from '../models/EventTypesSuggested';
import { EventWarning } from '../models/EventWarning';
import { EvidenceAddedEvent } from '../models/EvidenceAddedEvent';
import { EvidenceAnalysisAttachedEvent } from '../models/EvidenceAnalysisAttachedEvent';
import { EvidenceBody } from '../models/EvidenceBody';
import { EvidenceEffect } from '../models/EvidenceEffect';
import { EvidenceExtractionChangedData } from '../models/EvidenceExtractionChangedData';
import { EvidenceExtractionChangedEvent } from '../models/EvidenceExtractionChangedEvent';
import { EvidenceRemovedEvent } from '../models/EvidenceRemovedEvent';
import { EvidenceRenamedData } from '../models/EvidenceRenamedData';
import { EvidenceRenamedEvent } from '../models/EvidenceRenamedEvent';
import { EvidenceSandboxConfig } from '../models/EvidenceSandboxConfig';
import { EvidenceStrength } from '../models/EvidenceStrength';
import { Example } from '../models/Example';
import { ExecutionCall } from '../models/ExecutionCall';
import { ExecutionDirectMatch } from '../models/ExecutionDirectMatch';
import { ExecutionExplainMetadata } from '../models/ExecutionExplainMetadata';
import { ExecutionExplainResult } from '../models/ExecutionExplainResult';
import { ExecutionExplainedFunction } from '../models/ExecutionExplainedFunction';
import { ExecutionFinding } from '../models/ExecutionFinding';
import { ExecutionScanMetadata } from '../models/ExecutionScanMetadata';
import { ExecutionScanResult } from '../models/ExecutionScanResult';
import { ExecutionVerification } from '../models/ExecutionVerification';
import { ExportModel } from '../models/ExportModel';
import { ExtractEvidenceInputBody } from '../models/ExtractEvidenceInputBody';
import { ExtractedBinary } from '../models/ExtractedBinary';
import { ExtractedURL } from '../models/ExtractedURL';
import { ExtractionFailure } from '../models/ExtractionFailure';
import { FeedbackOutputBody } from '../models/FeedbackOutputBody';
import { FeedbackSubmission } from '../models/FeedbackSubmission';
import { FileActivityEntry } from '../models/FileActivityEntry';
import { FileFormat } from '../models/FileFormat';
import { FileHashes } from '../models/FileHashes';
import { FileMetadata } from '../models/FileMetadata';
import { FilesystemAnalyseMetadata } from '../models/FilesystemAnalyseMetadata';
import { FilesystemAnalyseResult } from '../models/FilesystemAnalyseResult';
import { FilesystemCall } from '../models/FilesystemCall';
import { FilesystemDirectMatch } from '../models/FilesystemDirectMatch';
import { FilesystemExplainedFunction } from '../models/FilesystemExplainedFunction';
import { FilesystemFinding } from '../models/FilesystemFinding';
import { FilesystemScanMetadata } from '../models/FilesystemScanMetadata';
import { FilesystemScanResult } from '../models/FilesystemScanResult';
import { FilesystemVerification } from '../models/FilesystemVerification';
import { Filters } from '../models/Filters';
import { Finding } from '../models/Finding';
import { FindingAddedData } from '../models/FindingAddedData';
import { FindingAddedEvent } from '../models/FindingAddedEvent';
import { FindingBody } from '../models/FindingBody';
import { FindingCountsBody } from '../models/FindingCountsBody';
import { FindingEvidenceInner } from '../models/FindingEvidenceInner';
import { FormFile } from '../models/FormFile';
import { FunctionBlockDestinationResponse } from '../models/FunctionBlockDestinationResponse';
import { FunctionBlockResponse } from '../models/FunctionBlockResponse';
import { FunctionBlocksResponse } from '../models/FunctionBlocksResponse';
import { FunctionBoundary } from '../models/FunctionBoundary';
import { FunctionCallEdges } from '../models/FunctionCallEdges';
import { FunctionCapabilityResponse } from '../models/FunctionCapabilityResponse';
import { FunctionDataType } from '../models/FunctionDataType';
import { FunctionDetailsOutputBody } from '../models/FunctionDetailsOutputBody';
import { FunctionGlobalVariable } from '../models/FunctionGlobalVariable';
import { FunctionGroupBody } from '../models/FunctionGroupBody';
import { FunctionGroupFunctionsInputBody } from '../models/FunctionGroupFunctionsInputBody';
import { FunctionGroupMemberBody } from '../models/FunctionGroupMemberBody';
import { FunctionListItem } from '../models/FunctionListItem';
import { FunctionLocalVariableResponse } from '../models/FunctionLocalVariableResponse';
import { FunctionMapping } from '../models/FunctionMapping';
import { FunctionMatch } from '../models/FunctionMatch';
import { FunctionNameHistory } from '../models/FunctionNameHistory';
import { FunctionParamResponse } from '../models/FunctionParamResponse';
import { FunctionRename } from '../models/FunctionRename';
import { FunctionRenameMap } from '../models/FunctionRenameMap';
import { FunctionSearchResponse } from '../models/FunctionSearchResponse';
import { FunctionSearchResult } from '../models/FunctionSearchResult';
import { FunctionSearchResultBody } from '../models/FunctionSearchResultBody';
import { FunctionSignatureBody } from '../models/FunctionSignatureBody';
import { FunctionSignatureEntry } from '../models/FunctionSignatureEntry';
import { FunctionSignatureVersion } from '../models/FunctionSignatureVersion';
import { FunctionSimilarity } from '../models/FunctionSimilarity';
import { FunctionSimilarityEvidence } from '../models/FunctionSimilarityEvidence';
import { FunctionSourceType } from '../models/FunctionSourceType';
import { FunctionStringItem } from '../models/FunctionStringItem';
import { FunctionTypeDefinition } from '../models/FunctionTypeDefinition';
import { FunctionUsage } from '../models/FunctionUsage';
import { FunctionsDetailResponse } from '../models/FunctionsDetailResponse';
import { FunctionsListRename } from '../models/FunctionsListRename';
import { FunctionsProgressOutputBody } from '../models/FunctionsProgressOutputBody';
import { GeneratePDFOutputBody } from '../models/GeneratePDFOutputBody';
import { GetAPIKeysOutputBody } from '../models/GetAPIKeysOutputBody';
import { GetAdditionalDetailsOutputBody } from '../models/GetAdditionalDetailsOutputBody';
import { GetAdditionalDetailsStatusOutputBody } from '../models/GetAdditionalDetailsStatusOutputBody';
import { GetAiDecompilationRatingResponse } from '../models/GetAiDecompilationRatingResponse';
import { GetAnalysisLogsOutputBody } from '../models/GetAnalysisLogsOutputBody';
import { GetAnalysisStringsStatusOutputBody } from '../models/GetAnalysisStringsStatusOutputBody';
import { GetBinaryExternalsOutputBody } from '../models/GetBinaryExternalsOutputBody';
import { GetCollectionOutputBody } from '../models/GetCollectionOutputBody';
import { GetConfigOutputBody } from '../models/GetConfigOutputBody';
import { GetCreditEstimatesOutputBody } from '../models/GetCreditEstimatesOutputBody';
import { GetDataTypeHistoryBody } from '../models/GetDataTypeHistoryBody';
import { GetDieInfoOutputBody } from '../models/GetDieInfoOutputBody';
import { GetFindingOutputBody } from '../models/GetFindingOutputBody';
import { GetFunctionGroupOutputBody } from '../models/GetFunctionGroupOutputBody';
import { GetFunctionMapsOutputBody } from '../models/GetFunctionMapsOutputBody';
import { GetFunctionSignatureHistoryBody } from '../models/GetFunctionSignatureHistoryBody';
import { GetGlobalHistoryOutputBody } from '../models/GetGlobalHistoryOutputBody';
import { GetInvestigationOutputBody } from '../models/GetInvestigationOutputBody';
import { GetMatchesOutputBody } from '../models/GetMatchesOutputBody';
import { GetMatchesStatusOutputBody } from '../models/GetMatchesStatusOutputBody';
import { GetModelsOutputBody } from '../models/GetModelsOutputBody';
import { GetProductsOutputBody } from '../models/GetProductsOutputBody';
import { GetPublicUserOutputBody } from '../models/GetPublicUserOutputBody';
import { GetPublicUserResponse } from '../models/GetPublicUserResponse';
import { GetRelatedBinariesOutputBody } from '../models/GetRelatedBinariesOutputBody';
import { GetRelatedStatusOutputBody } from '../models/GetRelatedStatusOutputBody';
import { GetSubscriptionOutputBody } from '../models/GetSubscriptionOutputBody';
import { GetTokensResponse } from '../models/GetTokensResponse';
import { GetUserActivityOutputBody } from '../models/GetUserActivityOutputBody';
import { GlobalVariable } from '../models/GlobalVariable';
import { GlobalVariableVersion } from '../models/GlobalVariableVersion';
import { GrantAccessInputBody } from '../models/GrantAccessInputBody';
import { HardcodedSecretEvidence } from '../models/HardcodedSecretEvidence';
import { HistoryActor } from '../models/HistoryActor';
import { HistoryEntry } from '../models/HistoryEntry';
import { HttpRequest } from '../models/HttpRequest';
import { IOC } from '../models/IOC';
import { ISA } from '../models/ISA';
import { IconModel } from '../models/IconModel';
import { ImportDynamicExecutionFileOutputBody } from '../models/ImportDynamicExecutionFileOutputBody';
import { ImportModel } from '../models/ImportModel';
import { ImportedAPICallEvidence } from '../models/ImportedAPICallEvidence';
import { ImportedApi } from '../models/ImportedApi';
import { ImportedApiCall } from '../models/ImportedApiCall';
import { ImportedFunctionCallerEntry } from '../models/ImportedFunctionCallerEntry';
import { ImportedFunctionDetailOutputBody } from '../models/ImportedFunctionDetailOutputBody';
import { ImportedFunctionEntry } from '../models/ImportedFunctionEntry';
import { IndirectCallSite } from '../models/IndirectCallSite';
import { IndirectCallSitesOutputBody } from '../models/IndirectCallSitesOutputBody';
import { InlineComment } from '../models/InlineComment';
import { InputBody } from '../models/InputBody';
import { InsertAnalysisLogRequest } from '../models/InsertAnalysisLogRequest';
import { InvestigationBody } from '../models/InvestigationBody';
import { InvestigationCaseTypeChangedData } from '../models/InvestigationCaseTypeChangedData';
import { InvestigationCaseTypeChangedEvent } from '../models/InvestigationCaseTypeChangedEvent';
import { InvestigationCreatedData } from '../models/InvestigationCreatedData';
import { InvestigationCreatedEvent } from '../models/InvestigationCreatedEvent';
import { InvestigationEventItem } from '../models/InvestigationEventItem';
import { InvestigationExportMetadata } from '../models/InvestigationExportMetadata';
import { InvestigationExportResult } from '../models/InvestigationExportResult';
import { InvestigationListItemBody } from '../models/InvestigationListItemBody';
import { InvestigationNameChangedData } from '../models/InvestigationNameChangedData';
import { InvestigationNameChangedEvent } from '../models/InvestigationNameChangedEvent';
import { InvestigationScopeChangedData } from '../models/InvestigationScopeChangedData';
import { InvestigationScopeChangedEvent } from '../models/InvestigationScopeChangedEvent';
import { InvestigationSeverityChangedData } from '../models/InvestigationSeverityChangedData';
import { InvestigationSeverityChangedEvent } from '../models/InvestigationSeverityChangedEvent';
import { InvestigationStatusChangedData } from '../models/InvestigationStatusChangedData';
import { InvestigationStatusChangedEvent } from '../models/InvestigationStatusChangedEvent';
import { InviteUserInputBody } from '../models/InviteUserInputBody';
import { IssuerAllowedDomain } from '../models/IssuerAllowedDomain';
import { KnownConstantEvidence } from '../models/KnownConstantEvidence';
import { Library } from '../models/Library';
import { LineAttributionsData } from '../models/LineAttributionsData';
import { ListAccessRulesOutputBody } from '../models/ListAccessRulesOutputBody';
import { ListAgentRunsOutputBody } from '../models/ListAgentRunsOutputBody';
import { ListAllAnalysesOutputBody } from '../models/ListAllAnalysesOutputBody';
import { ListAnalysesOutputBody } from '../models/ListAnalysesOutputBody';
import { ListAnalysisDataTypesOutputBody } from '../models/ListAnalysisDataTypesOutputBody';
import { ListAnalysisFunctionsOutputBody } from '../models/ListAnalysisFunctionsOutputBody';
import { ListAnalysisGlobalsOutputBody } from '../models/ListAnalysisGlobalsOutputBody';
import { ListAnalysisStringsOutputBody } from '../models/ListAnalysisStringsOutputBody';
import { ListArchiveContentsOutputBody } from '../models/ListArchiveContentsOutputBody';
import { ListCollectionResults } from '../models/ListCollectionResults';
import { ListCollectionsOutputBody } from '../models/ListCollectionsOutputBody';
import { ListConversationsOutputBody } from '../models/ListConversationsOutputBody';
import { ListDataTypeFunctionsBody } from '../models/ListDataTypeFunctionsBody';
import { ListDynamicExecutionRunsOutputBody } from '../models/ListDynamicExecutionRunsOutputBody';
import { ListEventsOutputBody } from '../models/ListEventsOutputBody';
import { ListEvidenceOutputBody } from '../models/ListEvidenceOutputBody';
import { ListExampleAnalysesOutputBody } from '../models/ListExampleAnalysesOutputBody';
import { ListFindingsOutputBody } from '../models/ListFindingsOutputBody';
import { ListFunctionGlobalsOutputBody } from '../models/ListFunctionGlobalsOutputBody';
import { ListFunctionGroupsOutputBody } from '../models/ListFunctionGroupsOutputBody';
import { ListFunctionSignaturesOutputBody } from '../models/ListFunctionSignaturesOutputBody';
import { ListFunctionStringsOutputBody } from '../models/ListFunctionStringsOutputBody';
import { ListGlobalFunctionsOutputBody } from '../models/ListGlobalFunctionsOutputBody';
import { ListIOCsOutputBody } from '../models/ListIOCsOutputBody';
import { ListImportedFunctionsOutputBody } from '../models/ListImportedFunctionsOutputBody';
import { ListInvestigationsOutputBody } from '../models/ListInvestigationsOutputBody';
import { ListLibrariesOutputBody } from '../models/ListLibrariesOutputBody';
import { ListMalwareFamiliesOutputBody } from '../models/ListMalwareFamiliesOutputBody';
import { ListOperationPrerequisitesOutputBody } from '../models/ListOperationPrerequisitesOutputBody';
import { ListPrincipalsOutputBody } from '../models/ListPrincipalsOutputBody';
import { ListPublicUsersOutputBody } from '../models/ListPublicUsersOutputBody';
import { ListSecretStoreOutputBody } from '../models/ListSecretStoreOutputBody';
import { ListSpendOutputBody } from '../models/ListSpendOutputBody';
import { ListTeamsOutputBody } from '../models/ListTeamsOutputBody';
import { ListTopFamiliesOutputBody } from '../models/ListTopFamiliesOutputBody';
import { ListTopLibrariesOutputBody } from '../models/ListTopLibrariesOutputBody';
import { ListTrialsOutputBody } from '../models/ListTrialsOutputBody';
import { ListUserCreditTransactionsOutputBody } from '../models/ListUserCreditTransactionsOutputBody';
import { ListUsersOutputBody } from '../models/ListUsersOutputBody';
import { ListedTeam } from '../models/ListedTeam';
import { LiveMessage } from '../models/LiveMessage';
import { LocationOutputBody } from '../models/LocationOutputBody';
import { Logs } from '../models/Logs';
import { LookupAnalysisByBinaryIDOutputBody } from '../models/LookupAnalysisByBinaryIDOutputBody';
import { MITRETechnique } from '../models/MITRETechnique';
import { MalwareFamily } from '../models/MalwareFamily';
import { MatchFilters } from '../models/MatchFilters';
import { MatchedFunction } from '../models/MatchedFunction';
import { MemdumpEntry } from '../models/MemdumpEntry';
import { MessageBody } from '../models/MessageBody';
import { Meta } from '../models/Meta';
import { MetaModel } from '../models/MetaModel';
import { Metadata } from '../models/Metadata';
import { ModelInterpretation } from '../models/ModelInterpretation';
import { ModelInterpretationEvidence } from '../models/ModelInterpretationEvidence';
import { ModelName } from '../models/ModelName';
import { ModelsResponse } from '../models/ModelsResponse';
import { ModuleLoadEntry } from '../models/ModuleLoadEntry';
import { MutexEntry } from '../models/MutexEntry';
import { NameConfidence } from '../models/NameConfidence';
import { NameSourceType } from '../models/NameSourceType';
import { NamesFinishedEvent } from '../models/NamesFinishedEvent';
import { NetworkActivity } from '../models/NetworkActivity';
import { NetworkingCall } from '../models/NetworkingCall';
import { NetworkingDirectMatch } from '../models/NetworkingDirectMatch';
import { NetworkingExplainMetadata } from '../models/NetworkingExplainMetadata';
import { NetworkingExplainResult } from '../models/NetworkingExplainResult';
import { NetworkingExplainedFunction } from '../models/NetworkingExplainedFunction';
import { NetworkingFinding } from '../models/NetworkingFinding';
import { NetworkingScanMetadata } from '../models/NetworkingScanMetadata';
import { NetworkingScanResult } from '../models/NetworkingScanResult';
import { NetworkingVerification } from '../models/NetworkingVerification';
import { OIDCCallbackInputBody } from '../models/OIDCCallbackInputBody';
import { OperandXref } from '../models/OperandXref';
import { OperationBinaryExportMetadataBinaryExportResult } from '../models/OperationBinaryExportMetadataBinaryExportResult';
import { OperationCostBody } from '../models/OperationCostBody';
import { OperationCreateMetadataCreateResult } from '../models/OperationCreateMetadataCreateResult';
import { OperationCryptoExplainMetadataCryptoExplainResult } from '../models/OperationCryptoExplainMetadataCryptoExplainResult';
import { OperationCryptoScanMetadataCryptoScanResult } from '../models/OperationCryptoScanMetadataCryptoScanResult';
import { OperationDynamicExecutionMetadataDynamicExecutionResult } from '../models/OperationDynamicExecutionMetadataDynamicExecutionResult';
import { OperationDynamicExecutionSummaryMetadataDynamicExecutionSummaryResult } from '../models/OperationDynamicExecutionSummaryMetadataDynamicExecutionSummaryResult';
import { OperationExecutionExplainMetadataExecutionExplainResult } from '../models/OperationExecutionExplainMetadataExecutionExplainResult';
import { OperationExecutionScanMetadataExecutionScanResult } from '../models/OperationExecutionScanMetadataExecutionScanResult';
import { OperationFilesystemAnalyseMetadataFilesystemAnalyseResult } from '../models/OperationFilesystemAnalyseMetadataFilesystemAnalyseResult';
import { OperationFilesystemScanMetadataFilesystemScanResult } from '../models/OperationFilesystemScanMetadataFilesystemScanResult';
import { OperationInvestigationExportMetadataInvestigationExportResult } from '../models/OperationInvestigationExportMetadataInvestigationExportResult';
import { OperationMetadataCapabilitiesResult } from '../models/OperationMetadataCapabilitiesResult';
import { OperationMetadataRemediationResult } from '../models/OperationMetadataRemediationResult';
import { OperationMetadataReportResult } from '../models/OperationMetadataReportResult';
import { OperationMetadataThreatReportResult } from '../models/OperationMetadataThreatReportResult';
import { OperationMetadataTriageResult } from '../models/OperationMetadataTriageResult';
import { OperationNetworkingExplainMetadataNetworkingExplainResult } from '../models/OperationNetworkingExplainMetadataNetworkingExplainResult';
import { OperationNetworkingScanMetadataNetworkingScanResult } from '../models/OperationNetworkingScanMetadataNetworkingScanResult';
import { OperationPrerequisitesBody } from '../models/OperationPrerequisitesBody';
import { OperationRenameUnnamedFunctionsMetadataRenameUnnamedFunctionsResult } from '../models/OperationRenameUnnamedFunctionsMetadataRenameUnnamedFunctionsResult';
import { OperationSecurityScanMetadataSecurityScanResult } from '../models/OperationSecurityScanMetadataSecurityScanResult';
import { OperationVirusTotalScanMetadataVirusTotalScanResult } from '../models/OperationVirusTotalScanMetadataVirusTotalScanResult';
import { OperationWorkflowProgressResultBody } from '../models/OperationWorkflowProgressResultBody';
import { Order } from '../models/Order';
import { Organisation } from '../models/Organisation';
import { OrganisationGroup } from '../models/OrganisationGroup';
import { OrganisationIssuer } from '../models/OrganisationIssuer';
import { OrganisationOwner } from '../models/OrganisationOwner';
import { PDBDebugModel } from '../models/PDBDebugModel';
import { PEModel } from '../models/PEModel';
import { PaginationModel } from '../models/PaginationModel';
import { Params } from '../models/Params';
import { PasswordResetInputBody } from '../models/PasswordResetInputBody';
import { PatchCollectionBinariesInputBody } from '../models/PatchCollectionBinariesInputBody';
import { PatchCollectionBinariesOutputBody } from '../models/PatchCollectionBinariesOutputBody';
import { PatchCollectionInputBody } from '../models/PatchCollectionInputBody';
import { PatchCollectionOutputBody } from '../models/PatchCollectionOutputBody';
import { PatchCollectionTagsInputBody } from '../models/PatchCollectionTagsInputBody';
import { PatchCollectionTagsOutputBody } from '../models/PatchCollectionTagsOutputBody';
import { PatchCommentBody } from '../models/PatchCommentBody';
import { PatchEvidenceInputBody } from '../models/PatchEvidenceInputBody';
import { PatchInvestigationInputBody } from '../models/PatchInvestigationInputBody';
import { PcapBodyInfo } from '../models/PcapBodyInfo';
import { Permissions } from '../models/Permissions';
import { Platform } from '../models/Platform';
import { PointerDataType } from '../models/PointerDataType';
import { PointerDefinition } from '../models/PointerDefinition';
import { PriceOutput } from '../models/PriceOutput';
import { PriceSummary } from '../models/PriceSummary';
import { PrincipalBody } from '../models/PrincipalBody';
import { ProcessActivityEntry } from '../models/ProcessActivityEntry';
import { ProcessMemdumps } from '../models/ProcessMemdumps';
import { ProcessNode } from '../models/ProcessNode';
import { ProcessTree } from '../models/ProcessTree';
import { ProductOutput } from '../models/ProductOutput';
import { ProductSummary } from '../models/ProductSummary';
import { ProgressMessage } from '../models/ProgressMessage';
import { ProgressPass } from '../models/ProgressPass';
import { ProseEvent } from '../models/ProseEvent';
import { ProtocolsAgentResponse } from '../models/ProtocolsAgentResponse';
import { PublicTeamBody } from '../models/PublicTeamBody';
import { PublicUserBody } from '../models/PublicUserBody';
import { QueuedWorkflowTaskResponse } from '../models/QueuedWorkflowTaskResponse';
import { RatingOutputBody } from '../models/RatingOutputBody';
import { Recent } from '../models/Recent';
import { RecordedFeedback } from '../models/RecordedFeedback';
import { ReferencedConstant } from '../models/ReferencedConstant';
import { ReferencedConstantEvidence } from '../models/ReferencedConstantEvidence';
import { RefreshBody } from '../models/RefreshBody';
import { RegenerateOutputBody } from '../models/RegenerateOutputBody';
import { RegisterUserInputBody } from '../models/RegisterUserInputBody';
import { RegistrationProfile } from '../models/RegistrationProfile';
import { RegistryOperation } from '../models/RegistryOperation';
import { RelatedBinary } from '../models/RelatedBinary';
import { RelativeBinaryResponse } from '../models/RelativeBinaryResponse';
import { RemediationAgentResponse } from '../models/RemediationAgentResponse';
import { RemediationResult } from '../models/RemediationResult';
import { RemoveCollectionBinariesInputBody } from '../models/RemoveCollectionBinariesInputBody';
import { RenameAppliedEvent } from '../models/RenameAppliedEvent';
import { RenameInputBody } from '../models/RenameInputBody';
import { RenameOutputBody } from '../models/RenameOutputBody';
import { RenameUnnamedFunctionsMetadata } from '../models/RenameUnnamedFunctionsMetadata';
import { RenameUnnamedFunctionsResult } from '../models/RenameUnnamedFunctionsResult';
import { RenderedToken } from '../models/RenderedToken';
import { ReportAPICombinationEvidence } from '../models/ReportAPICombinationEvidence';
import { ReportAnalysisBody } from '../models/ReportAnalysisBody';
import { ReportAnalysisResponse } from '../models/ReportAnalysisResponse';
import { ReportBytesConstant } from '../models/ReportBytesConstant';
import { ReportCallChain } from '../models/ReportCallChain';
import { ReportCodeSummary } from '../models/ReportCodeSummary';
import { ReportEvent } from '../models/ReportEvent';
import { ReportFinding } from '../models/ReportFinding';
import { ReportFindingEvidenceInner } from '../models/ReportFindingEvidenceInner';
import { ReportFunctionSimilarity } from '../models/ReportFunctionSimilarity';
import { ReportImportedAPI } from '../models/ReportImportedAPI';
import { ReportImportedAPICall } from '../models/ReportImportedAPICall';
import { ReportImportedAPICallEvidence } from '../models/ReportImportedAPICallEvidence';
import { ReportInfo } from '../models/ReportInfo';
import { ReportMeta } from '../models/ReportMeta';
import { ReportModelInterpretation } from '../models/ReportModelInterpretation';
import { ReportOptions } from '../models/ReportOptions';
import { ReportReachabilityStatus } from '../models/ReportReachabilityStatus';
import { ReportReferencedConstant } from '../models/ReportReferencedConstant';
import { ReportResult } from '../models/ReportResult';
import { ReportStringMatch } from '../models/ReportStringMatch';
import { ReportSubject } from '../models/ReportSubject';
import { RequestedConfigBody } from '../models/RequestedConfigBody';
import { RequestedOperation } from '../models/RequestedOperation';
import { RequeueAnalysisRequest } from '../models/RequeueAnalysisRequest';
import { ResendVerificationEmailInputBody } from '../models/ResendVerificationEmailInputBody';
import { ResolvedEntity } from '../models/ResolvedEntity';
import { ResultBody } from '../models/ResultBody';
import { RevokeBody } from '../models/RevokeBody';
import { RollupBody } from '../models/RollupBody';
import { RuleKind } from '../models/RuleKind';
import { RunCancelledData } from '../models/RunCancelledData';
import { RunDynamicExecutionInputBody } from '../models/RunDynamicExecutionInputBody';
import { RunErrorData } from '../models/RunErrorData';
import { RunFinishedData } from '../models/RunFinishedData';
import { RunStartedData } from '../models/RunStartedData';
import { SSOProvider } from '../models/SSOProvider';
import { SSOProvidersOutputBody } from '../models/SSOProvidersOutputBody';
import { SandboxConfig } from '../models/SandboxConfig';
import { SandboxOptions } from '../models/SandboxOptions';
import { SandboxRunUpdatedData } from '../models/SandboxRunUpdatedData';
import { SandboxRunUpdatedEvent } from '../models/SandboxRunUpdatedEvent';
import { SandboxStartMethod } from '../models/SandboxStartMethod';
import { SandboxTimeout } from '../models/SandboxTimeout';
import { ScheduledTaskEntry } from '../models/ScheduledTaskEntry';
import { ScrapeThirdPartyConfig } from '../models/ScrapeThirdPartyConfig';
import { ScreenshotEntry } from '../models/ScreenshotEntry';
import { ScreenshotsIndex } from '../models/ScreenshotsIndex';
import { SearchBinariesOutputBody } from '../models/SearchBinariesOutputBody';
import { SearchFunctionsOutputBody } from '../models/SearchFunctionsOutputBody';
import { SearchTagsOutputBody } from '../models/SearchTagsOutputBody';
import { SecretBody } from '../models/SecretBody';
import { SecretsAgentResponse } from '../models/SecretsAgentResponse';
import { SectionModel } from '../models/SectionModel';
import { SecurityFinding } from '../models/SecurityFinding';
import { SecurityModel } from '../models/SecurityModel';
import { SecurityScanMetadata } from '../models/SecurityScanMetadata';
import { SecurityScanResult } from '../models/SecurityScanResult';
import { SegmentInfo } from '../models/SegmentInfo';
import { SendMessageRequest } from '../models/SendMessageRequest';
import { ServiceEntry } from '../models/ServiceEntry';
import { SessionOutputBody } from '../models/SessionOutputBody';
import { SetBudgetInputBody } from '../models/SetBudgetInputBody';
import { SignatureParameterEntry } from '../models/SignatureParameterEntry';
import { SignatureParameterInput } from '../models/SignatureParameterInput';
import { SignatureStorageEntry } from '../models/SignatureStorageEntry';
import { SignatureStorageInput } from '../models/SignatureStorageInput';
import { SingleCodeCertificateModel } from '../models/SingleCodeCertificateModel';
import { SingleCodeSignatureModel } from '../models/SingleCodeSignatureModel';
import { SinglePDBEntryModel } from '../models/SinglePDBEntryModel';
import { SingleSectionModel } from '../models/SingleSectionModel';
import { SizeBucketBody } from '../models/SizeBucketBody';
import { SoftwareTypeCountsBody } from '../models/SoftwareTypeCountsBody';
import { SourceDeltaEvent } from '../models/SourceDeltaEvent';
import { SourceResetEvent } from '../models/SourceResetEvent';
import { SpendBody } from '../models/SpendBody';
import { SseEventAgentRunUpdateData } from '../models/SseEventAgentRunUpdateData';
import { SseEventContextCompactedData } from '../models/SseEventContextCompactedData';
import { SseEventRunCancelledData } from '../models/SseEventRunCancelledData';
import { SseEventRunErrorData } from '../models/SseEventRunErrorData';
import { SseEventRunFinishedData } from '../models/SseEventRunFinishedData';
import { SseEventRunStartedData } from '../models/SseEventRunStartedData';
import { SseEventStepFinishedData } from '../models/SseEventStepFinishedData';
import { SseEventStepStartedData } from '../models/SseEventStepStartedData';
import { SseEventTextMessageContentData } from '../models/SseEventTextMessageContentData';
import { SseEventTextMessageEndData } from '../models/SseEventTextMessageEndData';
import { SseEventTextMessageStartData } from '../models/SseEventTextMessageStartData';
import { SseEventTitleUpdatedData } from '../models/SseEventTitleUpdatedData';
import { SseEventToolCallArgsDeltaData } from '../models/SseEventToolCallArgsDeltaData';
import { SseEventToolCallEndData } from '../models/SseEventToolCallEndData';
import { SseEventToolCallProgressData } from '../models/SseEventToolCallProgressData';
import { SseEventToolCallResultData } from '../models/SseEventToolCallResultData';
import { SseEventToolCallStartData } from '../models/SseEventToolCallStartData';
import { SseEventToolConfirmationAnsweredData } from '../models/SseEventToolConfirmationAnsweredData';
import { SseEventToolConfirmationRequiredData } from '../models/SseEventToolConfirmationRequiredData';
import { StartBatchMatchingInputBody } from '../models/StartBatchMatchingInputBody';
import { StartMatchingForAnalysisInputBody } from '../models/StartMatchingForAnalysisInputBody';
import { StartMatchingForFunctionsInputBody } from '../models/StartMatchingForFunctionsInputBody';
import { StartMatchingOutputBody } from '../models/StartMatchingOutputBody';
import { StartTrialInputBody } from '../models/StartTrialInputBody';
import { StartupInfo } from '../models/StartupInfo';
import { Status } from '../models/Status';
import { StatusBody } from '../models/StatusBody';
import { StatusInput } from '../models/StatusInput';
import { StatusOutput } from '../models/StatusOutput';
import { StatusResponse } from '../models/StatusResponse';
import { StepFinishedData } from '../models/StepFinishedData';
import { StepStartedData } from '../models/StepStartedData';
import { StreamAiDecompilation200ResponseInner } from '../models/StreamAiDecompilation200ResponseInner';
import { StreamEvents200ResponseInner } from '../models/StreamEvents200ResponseInner';
import { StringMatch } from '../models/StringMatch';
import { StringMatchEvidence } from '../models/StringMatchEvidence';
import { StructDataType } from '../models/StructDataType';
import { StructDefinition } from '../models/StructDefinition';
import { Subject } from '../models/Subject';
import { SubjectAnyOf } from '../models/SubjectAnyOf';
import { SubjectAnyOf1 } from '../models/SubjectAnyOf1';
import { SubjectAnyOf2 } from '../models/SubjectAnyOf2';
import { SubjectAnyOf3 } from '../models/SubjectAnyOf3';
import { SubmitFeedbackBody } from '../models/SubmitFeedbackBody';
import { SubmitFeedbackInputBody } from '../models/SubmitFeedbackInputBody';
import { SubmitFeedbackOutputBody } from '../models/SubmitFeedbackOutputBody';
import { SubmitUserFeedbackRequest } from '../models/SubmitUserFeedbackRequest';
import { SubscribeMessage } from '../models/SubscribeMessage';
import { SubscribedMessage } from '../models/SubscribedMessage';
import { SuggestedHole } from '../models/SuggestedHole';
import { SuggestedMemberView } from '../models/SuggestedMemberView';
import { SuggestedTypeView } from '../models/SuggestedTypeView';
import { SummaryData } from '../models/SummaryData';
import { Symbols } from '../models/Symbols';
import { Tag } from '../models/Tag';
import { TagItem } from '../models/TagItem';
import { TagResponse } from '../models/TagResponse';
import { TagSearchResponse } from '../models/TagSearchResponse';
import { TagSearchResult } from '../models/TagSearchResult';
import { TagSearchResultBody } from '../models/TagSearchResultBody';
import { TaskStatusResponse } from '../models/TaskStatusResponse';
import { TcpCarvedFile } from '../models/TcpCarvedFile';
import { Team } from '../models/Team';
import { TeamMember } from '../models/TeamMember';
import { Technique } from '../models/Technique';
import { TextMessageContentData } from '../models/TextMessageContentData';
import { TextMessageEndData } from '../models/TextMessageEndData';
import { TextMessageStartData } from '../models/TextMessageStartData';
import { ThreatReportResult } from '../models/ThreatReportResult';
import { TimestampModel } from '../models/TimestampModel';
import { TitleUpdatedData } from '../models/TitleUpdatedData';
import { Token } from '../models/Token';
import { TokenInputBody } from '../models/TokenInputBody';
import { TokenResponse } from '../models/TokenResponse';
import { TokenisedData } from '../models/TokenisedData';
import { ToolCallArgsDeltaData } from '../models/ToolCallArgsDeltaData';
import { ToolCallEndData } from '../models/ToolCallEndData';
import { ToolCallProgressData } from '../models/ToolCallProgressData';
import { ToolCallResultData } from '../models/ToolCallResultData';
import { ToolCallStartData } from '../models/ToolCallStartData';
import { ToolConfirmationAnsweredData } from '../models/ToolConfirmationAnsweredData';
import { ToolConfirmationRequiredData } from '../models/ToolConfirmationRequiredData';
import { TopFamily } from '../models/TopFamily';
import { TraceTruncationResult } from '../models/TraceTruncationResult';
import { TriageFunction } from '../models/TriageFunction';
import { TriageFunctionResponse } from '../models/TriageFunctionResponse';
import { TriageReportResponse } from '../models/TriageReportResponse';
import { TriageResult } from '../models/TriageResult';
import { Trial } from '../models/Trial';
import { TrialMember } from '../models/TrialMember';
import { TrialSummary } from '../models/TrialSummary';
import { TrialWithMembers } from '../models/TrialWithMembers';
import { TriggerCryptoScanInputBody } from '../models/TriggerCryptoScanInputBody';
import { TriggerExecutionExplainInputBody } from '../models/TriggerExecutionExplainInputBody';
import { TriggerExecutionScanInputBody } from '../models/TriggerExecutionScanInputBody';
import { TriggerFilesystemAnalyseInputBody } from '../models/TriggerFilesystemAnalyseInputBody';
import { TriggerFilesystemScanInputBody } from '../models/TriggerFilesystemScanInputBody';
import { TriggerNetworkingExplainInputBody } from '../models/TriggerNetworkingExplainInputBody';
import { TriggerNetworkingScanInputBody } from '../models/TriggerNetworkingScanInputBody';
import { TriggerRenameUnnamedFunctionsInputBody } from '../models/TriggerRenameUnnamedFunctionsInputBody';
import { TriggerSecurityScanInputBody } from '../models/TriggerSecurityScanInputBody';
import { Ttp } from '../models/Ttp';
import { TypeSuggestionsData } from '../models/TypeSuggestionsData';
import { TypedefDataType } from '../models/TypedefDataType';
import { TypedefDefinition } from '../models/TypedefDefinition';
import { TypesAppliedEvent } from '../models/TypesAppliedEvent';
import { TypesSuggestedEvent } from '../models/TypesSuggestedEvent';
import { UnionDataType } from '../models/UnionDataType';
import { UnionDefinition } from '../models/UnionDefinition';
import { UnknownDataType } from '../models/UnknownDataType';
import { UnsubscribeMessage } from '../models/UnsubscribeMessage';
import { UnsubscribedMessage } from '../models/UnsubscribedMessage';
import { UpdateAnalysisDataTypesInputBody } from '../models/UpdateAnalysisDataTypesInputBody';
import { UpdateAnalysisGlobalInputBody } from '../models/UpdateAnalysisGlobalInputBody';
import { UpdateAnalysisInputBody } from '../models/UpdateAnalysisInputBody';
import { UpdateArrayDataType } from '../models/UpdateArrayDataType';
import { UpdateBaseDataType } from '../models/UpdateBaseDataType';
import { UpdateBitfieldDataType } from '../models/UpdateBitfieldDataType';
import { UpdateDataTypeEntry } from '../models/UpdateDataTypeEntry';
import { UpdateEnumDataType } from '../models/UpdateEnumDataType';
import { UpdateFunctionDataType } from '../models/UpdateFunctionDataType';
import { UpdateFunctionSignatureInputBody } from '../models/UpdateFunctionSignatureInputBody';
import { UpdateIOCInputBody } from '../models/UpdateIOCInputBody';
import { UpdateIssuerInputBody } from '../models/UpdateIssuerInputBody';
import { UpdateOrganisationInputBody } from '../models/UpdateOrganisationInputBody';
import { UpdatePasswordInputBody } from '../models/UpdatePasswordInputBody';
import { UpdatePointerDataType } from '../models/UpdatePointerDataType';
import { UpdateProfileInputBody } from '../models/UpdateProfileInputBody';
import { UpdateSecretStoreInputBody } from '../models/UpdateSecretStoreInputBody';
import { UpdateStructDataType } from '../models/UpdateStructDataType';
import { UpdateTagsInputBody } from '../models/UpdateTagsInputBody';
import { UpdateTeamInputBody } from '../models/UpdateTeamInputBody';
import { UpdateTypedefDataType } from '../models/UpdateTypedefDataType';
import { UpdateUnionDataType } from '../models/UpdateUnionDataType';
import { UpdateUnknownDataType } from '../models/UpdateUnknownDataType';
import { UpdateUserCreditsInputBody } from '../models/UpdateUserCreditsInputBody';
import { UpdateUserInputBody } from '../models/UpdateUserInputBody';
import { UpdateUserPasswordInputBody } from '../models/UpdateUserPasswordInputBody';
import { UpgradeAnalysisModelOutputBody } from '../models/UpgradeAnalysisModelOutputBody';
import { UploadFileType } from '../models/UploadFileType';
import { UploadOutputBody } from '../models/UploadOutputBody';
import { UploadResponse } from '../models/UploadResponse';
import { UpsertAiDecomplationRatingRequest } from '../models/UpsertAiDecomplationRatingRequest';
import { UpsertOverridesData } from '../models/UpsertOverridesData';
import { UpsertOverridesInputBody } from '../models/UpsertOverridesInputBody';
import { UpsertRatingInputBody } from '../models/UpsertRatingInputBody';
import { User } from '../models/User';
import { UserActivityResponse } from '../models/UserActivityResponse';
import { UserCredits } from '../models/UserCredits';
import { UserIdentity } from '../models/UserIdentity';
import { UserProfile } from '../models/UserProfile';
import { VaddrRange } from '../models/VaddrRange';
import { VirusTotalScanMetadata } from '../models/VirusTotalScanMetadata';
import { VirusTotalScanResult } from '../models/VirusTotalScanResult';
import { WSClientMessage } from '../models/WSClientMessage';
import { WSServerMessage } from '../models/WSServerMessage';
import { WarningEvent } from '../models/WarningEvent';
import { WorkflowDayBody } from '../models/WorkflowDayBody';
import { WorkflowProgress } from '../models/WorkflowProgress';
import { Workspace } from '../models/Workspace';
import { XrefFromBody } from '../models/XrefFromBody';
import { XrefFromResponse } from '../models/XrefFromResponse';
import { XrefIntoBody } from '../models/XrefIntoBody';
import { XrefResponse } from '../models/XrefResponse';
import { XrefSegmentBody } from '../models/XrefSegmentBody';
import { XrefToResponse } from '../models/XrefToResponse';

import { AgentApiRequestFactory, AgentApiResponseProcessor} from "../apis/AgentApi";
export class ObservableAgentApi {
    private requestFactory: AgentApiRequestFactory;
    private responseProcessor: AgentApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AgentApiRequestFactory,
        responseProcessor?: AgentApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AgentApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AgentApiResponseProcessor();
    }

    /**
     * Check the status of a capabilities analysis workflow
     * @param analysisId
     */
    public checkCapabilitiesTaskStatusV2AnalysesAnalysisIdAgentCapabilitiesStatusGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<TaskStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.checkCapabilitiesTaskStatusV2AnalysesAnalysisIdAgentCapabilitiesStatusGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.checkCapabilitiesTaskStatusV2AnalysesAnalysisIdAgentCapabilitiesStatusGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Check the status of a capabilities analysis workflow
     * @param analysisId
     */
    public checkCapabilitiesTaskStatusV2AnalysesAnalysisIdAgentCapabilitiesStatusGet(analysisId: number, _options?: ConfigurationOptions): Observable<TaskStatusResponse> {
        return this.checkCapabilitiesTaskStatusV2AnalysesAnalysisIdAgentCapabilitiesStatusGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<TaskStatusResponse>) => apiResponse.data));
    }

    /**
     * Check the status of a protocols discovery workflow
     * @param analysisId
     */
    public checkProtocolsTaskStatusV2AnalysesAnalysisIdAgentProtocolsStatusGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<TaskStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.checkProtocolsTaskStatusV2AnalysesAnalysisIdAgentProtocolsStatusGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.checkProtocolsTaskStatusV2AnalysesAnalysisIdAgentProtocolsStatusGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Check the status of a protocols discovery workflow
     * @param analysisId
     */
    public checkProtocolsTaskStatusV2AnalysesAnalysisIdAgentProtocolsStatusGet(analysisId: number, _options?: ConfigurationOptions): Observable<TaskStatusResponse> {
        return this.checkProtocolsTaskStatusV2AnalysesAnalysisIdAgentProtocolsStatusGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<TaskStatusResponse>) => apiResponse.data));
    }

    /**
     * Check the status of a remediation analysis workflow
     * @param analysisId
     */
    public checkRemediationTaskStatusV2AnalysesAnalysisIdAgentRemediationStatusGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<TaskStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.checkRemediationTaskStatusV2AnalysesAnalysisIdAgentRemediationStatusGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.checkRemediationTaskStatusV2AnalysesAnalysisIdAgentRemediationStatusGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Check the status of a remediation analysis workflow
     * @param analysisId
     */
    public checkRemediationTaskStatusV2AnalysesAnalysisIdAgentRemediationStatusGet(analysisId: number, _options?: ConfigurationOptions): Observable<TaskStatusResponse> {
        return this.checkRemediationTaskStatusV2AnalysesAnalysisIdAgentRemediationStatusGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<TaskStatusResponse>) => apiResponse.data));
    }

    /**
     * Check the status of a report analysis workflow
     * @param analysisId
     */
    public checkReportAnalysisTaskStatusV2AnalysesAnalysisIdAgentReportAnalysisStatusGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<TaskStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.checkReportAnalysisTaskStatusV2AnalysesAnalysisIdAgentReportAnalysisStatusGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.checkReportAnalysisTaskStatusV2AnalysesAnalysisIdAgentReportAnalysisStatusGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Check the status of a report analysis workflow
     * @param analysisId
     */
    public checkReportAnalysisTaskStatusV2AnalysesAnalysisIdAgentReportAnalysisStatusGet(analysisId: number, _options?: ConfigurationOptions): Observable<TaskStatusResponse> {
        return this.checkReportAnalysisTaskStatusV2AnalysesAnalysisIdAgentReportAnalysisStatusGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<TaskStatusResponse>) => apiResponse.data));
    }

    /**
     * Check the status of a secrets discovery workflow
     * @param analysisId
     */
    public checkSecretsTaskStatusV2AnalysesAnalysisIdAgentSecretsStatusGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<TaskStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.checkSecretsTaskStatusV2AnalysesAnalysisIdAgentSecretsStatusGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.checkSecretsTaskStatusV2AnalysesAnalysisIdAgentSecretsStatusGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Check the status of a secrets discovery workflow
     * @param analysisId
     */
    public checkSecretsTaskStatusV2AnalysesAnalysisIdAgentSecretsStatusGet(analysisId: number, _options?: ConfigurationOptions): Observable<TaskStatusResponse> {
        return this.checkSecretsTaskStatusV2AnalysesAnalysisIdAgentSecretsStatusGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<TaskStatusResponse>) => apiResponse.data));
    }

    /**
     * Check the status of a triage analysis workflow
     * @param analysisId
     */
    public checkTriageTaskStatusV2AnalysesAnalysisIdAgentTriageStatusGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<TaskStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.checkTriageTaskStatusV2AnalysesAnalysisIdAgentTriageStatusGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.checkTriageTaskStatusV2AnalysesAnalysisIdAgentTriageStatusGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Check the status of a triage analysis workflow
     * @param analysisId
     */
    public checkTriageTaskStatusV2AnalysesAnalysisIdAgentTriageStatusGet(analysisId: number, _options?: ConfigurationOptions): Observable<TaskStatusResponse> {
        return this.checkTriageTaskStatusV2AnalysesAnalysisIdAgentTriageStatusGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<TaskStatusResponse>) => apiResponse.data));
    }

    /**
     * Queues a capabilities analysis workflow process
     * @param analysisId
     */
    public createCapabilitiesTaskV2AnalysesAnalysisIdAgentCapabilitiesPostWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseQueuedWorkflowTaskResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCapabilitiesTaskV2AnalysesAnalysisIdAgentCapabilitiesPost(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCapabilitiesTaskV2AnalysesAnalysisIdAgentCapabilitiesPostWithHttpInfo(rsp)));
            }));
    }

    /**
     * Queues a capabilities analysis workflow process
     * @param analysisId
     */
    public createCapabilitiesTaskV2AnalysesAnalysisIdAgentCapabilitiesPost(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseQueuedWorkflowTaskResponse> {
        return this.createCapabilitiesTaskV2AnalysesAnalysisIdAgentCapabilitiesPostWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseQueuedWorkflowTaskResponse>) => apiResponse.data));
    }

    /**
     * Queues a protocols discovery workflow process
     * @param analysisId
     */
    public createProtocolsTaskV2AnalysesAnalysisIdAgentProtocolsPostWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseQueuedWorkflowTaskResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createProtocolsTaskV2AnalysesAnalysisIdAgentProtocolsPost(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createProtocolsTaskV2AnalysesAnalysisIdAgentProtocolsPostWithHttpInfo(rsp)));
            }));
    }

    /**
     * Queues a protocols discovery workflow process
     * @param analysisId
     */
    public createProtocolsTaskV2AnalysesAnalysisIdAgentProtocolsPost(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseQueuedWorkflowTaskResponse> {
        return this.createProtocolsTaskV2AnalysesAnalysisIdAgentProtocolsPostWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseQueuedWorkflowTaskResponse>) => apiResponse.data));
    }

    /**
     * Queues a remediation analysis workflow process
     * @param analysisId
     */
    public createRemediationTaskV2AnalysesAnalysisIdAgentRemediationPostWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseQueuedWorkflowTaskResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createRemediationTaskV2AnalysesAnalysisIdAgentRemediationPost(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createRemediationTaskV2AnalysesAnalysisIdAgentRemediationPostWithHttpInfo(rsp)));
            }));
    }

    /**
     * Queues a remediation analysis workflow process
     * @param analysisId
     */
    public createRemediationTaskV2AnalysesAnalysisIdAgentRemediationPost(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseQueuedWorkflowTaskResponse> {
        return this.createRemediationTaskV2AnalysesAnalysisIdAgentRemediationPostWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseQueuedWorkflowTaskResponse>) => apiResponse.data));
    }

    /**
     * Queues a combined report analysis workflow process
     * @param analysisId
     */
    public createReportAnalysisTaskV2AnalysesAnalysisIdAgentReportAnalysisPostWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<QueuedWorkflowTaskResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createReportAnalysisTaskV2AnalysesAnalysisIdAgentReportAnalysisPost(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createReportAnalysisTaskV2AnalysesAnalysisIdAgentReportAnalysisPostWithHttpInfo(rsp)));
            }));
    }

    /**
     * Queues a combined report analysis workflow process
     * @param analysisId
     */
    public createReportAnalysisTaskV2AnalysesAnalysisIdAgentReportAnalysisPost(analysisId: number, _options?: ConfigurationOptions): Observable<QueuedWorkflowTaskResponse> {
        return this.createReportAnalysisTaskV2AnalysesAnalysisIdAgentReportAnalysisPostWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<QueuedWorkflowTaskResponse>) => apiResponse.data));
    }

    /**
     * Queues a secrets discovery workflow process
     * @param analysisId
     */
    public createSecretsTaskV2AnalysesAnalysisIdAgentSecretsPostWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseQueuedWorkflowTaskResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createSecretsTaskV2AnalysesAnalysisIdAgentSecretsPost(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createSecretsTaskV2AnalysesAnalysisIdAgentSecretsPostWithHttpInfo(rsp)));
            }));
    }

    /**
     * Queues a secrets discovery workflow process
     * @param analysisId
     */
    public createSecretsTaskV2AnalysesAnalysisIdAgentSecretsPost(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseQueuedWorkflowTaskResponse> {
        return this.createSecretsTaskV2AnalysesAnalysisIdAgentSecretsPostWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseQueuedWorkflowTaskResponse>) => apiResponse.data));
    }

    /**
     * Queues a triage analysis workflow process
     * @param analysisId
     */
    public createTriageTaskV2AnalysesAnalysisIdAgentTriagePostWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseQueuedWorkflowTaskResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createTriageTaskV2AnalysesAnalysisIdAgentTriagePost(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createTriageTaskV2AnalysesAnalysisIdAgentTriagePostWithHttpInfo(rsp)));
            }));
    }

    /**
     * Queues a triage analysis workflow process
     * @param analysisId
     */
    public createTriageTaskV2AnalysesAnalysisIdAgentTriagePost(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseQueuedWorkflowTaskResponse> {
        return this.createTriageTaskV2AnalysesAnalysisIdAgentTriagePostWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseQueuedWorkflowTaskResponse>) => apiResponse.data));
    }

    /**
     * Get Capabilities Result
     * @param analysisId
     */
    public getCapabilitiesResultV2AnalysesAnalysisIdAgentCapabilitiesGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCapabilitiesAgentResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getCapabilitiesResultV2AnalysesAnalysisIdAgentCapabilitiesGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getCapabilitiesResultV2AnalysesAnalysisIdAgentCapabilitiesGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get Capabilities Result
     * @param analysisId
     */
    public getCapabilitiesResultV2AnalysesAnalysisIdAgentCapabilitiesGet(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseCapabilitiesAgentResponse> {
        return this.getCapabilitiesResultV2AnalysesAnalysisIdAgentCapabilitiesGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCapabilitiesAgentResponse>) => apiResponse.data));
    }

    /**
     * Returns the protocols report, including metadata, findings, and evidence.
     * Get Protocols Result
     * @param analysisId
     */
    public getProtocolsResultV2AnalysesAnalysisIdAgentProtocolsGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseProtocolsAgentResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getProtocolsResultV2AnalysesAnalysisIdAgentProtocolsGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getProtocolsResultV2AnalysesAnalysisIdAgentProtocolsGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the protocols report, including metadata, findings, and evidence.
     * Get Protocols Result
     * @param analysisId
     */
    public getProtocolsResultV2AnalysesAnalysisIdAgentProtocolsGet(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseProtocolsAgentResponse> {
        return this.getProtocolsResultV2AnalysesAnalysisIdAgentProtocolsGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseProtocolsAgentResponse>) => apiResponse.data));
    }

    /**
     * Returns: - A list of generated YARA rules - A list of generated Snort rules - A list of generated STIX rules
     * Get Remediation Result
     * @param analysisId
     */
    public getRemediationResultV2AnalysesAnalysisIdAgentRemediationGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseRemediationAgentResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getRemediationResultV2AnalysesAnalysisIdAgentRemediationGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getRemediationResultV2AnalysesAnalysisIdAgentRemediationGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns: - A list of generated YARA rules - A list of generated Snort rules - A list of generated STIX rules
     * Get Remediation Result
     * @param analysisId
     */
    public getRemediationResultV2AnalysesAnalysisIdAgentRemediationGet(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseRemediationAgentResponse> {
        return this.getRemediationResultV2AnalysesAnalysisIdAgentRemediationGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseRemediationAgentResponse>) => apiResponse.data));
    }

    /**
     * Returns: - A summary of the analysis - The software type of the binary - An attack flow summary - List of IOCs - List of MITRE executable techniques - A YARA rule
     * Get Report Analysis Result
     * @param analysisId
     */
    public getReportAnalysisResultV2AnalysesAnalysisIdAgentReportAnalysisGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseReportAnalysisResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getReportAnalysisResultV2AnalysesAnalysisIdAgentReportAnalysisGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getReportAnalysisResultV2AnalysesAnalysisIdAgentReportAnalysisGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns: - A summary of the analysis - The software type of the binary - An attack flow summary - List of IOCs - List of MITRE executable techniques - A YARA rule
     * Get Report Analysis Result
     * @param analysisId
     */
    public getReportAnalysisResultV2AnalysesAnalysisIdAgentReportAnalysisGet(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseReportAnalysisResponse> {
        return this.getReportAnalysisResultV2AnalysesAnalysisIdAgentReportAnalysisGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseReportAnalysisResponse>) => apiResponse.data));
    }

    /**
     * Returns the secrets report, including metadata, findings, and evidence.
     * Get Secrets Result
     * @param analysisId
     */
    public getSecretsResultV2AnalysesAnalysisIdAgentSecretsGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseSecretsAgentResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getSecretsResultV2AnalysesAnalysisIdAgentSecretsGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getSecretsResultV2AnalysesAnalysisIdAgentSecretsGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the secrets report, including metadata, findings, and evidence.
     * Get Secrets Result
     * @param analysisId
     */
    public getSecretsResultV2AnalysesAnalysisIdAgentSecretsGet(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseSecretsAgentResponse> {
        return this.getSecretsResultV2AnalysesAnalysisIdAgentSecretsGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseSecretsAgentResponse>) => apiResponse.data));
    }

    /**
     * Get Triage Result
     * @param analysisId
     */
    public getTriageResultV2AnalysesAnalysisIdAgentTriageGetWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseTriageReportResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getTriageResultV2AnalysesAnalysisIdAgentTriageGet(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getTriageResultV2AnalysesAnalysisIdAgentTriageGetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get Triage Result
     * @param analysisId
     */
    public getTriageResultV2AnalysesAnalysisIdAgentTriageGet(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseTriageReportResponse> {
        return this.getTriageResultV2AnalysesAnalysisIdAgentTriageGetWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseTriageReportResponse>) => apiResponse.data));
    }

    /**
     * Adds an indicator of compromise to the analysis\'s binary. It is listed with source type `USER`, and re-running the report-analysis agent keeps it. Requires edit access to the analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Add an indicator of compromise to an analysis.
     * @param analysisId Analysis ID
     * @param addIOCInputBody
     */
    public v3AddAnalysisIocWithHttpInfo(analysisId: number, addIOCInputBody: AddIOCInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisIOC>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3AddAnalysisIoc(analysisId, addIOCInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3AddAnalysisIocWithHttpInfo(rsp)));
            }));
    }

    /**
     * Adds an indicator of compromise to the analysis\'s binary. It is listed with source type `USER`, and re-running the report-analysis agent keeps it. Requires edit access to the analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Add an indicator of compromise to an analysis.
     * @param analysisId Analysis ID
     * @param addIOCInputBody
     */
    public v3AddAnalysisIoc(analysisId: number, addIOCInputBody: AddIOCInputBody, _options?: ConfigurationOptions): Observable<AnalysisIOC> {
        return this.v3AddAnalysisIocWithHttpInfo(analysisId, addIOCInputBody, _options).pipe(map((apiResponse: HttpInfo<AnalysisIOC>) => apiResponse.data));
    }

    /**
     * Requests cancellation of the currently running rename-unnamed-functions run for the analysis. Returns 404 if no run is in progress.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NO_ACTIVE_RUN`](/errors/NO_ACTIVE_RUN) — No Active Run
     * Cancel the rename-unnamed-functions agent.
     * @param analysisId Analysis ID
     */
    public v3CancelRenameUnnamedFunctionsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CancelRenameUnnamedFunctions(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CancelRenameUnnamedFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Requests cancellation of the currently running rename-unnamed-functions run for the analysis. Returns 404 if no run is in progress.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NO_ACTIVE_RUN`](/errors/NO_ACTIVE_RUN) — No Active Run
     * Cancel the rename-unnamed-functions agent.
     * @param analysisId Analysis ID
     */
    public v3CancelRenameUnnamedFunctions(analysisId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3CancelRenameUnnamedFunctionsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Requests cancellation of the currently running security-scan run for the analysis. Returns 404 if no run is in progress.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NO_ACTIVE_RUN`](/errors/NO_ACTIVE_RUN) — No Active Run
     * Cancel a security-scan operation.
     * @param analysisId Analysis ID
     */
    public v3CancelSecurityScanOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CancelSecurityScanOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CancelSecurityScanOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Requests cancellation of the currently running security-scan run for the analysis. Returns 404 if no run is in progress.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NO_ACTIVE_RUN`](/errors/NO_ACTIVE_RUN) — No Active Run
     * Cancel a security-scan operation.
     * @param analysisId Analysis ID
     */
    public v3CancelSecurityScanOperation(analysisId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3CancelSecurityScanOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Deletes an indicator of compromise a user added to the analysis. Indicators the report-analysis agent found cannot be deleted. Requires edit access to the analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete a user-added indicator of compromise.
     * @param analysisId Analysis ID
     * @param iocId ID of a user-added indicator
     */
    public v3DeleteAnalysisIocWithHttpInfo(analysisId: number, iocId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DeleteAnalysisIoc(analysisId, iocId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DeleteAnalysisIocWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deletes an indicator of compromise a user added to the analysis. Indicators the report-analysis agent found cannot be deleted. Requires edit access to the analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete a user-added indicator of compromise.
     * @param analysisId Analysis ID
     * @param iocId ID of a user-added indicator
     */
    public v3DeleteAnalysisIoc(analysisId: number, iocId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DeleteAnalysisIocWithHttpInfo(analysisId, iocId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns the sentiment the caller recorded for one agent on this analysis, or a null sentiment when they have not recorded any.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the caller\'s feedback on an agent\'s output.
     * @param analysisId Analysis ID
     * @param agent Which agent\&#39;s output the feedback is about
     */
    public v3GetBinaryAgentFeedbackWithHttpInfo(analysisId: number, agent: 'triage' | 'capabilities' | 'report-analysis' | 'remediation' | 'protocols' | 'secrets' | 'cryptography' | 'fileio', _options?: ConfigurationOptions): Observable<HttpInfo<FeedbackOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetBinaryAgentFeedback(analysisId, agent, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetBinaryAgentFeedbackWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the sentiment the caller recorded for one agent on this analysis, or a null sentiment when they have not recorded any.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the caller\'s feedback on an agent\'s output.
     * @param analysisId Analysis ID
     * @param agent Which agent\&#39;s output the feedback is about
     */
    public v3GetBinaryAgentFeedback(analysisId: number, agent: 'triage' | 'capabilities' | 'report-analysis' | 'remediation' | 'protocols' | 'secrets' | 'cryptography' | 'fileio', _options?: ConfigurationOptions): Observable<FeedbackOutputBody> {
        return this.v3GetBinaryAgentFeedbackWithHttpInfo(analysisId, agent, _options).pipe(map((apiResponse: HttpInfo<FeedbackOutputBody>) => apiResponse.data));
    }

    /**
     * Polls a capabilities run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a capabilities operation.
     * @param analysisId Analysis ID
     */
    public v3GetCapabilitiesOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataCapabilitiesResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetCapabilitiesOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetCapabilitiesOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls a capabilities run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a capabilities operation.
     * @param analysisId Analysis ID
     */
    public v3GetCapabilitiesOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataCapabilitiesResult> {
        return this.v3GetCapabilitiesOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataCapabilitiesResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the crypto-explain run for this function.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a crypto-explain operation.
     * @param functionId Function ID
     */
    public v3GetCryptoExplainOperationWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationCryptoExplainMetadataCryptoExplainResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetCryptoExplainOperation(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetCryptoExplainOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the crypto-explain run for this function.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a crypto-explain operation.
     * @param functionId Function ID
     */
    public v3GetCryptoExplainOperation(functionId: number, _options?: ConfigurationOptions): Observable<OperationCryptoExplainMetadataCryptoExplainResult> {
        return this.v3GetCryptoExplainOperationWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<OperationCryptoExplainMetadataCryptoExplainResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the crypto-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a crypto-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetCryptoScanOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationCryptoScanMetadataCryptoScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetCryptoScanOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetCryptoScanOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the crypto-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a crypto-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetCryptoScanOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationCryptoScanMetadataCryptoScanResult> {
        return this.v3GetCryptoScanOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationCryptoScanMetadataCryptoScanResult>) => apiResponse.data));
    }

    /**
     * Polls a cryptography run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed and holds the findings, each with its supporting evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a cryptography operation.
     * @param analysisId Analysis ID
     */
    public v3GetCryptographyOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetCryptographyOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetCryptographyOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls a cryptography run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed and holds the findings, each with its supporting evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a cryptography operation.
     * @param analysisId Analysis ID
     */
    public v3GetCryptographyOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataReportResult> {
        return this.v3GetCryptographyOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataReportResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the execution-explain run for this function.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get an execution-explain operation.
     * @param functionId Function ID
     */
    public v3GetExecutionExplainOperationWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionExplainMetadataExecutionExplainResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetExecutionExplainOperation(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetExecutionExplainOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the execution-explain run for this function.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get an execution-explain operation.
     * @param functionId Function ID
     */
    public v3GetExecutionExplainOperation(functionId: number, _options?: ConfigurationOptions): Observable<OperationExecutionExplainMetadataExecutionExplainResult> {
        return this.v3GetExecutionExplainOperationWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionExplainMetadataExecutionExplainResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the execution-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get an execution-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetExecutionScanOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionScanMetadataExecutionScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetExecutionScanOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetExecutionScanOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the execution-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get an execution-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetExecutionScanOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationExecutionScanMetadataExecutionScanResult> {
        return this.v3GetExecutionScanOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionScanMetadataExecutionScanResult>) => apiResponse.data));
    }

    /**
     * Polls a file I/O run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed and holds the findings, each with its supporting evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a fileio operation.
     * @param analysisId Analysis ID
     */
    public v3GetFileioOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetFileioOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetFileioOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls a file I/O run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed and holds the findings, each with its supporting evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a fileio operation.
     * @param analysisId Analysis ID
     */
    public v3GetFileioOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataReportResult> {
        return this.v3GetFileioOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataReportResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the filesystem-analyse run for this function.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a filesystem-analyse operation.
     * @param functionId Function ID
     */
    public v3GetFilesystemAnalyseOperationWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationFilesystemAnalyseMetadataFilesystemAnalyseResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetFilesystemAnalyseOperation(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetFilesystemAnalyseOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the filesystem-analyse run for this function.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a filesystem-analyse operation.
     * @param functionId Function ID
     */
    public v3GetFilesystemAnalyseOperation(functionId: number, _options?: ConfigurationOptions): Observable<OperationFilesystemAnalyseMetadataFilesystemAnalyseResult> {
        return this.v3GetFilesystemAnalyseOperationWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<OperationFilesystemAnalyseMetadataFilesystemAnalyseResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the filesystem-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a filesystem-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetFilesystemScanOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationFilesystemScanMetadataFilesystemScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetFilesystemScanOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetFilesystemScanOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the filesystem-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a filesystem-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetFilesystemScanOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationFilesystemScanMetadataFilesystemScanResult> {
        return this.v3GetFilesystemScanOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationFilesystemScanMetadataFilesystemScanResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the networking-explain run for this function.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a networking-explain operation.
     * @param functionId Function ID
     */
    public v3GetNetworkingExplainOperationWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationNetworkingExplainMetadataNetworkingExplainResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetNetworkingExplainOperation(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetNetworkingExplainOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the networking-explain run for this function.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a networking-explain operation.
     * @param functionId Function ID
     */
    public v3GetNetworkingExplainOperation(functionId: number, _options?: ConfigurationOptions): Observable<OperationNetworkingExplainMetadataNetworkingExplainResult> {
        return this.v3GetNetworkingExplainOperationWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<OperationNetworkingExplainMetadataNetworkingExplainResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the networking-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a networking-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetNetworkingScanOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationNetworkingScanMetadataNetworkingScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetNetworkingScanOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetNetworkingScanOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the networking-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a networking-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetNetworkingScanOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationNetworkingScanMetadataNetworkingScanResult> {
        return this.v3GetNetworkingScanOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationNetworkingScanMetadataNetworkingScanResult>) => apiResponse.data));
    }

    /**
     * Polls a protocols run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed and holds the findings, each with its supporting evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a protocols operation.
     * @param analysisId Analysis ID
     */
    public v3GetProtocolsOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetProtocolsOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetProtocolsOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls a protocols run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed and holds the findings, each with its supporting evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a protocols operation.
     * @param analysisId Analysis ID
     */
    public v3GetProtocolsOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataReportResult> {
        return this.v3GetProtocolsOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataReportResult>) => apiResponse.data));
    }

    /**
     * Polls a remediation run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a remediation operation.
     * @param analysisId Analysis ID
     */
    public v3GetRemediationOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataRemediationResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetRemediationOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetRemediationOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls a remediation run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a remediation operation.
     * @param analysisId Analysis ID
     */
    public v3GetRemediationOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataRemediationResult> {
        return this.v3GetRemediationOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataRemediationResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the rename-unnamed-functions run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a rename-unnamed-functions operation.
     * @param analysisId Analysis ID
     */
    public v3GetRenameUnnamedFunctionsOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationRenameUnnamedFunctionsMetadataRenameUnnamedFunctionsResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetRenameUnnamedFunctionsOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetRenameUnnamedFunctionsOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the rename-unnamed-functions run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a rename-unnamed-functions operation.
     * @param analysisId Analysis ID
     */
    public v3GetRenameUnnamedFunctionsOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationRenameUnnamedFunctionsMetadataRenameUnnamedFunctionsResult> {
        return this.v3GetRenameUnnamedFunctionsOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationRenameUnnamedFunctionsMetadataRenameUnnamedFunctionsResult>) => apiResponse.data));
    }

    /**
     * Returns the summary of the most recent completed rename-unnamed-functions run. Returns 409 while a run is still in progress and 404 when the agent has never produced a result for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get rename-unnamed-functions agent result.
     * @param analysisId Analysis ID
     */
    public v3GetRenameUnnamedFunctionsResultWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<RenameUnnamedFunctionsResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetRenameUnnamedFunctionsResult(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetRenameUnnamedFunctionsResultWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the summary of the most recent completed rename-unnamed-functions run. Returns 409 while a run is still in progress and 404 when the agent has never produced a result for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get rename-unnamed-functions agent result.
     * @param analysisId Analysis ID
     */
    public v3GetRenameUnnamedFunctionsResult(analysisId: number, _options?: ConfigurationOptions): Observable<RenameUnnamedFunctionsResult> {
        return this.v3GetRenameUnnamedFunctionsResultWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<RenameUnnamedFunctionsResult>) => apiResponse.data));
    }

    /**
     * Returns the status of the most recent rename-unnamed-functions run for the analysis. `UNINITIALISED` means the agent has never been triggered, so it is safe to start one.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get rename-unnamed-functions agent status.
     * @param analysisId Analysis ID
     */
    public v3GetRenameUnnamedFunctionsStatusWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<StatusBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetRenameUnnamedFunctionsStatus(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetRenameUnnamedFunctionsStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the status of the most recent rename-unnamed-functions run for the analysis. `UNINITIALISED` means the agent has never been triggered, so it is safe to start one.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get rename-unnamed-functions agent status.
     * @param analysisId Analysis ID
     */
    public v3GetRenameUnnamedFunctionsStatus(analysisId: number, _options?: ConfigurationOptions): Observable<StatusBody> {
        return this.v3GetRenameUnnamedFunctionsStatusWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<StatusBody>) => apiResponse.data));
    }

    /**
     * Polls a report-analysis run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a report-analysis operation.
     * @param analysisId Analysis ID
     */
    public v3GetReportAnalysisOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataThreatReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetReportAnalysisOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetReportAnalysisOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls a report-analysis run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a report-analysis operation.
     * @param analysisId Analysis ID
     */
    public v3GetReportAnalysisOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataThreatReportResult> {
        return this.v3GetReportAnalysisOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataThreatReportResult>) => apiResponse.data));
    }

    /**
     * Polls a secrets run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed and holds the findings, each with its supporting evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a secrets operation.
     * @param analysisId Analysis ID
     */
    public v3GetSecretsOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetSecretsOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetSecretsOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls a secrets run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed and holds the findings, each with its supporting evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a secrets operation.
     * @param analysisId Analysis ID
     */
    public v3GetSecretsOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataReportResult> {
        return this.v3GetSecretsOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataReportResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of the security-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a security-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetSecurityScanOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationSecurityScanMetadataSecurityScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetSecurityScanOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetSecurityScanOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the security-scan run for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a security-scan operation.
     * @param analysisId Analysis ID
     */
    public v3GetSecurityScanOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationSecurityScanMetadataSecurityScanResult> {
        return this.v3GetSecurityScanOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationSecurityScanMetadataSecurityScanResult>) => apiResponse.data));
    }

    /**
     * Polls a triage run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a triage operation.
     * @param analysisId Analysis ID
     */
    public v3GetTriageOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataTriageResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetTriageOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetTriageOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls a triage run. `metadata.status` tracks the run and `metadata.log_history` carries its progress messages; `response` is set once the run has completed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get a triage operation.
     * @param analysisId Analysis ID
     */
    public v3GetTriageOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataTriageResult> {
        return this.v3GetTriageOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataTriageResult>) => apiResponse.data));
    }

    /**
     * Lists the indicators of compromise of the analysis\'s binary: first those the latest report-analysis run found, in the order it reported them, then those users added, oldest first. Each carries the function it was found in when its source resolves to one. Re-running the report replaces the agent\'s indicators and keeps the ones users added.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List an analysis\'s indicators of compromise.
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisIocsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListIOCsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListAnalysisIocs(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListAnalysisIocsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists the indicators of compromise of the analysis\'s binary: first those the latest report-analysis run found, in the order it reported them, then those users added, oldest first. Each carries the function it was found in when its source resolves to one. Re-running the report replaces the agent\'s indicators and keeps the ones users added.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List an analysis\'s indicators of compromise.
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisIocs(analysisId: number, _options?: ConfigurationOptions): Observable<ListIOCsOutputBody> {
        return this.v3ListAnalysisIocsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<ListIOCsOutputBody>) => apiResponse.data));
    }

    /**
     * Lists the operations that can only start once other operations have completed on the same analysis. To check whether an analysis has completed them, use `/v3/analyses/{analysis_id}/operations`.
     * List operation prerequisites.
     */
    public v3ListOperationPrerequisitesWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<ListOperationPrerequisitesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListOperationPrerequisites(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListOperationPrerequisitesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists the operations that can only start once other operations have completed on the same analysis. To check whether an analysis has completed them, use `/v3/analyses/{analysis_id}/operations`.
     * List operation prerequisites.
     */
    public v3ListOperationPrerequisites(_options?: ConfigurationOptions): Observable<ListOperationPrerequisitesOutputBody> {
        return this.v3ListOperationPrerequisitesWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<ListOperationPrerequisitesOutputBody>) => apiResponse.data));
    }

    /**
     * Starts the capabilities agent, which attributes behavioural capabilities to individual functions, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the capabilities agent.
     * @param analysisId Analysis ID
     */
    public v3RunCapabilitiesWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataCapabilitiesResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunCapabilities(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunCapabilitiesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts the capabilities agent, which attributes behavioural capabilities to individual functions, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the capabilities agent.
     * @param analysisId Analysis ID
     */
    public v3RunCapabilities(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataCapabilitiesResult> {
        return this.v3RunCapabilitiesWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataCapabilitiesResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that explains the cryptography the function implements, and returns the operation to poll for its outcome. Requires credits. Returns 409 while a run is already in progress for this function. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the crypto-explain agent.
     * @param functionId Function ID
     */
    public v3RunCryptoExplainWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationCryptoExplainMetadataCryptoExplainResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunCryptoExplain(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunCryptoExplainWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that explains the cryptography the function implements, and returns the operation to poll for its outcome. Requires credits. Returns 409 while a run is already in progress for this function. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the crypto-explain agent.
     * @param functionId Function ID
     */
    public v3RunCryptoExplain(functionId: number, _options?: ConfigurationOptions): Observable<OperationCryptoExplainMetadataCryptoExplainResult> {
        return this.v3RunCryptoExplainWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<OperationCryptoExplainMetadataCryptoExplainResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that name-matches the analysis\' functions and their callees against known crypto-library APIs, and returns the operation to poll for its outcome. Purely name-based — never triggers AI decompilation, so it costs no credits and runs in seconds. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis. Requires the analysis\' latest rename-unnamed-functions run to have completed: until it has, including when that run failed, returns 409 `OPERATION_PREREQUISITE_NOT_MET`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the crypto-scan agent.
     * @param analysisId Analysis ID
     * @param [triggerCryptoScanInputBody]
     */
    public v3RunCryptoScanWithHttpInfo(analysisId: number, triggerCryptoScanInputBody?: TriggerCryptoScanInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationCryptoScanMetadataCryptoScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunCryptoScan(analysisId, triggerCryptoScanInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunCryptoScanWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that name-matches the analysis\' functions and their callees against known crypto-library APIs, and returns the operation to poll for its outcome. Purely name-based — never triggers AI decompilation, so it costs no credits and runs in seconds. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis. Requires the analysis\' latest rename-unnamed-functions run to have completed: until it has, including when that run failed, returns 409 `OPERATION_PREREQUISITE_NOT_MET`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the crypto-scan agent.
     * @param analysisId Analysis ID
     * @param [triggerCryptoScanInputBody]
     */
    public v3RunCryptoScan(analysisId: number, triggerCryptoScanInputBody?: TriggerCryptoScanInputBody, _options?: ConfigurationOptions): Observable<OperationCryptoScanMetadataCryptoScanResult> {
        return this.v3RunCryptoScanWithHttpInfo(analysisId, triggerCryptoScanInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationCryptoScanMetadataCryptoScanResult>) => apiResponse.data));
    }

    /**
     * Starts the cryptography agent, which identifies cryptographic operations in the binary and reports its findings, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the cryptography agent.
     * @param analysisId Analysis ID
     */
    public v3RunCryptographyWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunCryptography(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunCryptographyWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts the cryptography agent, which identifies cryptographic operations in the binary and reports its findings, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the cryptography agent.
     * @param analysisId Analysis ID
     */
    public v3RunCryptography(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataReportResult> {
        return this.v3RunCryptographyWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataReportResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that explains the code execution the function performs, and returns the operation to poll for its outcome. Requires credits. Returns 409 while a run is already in progress for this function. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the execution-explain agent.
     * @param functionId Function ID
     * @param triggerExecutionExplainInputBody
     */
    public v3RunExecutionExplainWithHttpInfo(functionId: number, triggerExecutionExplainInputBody: TriggerExecutionExplainInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionExplainMetadataExecutionExplainResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunExecutionExplain(functionId, triggerExecutionExplainInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunExecutionExplainWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that explains the code execution the function performs, and returns the operation to poll for its outcome. Requires credits. Returns 409 while a run is already in progress for this function. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the execution-explain agent.
     * @param functionId Function ID
     * @param triggerExecutionExplainInputBody
     */
    public v3RunExecutionExplain(functionId: number, triggerExecutionExplainInputBody: TriggerExecutionExplainInputBody, _options?: ConfigurationOptions): Observable<OperationExecutionExplainMetadataExecutionExplainResult> {
        return this.v3RunExecutionExplainWithHttpInfo(functionId, triggerExecutionExplainInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionExplainMetadataExecutionExplainResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that name-matches the analysis\' functions and their callees against known code-execution APIs, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis. Requires the analysis\' latest rename-unnamed-functions run to have completed: until it has, including when that run failed, returns 409 `OPERATION_PREREQUISITE_NOT_MET`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the execution-scan agent.
     * @param analysisId Analysis ID
     * @param [triggerExecutionScanInputBody]
     */
    public v3RunExecutionScanWithHttpInfo(analysisId: number, triggerExecutionScanInputBody?: TriggerExecutionScanInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionScanMetadataExecutionScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunExecutionScan(analysisId, triggerExecutionScanInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunExecutionScanWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that name-matches the analysis\' functions and their callees against known code-execution APIs, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis. Requires the analysis\' latest rename-unnamed-functions run to have completed: until it has, including when that run failed, returns 409 `OPERATION_PREREQUISITE_NOT_MET`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the execution-scan agent.
     * @param analysisId Analysis ID
     * @param [triggerExecutionScanInputBody]
     */
    public v3RunExecutionScan(analysisId: number, triggerExecutionScanInputBody?: TriggerExecutionScanInputBody, _options?: ConfigurationOptions): Observable<OperationExecutionScanMetadataExecutionScanResult> {
        return this.v3RunExecutionScanWithHttpInfo(analysisId, triggerExecutionScanInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionScanMetadataExecutionScanResult>) => apiResponse.data));
    }

    /**
     * Starts the file I/O agent and returns the operation to poll for its findings. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the fileio agent.
     * @param analysisId Analysis ID
     */
    public v3RunFileioWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunFileio(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunFileioWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts the file I/O agent and returns the operation to poll for its findings. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the fileio agent.
     * @param analysisId Analysis ID
     */
    public v3RunFileio(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataReportResult> {
        return this.v3RunFileioWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataReportResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that explains the filesystem/system access the function performs, and returns the operation to poll for its outcome. Requires credits. Returns 409 while a run is already in progress for this function. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the filesystem-analyse agent.
     * @param functionId Function ID
     * @param triggerFilesystemAnalyseInputBody
     */
    public v3RunFilesystemAnalyseWithHttpInfo(functionId: number, triggerFilesystemAnalyseInputBody: TriggerFilesystemAnalyseInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationFilesystemAnalyseMetadataFilesystemAnalyseResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunFilesystemAnalyse(functionId, triggerFilesystemAnalyseInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunFilesystemAnalyseWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that explains the filesystem/system access the function performs, and returns the operation to poll for its outcome. Requires credits. Returns 409 while a run is already in progress for this function. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the filesystem-analyse agent.
     * @param functionId Function ID
     * @param triggerFilesystemAnalyseInputBody
     */
    public v3RunFilesystemAnalyse(functionId: number, triggerFilesystemAnalyseInputBody: TriggerFilesystemAnalyseInputBody, _options?: ConfigurationOptions): Observable<OperationFilesystemAnalyseMetadataFilesystemAnalyseResult> {
        return this.v3RunFilesystemAnalyseWithHttpInfo(functionId, triggerFilesystemAnalyseInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationFilesystemAnalyseMetadataFilesystemAnalyseResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that name-matches the analysis\' functions and their callees against known filesystem/system APIs, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete. Requires the analysis\' latest rename-unnamed-functions run to have completed: until it has, including when that run failed, returns 409 `OPERATION_PREREQUISITE_NOT_MET`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the filesystem-scan agent.
     * @param analysisId Analysis ID
     * @param [triggerFilesystemScanInputBody]
     */
    public v3RunFilesystemScanWithHttpInfo(analysisId: number, triggerFilesystemScanInputBody?: TriggerFilesystemScanInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationFilesystemScanMetadataFilesystemScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunFilesystemScan(analysisId, triggerFilesystemScanInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunFilesystemScanWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that name-matches the analysis\' functions and their callees against known filesystem/system APIs, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete. Requires the analysis\' latest rename-unnamed-functions run to have completed: until it has, including when that run failed, returns 409 `OPERATION_PREREQUISITE_NOT_MET`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the filesystem-scan agent.
     * @param analysisId Analysis ID
     * @param [triggerFilesystemScanInputBody]
     */
    public v3RunFilesystemScan(analysisId: number, triggerFilesystemScanInputBody?: TriggerFilesystemScanInputBody, _options?: ConfigurationOptions): Observable<OperationFilesystemScanMetadataFilesystemScanResult> {
        return this.v3RunFilesystemScanWithHttpInfo(analysisId, triggerFilesystemScanInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationFilesystemScanMetadataFilesystemScanResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that explains the network communication a function performs, and returns the operation to poll for its outcome. Requires credits. Returns 409 while a run is already in progress for this function. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the networking-explain agent.
     * @param functionId Function ID
     * @param triggerNetworkingExplainInputBody
     */
    public v3RunNetworkingExplainWithHttpInfo(functionId: number, triggerNetworkingExplainInputBody: TriggerNetworkingExplainInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationNetworkingExplainMetadataNetworkingExplainResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunNetworkingExplain(functionId, triggerNetworkingExplainInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunNetworkingExplainWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that explains the network communication a function performs, and returns the operation to poll for its outcome. Requires credits. Returns 409 while a run is already in progress for this function. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the networking-explain agent.
     * @param functionId Function ID
     * @param triggerNetworkingExplainInputBody
     */
    public v3RunNetworkingExplain(functionId: number, triggerNetworkingExplainInputBody: TriggerNetworkingExplainInputBody, _options?: ConfigurationOptions): Observable<OperationNetworkingExplainMetadataNetworkingExplainResult> {
        return this.v3RunNetworkingExplainWithHttpInfo(functionId, triggerNetworkingExplainInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationNetworkingExplainMetadataNetworkingExplainResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that name-matches the analysis\' functions and their callees against known networking APIs, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete. Requires the analysis\' latest rename-unnamed-functions run to have completed: until it has, including when that run failed, returns 409 `OPERATION_PREREQUISITE_NOT_MET`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the networking-scan agent.
     * @param analysisId Analysis ID
     * @param [triggerNetworkingScanInputBody]
     */
    public v3RunNetworkingScanWithHttpInfo(analysisId: number, triggerNetworkingScanInputBody?: TriggerNetworkingScanInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationNetworkingScanMetadataNetworkingScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunNetworkingScan(analysisId, triggerNetworkingScanInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunNetworkingScanWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that name-matches the analysis\' functions and their callees against known networking APIs, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete. Requires the analysis\' latest rename-unnamed-functions run to have completed: until it has, including when that run failed, returns 409 `OPERATION_PREREQUISITE_NOT_MET`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the networking-scan agent.
     * @param analysisId Analysis ID
     * @param [triggerNetworkingScanInputBody]
     */
    public v3RunNetworkingScan(analysisId: number, triggerNetworkingScanInputBody?: TriggerNetworkingScanInputBody, _options?: ConfigurationOptions): Observable<OperationNetworkingScanMetadataNetworkingScanResult> {
        return this.v3RunNetworkingScanWithHttpInfo(analysisId, triggerNetworkingScanInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationNetworkingScanMetadataNetworkingScanResult>) => apiResponse.data));
    }

    /**
     * Starts the protocols agent, which identifies the network and data protocols the binary implements, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the protocols agent.
     * @param analysisId Analysis ID
     */
    public v3RunProtocolsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunProtocols(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunProtocolsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts the protocols agent, which identifies the network and data protocols the binary implements, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the protocols agent.
     * @param analysisId Analysis ID
     */
    public v3RunProtocols(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataReportResult> {
        return this.v3RunProtocolsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataReportResult>) => apiResponse.data));
    }

    /**
     * Starts the remediation agent, which generates YARA, Snort and STIX detection rules for the binary, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the remediation agent.
     * @param analysisId Analysis ID
     */
    public v3RunRemediationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataRemediationResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunRemediation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunRemediationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts the remediation agent, which generates YARA, Snort and STIX detection rules for the binary, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the remediation agent.
     * @param analysisId Analysis ID
     */
    public v3RunRemediation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataRemediationResult> {
        return this.v3RunRemediationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataRemediationResult>) => apiResponse.data));
    }

    /**
     * Starts the report-analysis agent, which produces a combined threat report — summary, software type, attack flow, indicators of compromise, MITRE ATT&CK techniques and a YARA rule — and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the report-analysis agent.
     * @param analysisId Analysis ID
     */
    public v3RunReportAnalysisWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataThreatReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunReportAnalysis(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunReportAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts the report-analysis agent, which produces a combined threat report — summary, software type, attack flow, indicators of compromise, MITRE ATT&CK techniques and a YARA rule — and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the report-analysis agent.
     * @param analysisId Analysis ID
     */
    public v3RunReportAnalysis(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataThreatReportResult> {
        return this.v3RunReportAnalysisWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataThreatReportResult>) => apiResponse.data));
    }

    /**
     * Starts the secrets agent, which finds credentials and other hardcoded secrets in the binary, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the secrets agent.
     * @param analysisId Analysis ID
     */
    public v3RunSecretsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataReportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunSecrets(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunSecretsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts the secrets agent, which finds credentials and other hardcoded secrets in the binary, and returns the operation to poll for its outcome. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the secrets agent.
     * @param analysisId Analysis ID
     */
    public v3RunSecrets(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataReportResult> {
        return this.v3RunSecretsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataReportResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that decompiles the analysis\' functions and runs a security scan over the decompiled source, and returns the operation to poll for its outcome. Each function costs an AI decompilation, so a whole-analysis run can be expensive. The request body is required: send `{\"max_functions_to_scan\": n}` to bound the run to n functions, or `{}` to process every function. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the security-scan agent.
     * @param analysisId Analysis ID
     * @param triggerSecurityScanInputBody
     */
    public v3RunSecurityScanWithHttpInfo(analysisId: number, triggerSecurityScanInputBody: TriggerSecurityScanInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationSecurityScanMetadataSecurityScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunSecurityScan(analysisId, triggerSecurityScanInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunSecurityScanWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that decompiles the analysis\' functions and runs a security scan over the decompiled source, and returns the operation to poll for its outcome. Each function costs an AI decompilation, so a whole-analysis run can be expensive. The request body is required: send `{\"max_functions_to_scan\": n}` to bound the run to n functions, or `{}` to process every function. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the security-scan agent.
     * @param analysisId Analysis ID
     * @param triggerSecurityScanInputBody
     */
    public v3RunSecurityScan(analysisId: number, triggerSecurityScanInputBody: TriggerSecurityScanInputBody, _options?: ConfigurationOptions): Observable<OperationSecurityScanMetadataSecurityScanResult> {
        return this.v3RunSecurityScanWithHttpInfo(analysisId, triggerSecurityScanInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationSecurityScanMetadataSecurityScanResult>) => apiResponse.data));
    }

    /**
     * Starts the triage agent, which scores the binary and each of its functions for maliciousness, and returns the operation to poll for its outcome. Unlike the other binary agents this one is not gated on subscription tier. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the triage agent.
     * @param analysisId Analysis ID
     */
    public v3RunTriageWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationMetadataTriageResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunTriage(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunTriageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts the triage agent, which scores the binary and each of its functions for maliciousness, and returns the operation to poll for its outcome. Unlike the other binary agents this one is not gated on subscription tier. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`OPERATION_PREREQUISITE_NOT_MET`](/errors/OPERATION_PREREQUISITE_NOT_MET) — Operation Prerequisite Not Met - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the triage agent.
     * @param analysisId Analysis ID
     */
    public v3RunTriage(analysisId: number, _options?: ConfigurationOptions): Observable<OperationMetadataTriageResult> {
        return this.v3RunTriageWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationMetadataTriageResult>) => apiResponse.data));
    }

    /**
     * Starts an agent that renames the analysis\' unnamed functions from their AI decompilations. Each function costs an AI decompilation, so a whole-analysis run can be expensive. The request body is required: send `{\"limit\": n}` to bound the run to n functions, or `{}` to process every unnamed function. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the rename-unnamed-functions agent.
     * @param analysisId Analysis ID
     * @param triggerRenameUnnamedFunctionsInputBody
     */
    public v3TriggerRenameUnnamedFunctionsWithHttpInfo(analysisId: number, triggerRenameUnnamedFunctionsInputBody: TriggerRenameUnnamedFunctionsInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<StatusBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3TriggerRenameUnnamedFunctions(analysisId, triggerRenameUnnamedFunctionsInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3TriggerRenameUnnamedFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an agent that renames the analysis\' unnamed functions from their AI decompilations. Each function costs an AI decompilation, so a whole-analysis run can be expensive. The request body is required: send `{\"limit\": n}` to bound the run to n functions, or `{}` to process every unnamed function. Returns 409 until the analysis is Complete, or while a run is already in progress for this analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Run the rename-unnamed-functions agent.
     * @param analysisId Analysis ID
     * @param triggerRenameUnnamedFunctionsInputBody
     */
    public v3TriggerRenameUnnamedFunctions(analysisId: number, triggerRenameUnnamedFunctionsInputBody: TriggerRenameUnnamedFunctionsInputBody, _options?: ConfigurationOptions): Observable<StatusBody> {
        return this.v3TriggerRenameUnnamedFunctionsWithHttpInfo(analysisId, triggerRenameUnnamedFunctionsInputBody, _options).pipe(map((apiResponse: HttpInfo<StatusBody>) => apiResponse.data));
    }

    /**
     * Edits an indicator of compromise a user added to the analysis. Fields left out keep their current values; a source, once set, can be changed but not removed. Indicators the report-analysis agent found cannot be edited. Requires edit access to the analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Edit a user-added indicator of compromise.
     * @param analysisId Analysis ID
     * @param iocId ID of a user-added indicator
     * @param updateIOCInputBody
     */
    public v3UpdateAnalysisIocWithHttpInfo(analysisId: number, iocId: number, updateIOCInputBody: UpdateIOCInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisIOC>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpdateAnalysisIoc(analysisId, iocId, updateIOCInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpdateAnalysisIocWithHttpInfo(rsp)));
            }));
    }

    /**
     * Edits an indicator of compromise a user added to the analysis. Fields left out keep their current values; a source, once set, can be changed but not removed. Indicators the report-analysis agent found cannot be edited. Requires edit access to the analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Edit a user-added indicator of compromise.
     * @param analysisId Analysis ID
     * @param iocId ID of a user-added indicator
     * @param updateIOCInputBody
     */
    public v3UpdateAnalysisIoc(analysisId: number, iocId: number, updateIOCInputBody: UpdateIOCInputBody, _options?: ConfigurationOptions): Observable<AnalysisIOC> {
        return this.v3UpdateAnalysisIocWithHttpInfo(analysisId, iocId, updateIOCInputBody, _options).pipe(map((apiResponse: HttpInfo<AnalysisIOC>) => apiResponse.data));
    }

    /**
     * Records how useful the caller found one agent\'s output for this analysis. Replaces any sentiment they recorded previously.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Record feedback on an agent\'s output.
     * @param analysisId Analysis ID
     * @param agent Which agent\&#39;s output the feedback is about
     * @param submitFeedbackInputBody
     */
    public v3UpsertBinaryAgentFeedbackWithHttpInfo(analysisId: number, agent: 'triage' | 'capabilities' | 'report-analysis' | 'remediation' | 'protocols' | 'secrets' | 'cryptography' | 'fileio', submitFeedbackInputBody: SubmitFeedbackInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpsertBinaryAgentFeedback(analysisId, agent, submitFeedbackInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpsertBinaryAgentFeedbackWithHttpInfo(rsp)));
            }));
    }

    /**
     * Records how useful the caller found one agent\'s output for this analysis. Replaces any sentiment they recorded previously.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Record feedback on an agent\'s output.
     * @param analysisId Analysis ID
     * @param agent Which agent\&#39;s output the feedback is about
     * @param submitFeedbackInputBody
     */
    public v3UpsertBinaryAgentFeedback(analysisId: number, agent: 'triage' | 'capabilities' | 'report-analysis' | 'remediation' | 'protocols' | 'secrets' | 'cryptography' | 'fileio', submitFeedbackInputBody: SubmitFeedbackInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3UpsertBinaryAgentFeedbackWithHttpInfo(analysisId, agent, submitFeedbackInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

}

import { AnalysesBulkActionsApiRequestFactory, AnalysesBulkActionsApiResponseProcessor} from "../apis/AnalysesBulkActionsApi";
export class ObservableAnalysesBulkActionsApi {
    private requestFactory: AnalysesBulkActionsApiRequestFactory;
    private responseProcessor: AnalysesBulkActionsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AnalysesBulkActionsApiRequestFactory,
        responseProcessor?: AnalysesBulkActionsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AnalysesBulkActionsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AnalysesBulkActionsApiResponseProcessor();
    }

    /**
     * Updates analysis tags for multiple analyses. User must be the owner.
     * Bulk Add Analysis Tags
     * @param analysisBulkAddTagsRequest
     */
    public bulkAddAnalysisTagsWithHttpInfo(analysisBulkAddTagsRequest: AnalysisBulkAddTagsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseAnalysisBulkAddTagsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.bulkAddAnalysisTags(analysisBulkAddTagsRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.bulkAddAnalysisTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates analysis tags for multiple analyses. User must be the owner.
     * Bulk Add Analysis Tags
     * @param analysisBulkAddTagsRequest
     */
    public bulkAddAnalysisTags(analysisBulkAddTagsRequest: AnalysisBulkAddTagsRequest, _options?: ConfigurationOptions): Observable<BaseResponseAnalysisBulkAddTagsResponse> {
        return this.bulkAddAnalysisTagsWithHttpInfo(analysisBulkAddTagsRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseAnalysisBulkAddTagsResponse>) => apiResponse.data));
    }

    /**
     * Deletes multiple analyses. User must be the owner of all analyses.
     * Bulk Delete Analyses
     * @param bulkDeleteAnalysesRequest
     */
    public bulkDeleteAnalysesWithHttpInfo(bulkDeleteAnalysesRequest: BulkDeleteAnalysesRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseDict>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.bulkDeleteAnalyses(bulkDeleteAnalysesRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.bulkDeleteAnalysesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deletes multiple analyses. User must be the owner of all analyses.
     * Bulk Delete Analyses
     * @param bulkDeleteAnalysesRequest
     */
    public bulkDeleteAnalyses(bulkDeleteAnalysesRequest: BulkDeleteAnalysesRequest, _options?: ConfigurationOptions): Observable<BaseResponseDict> {
        return this.bulkDeleteAnalysesWithHttpInfo(bulkDeleteAnalysesRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseDict>) => apiResponse.data));
    }

    /**
     * Adds tags (origin RevEng) to every given analysis\' binary. The caller must own every analysis, or none are changed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Add tags to multiple analyses.
     * @param bulkAddTagsInputBody
     */
    public v3BatchAddAnalysisTagsWithHttpInfo(bulkAddTagsInputBody: BulkAddTagsInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<BulkAddTagsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3BatchAddAnalysisTags(bulkAddTagsInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3BatchAddAnalysisTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Adds tags (origin RevEng) to every given analysis\' binary. The caller must own every analysis, or none are changed.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Add tags to multiple analyses.
     * @param bulkAddTagsInputBody
     */
    public v3BatchAddAnalysisTags(bulkAddTagsInputBody: BulkAddTagsInputBody, _options?: ConfigurationOptions): Observable<BulkAddTagsOutputBody> {
        return this.v3BatchAddAnalysisTagsWithHttpInfo(bulkAddTagsInputBody, _options).pipe(map((apiResponse: HttpInfo<BulkAddTagsOutputBody>) => apiResponse.data));
    }

    /**
     * Deactivates every given analysis. The caller must own all of them, or none are deleted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete multiple analyses.
     * @param bulkDeleteAnalysesInputBody
     */
    public v3BatchDeleteAnalysesWithHttpInfo(bulkDeleteAnalysesInputBody: BulkDeleteAnalysesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3BatchDeleteAnalyses(bulkDeleteAnalysesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3BatchDeleteAnalysesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deactivates every given analysis. The caller must own all of them, or none are deleted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete multiple analyses.
     * @param bulkDeleteAnalysesInputBody
     */
    public v3BatchDeleteAnalyses(bulkDeleteAnalysesInputBody: BulkDeleteAnalysesInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3BatchDeleteAnalysesWithHttpInfo(bulkDeleteAnalysesInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

}

import { AnalysesCommentsApiRequestFactory, AnalysesCommentsApiResponseProcessor} from "../apis/AnalysesCommentsApi";
export class ObservableAnalysesCommentsApi {
    private requestFactory: AnalysesCommentsApiRequestFactory;
    private responseProcessor: AnalysesCommentsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AnalysesCommentsApiRequestFactory,
        responseProcessor?: AnalysesCommentsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AnalysesCommentsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AnalysesCommentsApiResponseProcessor();
    }

    /**
     * Creates a comment associated with a specified analysis).
     * Create a comment for this analysis
     * @param analysisId
     * @param commentBase
     */
    public createAnalysisCommentWithHttpInfo(analysisId: number, commentBase: CommentBase, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCommentResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createAnalysisComment(analysisId, commentBase, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createAnalysisCommentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Creates a comment associated with a specified analysis).
     * Create a comment for this analysis
     * @param analysisId
     * @param commentBase
     */
    public createAnalysisComment(analysisId: number, commentBase: CommentBase, _options?: ConfigurationOptions): Observable<BaseResponseCommentResponse> {
        return this.createAnalysisCommentWithHttpInfo(analysisId, commentBase, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCommentResponse>) => apiResponse.data));
    }

    /**
     * Deletes an existing comment. Users can only delete their own comments.
     * Delete a comment
     * @param commentId
     * @param analysisId
     */
    public deleteAnalysisCommentWithHttpInfo(commentId: number, analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseBool>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteAnalysisComment(commentId, analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteAnalysisCommentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deletes an existing comment. Users can only delete their own comments.
     * Delete a comment
     * @param commentId
     * @param analysisId
     */
    public deleteAnalysisComment(commentId: number, analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseBool> {
        return this.deleteAnalysisCommentWithHttpInfo(commentId, analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseBool>) => apiResponse.data));
    }

    /**
     * Retrieves all comments created for a specific analysis. Only returns comments for resources the requesting user has access to.
     * Get comments for this analysis
     * @param analysisId
     */
    public getAnalysisCommentsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseListCommentResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisComments(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisCommentsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieves all comments created for a specific analysis. Only returns comments for resources the requesting user has access to.
     * Get comments for this analysis
     * @param analysisId
     */
    public getAnalysisComments(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseListCommentResponse> {
        return this.getAnalysisCommentsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseListCommentResponse>) => apiResponse.data));
    }

    /**
     * Updates the content of an existing comment. Users can only update their own comments.
     * Update a comment
     * @param commentId
     * @param analysisId
     * @param commentUpdateRequest
     */
    public updateAnalysisCommentWithHttpInfo(commentId: number, analysisId: number, commentUpdateRequest: CommentUpdateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCommentResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateAnalysisComment(commentId, analysisId, commentUpdateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateAnalysisCommentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates the content of an existing comment. Users can only update their own comments.
     * Update a comment
     * @param commentId
     * @param analysisId
     * @param commentUpdateRequest
     */
    public updateAnalysisComment(commentId: number, analysisId: number, commentUpdateRequest: CommentUpdateRequest, _options?: ConfigurationOptions): Observable<BaseResponseCommentResponse> {
        return this.updateAnalysisCommentWithHttpInfo(commentId, analysisId, commentUpdateRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCommentResponse>) => apiResponse.data));
    }

}

import { AnalysesCoreApiRequestFactory, AnalysesCoreApiResponseProcessor} from "../apis/AnalysesCoreApi";
export class ObservableAnalysesCoreApi {
    private requestFactory: AnalysesCoreApiRequestFactory;
    private responseProcessor: AnalysesCoreApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AnalysesCoreApiRequestFactory,
        responseProcessor?: AnalysesCoreApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AnalysesCoreApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AnalysesCoreApiResponseProcessor();
    }

    /**
     * Attaches a user-provided string to an analysis at the given virtual address. The string is stored with source `USER` and complements strings discovered automatically during analysis. Requires write access to the analysis. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Add a user-provided string to an analysis.
     * @param analysisId Analysis ID
     * @param addUserStringInputBody
     */
    public addUserStringToAnalysisWithHttpInfo(analysisId: number, addUserStringInputBody: AddUserStringInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<any>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.addUserStringToAnalysis(analysisId, addUserStringInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.addUserStringToAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Attaches a user-provided string to an analysis at the given virtual address. The string is stored with source `USER` and complements strings discovered automatically during analysis. Requires write access to the analysis. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Add a user-provided string to an analysis.
     * @param analysisId Analysis ID
     * @param addUserStringInputBody
     */
    public addUserStringToAnalysis(analysisId: number, addUserStringInputBody: AddUserStringInputBody, _options?: ConfigurationOptions): Observable<any> {
        return this.addUserStringToAnalysisWithHttpInfo(analysisId, addUserStringInputBody, _options).pipe(map((apiResponse: HttpInfo<any>) => apiResponse.data));
    }

    /**
     * Begins an analysis
     * Create Analysis
     * @param analysisCreateRequest
     * @param [xRevEngApplication]
     */
    public createAnalysisWithHttpInfo(analysisCreateRequest: AnalysisCreateRequest, xRevEngApplication?: string, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseAnalysisCreateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createAnalysis(analysisCreateRequest, xRevEngApplication, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Begins an analysis
     * Create Analysis
     * @param analysisCreateRequest
     * @param [xRevEngApplication]
     */
    public createAnalysis(analysisCreateRequest: AnalysisCreateRequest, xRevEngApplication?: string, _options?: ConfigurationOptions): Observable<BaseResponseAnalysisCreateResponse> {
        return this.createAnalysisWithHttpInfo(analysisCreateRequest, xRevEngApplication, _options).pipe(map((apiResponse: HttpInfo<BaseResponseAnalysisCreateResponse>) => apiResponse.data));
    }

    /**
     * Deletes an analysis based on the provided analysis ID.
     * Delete Analysis
     * @param analysisId
     */
    public deleteAnalysisWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseDict>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteAnalysis(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deletes an analysis based on the provided analysis ID.
     * Delete Analysis
     * @param analysisId
     */
    public deleteAnalysis(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseDict> {
        return this.deleteAnalysisWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseDict>) => apiResponse.data));
    }

    /**
     * Returns basic analysis information for an analysis
     * Gets basic analysis information
     * @param analysisId
     */
    public getAnalysisBasicInfoWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseBasic>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisBasicInfo(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisBasicInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns basic analysis information for an analysis
     * Gets basic analysis information
     * @param analysisId
     */
    public getAnalysisBasicInfo(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseBasic> {
        return this.getAnalysisBasicInfoWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseBasic>) => apiResponse.data));
    }

    /**
     * Returns basic metadata for the given analysis including binary details, model, owner, and function count.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get basic analysis information
     * @param analysisId Analysis ID
     */
    public getAnalysisBasicInfo_1WithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisBasicInfoOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisBasicInfo_1(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisBasicInfo_1WithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns basic metadata for the given analysis including binary details, model, owner, and function count.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get basic analysis information
     * @param analysisId Analysis ID
     */
    public getAnalysisBasicInfo_1(analysisId: number, _options?: ConfigurationOptions): Observable<AnalysisBasicInfoOutputBody> {
        return this.getAnalysisBasicInfo_1WithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<AnalysisBasicInfoOutputBody>) => apiResponse.data));
    }

    /**
     * Returns a 64kb byte page from the binary.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get the bytes of a binary
     * @param analysisId Analysis ID
     * @param [page] 64kb page of binary data
     */
    public getAnalysisBytesWithHttpInfo(analysisId: number, page?: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisBytes(analysisId, page, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisBytesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a 64kb byte page from the binary.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get the bytes of a binary
     * @param analysisId Analysis ID
     * @param [page] 64kb page of binary data
     */
    public getAnalysisBytes(analysisId: number, page?: number, _options?: ConfigurationOptions): Observable<void> {
        return this.getAnalysisBytesWithHttpInfo(analysisId, page, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns three maps: a map of function ids to function addresses, it\'s inverse and a map of function addresses to function names.
     * Get Analysis Function Map
     * @param analysisId
     */
    public getAnalysisFunctionMapWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseAnalysisFunctionMapping>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisFunctionMap(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisFunctionMapWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns three maps: a map of function ids to function addresses, it\'s inverse and a map of function addresses to function names.
     * Get Analysis Function Map
     * @param analysisId
     */
    public getAnalysisFunctionMap(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseAnalysisFunctionMapping> {
        return this.getAnalysisFunctionMapWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseAnalysisFunctionMapping>) => apiResponse.data));
    }

    /**
     * Returns the matches blob when the matching workflow has completed. While the workflow is in progress this endpoint returns the current status with no matches; use /matches/status to poll progress.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get function-matching results for an analysis
     * @param analysisId Analysis ID
     * @param [matchId] Opaque token from a start-matching response. When supplied, returns that specific run instead of the latest.
     */
    public getAnalysisFunctionMatchesWithHttpInfo(analysisId: number, matchId?: string, _options?: ConfigurationOptions): Observable<HttpInfo<GetMatchesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisFunctionMatches(analysisId, matchId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisFunctionMatchesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the matches blob when the matching workflow has completed. While the workflow is in progress this endpoint returns the current status with no matches; use /matches/status to poll progress.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get function-matching results for an analysis
     * @param analysisId Analysis ID
     * @param [matchId] Opaque token from a start-matching response. When supplied, returns that specific run instead of the latest.
     */
    public getAnalysisFunctionMatches(analysisId: number, matchId?: string, _options?: ConfigurationOptions): Observable<GetMatchesOutputBody> {
        return this.getAnalysisFunctionMatchesWithHttpInfo(analysisId, matchId, _options).pipe(map((apiResponse: HttpInfo<GetMatchesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the matching workflow\'s current status. Does not include the matches blob — use GET /matches for that.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get function-matching status for an analysis
     * @param analysisId Analysis ID
     * @param [matchId] Opaque token from a start-matching response. When supplied, returns that specific run instead of the latest.
     */
    public getAnalysisFunctionMatchingStatusWithHttpInfo(analysisId: number, matchId?: string, _options?: ConfigurationOptions): Observable<HttpInfo<GetMatchesStatusOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisFunctionMatchingStatus(analysisId, matchId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisFunctionMatchingStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the matching workflow\'s current status. Does not include the matches blob — use GET /matches for that.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get function-matching status for an analysis
     * @param analysisId Analysis ID
     * @param [matchId] Opaque token from a start-matching response. When supplied, returns that specific run instead of the latest.
     */
    public getAnalysisFunctionMatchingStatus(analysisId: number, matchId?: string, _options?: ConfigurationOptions): Observable<GetMatchesStatusOutputBody> {
        return this.getAnalysisFunctionMatchingStatusWithHttpInfo(analysisId, matchId, _options).pipe(map((apiResponse: HttpInfo<GetMatchesStatusOutputBody>) => apiResponse.data));
    }

    /**
     * Given an analysis ID gets the current logs of an analysis
     * Gets the logs of an analysis
     * @param analysisId
     */
    public getAnalysisLogsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseLogs>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisLogs(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisLogsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Given an analysis ID gets the current logs of an analysis
     * Gets the logs of an analysis
     * @param analysisId
     */
    public getAnalysisLogs(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseLogs> {
        return this.getAnalysisLogsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseLogs>) => apiResponse.data));
    }

    /**
     * Gets the params that the analysis was run with
     * Gets analysis param information
     * @param analysisId
     */
    public getAnalysisParamsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseParams>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisParams(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisParamsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the params that the analysis was run with
     * Gets analysis param information
     * @param analysisId
     */
    public getAnalysisParams(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseParams> {
        return this.getAnalysisParamsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseParams>) => apiResponse.data));
    }

    /**
     * Given an analysis ID gets the current status of the analysis
     * Gets the status of an analysis
     * @param analysisId
     */
    public getAnalysisStatusWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseStatus>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisStatus(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Given an analysis ID gets the current status of the analysis
     * Gets the status of an analysis
     * @param analysisId
     */
    public getAnalysisStatus(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseStatus> {
        return this.getAnalysisStatusWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseStatus>) => apiResponse.data));
    }

    /**
     * Inserts a log record for an analysis. Only the analysis owner can insert logs.
     * Insert a log entry for an analysis
     * @param analysisId
     * @param insertAnalysisLogRequest
     */
    public insertAnalysisLogWithHttpInfo(analysisId: number, insertAnalysisLogRequest: InsertAnalysisLogRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.insertAnalysisLog(analysisId, insertAnalysisLogRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.insertAnalysisLogWithHttpInfo(rsp)));
            }));
    }

    /**
     * Inserts a log record for an analysis. Only the analysis owner can insert logs.
     * Insert a log entry for an analysis
     * @param analysisId
     * @param insertAnalysisLogRequest
     */
    public insertAnalysisLog(analysisId: number, insertAnalysisLogRequest: InsertAnalysisLogRequest, _options?: ConfigurationOptions): Observable<BaseResponse> {
        return this.insertAnalysisLogWithHttpInfo(analysisId, insertAnalysisLogRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponse>) => apiResponse.data));
    }

    /**
     * Gets the most recent analyses provided a scope, this is then paginated, if pages and limit doesnt fit, it increases the limit
     * Gets the most recent analyses
     * @param [searchTerm]
     * @param [workspace] The workspace to be viewed
     * @param [status] The status of the analysis
     * @param [modelName] Show analysis belonging to the model
     * @param [dynamicExecutionStatus] Show analysis that have a dynamic execution with the given status
     * @param [usernames] Show analysis belonging to the user
     * @param [sha256Hash]
     * @param [limit]
     * @param [offset]
     * @param [orderBy]
     * @param [order]
     */
    public listAnalysesWithHttpInfo(searchTerm?: string, workspace?: Array<Workspace>, status?: Array<StatusInput>, modelName?: Array<ModelName>, dynamicExecutionStatus?: DynamicExecutionStatus, usernames?: Array<string>, sha256Hash?: string, limit?: number, offset?: number, orderBy?: AppApiRestV2AnalysesEnumsOrderBy, order?: Order, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseRecent>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listAnalyses(searchTerm, workspace, status, modelName, dynamicExecutionStatus, usernames, sha256Hash, limit, offset, orderBy, order, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listAnalysesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the most recent analyses provided a scope, this is then paginated, if pages and limit doesnt fit, it increases the limit
     * Gets the most recent analyses
     * @param [searchTerm]
     * @param [workspace] The workspace to be viewed
     * @param [status] The status of the analysis
     * @param [modelName] Show analysis belonging to the model
     * @param [dynamicExecutionStatus] Show analysis that have a dynamic execution with the given status
     * @param [usernames] Show analysis belonging to the user
     * @param [sha256Hash]
     * @param [limit]
     * @param [offset]
     * @param [orderBy]
     * @param [order]
     */
    public listAnalyses(searchTerm?: string, workspace?: Array<Workspace>, status?: Array<StatusInput>, modelName?: Array<ModelName>, dynamicExecutionStatus?: DynamicExecutionStatus, usernames?: Array<string>, sha256Hash?: string, limit?: number, offset?: number, orderBy?: AppApiRestV2AnalysesEnumsOrderBy, order?: Order, _options?: ConfigurationOptions): Observable<BaseResponseRecent> {
        return this.listAnalysesWithHttpInfo(searchTerm, workspace, status, modelName, dynamicExecutionStatus, usernames, sha256Hash, limit, offset, orderBy, order, _options).pipe(map((apiResponse: HttpInfo<BaseResponseRecent>) => apiResponse.data));
    }

    /**
     * Given an binary ID gets the ID of an analysis
     * Gets the analysis ID from binary ID
     * @param binaryId
     */
    public lookupBinaryIdWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<any>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.lookupBinaryId(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.lookupBinaryIdWithHttpInfo(rsp)));
            }));
    }

    /**
     * Given an binary ID gets the ID of an analysis
     * Gets the analysis ID from binary ID
     * @param binaryId
     */
    public lookupBinaryId(binaryId: number, _options?: ConfigurationOptions): Observable<any> {
        return this.lookupBinaryIdWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<any>) => apiResponse.data));
    }

    /**
     * Dispatches the function-matching workflow against every function in the analysis. Returns immediately. Poll the status endpoint for progress; fetch results from the matches endpoint when status=COMPLETED. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Start function matching for an analysis
     * @param analysisId Analysis ID
     * @param startMatchingForAnalysisInputBody
     */
    public startAnalysisFunctionMatchingWithHttpInfo(analysisId: number, startMatchingForAnalysisInputBody: StartMatchingForAnalysisInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<StartMatchingOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.startAnalysisFunctionMatching(analysisId, startMatchingForAnalysisInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.startAnalysisFunctionMatchingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Dispatches the function-matching workflow against every function in the analysis. Returns immediately. Poll the status endpoint for progress; fetch results from the matches endpoint when status=COMPLETED. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Start function matching for an analysis
     * @param analysisId Analysis ID
     * @param startMatchingForAnalysisInputBody
     */
    public startAnalysisFunctionMatching(analysisId: number, startMatchingForAnalysisInputBody: StartMatchingForAnalysisInputBody, _options?: ConfigurationOptions): Observable<StartMatchingOutputBody> {
        return this.startAnalysisFunctionMatchingWithHttpInfo(analysisId, startMatchingForAnalysisInputBody, _options).pipe(map((apiResponse: HttpInfo<StartMatchingOutputBody>) => apiResponse.data));
    }

    /**
     * Updates analysis attributes (binary_name, analysis_scope). User must be the owner.
     * Update Analysis
     * @param analysisId
     * @param analysisUpdateRequest
     */
    public updateAnalysisWithHttpInfo(analysisId: number, analysisUpdateRequest: AnalysisUpdateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseAnalysisDetailResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateAnalysis(analysisId, analysisUpdateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates analysis attributes (binary_name, analysis_scope). User must be the owner.
     * Update Analysis
     * @param analysisId
     * @param analysisUpdateRequest
     */
    public updateAnalysis(analysisId: number, analysisUpdateRequest: AnalysisUpdateRequest, _options?: ConfigurationOptions): Observable<BaseResponseAnalysisDetailResponse> {
        return this.updateAnalysisWithHttpInfo(analysisId, analysisUpdateRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseAnalysisDetailResponse>) => apiResponse.data));
    }

    /**
     * Updates analysis tags. User must be the owner.
     * Update Analysis Tags
     * @param analysisId
     * @param analysisUpdateTagsRequest
     */
    public updateAnalysisTagsWithHttpInfo(analysisId: number, analysisUpdateTagsRequest: AnalysisUpdateTagsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseAnalysisUpdateTagsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateAnalysisTags(analysisId, analysisUpdateTagsRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateAnalysisTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates analysis tags. User must be the owner.
     * Update Analysis Tags
     * @param analysisId
     * @param analysisUpdateTagsRequest
     */
    public updateAnalysisTags(analysisId: number, analysisUpdateTagsRequest: AnalysisUpdateTagsRequest, _options?: ConfigurationOptions): Observable<BaseResponseAnalysisUpdateTagsResponse> {
        return this.updateAnalysisTagsWithHttpInfo(analysisId, analysisUpdateTagsRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseAnalysisUpdateTagsResponse>) => apiResponse.data));
    }

    /**
     * Upload File
     * @param uploadFileType
     * @param file
     * @param [packedPassword]
     * @param [forceOverwrite]
     */
    public uploadFileWithHttpInfo(uploadFileType: UploadFileType, file: HttpFile, packedPassword?: string, forceOverwrite?: boolean, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseUploadResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.uploadFile(uploadFileType, file, packedPassword, forceOverwrite, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.uploadFileWithHttpInfo(rsp)));
            }));
    }

    /**
     * Upload File
     * @param uploadFileType
     * @param file
     * @param [packedPassword]
     * @param [forceOverwrite]
     */
    public uploadFile(uploadFileType: UploadFileType, file: HttpFile, packedPassword?: string, forceOverwrite?: boolean, _options?: ConfigurationOptions): Observable<BaseResponseUploadResponse> {
        return this.uploadFileWithHttpInfo(uploadFileType, file, packedPassword, forceOverwrite, _options).pipe(map((apiResponse: HttpInfo<BaseResponseUploadResponse>) => apiResponse.data));
    }

    /**
     * Queues a new Analysis for an uploaded Binary and returns the created Operation.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large
     * Create an analysis
     * @param createRequest
     * @param [xRevEngApplication] Identifies the calling RevEng application. Recorded on the Analysis log.
     */
    public v3CreateAnalysisWithHttpInfo(createRequest: CreateRequest, xRevEngApplication?: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationCreateMetadataCreateResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CreateAnalysis(createRequest, xRevEngApplication, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CreateAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Queues a new Analysis for an uploaded Binary and returns the created Operation.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large
     * Create an analysis
     * @param createRequest
     * @param [xRevEngApplication] Identifies the calling RevEng application. Recorded on the Analysis log.
     */
    public v3CreateAnalysis(createRequest: CreateRequest, xRevEngApplication?: string, _options?: ConfigurationOptions): Observable<OperationCreateMetadataCreateResult> {
        return this.v3CreateAnalysisWithHttpInfo(createRequest, xRevEngApplication, _options).pipe(map((apiResponse: HttpInfo<OperationCreateMetadataCreateResult>) => apiResponse.data));
    }

    /**
     * Starts a new sandbox run of the analysis\'s binary, alongside any runs already in progress, and returns the run\'s operation to poll for its outcome.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Start a dynamic execution run.
     * @param analysisId Analysis ID
     * @param [runDynamicExecutionInputBody]
     */
    public v3CreateDynamicExecutionRunWithHttpInfo(analysisId: number, runDynamicExecutionInputBody?: RunDynamicExecutionInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<OperationDynamicExecutionMetadataDynamicExecutionResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CreateDynamicExecutionRun(analysisId, runDynamicExecutionInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CreateDynamicExecutionRunWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts a new sandbox run of the analysis\'s binary, alongside any runs already in progress, and returns the run\'s operation to poll for its outcome.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Start a dynamic execution run.
     * @param analysisId Analysis ID
     * @param [runDynamicExecutionInputBody]
     */
    public v3CreateDynamicExecutionRun(analysisId: number, runDynamicExecutionInputBody?: RunDynamicExecutionInputBody, _options?: ConfigurationOptions): Observable<OperationDynamicExecutionMetadataDynamicExecutionResult> {
        return this.v3CreateDynamicExecutionRunWithHttpInfo(analysisId, runDynamicExecutionInputBody, _options).pipe(map((apiResponse: HttpInfo<OperationDynamicExecutionMetadataDynamicExecutionResult>) => apiResponse.data));
    }

    /**
     * Deactivates the analysis. Only the owner may call it.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete an analysis.
     * @param analysisId Analysis ID
     */
    public v3DeleteAnalysisWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DeleteAnalysis(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DeleteAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deactivates the analysis. Only the owner may call it.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete an analysis.
     * @param analysisId Analysis ID
     */
    public v3DeleteAnalysis(analysisId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DeleteAnalysisWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Streams the exported binary. Returns 404 if the task is not complete or its result has expired -- export again in either case.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Download a binary export
     * @param analysisId Analysis ID
     * @param taskId Task ID returned by queueing the export
     */
    public v3DownloadBinaryExportWithHttpInfo(analysisId: number, taskId: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DownloadBinaryExport(analysisId, taskId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DownloadBinaryExportWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams the exported binary. Returns 404 if the task is not complete or its result has expired -- export again in either case.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Download a binary export
     * @param analysisId Analysis ID
     * @param taskId Task ID returned by queueing the export
     */
    public v3DownloadBinaryExport(analysisId: number, taskId: string, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DownloadBinaryExportWithHttpInfo(analysisId, taskId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns the analysis\' resource-level detail: binary attributes, ownership, and the configuration it was submitted with.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an analysis.
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisDetailOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysis(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the analysis\' resource-level detail: binary attributes, ownership, and the configuration it was submitted with.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an analysis.
     * @param analysisId Analysis ID
     */
    public v3GetAnalysis(analysisId: number, _options?: ConfigurationOptions): Observable<AnalysisDetailOutputBody> {
        return this.v3GetAnalysisWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<AnalysisDetailOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the status of the auto-unstrip task for the binary backing the analysis. One of `UNINITIALISED`, `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the auto-unstrip status for an analysis.
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisAutoUnstripStatusWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<AutoUnstripStatusOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisAutoUnstripStatus(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisAutoUnstripStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the status of the auto-unstrip task for the binary backing the analysis. One of `UNINITIALISED`, `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the auto-unstrip status for an analysis.
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisAutoUnstripStatus(analysisId: number, _options?: ConfigurationOptions): Observable<AutoUnstripStatusOutputBody> {
        return this.v3GetAnalysisAutoUnstripStatusWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<AutoUnstripStatusOutputBody>) => apiResponse.data));
    }

    /**
     * Returns how many functions the analysis has and how many carry an embedding, with the percentage complete. Embeddings are counted from the unified store, so an analysis whose model predates the current multi-arch one reports zero.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get function embedding progress for an analysis.
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisFunctionsProgressWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionsProgressOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisFunctionsProgress(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisFunctionsProgressWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns how many functions the analysis has and how many carry an embedding, with the percentage complete. Embeddings are counted from the unified store, so an analysis whose model predates the current multi-arch one reports zero.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get function embedding progress for an analysis.
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisFunctionsProgress(analysisId: number, _options?: ConfigurationOptions): Observable<FunctionsProgressOutputBody> {
        return this.v3GetAnalysisFunctionsProgressWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<FunctionsProgressOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the global variable at the given virtual address, or 404 when the analysis has no row for that address.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get one global variable.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address of the global variable.
     */
    public v3GetAnalysisGlobalWithHttpInfo(analysisId: number, vaddr: number, _options?: ConfigurationOptions): Observable<HttpInfo<GlobalVariable>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisGlobal(analysisId, vaddr, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisGlobalWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the global variable at the given virtual address, or 404 when the analysis has no row for that address.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get one global variable.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address of the global variable.
     */
    public v3GetAnalysisGlobal(analysisId: number, vaddr: number, _options?: ConfigurationOptions): Observable<GlobalVariable> {
        return this.v3GetAnalysisGlobalWithHttpInfo(analysisId, vaddr, _options).pipe(map((apiResponse: HttpInfo<GlobalVariable>) => apiResponse.data));
    }

    /**
     * Returns every version of the global, newest first, each with when and by whom it was written. The first element is the current value; a global nobody has edited returns that one element only.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List a global variable\'s versions.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address of the global variable.
     */
    public v3GetAnalysisGlobalHistoryWithHttpInfo(analysisId: number, vaddr: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetGlobalHistoryOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisGlobalHistory(analysisId, vaddr, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisGlobalHistoryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns every version of the global, newest first, each with when and by whom it was written. The first element is the current value; a global nobody has edited returns that one element only.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List a global variable\'s versions.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address of the global variable.
     */
    public v3GetAnalysisGlobalHistory(analysisId: number, vaddr: number, _options?: ConfigurationOptions): Observable<GetGlobalHistoryOutputBody> {
        return this.v3GetAnalysisGlobalHistoryWithHttpInfo(analysisId, vaddr, _options).pipe(map((apiResponse: HttpInfo<GetGlobalHistoryOutputBody>) => apiResponse.data));
    }

    /**
     * Returns every log line recorded for the Analysis, oldest first, merged from every source that has written one.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the Analysis log
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisLogsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetAnalysisLogsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisLogs(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisLogsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns every log line recorded for the Analysis, oldest first, merged from every source that has written one.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the Analysis log
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisLogs(analysisId: number, _options?: ConfigurationOptions): Observable<GetAnalysisLogsOutputBody> {
        return this.v3GetAnalysisLogsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<GetAnalysisLogsOutputBody>) => apiResponse.data));
    }

    /**
     * Polls the status of an Analysis-creation operation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an Analysis-creation operation
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisOperationWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationCreateMetadataCreateResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisOperation(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Polls the status of an Analysis-creation operation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an Analysis-creation operation
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisOperation(analysisId: number, _options?: ConfigurationOptions): Observable<OperationCreateMetadataCreateResult> {
        return this.v3GetAnalysisOperationWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationCreateMetadataCreateResult>) => apiResponse.data));
    }

    /**
     * Returns the strings discovered in an analysis, combining function-level and analysis-level strings. Supports value/function-name search, sorting and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List strings for an analysis.
     * @param analysisId Analysis ID
     * @param [page] Page number (1-indexed).
     * @param [pageSize] Number of results per page.
     * @param [search] Filter by string value (case-insensitive substring match).
     * @param [searchOperator] How the search term matches string values.
     * @param [functionSearch] Filter by function name (case-insensitive substring match).
     * @param [orderBy] Field to order results by.
     * @param [sortOrder] Sort direction.
     */
    public v3GetAnalysisStringsWithHttpInfo(analysisId: number, page?: number, pageSize?: number, search?: string, searchOperator?: 'CONTAINS' | 'STARTS_WITH', functionSearch?: string, orderBy?: 'value' | 'length', sortOrder?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<HttpInfo<ListAnalysisStringsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisStrings(analysisId, page, pageSize, search, searchOperator, functionSearch, orderBy, sortOrder, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisStringsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the strings discovered in an analysis, combining function-level and analysis-level strings. Supports value/function-name search, sorting and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List strings for an analysis.
     * @param analysisId Analysis ID
     * @param [page] Page number (1-indexed).
     * @param [pageSize] Number of results per page.
     * @param [search] Filter by string value (case-insensitive substring match).
     * @param [searchOperator] How the search term matches string values.
     * @param [functionSearch] Filter by function name (case-insensitive substring match).
     * @param [orderBy] Field to order results by.
     * @param [sortOrder] Sort direction.
     */
    public v3GetAnalysisStrings(analysisId: number, page?: number, pageSize?: number, search?: string, searchOperator?: 'CONTAINS' | 'STARTS_WITH', functionSearch?: string, orderBy?: 'value' | 'length', sortOrder?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<ListAnalysisStringsOutputBody> {
        return this.v3GetAnalysisStringsWithHttpInfo(analysisId, page, pageSize, search, searchOperator, functionSearch, orderBy, sortOrder, _options).pipe(map((apiResponse: HttpInfo<ListAnalysisStringsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the status of the string-extraction task for the binary backing the analysis. One of UNINITIALISED, PENDING, RUNNING, COMPLETED, FAILED.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get the string-extraction status for an analysis.
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisStringsStatusWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetAnalysisStringsStatusOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisStringsStatus(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisStringsStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the status of the string-extraction task for the binary backing the analysis. One of UNINITIALISED, PENDING, RUNNING, COMPLETED, FAILED.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get the string-extraction status for an analysis.
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisStringsStatus(analysisId: number, _options?: ConfigurationOptions): Observable<GetAnalysisStringsStatusOutputBody> {
        return this.v3GetAnalysisStringsStatusWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<GetAnalysisStringsStatusOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the current state of the export started for this task ID. `done` is the only readiness signal: while false, poll again; once true, exactly one of `response` or `error` is set. A task ID the platform no longer recognises -- whether it never existed or its history has expired -- resolves to a failed operation, since either way the caller must export again.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a binary export operation
     * @param taskId Task ID returned by queueing the export
     */
    public v3GetBinaryExportOperationWithHttpInfo(taskId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationBinaryExportMetadataBinaryExportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetBinaryExportOperation(taskId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetBinaryExportOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the export started for this task ID. `done` is the only readiness signal: while false, poll again; once true, exactly one of `response` or `error` is set. A task ID the platform no longer recognises -- whether it never existed or its history has expired -- resolves to a failed operation, since either way the caller must export again.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a binary export operation
     * @param taskId Task ID returned by queueing the export
     */
    public v3GetBinaryExportOperation(taskId: string, _options?: ConfigurationOptions): Observable<OperationBinaryExportMetadataBinaryExportResult> {
        return this.v3GetBinaryExportOperationWithHttpInfo(taskId, _options).pipe(map((apiResponse: HttpInfo<OperationBinaryExportMetadataBinaryExportResult>) => apiResponse.data));
    }

    /**
     * Returns the current state of a dynamic execution run. Returns 404 for an unknown run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a dynamic execution operation.
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionOperationWithHttpInfo(runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationDynamicExecutionMetadataDynamicExecutionResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionOperation(runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of a dynamic execution run. Returns 404 for an unknown run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a dynamic execution operation.
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionOperation(runId: string, _options?: ConfigurationOptions): Observable<OperationDynamicExecutionMetadataDynamicExecutionResult> {
        return this.v3GetDynamicExecutionOperationWithHttpInfo(runId, _options).pipe(map((apiResponse: HttpInfo<OperationDynamicExecutionMetadataDynamicExecutionResult>) => apiResponse.data));
    }

    /**
     * Returns the run\'s status and the parameters it was started with. An archive password is never returned, only whether one was given.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a dynamic execution run.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunWithHttpInfo(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<DynamicExecutionRun>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRun(analysisId, runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the run\'s status and the parameters it was started with. An archive password is never returned, only whether one was given.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a dynamic execution run.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRun(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<DynamicExecutionRun> {
        return this.v3GetDynamicExecutionRunWithHttpInfo(analysisId, runId, _options).pipe(map((apiResponse: HttpInfo<DynamicExecutionRun>) => apiResponse.data));
    }

    /**
     * Streams a file extracted during execution (filesystem, memory, or network), addressed by the SHA-256 referenced by `artifacts[].sha256` in the run\'s report. The response is a password-protected zip (password: `infected`).  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s artifact.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     * @param sha256 SHA-256 hex digest of the artifact
     * @param [filename] Optional name for the downloaded file (inside the zip and as the download filename). Defaults to the SHA-256 when omitted.
     */
    public v3GetDynamicExecutionRunArtifactWithHttpInfo(analysisId: number, runId: string, sha256: string, filename?: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRunArtifact(analysisId, runId, sha256, filename, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunArtifactWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams a file extracted during execution (filesystem, memory, or network), addressed by the SHA-256 referenced by `artifacts[].sha256` in the run\'s report. The response is a password-protected zip (password: `infected`).  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s artifact.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     * @param sha256 SHA-256 hex digest of the artifact
     * @param [filename] Optional name for the downloaded file (inside the zip and as the download filename). Defaults to the SHA-256 when omitted.
     */
    public v3GetDynamicExecutionRunArtifact(analysisId: number, runId: string, sha256: string, filename?: string, _options?: ConfigurationOptions): Observable<void> {
        return this.v3GetDynamicExecutionRunArtifactWithHttpInfo(analysisId, runId, sha256, filename, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Streams a ZIP archive of the sandbox logs collected during the run. Requires the run to be COMPLETED. Returns 404 if no logs were captured.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s execution logs archive.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunLogsDownloadWithHttpInfo(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRunLogsDownload(analysisId, runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunLogsDownloadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams a ZIP archive of the sandbox logs collected during the run. Requires the run to be COMPLETED. Returns 404 if no logs were captured.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s execution logs archive.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunLogsDownload(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<void> {
        return this.v3GetDynamicExecutionRunLogsDownloadWithHttpInfo(analysisId, runId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Streams the memory dump for a SHA-256 referenced by `memdumps[].dumps[].sha256` in the run\'s report. The response is a password-protected zip (password: `infected`).  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s memory dump.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     * @param sha256 SHA-256 hex digest of the artifact
     * @param [filename] Optional name for the downloaded file (inside the zip and as the download filename). Defaults to the SHA-256 when omitted.
     */
    public v3GetDynamicExecutionRunMemdumpWithHttpInfo(analysisId: number, runId: string, sha256: string, filename?: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRunMemdump(analysisId, runId, sha256, filename, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunMemdumpWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams the memory dump for a SHA-256 referenced by `memdumps[].dumps[].sha256` in the run\'s report. The response is a password-protected zip (password: `infected`).  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s memory dump.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     * @param sha256 SHA-256 hex digest of the artifact
     * @param [filename] Optional name for the downloaded file (inside the zip and as the download filename). Defaults to the SHA-256 when omitted.
     */
    public v3GetDynamicExecutionRunMemdump(analysisId: number, runId: string, sha256: string, filename?: string, _options?: ConfigurationOptions): Observable<void> {
        return this.v3GetDynamicExecutionRunMemdumpWithHttpInfo(analysisId, runId, sha256, filename, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Streams the pcap of the analysis VM\'s traffic during the run. Returns 404 if no pcap was captured.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s network capture.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunPcapWithHttpInfo(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRunPcap(analysisId, runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunPcapWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams the pcap of the analysis VM\'s traffic during the run. Returns 404 if no pcap was captured.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s network capture.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunPcap(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<void> {
        return this.v3GetDynamicExecutionRunPcapWithHttpInfo(analysisId, runId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns the run\'s dynamic execution report JSON. Requires the run to be COMPLETED.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Get a run\'s dynamic execution report.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunReportWithHttpInfo(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisReport>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRunReport(analysisId, runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunReportWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the run\'s dynamic execution report JSON. Requires the run to be COMPLETED.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Get a run\'s dynamic execution report.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunReport(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<AnalysisReport> {
        return this.v3GetDynamicExecutionRunReportWithHttpInfo(analysisId, runId, _options).pipe(map((apiResponse: HttpInfo<AnalysisReport>) => apiResponse.data));
    }

    /**
     * Streams one screenshot, 1-indexed as listed by the run\'s screenshots endpoint. Requires the run to be COMPLETED.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s screenshot.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     * @param index Index of the screenshot, as listed by the screenshots endpoint
     */
    public v3GetDynamicExecutionRunScreenshotWithHttpInfo(analysisId: number, runId: string, index: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRunScreenshot(analysisId, runId, index, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunScreenshotWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams one screenshot, 1-indexed as listed by the run\'s screenshots endpoint. Requires the run to be COMPLETED.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s screenshot.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     * @param index Index of the screenshot, as listed by the screenshots endpoint
     */
    public v3GetDynamicExecutionRunScreenshot(analysisId: number, runId: string, index: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3GetDynamicExecutionRunScreenshotWithHttpInfo(analysisId, runId, index, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns the LLM-generated Markdown summary of the run. Requires the run to be COMPLETED. Returns 404 if no summary has been generated.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Get a run\'s dynamic execution summary.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunSummaryWithHttpInfo(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<DynamicExecutionSummary>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRunSummary(analysisId, runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunSummaryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the LLM-generated Markdown summary of the run. Requires the run to be COMPLETED. Returns 404 if no summary has been generated.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Get a run\'s dynamic execution summary.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunSummary(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<DynamicExecutionSummary> {
        return this.v3GetDynamicExecutionRunSummaryWithHttpInfo(analysisId, runId, _options).pipe(map((apiResponse: HttpInfo<DynamicExecutionSummary>) => apiResponse.data));
    }

    /**
     * Returns the Wireshark-format TLS session key log for decrypting HTTPS traffic in the run\'s pcap. Returns 404 if no keys were captured.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s Wireshark TLS session keys.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunWiresharkKeysWithHttpInfo(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionRunWiresharkKeys(analysisId, runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionRunWiresharkKeysWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the Wireshark-format TLS session key log for decrypting HTTPS traffic in the run\'s pcap. Returns 404 if no keys were captured.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Download a run\'s Wireshark TLS session keys.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionRunWiresharkKeys(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<void> {
        return this.v3GetDynamicExecutionRunWiresharkKeysWithHttpInfo(analysisId, runId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns the state of a run\'s most recent summary attempt, whether made by the run itself or by a regenerate. Returns 404 for an unknown run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a dynamic execution summary operation.
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionSummaryOperationWithHttpInfo(runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationDynamicExecutionSummaryMetadataDynamicExecutionSummaryResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetDynamicExecutionSummaryOperation(runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetDynamicExecutionSummaryOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the state of a run\'s most recent summary attempt, whether made by the run itself or by a regenerate. Returns 404 for an unknown run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get a dynamic execution summary operation.
     * @param runId Dynamic execution run ID
     */
    public v3GetDynamicExecutionSummaryOperation(runId: string, _options?: ConfigurationOptions): Observable<OperationDynamicExecutionSummaryMetadataDynamicExecutionSummaryResult> {
        return this.v3GetDynamicExecutionSummaryOperationWithHttpInfo(runId, _options).pipe(map((apiResponse: HttpInfo<OperationDynamicExecutionSummaryMetadataDynamicExecutionSummaryResult>) => apiResponse.data));
    }

    /**
     * Grants a user or a team access to the analysis. Sharing with a principal that already has a rule replaces its permission. The user or team must be one the caller can find through `GET /v3/principals`. The analysis owner cannot be the target of a rule. Requires edit access to the analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Share an analysis with a user or team
     * @param analysisId Analysis ID
     * @param grantAccessInputBody
     */
    public v3GrantAnalysisAccessWithHttpInfo(analysisId: number, grantAccessInputBody: GrantAccessInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GrantAnalysisAccess(analysisId, grantAccessInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GrantAnalysisAccessWithHttpInfo(rsp)));
            }));
    }

    /**
     * Grants a user or a team access to the analysis. Sharing with a principal that already has a rule replaces its permission. The user or team must be one the caller can find through `GET /v3/principals`. The analysis owner cannot be the target of a rule. Requires edit access to the analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Share an analysis with a user or team
     * @param analysisId Analysis ID
     * @param grantAccessInputBody
     */
    public v3GrantAnalysisAccess(analysisId: number, grantAccessInputBody: GrantAccessInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3GrantAnalysisAccessWithHttpInfo(analysisId, grantAccessInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns a page of analyses visible to the caller, filtered and ordered by the query parameters.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * List analyses
     * @param [searchTerm]
     * @param [analysisScope] Leave empty to search your own, your team\&#39;s, all public analyses and those shared with you. SHARED_WITH_ME restricts to analyses another user or team gave you access to
     * @param [status]
     * @param [modelName]
     * @param [usernames]
     * @param [sha256Hash]
     * @param [binaryId] Restrict to analyses of this binary. A binary can carry more than one analysis; they are returned newest first under the default sort
     * @param [platform] Restrict to binaries running on one of these operating-system platforms. Matches the uploader\&#39;s override when they set one, the detected platform otherwise; a binary with neither is never matched. Leave empty for no filter
     * @param [architecture] Restrict to binaries built for one of these instruction-set architectures. Resolved the same way as platform. Leave empty for no filter
     * @param [pageSize]
     * @param [nextPageToken] Forward-pagination cursor from a prior response. When set, order_by/order are taken from the token (the sort cannot change mid-pagination).
     * @param [orderBy]
     * @param [order]
     */
    public v3ListAnalysesWithHttpInfo(searchTerm?: string, analysisScope?: Array<'PRIVATE' | 'PUBLIC' | 'TEAM' | 'SHARED_WITH_ME'>, status?: Array<'Uploaded' | 'Queued' | 'Complete' | 'Error' | 'Processing'>, modelName?: Array<string>, usernames?: Array<string>, sha256Hash?: string, binaryId?: number, platform?: Array<'windows' | 'linux' | 'android'>, architecture?: Array<'x86_64' | 'x86_32' | 'arm_64'>, pageSize?: number, nextPageToken?: string, orderBy?: 'created' | 'binary_name' | 'binary_size', order?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<HttpInfo<ListAnalysesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListAnalyses(searchTerm, analysisScope, status, modelName, usernames, sha256Hash, binaryId, platform, architecture, pageSize, nextPageToken, orderBy, order, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListAnalysesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a page of analyses visible to the caller, filtered and ordered by the query parameters.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * List analyses
     * @param [searchTerm]
     * @param [analysisScope] Leave empty to search your own, your team\&#39;s, all public analyses and those shared with you. SHARED_WITH_ME restricts to analyses another user or team gave you access to
     * @param [status]
     * @param [modelName]
     * @param [usernames]
     * @param [sha256Hash]
     * @param [binaryId] Restrict to analyses of this binary. A binary can carry more than one analysis; they are returned newest first under the default sort
     * @param [platform] Restrict to binaries running on one of these operating-system platforms. Matches the uploader\&#39;s override when they set one, the detected platform otherwise; a binary with neither is never matched. Leave empty for no filter
     * @param [architecture] Restrict to binaries built for one of these instruction-set architectures. Resolved the same way as platform. Leave empty for no filter
     * @param [pageSize]
     * @param [nextPageToken] Forward-pagination cursor from a prior response. When set, order_by/order are taken from the token (the sort cannot change mid-pagination).
     * @param [orderBy]
     * @param [order]
     */
    public v3ListAnalyses(searchTerm?: string, analysisScope?: Array<'PRIVATE' | 'PUBLIC' | 'TEAM' | 'SHARED_WITH_ME'>, status?: Array<'Uploaded' | 'Queued' | 'Complete' | 'Error' | 'Processing'>, modelName?: Array<string>, usernames?: Array<string>, sha256Hash?: string, binaryId?: number, platform?: Array<'windows' | 'linux' | 'android'>, architecture?: Array<'x86_64' | 'x86_32' | 'arm_64'>, pageSize?: number, nextPageToken?: string, orderBy?: 'created' | 'binary_name' | 'binary_size', order?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<ListAnalysesOutputBody> {
        return this.v3ListAnalysesWithHttpInfo(searchTerm, analysisScope, status, modelName, usernames, sha256Hash, binaryId, platform, architecture, pageSize, nextPageToken, orderBy, order, _options).pipe(map((apiResponse: HttpInfo<ListAnalysesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the users and teams the analysis has been shared with and the permission each one holds. Requires read access to the analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List who an analysis is shared with
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisAccessRulesWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListAccessRulesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListAnalysisAccessRules(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListAnalysisAccessRulesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the users and teams the analysis has been shared with and the permission each one holds. Requires read access to the analysis.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List who an analysis is shared with
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisAccessRules(analysisId: number, _options?: ConfigurationOptions): Observable<ListAccessRulesOutputBody> {
        return this.v3ListAnalysisAccessRulesWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<ListAccessRulesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the analysis\'s global variables as first-class rows, with the recovered name, data type, decoded initial value and the provenance of each. Supports name search, filtering by data type, value kind, named-ness and whether any function references the global, plus sorting and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * List the global variables in an analysis.
     * @param analysisId Analysis ID
     * @param [page] Page number (1-indexed).
     * @param [pageSize] Number of results per page.
     * @param [search] Filter by name (case-insensitive substring match).
     * @param [named] Keep only globals that have a name (true) or only those that don\&#39;t (false). Omit for both.
     * @param [dataTypeId] Keep only globals carrying this analysis data type.
     * @param [valueKind] Keep only globals whose decoded value is of these kinds.
     * @param [referenced] Keep only globals referenced by at least one function (true) or only unreferenced ones (false). Omit for both.
     * @param [orderBy] Field to order results by.
     * @param [sortOrder] Sort direction.
     */
    public v3ListAnalysisGlobalsWithHttpInfo(analysisId: number, page?: number, pageSize?: number, search?: string, named?: 'true' | 'false', dataTypeId?: number, valueKind?: Array<'BSS' | 'STRING' | 'SHORT_STRING' | 'FLOAT' | 'POINTER' | 'DYNAMIC_INIT' | 'HEX' | 'INT' | 'BOOL'>, referenced?: 'true' | 'false', orderBy?: 'vaddr' | 'name' | 'size' | 'ref_count', sortOrder?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<HttpInfo<ListAnalysisGlobalsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListAnalysisGlobals(analysisId, page, pageSize, search, named, dataTypeId, valueKind, referenced, orderBy, sortOrder, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListAnalysisGlobalsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the analysis\'s global variables as first-class rows, with the recovered name, data type, decoded initial value and the provenance of each. Supports name search, filtering by data type, value kind, named-ness and whether any function references the global, plus sorting and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * List the global variables in an analysis.
     * @param analysisId Analysis ID
     * @param [page] Page number (1-indexed).
     * @param [pageSize] Number of results per page.
     * @param [search] Filter by name (case-insensitive substring match).
     * @param [named] Keep only globals that have a name (true) or only those that don\&#39;t (false). Omit for both.
     * @param [dataTypeId] Keep only globals carrying this analysis data type.
     * @param [valueKind] Keep only globals whose decoded value is of these kinds.
     * @param [referenced] Keep only globals referenced by at least one function (true) or only unreferenced ones (false). Omit for both.
     * @param [orderBy] Field to order results by.
     * @param [sortOrder] Sort direction.
     */
    public v3ListAnalysisGlobals(analysisId: number, page?: number, pageSize?: number, search?: string, named?: 'true' | 'false', dataTypeId?: number, valueKind?: Array<'BSS' | 'STRING' | 'SHORT_STRING' | 'FLOAT' | 'POINTER' | 'DYNAMIC_INIT' | 'HEX' | 'INT' | 'BOOL'>, referenced?: 'true' | 'false', orderBy?: 'vaddr' | 'name' | 'size' | 'ref_count', sortOrder?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<ListAnalysisGlobalsOutputBody> {
        return this.v3ListAnalysisGlobalsWithHttpInfo(analysisId, page, pageSize, search, named, dataTypeId, valueKind, referenced, orderBy, sortOrder, _options).pipe(map((apiResponse: HttpInfo<ListAnalysisGlobalsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the analysis\' `static-analysis` operation, followed by the latest run of each other operation started on its binary (the binary agents and the script-agent scans), then one `dynamic-execution` operation per sandbox run of the analysis, newest first. The `static-analysis` operation is always included, even when no other operations have run. Each entry\'s `name` is the operation\'s resource name, polled at `/v3/{name}`. Other operations that have never run are omitted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the operations run on an analysis.
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisOperationsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisOperationsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListAnalysisOperations(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListAnalysisOperationsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the analysis\' `static-analysis` operation, followed by the latest run of each other operation started on its binary (the binary agents and the script-agent scans), then one `dynamic-execution` operation per sandbox run of the analysis, newest first. The `static-analysis` operation is always included, even when no other operations have run. Each entry\'s `name` is the operation\'s resource name, polled at `/v3/{name}`. Other operations that have never run are omitted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the operations run on an analysis.
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisOperations(analysisId: number, _options?: ConfigurationOptions): Observable<AnalysisOperationsOutputBody> {
        return this.v3ListAnalysisOperationsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<AnalysisOperationsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the screenshots captured from the analysis VM during the run, in capture order. Requires the run to be COMPLETED. Returns an empty list when the run captured none.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * List a run\'s screenshots.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3ListDynamicExecutionRunScreenshotsWithHttpInfo(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<ScreenshotsIndex>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListDynamicExecutionRunScreenshots(analysisId, runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListDynamicExecutionRunScreenshotsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the screenshots captured from the analysis VM during the run, in capture order. Requires the run to be COMPLETED. Returns an empty list when the run captured none.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * List a run\'s screenshots.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3ListDynamicExecutionRunScreenshots(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<ScreenshotsIndex> {
        return this.v3ListDynamicExecutionRunScreenshotsWithHttpInfo(analysisId, runId, _options).pipe(map((apiResponse: HttpInfo<ScreenshotsIndex>) => apiResponse.data));
    }

    /**
     * Returns every dynamic execution run of the analysis, newest first, with its status and the parameters it was started with. An archive password is never returned, only whether one was given.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List the dynamic execution runs.
     * @param analysisId Analysis ID
     */
    public v3ListDynamicExecutionRunsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListDynamicExecutionRunsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListDynamicExecutionRuns(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListDynamicExecutionRunsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns every dynamic execution run of the analysis, newest first, with its status and the parameters it was started with. An archive password is never returned, only whether one was given.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List the dynamic execution runs.
     * @param analysisId Analysis ID
     */
    public v3ListDynamicExecutionRuns(analysisId: number, _options?: ConfigurationOptions): Observable<ListDynamicExecutionRunsOutputBody> {
        return this.v3ListDynamicExecutionRunsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<ListDynamicExecutionRunsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the curated example Analyses.
     * List example analyses
     */
    public v3ListExampleAnalysesWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<ListExampleAnalysesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListExampleAnalyses(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListExampleAnalysesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the curated example Analyses.
     * List example analyses
     */
    public v3ListExampleAnalyses(_options?: ConfigurationOptions): Observable<ListExampleAnalysesOutputBody> {
        return this.v3ListExampleAnalysesWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<ListExampleAnalysesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the functions that reference the global at the given virtual address, each with the number of times it is referenced.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List the functions referencing a global variable.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address of the global variable.
     * @param [page] Page number (1-indexed).
     * @param [pageSize] Number of results per page.
     */
    public v3ListGlobalFunctionsWithHttpInfo(analysisId: number, vaddr: number, page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListGlobalFunctionsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListGlobalFunctions(analysisId, vaddr, page, pageSize, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListGlobalFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the functions that reference the global at the given virtual address, each with the number of times it is referenced.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List the functions referencing a global variable.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address of the global variable.
     * @param [page] Page number (1-indexed).
     * @param [pageSize] Number of results per page.
     */
    public v3ListGlobalFunctions(analysisId: number, vaddr: number, page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<ListGlobalFunctionsOutputBody> {
        return this.v3ListGlobalFunctionsWithHttpInfo(analysisId, vaddr, page, pageSize, _options).pipe(map((apiResponse: HttpInfo<ListGlobalFunctionsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the ID of the most recent analysis of this binary that the caller may see (their own, their team\'s, or public). Returns 404 if the binary has none, whether because it has never been analysed or because every analysis of it is private to someone else.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Look up the most recent analysis for a binary.
     * @param binaryId Binary ID
     */
    public v3LookupAnalysisByBinaryIdWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<LookupAnalysisByBinaryIDOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3LookupAnalysisByBinaryId(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3LookupAnalysisByBinaryIdWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the ID of the most recent analysis of this binary that the caller may see (their own, their team\'s, or public). Returns 404 if the binary has none, whether because it has never been analysed or because every analysis of it is private to someone else.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Look up the most recent analysis for a binary.
     * @param binaryId Binary ID
     */
    public v3LookupAnalysisByBinaryId(binaryId: number, _options?: ConfigurationOptions): Observable<LookupAnalysisByBinaryIDOutputBody> {
        return this.v3LookupAnalysisByBinaryIdWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<LookupAnalysisByBinaryIDOutputBody>) => apiResponse.data));
    }

    /**
     * Starts an asynchronous export of the binary with its current symbols rewritten in, and returns the operation to poll for its outcome. Only the owner may call it, and it requires a subscription tier that supports symbol export. Download the result once the operation reports done.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Queue a binary export
     * @param analysisId Analysis ID
     */
    public v3QueueBinaryExportWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationBinaryExportMetadataBinaryExportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3QueueBinaryExport(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3QueueBinaryExportWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an asynchronous export of the binary with its current symbols rewritten in, and returns the operation to poll for its outcome. Only the owner may call it, and it requires a subscription tier that supports symbol export. Download the result once the operation reports done.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Queue a binary export
     * @param analysisId Analysis ID
     */
    public v3QueueBinaryExport(analysisId: number, _options?: ConfigurationOptions): Observable<OperationBinaryExportMetadataBinaryExportResult> {
        return this.v3QueueBinaryExportWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<OperationBinaryExportMetadataBinaryExportResult>) => apiResponse.data));
    }

    /**
     * Creates a new Analysis and a new Binary sharing this Analysis\'s SHA-256, and runs the pipeline against them, leaving this Analysis and its Binary unchanged. Only the owner may call it. Poll the returned Operation for status, same as a normal create.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Requeue an analysis
     * @param analysisId Analysis ID
     * @param requeueAnalysisRequest
     */
    public v3RequeueAnalysisWithHttpInfo(analysisId: number, requeueAnalysisRequest: RequeueAnalysisRequest, _options?: ConfigurationOptions): Observable<HttpInfo<OperationCreateMetadataCreateResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RequeueAnalysis(analysisId, requeueAnalysisRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RequeueAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Creates a new Analysis and a new Binary sharing this Analysis\'s SHA-256, and runs the pipeline against them, leaving this Analysis and its Binary unchanged. Only the owner may call it. Poll the returned Operation for status, same as a normal create.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Requeue an analysis
     * @param analysisId Analysis ID
     * @param requeueAnalysisRequest
     */
    public v3RequeueAnalysis(analysisId: number, requeueAnalysisRequest: RequeueAnalysisRequest, _options?: ConfigurationOptions): Observable<OperationCreateMetadataCreateResult> {
        return this.v3RequeueAnalysisWithHttpInfo(analysisId, requeueAnalysisRequest, _options).pipe(map((apiResponse: HttpInfo<OperationCreateMetadataCreateResult>) => apiResponse.data));
    }

    /**
     * Removes the access rule of one user or one team, identified by the `user_id` or `team_id` query parameter. Removing a rule that does not exist succeeds. Requires edit access to the analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Stop sharing an analysis with a user or team
     * @param analysisId Analysis ID
     * @param [userId] The user to stop sharing with. Exactly one of user_id and team_id is required
     * @param [teamId] The team to stop sharing with. Exactly one of user_id and team_id is required
     */
    public v3RevokeAnalysisAccessWithHttpInfo(analysisId: number, userId?: number, teamId?: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RevokeAnalysisAccess(analysisId, userId, teamId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RevokeAnalysisAccessWithHttpInfo(rsp)));
            }));
    }

    /**
     * Removes the access rule of one user or one team, identified by the `user_id` or `team_id` query parameter. Removing a rule that does not exist succeeds. Requires edit access to the analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Stop sharing an analysis with a user or team
     * @param analysisId Analysis ID
     * @param [userId] The user to stop sharing with. Exactly one of user_id and team_id is required
     * @param [teamId] The team to stop sharing with. Exactly one of user_id and team_id is required
     */
    public v3RevokeAnalysisAccess(analysisId: number, userId?: number, teamId?: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3RevokeAnalysisAccessWithHttpInfo(analysisId, userId, teamId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Starts a new LLM summary of the completed run and returns the run\'s summary operation to poll. The new summary replaces the stored one once it succeeds. Only the analysis owner may regenerate. Returns 409 while the run is incomplete or a summary is already in progress.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Regenerate a run\'s dynamic execution summary.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3RunDynamicExecutionRunSummaryWithHttpInfo(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationDynamicExecutionSummaryMetadataDynamicExecutionSummaryResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunDynamicExecutionRunSummary(analysisId, runId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunDynamicExecutionRunSummaryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts a new LLM summary of the completed run and returns the run\'s summary operation to poll. The new summary replaces the stored one once it succeeds. Only the analysis owner may regenerate. Returns 409 while the run is incomplete or a summary is already in progress.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`DYNAMIC_EXECUTION_INCOMPLETE`](/errors/DYNAMIC_EXECUTION_INCOMPLETE) — Dynamic Execution Incomplete
     * Regenerate a run\'s dynamic execution summary.
     * @param analysisId Analysis ID
     * @param runId Dynamic execution run ID
     */
    public v3RunDynamicExecutionRunSummary(analysisId: number, runId: string, _options?: ConfigurationOptions): Observable<OperationDynamicExecutionSummaryMetadataDynamicExecutionSummaryResult> {
        return this.v3RunDynamicExecutionRunSummaryWithHttpInfo(analysisId, runId, _options).pipe(map((apiResponse: HttpInfo<OperationDynamicExecutionSummaryMetadataDynamicExecutionSummaryResult>) => apiResponse.data));
    }

    /**
     * Searches for tags by name. partial_name is required and must be at least 3 characters.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Search tags
     * @param [partialName] Partial or full tag name to search for, at least 3 characters
     * @param [limit] Maximum results to return
     * @param [offset] Number of results to skip
     */
    public v3SearchTagsWithHttpInfo(partialName?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<SearchTagsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3SearchTags(partialName, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3SearchTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Searches for tags by name. partial_name is required and must be at least 3 characters.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Search tags
     * @param [partialName] Partial or full tag name to search for, at least 3 characters
     * @param [limit] Maximum results to return
     * @param [offset] Number of results to skip
     */
    public v3SearchTags(partialName?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<SearchTagsOutputBody> {
        return this.v3SearchTagsWithHttpInfo(partialName, limit, offset, _options).pipe(map((apiResponse: HttpInfo<SearchTagsOutputBody>) => apiResponse.data));
    }

    /**
     * Renames the analysis\' binary and/or changes its scope. Only the owner may call it. Changing to a non-PUBLIC scope requires a subscription tier that supports private analyses.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Update an analysis.
     * @param analysisId Analysis ID
     * @param updateAnalysisInputBody
     */
    public v3UpdateAnalysisWithHttpInfo(analysisId: number, updateAnalysisInputBody: UpdateAnalysisInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisDetailOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpdateAnalysis(analysisId, updateAnalysisInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpdateAnalysisWithHttpInfo(rsp)));
            }));
    }

    /**
     * Renames the analysis\' binary and/or changes its scope. Only the owner may call it. Changing to a non-PUBLIC scope requires a subscription tier that supports private analyses.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Update an analysis.
     * @param analysisId Analysis ID
     * @param updateAnalysisInputBody
     */
    public v3UpdateAnalysis(analysisId: number, updateAnalysisInputBody: UpdateAnalysisInputBody, _options?: ConfigurationOptions): Observable<AnalysisDetailOutputBody> {
        return this.v3UpdateAnalysisWithHttpInfo(analysisId, updateAnalysisInputBody, _options).pipe(map((apiResponse: HttpInfo<AnalysisDetailOutputBody>) => apiResponse.data));
    }

    /**
     * Renames a global, assigns it an analysis data type, or both. Each field the request sets stamps its own provenance `USER`, which a later re-extraction carries forward instead of overwriting. A name another global in the analysis already holds is rejected. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`ALREADY_EXISTS`](/errors/ALREADY_EXISTS) — Already Exists - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Edit a global variable.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address of the global variable.
     * @param updateAnalysisGlobalInputBody
     */
    public v3UpdateAnalysisGlobalWithHttpInfo(analysisId: number, vaddr: number, updateAnalysisGlobalInputBody: UpdateAnalysisGlobalInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<GlobalVariable>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpdateAnalysisGlobal(analysisId, vaddr, updateAnalysisGlobalInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpdateAnalysisGlobalWithHttpInfo(rsp)));
            }));
    }

    /**
     * Renames a global, assigns it an analysis data type, or both. Each field the request sets stamps its own provenance `USER`, which a later re-extraction carries forward instead of overwriting. A name another global in the analysis already holds is rejected. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`ALREADY_EXISTS`](/errors/ALREADY_EXISTS) — Already Exists - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Edit a global variable.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address of the global variable.
     * @param updateAnalysisGlobalInputBody
     */
    public v3UpdateAnalysisGlobal(analysisId: number, vaddr: number, updateAnalysisGlobalInputBody: UpdateAnalysisGlobalInputBody, _options?: ConfigurationOptions): Observable<GlobalVariable> {
        return this.v3UpdateAnalysisGlobalWithHttpInfo(analysisId, vaddr, updateAnalysisGlobalInputBody, _options).pipe(map((apiResponse: HttpInfo<GlobalVariable>) => apiResponse.data));
    }

    /**
     * Replaces the analysis\' binary\'s user tags (origin RevEng) with the given set. A tag recorded under any other origin, such as a heuristic detection sharing a name with a user tag, is left in place even when its name is absent from the request. Only the owner may call it.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Replace an analysis\' tags.
     * @param analysisId Analysis ID
     * @param updateTagsInputBody
     */
    public v3UpdateAnalysisTagsWithHttpInfo(analysisId: number, updateTagsInputBody: UpdateTagsInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisTagsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpdateAnalysisTags(analysisId, updateTagsInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpdateAnalysisTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Replaces the analysis\' binary\'s user tags (origin RevEng) with the given set. A tag recorded under any other origin, such as a heuristic detection sharing a name with a user tag, is left in place even when its name is absent from the request. Only the owner may call it.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Replace an analysis\' tags.
     * @param analysisId Analysis ID
     * @param updateTagsInputBody
     */
    public v3UpdateAnalysisTags(analysisId: number, updateTagsInputBody: UpdateTagsInputBody, _options?: ConfigurationOptions): Observable<AnalysisTagsOutputBody> {
        return this.v3UpdateAnalysisTagsWithHttpInfo(analysisId, updateTagsInputBody, _options).pipe(map((apiResponse: HttpInfo<AnalysisTagsOutputBody>) => apiResponse.data));
    }

    /**
     * Re-runs an analysis created on an older model against the current unified model, in place — the analysis ID does not change. No credits are consumed. Only the owner may call it, and only once the analysis has settled: the pipeline clears the binary\'s functions, names, data types and signatures before re-running. Returns 409 if the analysis is already on the latest model, or is still running. Poll `GET /v3/analyses/{analysis_id}/basic` for status, as with any other run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict
     * Re-analyse on the latest model
     * @param analysisId Analysis ID
     */
    public v3UpgradeAnalysisModelWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<UpgradeAnalysisModelOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpgradeAnalysisModel(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpgradeAnalysisModelWithHttpInfo(rsp)));
            }));
    }

    /**
     * Re-runs an analysis created on an older model against the current unified model, in place — the analysis ID does not change. No credits are consumed. Only the owner may call it, and only once the analysis has settled: the pipeline clears the binary\'s functions, names, data types and signatures before re-running. Returns 409 if the analysis is already on the latest model, or is still running. Poll `GET /v3/analyses/{analysis_id}/basic` for status, as with any other run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict
     * Re-analyse on the latest model
     * @param analysisId Analysis ID
     */
    public v3UpgradeAnalysisModel(analysisId: number, _options?: ConfigurationOptions): Observable<UpgradeAnalysisModelOutputBody> {
        return this.v3UpgradeAnalysisModelWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<UpgradeAnalysisModelOutputBody>) => apiResponse.data));
    }

}

import { AnalysesResultsMetadataApiRequestFactory, AnalysesResultsMetadataApiResponseProcessor} from "../apis/AnalysesResultsMetadataApi";
export class ObservableAnalysesResultsMetadataApi {
    private requestFactory: AnalysesResultsMetadataApiRequestFactory;
    private responseProcessor: AnalysesResultsMetadataApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AnalysesResultsMetadataApiRequestFactory,
        responseProcessor?: AnalysesResultsMetadataApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AnalysesResultsMetadataApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AnalysesResultsMetadataApiResponseProcessor();
    }

    /**
     * Returns a paginated list of functions identified during analysis
     * Get functions from analysis
     * @param analysisId
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     */
    public getAnalysisFunctionsPaginatedWithHttpInfo(analysisId: number, page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseAnalysisFunctionsList>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAnalysisFunctionsPaginated(analysisId, page, pageSize, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAnalysisFunctionsPaginatedWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a paginated list of functions identified during analysis
     * Get functions from analysis
     * @param analysisId
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     */
    public getAnalysisFunctionsPaginated(analysisId: number, page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<BaseResponseAnalysisFunctionsList> {
        return this.getAnalysisFunctionsPaginatedWithHttpInfo(analysisId, page, pageSize, _options).pipe(map((apiResponse: HttpInfo<BaseResponseAnalysisFunctionsList>) => apiResponse.data));
    }

    /**
     * Gets the capabilities from the analysis
     * @param analysisId
     */
    public getCapabilitiesWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCapabilities>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getCapabilities(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getCapabilitiesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the capabilities from the analysis
     * @param analysisId
     */
    public getCapabilities(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseCapabilities> {
        return this.getCapabilitiesWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCapabilities>) => apiResponse.data));
    }

    /**
     * Get function tags with maliciousness score
     * @param analysisId
     */
    public getTagsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseAnalysisTags>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getTags(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get function tags with maliciousness score
     * @param analysisId
     */
    public getTags(analysisId: number, _options?: ConfigurationOptions): Observable<BaseResponseAnalysisTags> {
        return this.getTagsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseAnalysisTags>) => apiResponse.data));
    }

    /**
     * Returns the feedback the caller recorded for one kind of result on this analysis, or null fields when they have not recorded any.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get the caller\'s feedback on an analysis.
     * @param analysisId Analysis ID
     * @param type What the feedback is about
     */
    public v3GetAnalysisFeedbackWithHttpInfo(analysisId: number, type: 'function-matching' | 'agent-triage' | 'agent-capabilities' | 'agent-report-analysis' | 'agent-remediation' | 'agent-protocols' | 'agent-secrets' | 'agent-cryptography' | 'agent-fileio', _options?: ConfigurationOptions): Observable<HttpInfo<RecordedFeedback>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisFeedback(analysisId, type, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisFeedbackWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the feedback the caller recorded for one kind of result on this analysis, or null fields when they have not recorded any.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get the caller\'s feedback on an analysis.
     * @param analysisId Analysis ID
     * @param type What the feedback is about
     */
    public v3GetAnalysisFeedback(analysisId: number, type: 'function-matching' | 'agent-triage' | 'agent-capabilities' | 'agent-report-analysis' | 'agent-remediation' | 'agent-protocols' | 'agent-secrets' | 'agent-cryptography' | 'agent-fileio', _options?: ConfigurationOptions): Observable<RecordedFeedback> {
        return this.v3GetAnalysisFeedbackWithHttpInfo(analysisId, type, _options).pipe(map((apiResponse: HttpInfo<RecordedFeedback>) => apiResponse.data));
    }

    /**
     * Returns every cross-reference into and out of a virtual address, read from the analysis\' cache.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Look up xrefs by virtual address.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address to match against xrefs
     */
    public v3GetAnalysisXrefWithHttpInfo(analysisId: number, vaddr: number, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisXrefOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisXref(analysisId, vaddr, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisXrefWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns every cross-reference into and out of a virtual address, read from the analysis\' cache.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Look up xrefs by virtual address.
     * @param analysisId Analysis ID
     * @param vaddr Virtual address to match against xrefs
     */
    public v3GetAnalysisXref(analysisId: number, vaddr: number, _options?: ConfigurationOptions): Observable<AnalysisXrefOutputBody> {
        return this.v3GetAnalysisXrefWithHttpInfo(analysisId, vaddr, _options).pipe(map((apiResponse: HttpInfo<AnalysisXrefOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the capabilities the binary-analysis pipeline attributed to the analysis\' functions, ordered by function address. This is the static capability set recorded against the binary, not the AI capabilities agent\'s findings, which are triggered by `/v3/analyses/{analysis_id}/capabilities:run`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the capabilities found in an analysis.
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisCapabilitiesWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisCapabilitiesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListAnalysisCapabilities(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListAnalysisCapabilitiesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the capabilities the binary-analysis pipeline attributed to the analysis\' functions, ordered by function address. This is the static capability set recorded against the binary, not the AI capabilities agent\'s findings, which are triggered by `/v3/analyses/{analysis_id}/capabilities:run`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the capabilities found in an analysis.
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisCapabilities(analysisId: number, _options?: ConfigurationOptions): Observable<AnalysisCapabilitiesOutputBody> {
        return this.v3ListAnalysisCapabilitiesWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<AnalysisCapabilitiesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns every tag on the analysis\' binary, of any origin.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the tags on an analysis.
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisTagsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisTagsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListAnalysisTags(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListAnalysisTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns every tag on the analysis\' binary, of any origin.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the tags on an analysis.
     * @param analysisId Analysis ID
     */
    public v3ListAnalysisTags(analysisId: number, _options?: ConfigurationOptions): Observable<AnalysisTagsOutputBody> {
        return this.v3ListAnalysisTagsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<AnalysisTagsOutputBody>) => apiResponse.data));
    }

    /**
     * Records how useful the caller found one kind of result for this analysis, with any context the client captured. Replaces any feedback they recorded previously.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Record feedback on an analysis.
     * @param analysisId Analysis ID
     * @param type What the feedback is about
     * @param feedbackSubmission
     */
    public v3UpsertAnalysisFeedbackWithHttpInfo(analysisId: number, type: 'function-matching' | 'agent-triage' | 'agent-capabilities' | 'agent-report-analysis' | 'agent-remediation' | 'agent-protocols' | 'agent-secrets' | 'agent-cryptography' | 'agent-fileio', feedbackSubmission: FeedbackSubmission, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpsertAnalysisFeedback(analysisId, type, feedbackSubmission, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpsertAnalysisFeedbackWithHttpInfo(rsp)));
            }));
    }

    /**
     * Records how useful the caller found one kind of result for this analysis, with any context the client captured. Replaces any feedback they recorded previously.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Record feedback on an analysis.
     * @param analysisId Analysis ID
     * @param type What the feedback is about
     * @param feedbackSubmission
     */
    public v3UpsertAnalysisFeedback(analysisId: number, type: 'function-matching' | 'agent-triage' | 'agent-capabilities' | 'agent-report-analysis' | 'agent-remediation' | 'agent-protocols' | 'agent-secrets' | 'agent-cryptography' | 'agent-fileio', feedbackSubmission: FeedbackSubmission, _options?: ConfigurationOptions): Observable<void> {
        return this.v3UpsertAnalysisFeedbackWithHttpInfo(analysisId, type, feedbackSubmission, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

}

import { AnalysesXRefsApiRequestFactory, AnalysesXRefsApiResponseProcessor} from "../apis/AnalysesXRefsApi";
export class ObservableAnalysesXRefsApi {
    private requestFactory: AnalysesXRefsApiRequestFactory;
    private responseProcessor: AnalysesXRefsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AnalysesXRefsApiRequestFactory,
        responseProcessor?: AnalysesXRefsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AnalysesXRefsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AnalysesXRefsApiResponseProcessor();
    }

    /**
     * **This endpoint is in beta and may change without notice.**
     * [Beta] Look up xrefs by virtual address
     * @param analysisId
     * @param vaddr Virtual address to match against xrefs
     */
    public getXrefByVaddrWithHttpInfo(analysisId: number, vaddr: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseXrefResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getXrefByVaddr(analysisId, vaddr, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getXrefByVaddrWithHttpInfo(rsp)));
            }));
    }

    /**
     * **This endpoint is in beta and may change without notice.**
     * [Beta] Look up xrefs by virtual address
     * @param analysisId
     * @param vaddr Virtual address to match against xrefs
     */
    public getXrefByVaddr(analysisId: number, vaddr: number, _options?: ConfigurationOptions): Observable<BaseResponseXrefResponse> {
        return this.getXrefByVaddrWithHttpInfo(analysisId, vaddr, _options).pipe(map((apiResponse: HttpInfo<BaseResponseXrefResponse>) => apiResponse.data));
    }

}

import { AuthenticationUsersApiRequestFactory, AuthenticationUsersApiResponseProcessor} from "../apis/AuthenticationUsersApi";
export class ObservableAuthenticationUsersApi {
    private requestFactory: AuthenticationUsersApiRequestFactory;
    private responseProcessor: AuthenticationUsersApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AuthenticationUsersApiRequestFactory,
        responseProcessor?: AuthenticationUsersApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AuthenticationUsersApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AuthenticationUsersApiResponseProcessor();
    }

    /**
     * Get a user\'s public information
     * @param userId
     */
    public getUserWithHttpInfo(userId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseGetPublicUserResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getUser(userId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getUserWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get a user\'s public information
     * @param userId
     */
    public getUser(userId: number, _options?: ConfigurationOptions): Observable<BaseResponseGetPublicUserResponse> {
        return this.getUserWithHttpInfo(userId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseGetPublicUserResponse>) => apiResponse.data));
    }

    /**
     * Get auth user activity
     */
    public getUserActivityWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseListUserActivityResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getUserActivity(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getUserActivityWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get auth user activity
     */
    public getUserActivity(_options?: ConfigurationOptions): Observable<BaseResponseListUserActivityResponse> {
        return this.getUserActivityWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<BaseResponseListUserActivityResponse>) => apiResponse.data));
    }

    /**
     * Submits feedback about the application and forwards it to the RevEng.ai project management tool.
     * Submit feedback about the application
     * @param submitUserFeedbackRequest
     */
    public submitUserFeedbackWithHttpInfo(submitUserFeedbackRequest: SubmitUserFeedbackRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.submitUserFeedback(submitUserFeedbackRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.submitUserFeedbackWithHttpInfo(rsp)));
            }));
    }

    /**
     * Submits feedback about the application and forwards it to the RevEng.ai project management tool.
     * Submit feedback about the application
     * @param submitUserFeedbackRequest
     */
    public submitUserFeedback(submitUserFeedbackRequest: SubmitUserFeedbackRequest, _options?: ConfigurationOptions): Observable<BaseResponse> {
        return this.submitUserFeedbackWithHttpInfo(submitUserFeedbackRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponse>) => apiResponse.data));
    }

    /**
     * Returns a user\'s username. Any authenticated caller may look up any user by ID.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a user\'s public information
     * @param userId User ID
     */
    public v3GetUserWithHttpInfo(userId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetPublicUserOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetUser(userId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetUserWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a user\'s username. Any authenticated caller may look up any user by ID.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a user\'s public information
     * @param userId User ID
     */
    public v3GetUser(userId: number, _options?: ConfigurationOptions): Observable<GetPublicUserOutputBody> {
        return this.v3GetUserWithHttpInfo(userId, _options).pipe(map((apiResponse: HttpInfo<GetPublicUserOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the caller\'s own recent activity, their team\'s, and everyone\'s public activity, newest first.
     * Get the caller\'s activity feed
     */
    public v3GetUserActivityWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<GetUserActivityOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetUserActivity(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetUserActivityWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the caller\'s own recent activity, their team\'s, and everyone\'s public activity, newest first.
     * Get the caller\'s activity feed
     */
    public v3GetUserActivity(_options?: ConfigurationOptions): Observable<GetUserActivityOutputBody> {
        return this.v3GetUserActivityWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<GetUserActivityOutputBody>) => apiResponse.data));
    }

    /**
     * Returns up to 5 matching users and up to 5 matching teams whose name contains the search term (case-insensitive), scoped to the caller\'s organisation using the same rules as the individual user and team search endpoints.
     * Search users and teams
     * @param searchTerm Text the user\&#39;s username or team\&#39;s name contains (case-insensitive)
     */
    public v3ListPrincipalsWithHttpInfo(searchTerm: string, _options?: ConfigurationOptions): Observable<HttpInfo<ListPrincipalsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListPrincipals(searchTerm, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListPrincipalsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns up to 5 matching users and up to 5 matching teams whose name contains the search term (case-insensitive), scoped to the caller\'s organisation using the same rules as the individual user and team search endpoints.
     * Search users and teams
     * @param searchTerm Text the user\&#39;s username or team\&#39;s name contains (case-insensitive)
     */
    public v3ListPrincipals(searchTerm: string, _options?: ConfigurationOptions): Observable<ListPrincipalsOutputBody> {
        return this.v3ListPrincipalsWithHttpInfo(searchTerm, _options).pipe(map((apiResponse: HttpInfo<ListPrincipalsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns up to 5 teams whose name contains the search term (case-insensitive). Returns every team in the caller\'s organisation, or — if the organisation is named \"Internal\" — only the teams the caller belongs to.
     * Search teams
     * @param searchTerm Text the team name contains (case-insensitive)
     */
    public v3ListTeamsWithHttpInfo(searchTerm: string, _options?: ConfigurationOptions): Observable<HttpInfo<ListTeamsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListTeams(searchTerm, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListTeamsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns up to 5 teams whose name contains the search term (case-insensitive). Returns every team in the caller\'s organisation, or — if the organisation is named \"Internal\" — only the teams the caller belongs to.
     * Search teams
     * @param searchTerm Text the team name contains (case-insensitive)
     */
    public v3ListTeams(searchTerm: string, _options?: ConfigurationOptions): Observable<ListTeamsOutputBody> {
        return this.v3ListTeamsWithHttpInfo(searchTerm, _options).pipe(map((apiResponse: HttpInfo<ListTeamsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns up to 5 active users in the caller\'s organisation whose username contains the search term (case-insensitive), with their ID and username, ordered by username.
     * Search users
     * @param searchTerm Text the username contains (case-insensitive)
     */
    public v3ListUsersWithHttpInfo(searchTerm: string, _options?: ConfigurationOptions): Observable<HttpInfo<ListPublicUsersOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListUsers(searchTerm, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListUsersWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns up to 5 active users in the caller\'s organisation whose username contains the search term (case-insensitive), with their ID and username, ordered by username.
     * Search users
     * @param searchTerm Text the username contains (case-insensitive)
     */
    public v3ListUsers(searchTerm: string, _options?: ConfigurationOptions): Observable<ListPublicUsersOutputBody> {
        return this.v3ListUsersWithHttpInfo(searchTerm, _options).pipe(map((apiResponse: HttpInfo<ListPublicUsersOutputBody>) => apiResponse.data));
    }

    /**
     * Submits feedback about the application to a Slack channel.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Submit feedback
     * @param submitFeedbackBody
     */
    public v3SubmitUserFeedbackWithHttpInfo(submitFeedbackBody: SubmitFeedbackBody, _options?: ConfigurationOptions): Observable<HttpInfo<SubmitFeedbackOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3SubmitUserFeedback(submitFeedbackBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3SubmitUserFeedbackWithHttpInfo(rsp)));
            }));
    }

    /**
     * Submits feedback about the application to a Slack channel.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Submit feedback
     * @param submitFeedbackBody
     */
    public v3SubmitUserFeedback(submitFeedbackBody: SubmitFeedbackBody, _options?: ConfigurationOptions): Observable<SubmitFeedbackOutputBody> {
        return this.v3SubmitUserFeedbackWithHttpInfo(submitFeedbackBody, _options).pipe(map((apiResponse: HttpInfo<SubmitFeedbackOutputBody>) => apiResponse.data));
    }

}

import { BillingApiRequestFactory, BillingApiResponseProcessor} from "../apis/BillingApi";
export class ObservableBillingApi {
    private requestFactory: BillingApiRequestFactory;
    private responseProcessor: BillingApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: BillingApiRequestFactory,
        responseProcessor?: BillingApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new BillingApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new BillingApiResponseProcessor();
    }

    /**
     * Returns the table for estimating, before a binary is analysed, the credits creating an analysis of it will use. Find the size bucket the binary\'s size in bytes falls in; each requested operation, plus `binary-analysis`, is estimated to cost `base_credits + credits_per_function × functions`. The estimate is calibrated to come in at or above most real runs, but it is not a quote: what is charged depends on the binary.
     * Get credit estimates.
     */
    public v3GetCreditEstimatesWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<GetCreditEstimatesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetCreditEstimates(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetCreditEstimatesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the table for estimating, before a binary is analysed, the credits creating an analysis of it will use. Find the size bucket the binary\'s size in bytes falls in; each requested operation, plus `binary-analysis`, is estimated to cost `base_credits + credits_per_function × functions`. The estimate is calibrated to come in at or above most real runs, but it is not a quote: what is charged depends on the binary.
     * Get credit estimates.
     */
    public v3GetCreditEstimates(_options?: ConfigurationOptions): Observable<GetCreditEstimatesOutputBody> {
        return this.v3GetCreditEstimatesWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<GetCreditEstimatesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns every movement of the user\'s credits, newest first: charges, refunds of charges, and balance sets such as sign-up grants, subscription payments, monthly resets and admin adjustments. Amounts and balances are in units; 1000 units are 1 credit. Only the user themself, or a superadmin, may call it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * List a user\'s credit transactions
     * @param userId User whose credit history to list
     * @param [pageSize] Maximum number of entries in the page
     * @param [nextPageToken] Opaque cursor from a previous response\&#39;s next_page_token. Send the same filters with it
     * @param [analysisId] Only entries for this analysis. Cannot be combined with without_analysis
     * @param [withoutAnalysis] Only entries with no analysis: user-level charges, their refunds, and balance sets. Cannot be combined with analysis_id
     * @param [direction] Only entries in one of these directions. Leave empty for all
     * @param [kind] Only entries of one of these kinds. A refund has the kind of the charge it refunds. Leave empty for all
     * @param [refundStatus] refunded keeps only refunded charges and their refunds; not_refunded drops them
     * @param [_from] Only entries at or after this time, in RFC 3339
     * @param [to] Only entries before this time, in RFC 3339. Must be after from
     */
    public v3ListUserCreditTransactionsWithHttpInfo(userId: number, pageSize?: number, nextPageToken?: string, analysisId?: number, withoutAnalysis?: boolean, direction?: Array<'charge' | 'refund' | 'set'>, kind?: Array<'binary-analysis' | 'ai-decomp' | 'agent-run' | 'chat' | 'opening-balance' | 'signup-grant' | 'admin-set' | 'tier-reset' | 'stripe-invoice' | 'stripe-subscription' | 'stripe-cancellation' | 'trial-grant' | 'trial-end'>, refundStatus?: 'any' | 'refunded' | 'not_refunded', _from?: Date, to?: Date, _options?: ConfigurationOptions): Observable<HttpInfo<ListUserCreditTransactionsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListUserCreditTransactions(userId, pageSize, nextPageToken, analysisId, withoutAnalysis, direction, kind, refundStatus, _from, to, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListUserCreditTransactionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns every movement of the user\'s credits, newest first: charges, refunds of charges, and balance sets such as sign-up grants, subscription payments, monthly resets and admin adjustments. Amounts and balances are in units; 1000 units are 1 credit. Only the user themself, or a superadmin, may call it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * List a user\'s credit transactions
     * @param userId User whose credit history to list
     * @param [pageSize] Maximum number of entries in the page
     * @param [nextPageToken] Opaque cursor from a previous response\&#39;s next_page_token. Send the same filters with it
     * @param [analysisId] Only entries for this analysis. Cannot be combined with without_analysis
     * @param [withoutAnalysis] Only entries with no analysis: user-level charges, their refunds, and balance sets. Cannot be combined with analysis_id
     * @param [direction] Only entries in one of these directions. Leave empty for all
     * @param [kind] Only entries of one of these kinds. A refund has the kind of the charge it refunds. Leave empty for all
     * @param [refundStatus] refunded keeps only refunded charges and their refunds; not_refunded drops them
     * @param [_from] Only entries at or after this time, in RFC 3339
     * @param [to] Only entries before this time, in RFC 3339. Must be after from
     */
    public v3ListUserCreditTransactions(userId: number, pageSize?: number, nextPageToken?: string, analysisId?: number, withoutAnalysis?: boolean, direction?: Array<'charge' | 'refund' | 'set'>, kind?: Array<'binary-analysis' | 'ai-decomp' | 'agent-run' | 'chat' | 'opening-balance' | 'signup-grant' | 'admin-set' | 'tier-reset' | 'stripe-invoice' | 'stripe-subscription' | 'stripe-cancellation' | 'trial-grant' | 'trial-end'>, refundStatus?: 'any' | 'refunded' | 'not_refunded', _from?: Date, to?: Date, _options?: ConfigurationOptions): Observable<ListUserCreditTransactionsOutputBody> {
        return this.v3ListUserCreditTransactionsWithHttpInfo(userId, pageSize, nextPageToken, analysisId, withoutAnalysis, direction, kind, refundStatus, _from, to, _options).pipe(map((apiResponse: HttpInfo<ListUserCreditTransactionsOutputBody>) => apiResponse.data));
    }

}

import { BinariesApiRequestFactory, BinariesApiResponseProcessor} from "../apis/BinariesApi";
export class ObservableBinariesApi {
    private requestFactory: BinariesApiRequestFactory;
    private responseProcessor: BinariesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: BinariesApiRequestFactory,
        responseProcessor?: BinariesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new BinariesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new BinariesApiResponseProcessor();
    }

    /**
     * Downloads a zipped binary with password protection
     * @param binaryId
     */
    public downloadZippedBinaryWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<HttpFile>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.downloadZippedBinary(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.downloadZippedBinaryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Downloads a zipped binary with password protection
     * @param binaryId
     */
    public downloadZippedBinary(binaryId: number, _options?: ConfigurationOptions): Observable<HttpFile> {
        return this.downloadZippedBinaryWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<HttpFile>) => apiResponse.data));
    }

    /**
     * Gets the additional details of a binary
     * @param binaryId
     */
    public getBinaryAdditionalDetailsWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseBinaryAdditionalResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBinaryAdditionalDetails(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBinaryAdditionalDetailsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the additional details of a binary
     * @param binaryId
     */
    public getBinaryAdditionalDetails(binaryId: number, _options?: ConfigurationOptions): Observable<BaseResponseBinaryAdditionalResponse> {
        return this.getBinaryAdditionalDetailsWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseBinaryAdditionalResponse>) => apiResponse.data));
    }

    /**
     * Gets the status of the additional details task for a binary
     * @param binaryId
     */
    public getBinaryAdditionalDetailsStatusWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseAdditionalDetailsStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBinaryAdditionalDetailsStatus(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBinaryAdditionalDetailsStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the status of the additional details task for a binary
     * @param binaryId
     */
    public getBinaryAdditionalDetailsStatus(binaryId: number, _options?: ConfigurationOptions): Observable<BaseResponseAdditionalDetailsStatusResponse> {
        return this.getBinaryAdditionalDetailsStatusWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseAdditionalDetailsStatusResponse>) => apiResponse.data));
    }

    /**
     * Returns the status of the additional-details extraction task. One of `UNINITIALISED`, `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the additional-details extraction status for a binary.
     * @param binaryId Binary ID
     */
    public getBinaryAdditionalDetailsStatus_1WithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetAdditionalDetailsStatusOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBinaryAdditionalDetailsStatus_1(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBinaryAdditionalDetailsStatus_1WithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the status of the additional-details extraction task. One of `UNINITIALISED`, `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the additional-details extraction status for a binary.
     * @param binaryId Binary ID
     */
    public getBinaryAdditionalDetailsStatus_1(binaryId: number, _options?: ConfigurationOptions): Observable<GetAdditionalDetailsStatusOutputBody> {
        return this.getBinaryAdditionalDetailsStatus_1WithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<GetAdditionalDetailsStatusOutputBody>) => apiResponse.data));
    }

    /**
     * Returns structured metadata extracted by the additional-details pipeline for the given binary. Returns `null` for `details` when the pipeline has not yet run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get additional details for a binary.
     * @param binaryId Binary ID
     */
    public getBinaryAdditionalDetails_2WithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetAdditionalDetailsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBinaryAdditionalDetails_2(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBinaryAdditionalDetails_2WithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns structured metadata extracted by the additional-details pipeline for the given binary. Returns `null` for `details` when the pipeline has not yet run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get additional details for a binary.
     * @param binaryId Binary ID
     */
    public getBinaryAdditionalDetails_2(binaryId: number, _options?: ConfigurationOptions): Observable<GetAdditionalDetailsOutputBody> {
        return this.getBinaryAdditionalDetails_2WithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<GetAdditionalDetailsOutputBody>) => apiResponse.data));
    }

    /**
     * Gets the details of a binary
     * @param binaryId
     */
    public getBinaryDetailsWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseBinaryDetailsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBinaryDetails(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBinaryDetailsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the details of a binary
     * @param binaryId
     */
    public getBinaryDetails(binaryId: number, _options?: ConfigurationOptions): Observable<BaseResponseBinaryDetailsResponse> {
        return this.getBinaryDetailsWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseBinaryDetailsResponse>) => apiResponse.data));
    }

    /**
     * Gets the die info of a binary
     * @param binaryId
     */
    public getBinaryDieInfoWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseListDieMatch>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBinaryDieInfo(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBinaryDieInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the die info of a binary
     * @param binaryId
     */
    public getBinaryDieInfo(binaryId: number, _options?: ConfigurationOptions): Observable<BaseResponseListDieMatch> {
        return this.getBinaryDieInfoWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseListDieMatch>) => apiResponse.data));
    }

    /**
     * Gets the external details of a binary
     * @param binaryId
     */
    public getBinaryExternalsWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseBinaryExternalsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBinaryExternals(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBinaryExternalsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the external details of a binary
     * @param binaryId
     */
    public getBinaryExternals(binaryId: number, _options?: ConfigurationOptions): Observable<BaseResponseBinaryExternalsResponse> {
        return this.getBinaryExternalsWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseBinaryExternalsResponse>) => apiResponse.data));
    }

    /**
     * Gets the status of the unpack binary task for a binary
     * @param binaryId
     */
    public getBinaryRelatedStatusWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseBinariesRelatedStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBinaryRelatedStatus(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBinaryRelatedStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the status of the unpack binary task for a binary
     * @param binaryId
     */
    public getBinaryRelatedStatus(binaryId: number, _options?: ConfigurationOptions): Observable<BaseResponseBinariesRelatedStatusResponse> {
        return this.getBinaryRelatedStatusWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseBinariesRelatedStatusResponse>) => apiResponse.data));
    }

    /**
     * Gets the related binaries of a binary.
     * @param binaryId
     */
    public getRelatedBinariesWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseChildBinariesResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getRelatedBinaries(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getRelatedBinariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the related binaries of a binary.
     * @param binaryId
     */
    public getRelatedBinaries(binaryId: number, _options?: ConfigurationOptions): Observable<BaseResponseChildBinariesResponse> {
        return this.getRelatedBinariesWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseChildBinariesResponse>) => apiResponse.data));
    }

    /**
     * Streams the binary\'s uploaded file back as a zip archive, encrypted with a fixed password (`infected`) that deters antivirus scanning in transit rather than protecting confidentiality. Callers who cannot read the binary get 404, as if it did not exist. Of those who can read it, only its owner or an admin/superadmin may download it; an internally-managed account\'s binary can only be downloaded by a superadmin.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Download a binary as a password-protected zip.
     * @param binaryId Binary ID
     */
    public v3DownloadBinaryZippedWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DownloadBinaryZipped(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DownloadBinaryZippedWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams the binary\'s uploaded file back as a zip archive, encrypted with a fixed password (`infected`) that deters antivirus scanning in transit rather than protecting confidentiality. Callers who cannot read the binary get 404, as if it did not exist. Of those who can read it, only its owner or an admin/superadmin may download it; an internally-managed account\'s binary can only be downloaded by a superadmin.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Download a binary as a password-protected zip.
     * @param binaryId Binary ID
     */
    public v3DownloadBinaryZipped(binaryId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DownloadBinaryZippedWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns the signatures Detect It Easy recognised in the binary — packers, compilers and file types — with the version it could extract. Empty when detection has not run or recognised nothing.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get Detect It Easy matches for a binary.
     * @param binaryId Binary ID
     */
    public v3GetBinaryDieInfoWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetDieInfoOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetBinaryDieInfo(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetBinaryDieInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the signatures Detect It Easy recognised in the binary — packers, compilers and file types — with the version it could extract. Empty when detection has not run or recognised nothing.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get Detect It Easy matches for a binary.
     * @param binaryId Binary ID
     */
    public v3GetBinaryDieInfo(binaryId: number, _options?: ConfigurationOptions): Observable<GetDieInfoOutputBody> {
        return this.v3GetBinaryDieInfoWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<GetDieInfoOutputBody>) => apiResponse.data));
    }

    /**
     * Returns VirusTotal and MalwareBazaar lookup results for the binary\'s content hash. `externals` is null until at least one lookup has run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get third-party threat-intel lookups for a binary.
     * @param binaryId Binary ID
     */
    public v3GetBinaryExternalsWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetBinaryExternalsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetBinaryExternals(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetBinaryExternalsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns VirusTotal and MalwareBazaar lookup results for the binary\'s content hash. `externals` is null until at least one lookup has run.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get third-party threat-intel lookups for a binary.
     * @param binaryId Binary ID
     */
    public v3GetBinaryExternals(binaryId: number, _options?: ConfigurationOptions): Observable<GetBinaryExternalsOutputBody> {
        return this.v3GetBinaryExternalsWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<GetBinaryExternalsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the binaries unpacked out of this one, and the archive it came out of when it was not uploaded directly. A related binary that has never been analysed carries a null `analysis_id`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the binaries related to this one by unpacking.
     * @param binaryId Binary ID
     */
    public v3GetBinaryRelatedWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetRelatedBinariesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetBinaryRelated(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetBinaryRelatedWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the binaries unpacked out of this one, and the archive it came out of when it was not uploaded directly. A related binary that has never been analysed carries a null `analysis_id`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the binaries related to this one by unpacking.
     * @param binaryId Binary ID
     */
    public v3GetBinaryRelated(binaryId: number, _options?: ConfigurationOptions): Observable<GetRelatedBinariesOutputBody> {
        return this.v3GetBinaryRelatedWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<GetRelatedBinariesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the status of the task that unpacks an archive into its contents, which is what decides whether the related-binary list is still filling up. One of `UNINITIALISED`, `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the archive-unpacking status for a binary.
     * @param binaryId Binary ID
     */
    public v3GetBinaryRelatedStatusWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetRelatedStatusOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetBinaryRelatedStatus(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetBinaryRelatedStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the status of the task that unpacks an archive into its contents, which is what decides whether the related-binary list is still filling up. One of `UNINITIALISED`, `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get the archive-unpacking status for a binary.
     * @param binaryId Binary ID
     */
    public v3GetBinaryRelatedStatus(binaryId: number, _options?: ConfigurationOptions): Observable<GetRelatedStatusOutputBody> {
        return this.v3GetBinaryRelatedStatusWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<GetRelatedStatusOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the library of each given binary that belongs to the RevEng.AI library corpus, with every corpus binary of that library. Library names are derived from binary names: lowercased, without directory, extension (`.dll`, `.so`, …), version or platform tags, with underscores as hyphens. Binaries outside the corpus are ignored.
     * Look up the libraries of binaries in the RevEng.AI library corpus.
     * @param binaryIds Binaries to look up, typically those a function-matching run found in the library corpus.
     */
    public v3ListLibrariesWithHttpInfo(binaryIds: Array<number>, _options?: ConfigurationOptions): Observable<HttpInfo<ListLibrariesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListLibraries(binaryIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListLibrariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the library of each given binary that belongs to the RevEng.AI library corpus, with every corpus binary of that library. Library names are derived from binary names: lowercased, without directory, extension (`.dll`, `.so`, …), version or platform tags, with underscores as hyphens. Binaries outside the corpus are ignored.
     * Look up the libraries of binaries in the RevEng.AI library corpus.
     * @param binaryIds Binaries to look up, typically those a function-matching run found in the library corpus.
     */
    public v3ListLibraries(binaryIds: Array<number>, _options?: ConfigurationOptions): Observable<ListLibrariesOutputBody> {
        return this.v3ListLibrariesWithHttpInfo(binaryIds, _options).pipe(map((apiResponse: HttpInfo<ListLibrariesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the malware family of each given binary that belongs to the RevEng.AI malware corpus, with every corpus binary in that family. Families come from the tag each corpus binary was ingested with. Binaries outside the corpus or without a family are ignored.
     * Look up the malware families of binaries in the RevEng.AI malware corpus.
     * @param binaryIds Binaries to look up, typically those a function-matching run found in the malware corpus.
     */
    public v3ListMalwareFamiliesWithHttpInfo(binaryIds: Array<number>, _options?: ConfigurationOptions): Observable<HttpInfo<ListMalwareFamiliesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListMalwareFamilies(binaryIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListMalwareFamiliesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the malware family of each given binary that belongs to the RevEng.AI malware corpus, with every corpus binary in that family. Families come from the tag each corpus binary was ingested with. Binaries outside the corpus or without a family are ignored.
     * Look up the malware families of binaries in the RevEng.AI malware corpus.
     * @param binaryIds Binaries to look up, typically those a function-matching run found in the malware corpus.
     */
    public v3ListMalwareFamilies(binaryIds: Array<number>, _options?: ConfigurationOptions): Observable<ListMalwareFamiliesOutputBody> {
        return this.v3ListMalwareFamiliesWithHttpInfo(binaryIds, _options).pipe(map((apiResponse: HttpInfo<ListMalwareFamiliesOutputBody>) => apiResponse.data));
    }

    /**
     * Ranks the libraries of the RevEng.AI library corpus by how many analyses\' function matching found them in the last 7 days, counting each analysis once per library and only matches in the \"match\" confidence band or above. Analyses of library corpus binaries do not count. Figures are recomputed daily; `computed_at` says when, and is null when no library has matches.
     * List the libraries most matched in the last 7 days.
     * @param [limit] Number of families to return.
     */
    public v3ListTopLibrariesWithHttpInfo(limit?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListTopLibrariesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListTopLibraries(limit, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListTopLibrariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Ranks the libraries of the RevEng.AI library corpus by how many analyses\' function matching found them in the last 7 days, counting each analysis once per library and only matches in the \"match\" confidence band or above. Analyses of library corpus binaries do not count. Figures are recomputed daily; `computed_at` says when, and is null when no library has matches.
     * List the libraries most matched in the last 7 days.
     * @param [limit] Number of families to return.
     */
    public v3ListTopLibraries(limit?: number, _options?: ConfigurationOptions): Observable<ListTopLibrariesOutputBody> {
        return this.v3ListTopLibrariesWithHttpInfo(limit, _options).pipe(map((apiResponse: HttpInfo<ListTopLibrariesOutputBody>) => apiResponse.data));
    }

    /**
     * Ranks the families of the RevEng.AI malware corpus by how many analyses\' function matching found them in the last 7 days, counting each analysis once per family and only matches in the \"match\" confidence band or above. Analyses of malware corpus binaries do not count. Figures are recomputed daily; `computed_at` says when, and is null when no family has matches.
     * List the malware families most matched in the last 7 days.
     * @param [limit] Number of families to return.
     */
    public v3ListTopMalwareFamiliesWithHttpInfo(limit?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListTopFamiliesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListTopMalwareFamilies(limit, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListTopMalwareFamiliesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Ranks the families of the RevEng.AI malware corpus by how many analyses\' function matching found them in the last 7 days, counting each analysis once per family and only matches in the \"match\" confidence band or above. Analyses of malware corpus binaries do not count. Figures are recomputed daily; `computed_at` says when, and is null when no family has matches.
     * List the malware families most matched in the last 7 days.
     * @param [limit] Number of families to return.
     */
    public v3ListTopMalwareFamilies(limit?: number, _options?: ConfigurationOptions): Observable<ListTopFamiliesOutputBody> {
        return this.v3ListTopMalwareFamiliesWithHttpInfo(limit, _options).pipe(map((apiResponse: HttpInfo<ListTopFamiliesOutputBody>) => apiResponse.data));
    }

    /**
     * Searches for binaries visible to the caller. At least one of partial_name, exact_name, partial_sha256, tags, or model_name must be provided.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Search binaries
     * @param [partialName] Partial or full binary name to search for
     * @param [exactName] Full binary name to match, ignoring case
     * @param [partialSha256] Partial or full SHA-256 hash to search for
     * @param [tags] Restrict results to binaries carrying at least one of these tags
     * @param [modelName] Restrict results to binaries analysed with this model
     * @param [userFilesOnly] Restrict results to files the caller uploaded themself
     * @param [excludeBinaryId] A binary ID to exclude from the results
     * @param [userIds] Restrict results to binaries owned by one of these user IDs
     * @param [limit] Maximum results to return
     * @param [offset] Number of results to skip
     */
    public v3SearchBinariesWithHttpInfo(partialName?: string, exactName?: string, partialSha256?: string, tags?: Array<string>, modelName?: string, userFilesOnly?: boolean, excludeBinaryId?: number, userIds?: Array<number>, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<SearchBinariesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3SearchBinaries(partialName, exactName, partialSha256, tags, modelName, userFilesOnly, excludeBinaryId, userIds, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3SearchBinariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Searches for binaries visible to the caller. At least one of partial_name, exact_name, partial_sha256, tags, or model_name must be provided.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Search binaries
     * @param [partialName] Partial or full binary name to search for
     * @param [exactName] Full binary name to match, ignoring case
     * @param [partialSha256] Partial or full SHA-256 hash to search for
     * @param [tags] Restrict results to binaries carrying at least one of these tags
     * @param [modelName] Restrict results to binaries analysed with this model
     * @param [userFilesOnly] Restrict results to files the caller uploaded themself
     * @param [excludeBinaryId] A binary ID to exclude from the results
     * @param [userIds] Restrict results to binaries owned by one of these user IDs
     * @param [limit] Maximum results to return
     * @param [offset] Number of results to skip
     */
    public v3SearchBinaries(partialName?: string, exactName?: string, partialSha256?: string, tags?: Array<string>, modelName?: string, userFilesOnly?: boolean, excludeBinaryId?: number, userIds?: Array<number>, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<SearchBinariesOutputBody> {
        return this.v3SearchBinariesWithHttpInfo(partialName, exactName, partialSha256, tags, modelName, userFilesOnly, excludeBinaryId, userIds, limit, offset, _options).pipe(map((apiResponse: HttpInfo<SearchBinariesOutputBody>) => apiResponse.data));
    }

    /**
     * Uploads a binary, debug symbol, packed sample, or firmware image, keyed by its SHA-256 hash. A BINARY upload from a non-system caller also detects the file\'s architecture and OS so POST /v3/analyses knows whether it can run static analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large
     * Upload a file.
     * @param file The file\\\&#39;s raw bytes.
     * @param uploadFileType The kind of file being uploaded.
     * @param [forceOverwrite] Re-upload and overwrite even if a file with this hash already exists.
     */
    public v3UploadFileWithHttpInfo(file: HttpFile, uploadFileType: string, forceOverwrite?: boolean, _options?: ConfigurationOptions): Observable<HttpInfo<UploadOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UploadFile(file, uploadFileType, forceOverwrite, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UploadFileWithHttpInfo(rsp)));
            }));
    }

    /**
     * Uploads a binary, debug symbol, packed sample, or firmware image, keyed by its SHA-256 hash. A BINARY upload from a non-system caller also detects the file\'s architecture and OS so POST /v3/analyses knows whether it can run static analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large
     * Upload a file.
     * @param file The file\\\&#39;s raw bytes.
     * @param uploadFileType The kind of file being uploaded.
     * @param [forceOverwrite] Re-upload and overwrite even if a file with this hash already exists.
     */
    public v3UploadFile(file: HttpFile, uploadFileType: string, forceOverwrite?: boolean, _options?: ConfigurationOptions): Observable<UploadOutputBody> {
        return this.v3UploadFileWithHttpInfo(file, uploadFileType, forceOverwrite, _options).pipe(map((apiResponse: HttpInfo<UploadOutputBody>) => apiResponse.data));
    }

}

import { CollectionsApiRequestFactory, CollectionsApiResponseProcessor} from "../apis/CollectionsApi";
export class ObservableCollectionsApi {
    private requestFactory: CollectionsApiRequestFactory;
    private responseProcessor: CollectionsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: CollectionsApiRequestFactory,
        responseProcessor?: CollectionsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new CollectionsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new CollectionsApiResponseProcessor();
    }

    /**
     * A collection is a group of binaries that are related in some way. This endpoint creates a new collection and allows you to add tags and binaries to it. If you add tags or binaries to the collection, they will be returned in the response.
     * Creates new collection information
     * @param collectionCreateRequest
     */
    public createCollectionWithHttpInfo(collectionCreateRequest: CollectionCreateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCollectionResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCollection(collectionCreateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCollectionWithHttpInfo(rsp)));
            }));
    }

    /**
     * A collection is a group of binaries that are related in some way. This endpoint creates a new collection and allows you to add tags and binaries to it. If you add tags or binaries to the collection, they will be returned in the response.
     * Creates new collection information
     * @param collectionCreateRequest
     */
    public createCollection(collectionCreateRequest: CollectionCreateRequest, _options?: ConfigurationOptions): Observable<BaseResponseCollectionResponse> {
        return this.createCollectionWithHttpInfo(collectionCreateRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCollectionResponse>) => apiResponse.data));
    }

    /**
     * Deletes a collection
     * Deletes a collection
     * @param collectionId
     */
    public deleteCollectionWithHttpInfo(collectionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseBool>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteCollection(collectionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteCollectionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deletes a collection
     * Deletes a collection
     * @param collectionId
     */
    public deleteCollection(collectionId: number, _options?: ConfigurationOptions): Observable<BaseResponseBool> {
        return this.deleteCollectionWithHttpInfo(collectionId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseBool>) => apiResponse.data));
    }

    /**
     * Gets a single collection. The collection can include binaries and tags if requested. You can specify whether to include tags and binaries in the response by using the query string parameters defined.
     * Returns a collection
     * @param collectionId
     * @param [includeTags]
     * @param [includeBinaries]
     * @param [pageSize]
     * @param [pageNumber]
     * @param [binarySearchStr]
     */
    public getCollectionWithHttpInfo(collectionId: number, includeTags?: boolean, includeBinaries?: boolean, pageSize?: number, pageNumber?: number, binarySearchStr?: string, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCollectionResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getCollection(collectionId, includeTags, includeBinaries, pageSize, pageNumber, binarySearchStr, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getCollectionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets a single collection. The collection can include binaries and tags if requested. You can specify whether to include tags and binaries in the response by using the query string parameters defined.
     * Returns a collection
     * @param collectionId
     * @param [includeTags]
     * @param [includeBinaries]
     * @param [pageSize]
     * @param [pageNumber]
     * @param [binarySearchStr]
     */
    public getCollection(collectionId: number, includeTags?: boolean, includeBinaries?: boolean, pageSize?: number, pageNumber?: number, binarySearchStr?: string, _options?: ConfigurationOptions): Observable<BaseResponseCollectionResponse> {
        return this.getCollectionWithHttpInfo(collectionId, includeTags, includeBinaries, pageSize, pageNumber, binarySearchStr, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCollectionResponse>) => apiResponse.data));
    }

    /**
     * Returns a list of collections
     * Gets basic collections information
     * @param [searchTerm]
     * @param [filters]
     * @param [limit]
     * @param [offset]
     * @param [orderBy]
     * @param [order]
     */
    public listCollectionsWithHttpInfo(searchTerm?: string, filters?: Array<Filters>, limit?: number, offset?: number, orderBy?: AppApiRestV2CollectionsEnumsOrderBy, order?: Order, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseListCollectionResults>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listCollections(searchTerm, filters, limit, offset, orderBy, order, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listCollectionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a list of collections
     * Gets basic collections information
     * @param [searchTerm]
     * @param [filters]
     * @param [limit]
     * @param [offset]
     * @param [orderBy]
     * @param [order]
     */
    public listCollections(searchTerm?: string, filters?: Array<Filters>, limit?: number, offset?: number, orderBy?: AppApiRestV2CollectionsEnumsOrderBy, order?: Order, _options?: ConfigurationOptions): Observable<BaseResponseListCollectionResults> {
        return this.listCollectionsWithHttpInfo(searchTerm, filters, limit, offset, orderBy, order, _options).pipe(map((apiResponse: HttpInfo<BaseResponseListCollectionResults>) => apiResponse.data));
    }

    /**
     * Updates a collection, you can update the collection name, description, and scope
     * Updates a collection
     * @param collectionId
     * @param collectionUpdateRequest
     */
    public updateCollectionWithHttpInfo(collectionId: number, collectionUpdateRequest: CollectionUpdateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCollectionResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCollection(collectionId, collectionUpdateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCollectionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates a collection, you can update the collection name, description, and scope
     * Updates a collection
     * @param collectionId
     * @param collectionUpdateRequest
     */
    public updateCollection(collectionId: number, collectionUpdateRequest: CollectionUpdateRequest, _options?: ConfigurationOptions): Observable<BaseResponseCollectionResponse> {
        return this.updateCollectionWithHttpInfo(collectionId, collectionUpdateRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCollectionResponse>) => apiResponse.data));
    }

    /**
     * Updates/changes a collection binaries to whatever is provided in the request. After this update the collection will only contain the binaries provided in the request.
     * Updates a collection binaries
     * @param collectionId
     * @param collectionBinariesUpdateRequest
     */
    public updateCollectionBinariesWithHttpInfo(collectionId: number, collectionBinariesUpdateRequest: CollectionBinariesUpdateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCollectionBinariesUpdateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCollectionBinaries(collectionId, collectionBinariesUpdateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCollectionBinariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates/changes a collection binaries to whatever is provided in the request. After this update the collection will only contain the binaries provided in the request.
     * Updates a collection binaries
     * @param collectionId
     * @param collectionBinariesUpdateRequest
     */
    public updateCollectionBinaries(collectionId: number, collectionBinariesUpdateRequest: CollectionBinariesUpdateRequest, _options?: ConfigurationOptions): Observable<BaseResponseCollectionBinariesUpdateResponse> {
        return this.updateCollectionBinariesWithHttpInfo(collectionId, collectionBinariesUpdateRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCollectionBinariesUpdateResponse>) => apiResponse.data));
    }

    /**
     * Updates/changes a collection tags to whatever is provided in the request. After this update the collection will only contain the tags provided in the request.
     * Updates a collection tags
     * @param collectionId
     * @param collectionTagsUpdateRequest
     */
    public updateCollectionTagsWithHttpInfo(collectionId: number, collectionTagsUpdateRequest: CollectionTagsUpdateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCollectionTagsUpdateResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCollectionTags(collectionId, collectionTagsUpdateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCollectionTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates/changes a collection tags to whatever is provided in the request. After this update the collection will only contain the tags provided in the request.
     * Updates a collection tags
     * @param collectionId
     * @param collectionTagsUpdateRequest
     */
    public updateCollectionTags(collectionId: number, collectionTagsUpdateRequest: CollectionTagsUpdateRequest, _options?: ConfigurationOptions): Observable<BaseResponseCollectionTagsUpdateResponse> {
        return this.updateCollectionTagsWithHttpInfo(collectionId, collectionTagsUpdateRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCollectionTagsUpdateResponse>) => apiResponse.data));
    }

    /**
     * Links the supplied binaries to a collection without affecting any binaries already linked. Binary IDs already linked to the collection are ignored.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Add binaries to a collection.
     * @param collectionId
     * @param addCollectionBinariesInputBody
     */
    public v3AddCollectionBinariesWithHttpInfo(collectionId: number, addCollectionBinariesInputBody: AddCollectionBinariesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3AddCollectionBinaries(collectionId, addCollectionBinariesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3AddCollectionBinariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Links the supplied binaries to a collection without affecting any binaries already linked. Binary IDs already linked to the collection are ignored.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Add binaries to a collection.
     * @param collectionId
     * @param addCollectionBinariesInputBody
     */
    public v3AddCollectionBinaries(collectionId: number, addCollectionBinariesInputBody: AddCollectionBinariesInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3AddCollectionBinariesWithHttpInfo(collectionId, addCollectionBinariesInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Creates a new collection, optionally tagging it and linking binary IDs to it. Tags and binaries are returned in the response only when they were supplied in the request.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Create a collection.
     * @param createCollectionInputBody
     */
    public v3CreateCollectionWithHttpInfo(createCollectionInputBody: CreateCollectionInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<CreateCollectionOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CreateCollection(createCollectionInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CreateCollectionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Creates a new collection, optionally tagging it and linking binary IDs to it. Tags and binaries are returned in the response only when they were supplied in the request.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Create a collection.
     * @param createCollectionInputBody
     */
    public v3CreateCollection(createCollectionInputBody: CreateCollectionInputBody, _options?: ConfigurationOptions): Observable<CreateCollectionOutputBody> {
        return this.v3CreateCollectionWithHttpInfo(createCollectionInputBody, _options).pipe(map((apiResponse: HttpInfo<CreateCollectionOutputBody>) => apiResponse.data));
    }

    /**
     * Deletes a collection along with its binary links, tags, and hierarchy links. The binaries themselves are not deleted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete a collection.
     * @param collectionId
     */
    public v3DeleteCollectionWithHttpInfo(collectionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DeleteCollection(collectionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DeleteCollectionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deletes a collection along with its binary links, tags, and hierarchy links. The binaries themselves are not deleted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete a collection.
     * @param collectionId
     */
    public v3DeleteCollection(collectionId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DeleteCollectionWithHttpInfo(collectionId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Gets a single collection by ID. Optionally include tags and paginated binaries.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a collection.
     * @param collectionId
     * @param [includeTags]
     * @param [includeBinaries]
     * @param [pageSize]
     * @param [pageNumber]
     * @param [binarySearchStr]
     */
    public v3GetCollectionWithHttpInfo(collectionId: number, includeTags?: boolean, includeBinaries?: boolean, pageSize?: number, pageNumber?: number, binarySearchStr?: string, _options?: ConfigurationOptions): Observable<HttpInfo<GetCollectionOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetCollection(collectionId, includeTags, includeBinaries, pageSize, pageNumber, binarySearchStr, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetCollectionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets a single collection by ID. Optionally include tags and paginated binaries.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a collection.
     * @param collectionId
     * @param [includeTags]
     * @param [includeBinaries]
     * @param [pageSize]
     * @param [pageNumber]
     * @param [binarySearchStr]
     */
    public v3GetCollection(collectionId: number, includeTags?: boolean, includeBinaries?: boolean, pageSize?: number, pageNumber?: number, binarySearchStr?: string, _options?: ConfigurationOptions): Observable<GetCollectionOutputBody> {
        return this.v3GetCollectionWithHttpInfo(collectionId, includeTags, includeBinaries, pageSize, pageNumber, binarySearchStr, _options).pipe(map((apiResponse: HttpInfo<GetCollectionOutputBody>) => apiResponse.data));
    }

    /**
     * Returns a page of the analyses of the collection\'s binaries, in the same shape and with the same filters, ordering and pagination as `GET /v3/analyses`. Only analyses the caller could list there are returned. Returns 404 when the collection does not exist or the caller cannot read it.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the analyses in a collection
     * @param collectionId Collection ID
     * @param [searchTerm]
     * @param [analysisScope] Leave empty to search your own, your team\&#39;s, all public analyses and those shared with you. SHARED_WITH_ME restricts to analyses another user or team gave you access to
     * @param [status]
     * @param [modelName]
     * @param [usernames]
     * @param [sha256Hash]
     * @param [binaryId] Restrict to analyses of this binary. A binary can carry more than one analysis; they are returned newest first under the default sort
     * @param [platform] Restrict to binaries running on one of these operating-system platforms. Matches the uploader\&#39;s override when they set one, the detected platform otherwise; a binary with neither is never matched. Leave empty for no filter
     * @param [architecture] Restrict to binaries built for one of these instruction-set architectures. Resolved the same way as platform. Leave empty for no filter
     * @param [pageSize]
     * @param [nextPageToken] Forward-pagination cursor from a prior response. When set, order_by/order are taken from the token (the sort cannot change mid-pagination).
     * @param [orderBy]
     * @param [order]
     */
    public v3ListCollectionAnalysesWithHttpInfo(collectionId: number, searchTerm?: string, analysisScope?: Array<'PRIVATE' | 'PUBLIC' | 'TEAM' | 'SHARED_WITH_ME'>, status?: Array<'Uploaded' | 'Queued' | 'Complete' | 'Error' | 'Processing'>, modelName?: Array<string>, usernames?: Array<string>, sha256Hash?: string, binaryId?: number, platform?: Array<'windows' | 'linux' | 'android'>, architecture?: Array<'x86_64' | 'x86_32' | 'arm_64'>, pageSize?: number, nextPageToken?: string, orderBy?: 'created' | 'binary_name' | 'binary_size', order?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<HttpInfo<ListAnalysesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListCollectionAnalyses(collectionId, searchTerm, analysisScope, status, modelName, usernames, sha256Hash, binaryId, platform, architecture, pageSize, nextPageToken, orderBy, order, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListCollectionAnalysesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a page of the analyses of the collection\'s binaries, in the same shape and with the same filters, ordering and pagination as `GET /v3/analyses`. Only analyses the caller could list there are returned. Returns 404 when the collection does not exist or the caller cannot read it.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the analyses in a collection
     * @param collectionId Collection ID
     * @param [searchTerm]
     * @param [analysisScope] Leave empty to search your own, your team\&#39;s, all public analyses and those shared with you. SHARED_WITH_ME restricts to analyses another user or team gave you access to
     * @param [status]
     * @param [modelName]
     * @param [usernames]
     * @param [sha256Hash]
     * @param [binaryId] Restrict to analyses of this binary. A binary can carry more than one analysis; they are returned newest first under the default sort
     * @param [platform] Restrict to binaries running on one of these operating-system platforms. Matches the uploader\&#39;s override when they set one, the detected platform otherwise; a binary with neither is never matched. Leave empty for no filter
     * @param [architecture] Restrict to binaries built for one of these instruction-set architectures. Resolved the same way as platform. Leave empty for no filter
     * @param [pageSize]
     * @param [nextPageToken] Forward-pagination cursor from a prior response. When set, order_by/order are taken from the token (the sort cannot change mid-pagination).
     * @param [orderBy]
     * @param [order]
     */
    public v3ListCollectionAnalyses(collectionId: number, searchTerm?: string, analysisScope?: Array<'PRIVATE' | 'PUBLIC' | 'TEAM' | 'SHARED_WITH_ME'>, status?: Array<'Uploaded' | 'Queued' | 'Complete' | 'Error' | 'Processing'>, modelName?: Array<string>, usernames?: Array<string>, sha256Hash?: string, binaryId?: number, platform?: Array<'windows' | 'linux' | 'android'>, architecture?: Array<'x86_64' | 'x86_32' | 'arm_64'>, pageSize?: number, nextPageToken?: string, orderBy?: 'created' | 'binary_name' | 'binary_size', order?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<ListAnalysesOutputBody> {
        return this.v3ListCollectionAnalysesWithHttpInfo(collectionId, searchTerm, analysisScope, status, modelName, usernames, sha256Hash, binaryId, platform, architecture, pageSize, nextPageToken, orderBy, order, _options).pipe(map((apiResponse: HttpInfo<ListAnalysesOutputBody>) => apiResponse.data));
    }

    /**
     * Lists collections accessible to the authenticated user. Supports search by collection name, contained binary name/SHA-256, tags, owner, filtering, ordering, and pagination.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List collections.
     * @param [searchTerm] Partial or full collection name to search for
     * @param [binaryName] Only return Collections containing a Binary whose name contains this
     * @param [binarySha256] Only return Collections containing a Binary whose SHA-256 hash contains this
     * @param [tags] Only return Collections carrying at least one of these Tags
     * @param [userIds] Restrict results to Collections owned by one of these user IDs
     * @param [filters]
     * @param [limit]
     * @param [offset]
     * @param [orderBy]
     * @param [order]
     */
    public v3ListCollectionsWithHttpInfo(searchTerm?: string, binaryName?: string, binarySha256?: string, tags?: Array<string>, userIds?: Array<number>, filters?: Array<'official_only' | 'user_only' | 'team_only' | 'public_only' | 'hide_empty'>, limit?: number, offset?: number, orderBy?: 'created' | 'collection' | 'collection_size' | 'updated' | 'owner', order?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<HttpInfo<ListCollectionsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListCollections(searchTerm, binaryName, binarySha256, tags, userIds, filters, limit, offset, orderBy, order, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListCollectionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists collections accessible to the authenticated user. Supports search by collection name, contained binary name/SHA-256, tags, owner, filtering, ordering, and pagination.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List collections.
     * @param [searchTerm] Partial or full collection name to search for
     * @param [binaryName] Only return Collections containing a Binary whose name contains this
     * @param [binarySha256] Only return Collections containing a Binary whose SHA-256 hash contains this
     * @param [tags] Only return Collections carrying at least one of these Tags
     * @param [userIds] Restrict results to Collections owned by one of these user IDs
     * @param [filters]
     * @param [limit]
     * @param [offset]
     * @param [orderBy]
     * @param [order]
     */
    public v3ListCollections(searchTerm?: string, binaryName?: string, binarySha256?: string, tags?: Array<string>, userIds?: Array<number>, filters?: Array<'official_only' | 'user_only' | 'team_only' | 'public_only' | 'hide_empty'>, limit?: number, offset?: number, orderBy?: 'created' | 'collection' | 'collection_size' | 'updated' | 'owner', order?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<ListCollectionsOutputBody> {
        return this.v3ListCollectionsWithHttpInfo(searchTerm, binaryName, binarySha256, tags, userIds, filters, limit, offset, orderBy, order, _options).pipe(map((apiResponse: HttpInfo<ListCollectionsOutputBody>) => apiResponse.data));
    }

    /**
     * Updates a collection\'s name, description, and/or scope. Omitted fields keep their existing values.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Update a collection.
     * @param collectionId
     * @param patchCollectionInputBody
     */
    public v3PatchCollectionWithHttpInfo(collectionId: number, patchCollectionInputBody: PatchCollectionInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<PatchCollectionOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3PatchCollection(collectionId, patchCollectionInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3PatchCollectionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates a collection\'s name, description, and/or scope. Omitted fields keep their existing values.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Update a collection.
     * @param collectionId
     * @param patchCollectionInputBody
     */
    public v3PatchCollection(collectionId: number, patchCollectionInputBody: PatchCollectionInputBody, _options?: ConfigurationOptions): Observable<PatchCollectionOutputBody> {
        return this.v3PatchCollectionWithHttpInfo(collectionId, patchCollectionInputBody, _options).pipe(map((apiResponse: HttpInfo<PatchCollectionOutputBody>) => apiResponse.data));
    }

    /**
     * Replaces the binaries linked to a collection with the supplied list. Binaries not present in the request are removed. All supplied binary IDs must belong to the same model as the collection.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Replace the binaries in a collection.
     * @param collectionId
     * @param patchCollectionBinariesInputBody
     */
    public v3PatchCollectionBinariesWithHttpInfo(collectionId: number, patchCollectionBinariesInputBody: PatchCollectionBinariesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<PatchCollectionBinariesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3PatchCollectionBinaries(collectionId, patchCollectionBinariesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3PatchCollectionBinariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Replaces the binaries linked to a collection with the supplied list. Binaries not present in the request are removed. All supplied binary IDs must belong to the same model as the collection.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Replace the binaries in a collection.
     * @param collectionId
     * @param patchCollectionBinariesInputBody
     */
    public v3PatchCollectionBinaries(collectionId: number, patchCollectionBinariesInputBody: PatchCollectionBinariesInputBody, _options?: ConfigurationOptions): Observable<PatchCollectionBinariesOutputBody> {
        return this.v3PatchCollectionBinariesWithHttpInfo(collectionId, patchCollectionBinariesInputBody, _options).pipe(map((apiResponse: HttpInfo<PatchCollectionBinariesOutputBody>) => apiResponse.data));
    }

    /**
     * Replaces the tags on a collection with the supplied list. Tags not present in the request are removed. Empty or whitespace-only tags are filtered; duplicates are deduplicated.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Replace the tags on a collection.
     * @param collectionId
     * @param patchCollectionTagsInputBody
     */
    public v3PatchCollectionTagsWithHttpInfo(collectionId: number, patchCollectionTagsInputBody: PatchCollectionTagsInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<PatchCollectionTagsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3PatchCollectionTags(collectionId, patchCollectionTagsInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3PatchCollectionTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Replaces the tags on a collection with the supplied list. Tags not present in the request are removed. Empty or whitespace-only tags are filtered; duplicates are deduplicated.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Replace the tags on a collection.
     * @param collectionId
     * @param patchCollectionTagsInputBody
     */
    public v3PatchCollectionTags(collectionId: number, patchCollectionTagsInputBody: PatchCollectionTagsInputBody, _options?: ConfigurationOptions): Observable<PatchCollectionTagsOutputBody> {
        return this.v3PatchCollectionTagsWithHttpInfo(collectionId, patchCollectionTagsInputBody, _options).pipe(map((apiResponse: HttpInfo<PatchCollectionTagsOutputBody>) => apiResponse.data));
    }

    /**
     * Unlinks the supplied binaries from a collection without affecting any other binaries linked to it. Binary IDs not linked to the collection are ignored.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Remove binaries from a collection.
     * @param collectionId
     * @param removeCollectionBinariesInputBody
     */
    public v3RemoveCollectionBinariesWithHttpInfo(collectionId: number, removeCollectionBinariesInputBody: RemoveCollectionBinariesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RemoveCollectionBinaries(collectionId, removeCollectionBinariesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RemoveCollectionBinariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Unlinks the supplied binaries from a collection without affecting any other binaries linked to it. Binary IDs not linked to the collection are ignored.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Remove binaries from a collection.
     * @param collectionId
     * @param removeCollectionBinariesInputBody
     */
    public v3RemoveCollectionBinaries(collectionId: number, removeCollectionBinariesInputBody: RemoveCollectionBinariesInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3RemoveCollectionBinariesWithHttpInfo(collectionId, removeCollectionBinariesInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

}

import { ConfigApiRequestFactory, ConfigApiResponseProcessor} from "../apis/ConfigApi";
export class ObservableConfigApi {
    private requestFactory: ConfigApiRequestFactory;
    private responseProcessor: ConfigApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ConfigApiRequestFactory,
        responseProcessor?: ConfigApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ConfigApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ConfigApiResponseProcessor();
    }

    /**
     * General configuration endpoint
     * Get Config
     */
    public getConfigWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseConfigResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getConfig(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getConfigWithHttpInfo(rsp)));
            }));
    }

    /**
     * General configuration endpoint
     * Get Config
     */
    public getConfig(_options?: ConfigurationOptions): Observable<BaseResponseConfigResponse> {
        return this.getConfigWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<BaseResponseConfigResponse>) => apiResponse.data));
    }

    /**
     * Returns the settings a client needs to configure itself: where to send users to view results, the largest binary the calling user may submit, and what AI decompilation supports. The size limit reflects the caller\'s own role and tier.
     * Get client configuration.
     */
    public v3GetConfigWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<GetConfigOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetConfig(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetConfigWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the settings a client needs to configure itself: where to send users to view results, the largest binary the calling user may submit, and what AI decompilation supports. The size limit reflects the caller\'s own role and tier.
     * Get client configuration.
     */
    public v3GetConfig(_options?: ConfigurationOptions): Observable<GetConfigOutputBody> {
        return this.v3GetConfigWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<GetConfigOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the models a new analysis can be run on, by base name — the architecture and platform variants a model is built for are collapsed into one entry, and models no longer offered are omitted.  **Error codes:** - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get the models available for analysis.
     */
    public v3GetModelsWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<GetModelsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetModels(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetModelsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the models a new analysis can be run on, by base name — the architecture and platform variants a model is built for are collapsed into one entry, and models no longer offered are omitted.  **Error codes:** - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get the models available for analysis.
     */
    public v3GetModels(_options?: ConfigurationOptions): Observable<GetModelsOutputBody> {
        return this.v3GetModelsWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<GetModelsOutputBody>) => apiResponse.data));
    }

}

import { ConversationsApiRequestFactory, ConversationsApiResponseProcessor} from "../apis/ConversationsApi";
export class ObservableConversationsApi {
    private requestFactory: ConversationsApiRequestFactory;
    private responseProcessor: ConversationsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ConversationsApiRequestFactory,
        responseProcessor?: ConversationsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ConversationsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ConversationsApiResponseProcessor();
    }

    /**
     * Cancels the currently active agentic run for the given conversation. Returns 404 if no run is in progress.  **Error codes:** - `404` [`CONVERSATION_NOT_FOUND`](/errors/CONVERSATION_NOT_FOUND) — Conversation Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NO_ACTIVE_RUN`](/errors/NO_ACTIVE_RUN) — No Active Run
     * Cancel an active run
     * @param id Conversation UUID
     */
    public cancelRunWithHttpInfo(id: string, _options?: ConfigurationOptions): Observable<HttpInfo<StatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.cancelRun(id, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.cancelRunWithHttpInfo(rsp)));
            }));
    }

    /**
     * Cancels the currently active agentic run for the given conversation. Returns 404 if no run is in progress.  **Error codes:** - `404` [`CONVERSATION_NOT_FOUND`](/errors/CONVERSATION_NOT_FOUND) — Conversation Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NO_ACTIVE_RUN`](/errors/NO_ACTIVE_RUN) — No Active Run
     * Cancel an active run
     * @param id Conversation UUID
     */
    public cancelRun(id: string, _options?: ConfigurationOptions): Observable<StatusResponse> {
        return this.cancelRunWithHttpInfo(id, _options).pipe(map((apiResponse: HttpInfo<StatusResponse>) => apiResponse.data));
    }

    /**
     * Responds to a pending tool confirmation request. The agent pauses before executing certain tools and emits a `TOOL_CONFIRMATION_REQUIRED` event. Use this endpoint to approve or reject the tool call. Returns 404 if no confirmation is pending.  **Error codes:** - `404` [`CONVERSATION_NOT_FOUND`](/errors/CONVERSATION_NOT_FOUND) — Conversation Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NO_PENDING_CONFIRMATION`](/errors/NO_PENDING_CONFIRMATION) — No Pending Confirmation
     * Approve or reject a pending tool confirmation
     * @param id Conversation UUID
     * @param confirmToolInputBody
     */
    public confirmToolWithHttpInfo(id: string, confirmToolInputBody: ConfirmToolInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<StatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.confirmTool(id, confirmToolInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.confirmToolWithHttpInfo(rsp)));
            }));
    }

    /**
     * Responds to a pending tool confirmation request. The agent pauses before executing certain tools and emits a `TOOL_CONFIRMATION_REQUIRED` event. Use this endpoint to approve or reject the tool call. Returns 404 if no confirmation is pending.  **Error codes:** - `404` [`CONVERSATION_NOT_FOUND`](/errors/CONVERSATION_NOT_FOUND) — Conversation Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NO_PENDING_CONFIRMATION`](/errors/NO_PENDING_CONFIRMATION) — No Pending Confirmation
     * Approve or reject a pending tool confirmation
     * @param id Conversation UUID
     * @param confirmToolInputBody
     */
    public confirmTool(id: string, confirmToolInputBody: ConfirmToolInputBody, _options?: ConfigurationOptions): Observable<StatusResponse> {
        return this.confirmToolWithHttpInfo(id, confirmToolInputBody, _options).pipe(map((apiResponse: HttpInfo<StatusResponse>) => apiResponse.data));
    }

    /**
     * Creates a new conversation for the authenticated user. Optionally include a binary analysis context to scope the assistant to a specific analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Create a new conversation
     * @param createConversationRequest
     */
    public createConversationWithHttpInfo(createConversationRequest: CreateConversationRequest, _options?: ConfigurationOptions): Observable<HttpInfo<Conversation>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createConversation(createConversationRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createConversationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Creates a new conversation for the authenticated user. Optionally include a binary analysis context to scope the assistant to a specific analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Create a new conversation
     * @param createConversationRequest
     */
    public createConversation(createConversationRequest: CreateConversationRequest, _options?: ConfigurationOptions): Observable<Conversation> {
        return this.createConversationWithHttpInfo(createConversationRequest, _options).pipe(map((apiResponse: HttpInfo<Conversation>) => apiResponse.data));
    }

    /**
     * Returns the conversation metadata along with all persisted events. Useful for reconstructing the full conversation history on page load.  **Error codes:** - `400` [`INVALID_CONVERSATION_ID`](/errors/INVALID_CONVERSATION_ID) — Invalid Conversation ID - `404` [`CONVERSATION_NOT_FOUND`](/errors/CONVERSATION_NOT_FOUND) — Conversation Not Found
     * Get a conversation with its events
     * @param id Conversation UUID
     */
    public getConversationWithHttpInfo(id: string, _options?: ConfigurationOptions): Observable<HttpInfo<ConversationWithEvents>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getConversation(id, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getConversationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the conversation metadata along with all persisted events. Useful for reconstructing the full conversation history on page load.  **Error codes:** - `400` [`INVALID_CONVERSATION_ID`](/errors/INVALID_CONVERSATION_ID) — Invalid Conversation ID - `404` [`CONVERSATION_NOT_FOUND`](/errors/CONVERSATION_NOT_FOUND) — Conversation Not Found
     * Get a conversation with its events
     * @param id Conversation UUID
     */
    public getConversation(id: string, _options?: ConfigurationOptions): Observable<ConversationWithEvents> {
        return this.getConversationWithHttpInfo(id, _options).pipe(map((apiResponse: HttpInfo<ConversationWithEvents>) => apiResponse.data));
    }

    /**
     * Returns all conversations owned by the authenticated user, ordered by most recently updated.
     * List conversations for the authenticated user
     */
    public listConversationsWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<Array<Conversation>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listConversations(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listConversationsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns all conversations owned by the authenticated user, ordered by most recently updated.
     * List conversations for the authenticated user
     */
    public listConversations(_options?: ConfigurationOptions): Observable<Array<Conversation>> {
        return this.listConversationsWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<Array<Conversation>>) => apiResponse.data));
    }

    /**
     * Sends a user message to the conversation and kicks off an agentic processing loop in the background. Returns immediately with 202 Accepted. Subscribe to `/v2/conversations/{id}/events` via SSE to receive real-time updates including text deltas, tool calls, and run lifecycle events. Returns 409 while the analysis in the context is not Complete.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `400` [`INVALID_CONVERSATION_ID`](/errors/INVALID_CONVERSATION_ID) — Invalid Conversation ID - `404` [`CONVERSATION_NOT_FOUND`](/errors/CONVERSATION_NOT_FOUND) — Conversation Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `402` [`INVESTIGATION_BUDGET_SPENT`](/errors/INVESTIGATION_BUDGET_SPENT) — Investigation Budget Spent - `409` [`RUN_ALREADY_ACTIVE`](/errors/RUN_ALREADY_ACTIVE) — Run Already Active - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Send a message and start an agentic run
     * @param id Conversation UUID
     * @param sendMessageRequest
     */
    public sendMessageWithHttpInfo(id: string, sendMessageRequest: SendMessageRequest, _options?: ConfigurationOptions): Observable<HttpInfo<StatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.sendMessage(id, sendMessageRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.sendMessageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Sends a user message to the conversation and kicks off an agentic processing loop in the background. Returns immediately with 202 Accepted. Subscribe to `/v2/conversations/{id}/events` via SSE to receive real-time updates including text deltas, tool calls, and run lifecycle events. Returns 409 while the analysis in the context is not Complete.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `400` [`INVALID_CONVERSATION_ID`](/errors/INVALID_CONVERSATION_ID) — Invalid Conversation ID - `404` [`CONVERSATION_NOT_FOUND`](/errors/CONVERSATION_NOT_FOUND) — Conversation Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `402` [`INVESTIGATION_BUDGET_SPENT`](/errors/INVESTIGATION_BUDGET_SPENT) — Investigation Budget Spent - `409` [`RUN_ALREADY_ACTIVE`](/errors/RUN_ALREADY_ACTIVE) — Run Already Active - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Send a message and start an agentic run
     * @param id Conversation UUID
     * @param sendMessageRequest
     */
    public sendMessage(id: string, sendMessageRequest: SendMessageRequest, _options?: ConfigurationOptions): Observable<StatusResponse> {
        return this.sendMessageWithHttpInfo(id, sendMessageRequest, _options).pipe(map((apiResponse: HttpInfo<StatusResponse>) => apiResponse.data));
    }

    /**
     * Opens a Server-Sent Events stream for the given conversation. Events include run lifecycle updates, streaming text deltas, tool call progress, and more. Use the `last_event_id` query parameter to replay missed events after a reconnection.
     * Stream conversation events (SSE)
     * @param id Conversation UUID
     * @param [lastEventId] Replay events after this ID
     */
    public streamEventsWithHttpInfo(id: string, lastEventId?: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<StreamEvents200ResponseInner>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.streamEvents(id, lastEventId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.streamEventsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Opens a Server-Sent Events stream for the given conversation. Events include run lifecycle updates, streaming text deltas, tool call progress, and more. Use the `last_event_id` query parameter to replay missed events after a reconnection.
     * Stream conversation events (SSE)
     * @param id Conversation UUID
     * @param [lastEventId] Replay events after this ID
     */
    public streamEvents(id: string, lastEventId?: number, _options?: ConfigurationOptions): Observable<Array<StreamEvents200ResponseInner>> {
        return this.streamEventsWithHttpInfo(id, lastEventId, _options).pipe(map((apiResponse: HttpInfo<Array<StreamEvents200ResponseInner>>) => apiResponse.data));
    }

}

import { DataTypesApiRequestFactory, DataTypesApiResponseProcessor} from "../apis/DataTypesApi";
export class ObservableDataTypesApi {
    private requestFactory: DataTypesApiRequestFactory;
    private responseProcessor: DataTypesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: DataTypesApiRequestFactory,
        responseProcessor?: DataTypesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new DataTypesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new DataTypesApiResponseProcessor();
    }

    /**
     * Replaces each target function\'s signature with a copy of its source\'s parameters, return type and calling convention. Every target must belong to this analysis; a source may belong to any analysis the caller can read. The whole request is rejected if any pair is invalid.  A `data_type_id` means nothing outside the analysis that issued it, so the types a copied signature needs are resolved against this analysis by namespace, name and kind. A type this analysis already has under that key has its definition replaced by the source\'s; a type it lacks is created. Copied signatures get a `source_type` of `USER` and a `source_function_id`, and their previous value is retained. Returns 409 until the analysis and the analysis of every source function are Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Copy function signatures
     * @param analysisId Analysis ID
     * @param copyFunctionSignaturesInputBody
     */
    public v3CopyFunctionSignaturesWithHttpInfo(analysisId: number, copyFunctionSignaturesInputBody: CopyFunctionSignaturesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<CopyFunctionSignaturesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CopyFunctionSignatures(analysisId, copyFunctionSignaturesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CopyFunctionSignaturesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Replaces each target function\'s signature with a copy of its source\'s parameters, return type and calling convention. Every target must belong to this analysis; a source may belong to any analysis the caller can read. The whole request is rejected if any pair is invalid.  A `data_type_id` means nothing outside the analysis that issued it, so the types a copied signature needs are resolved against this analysis by namespace, name and kind. A type this analysis already has under that key has its definition replaced by the source\'s; a type it lacks is created. Copied signatures get a `source_type` of `USER` and a `source_function_id`, and their previous value is retained. Returns 409 until the analysis and the analysis of every source function are Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Copy function signatures
     * @param analysisId Analysis ID
     * @param copyFunctionSignaturesInputBody
     */
    public v3CopyFunctionSignatures(analysisId: number, copyFunctionSignaturesInputBody: CopyFunctionSignaturesInputBody, _options?: ConfigurationOptions): Observable<CopyFunctionSignaturesOutputBody> {
        return this.v3CopyFunctionSignaturesWithHttpInfo(analysisId, copyFunctionSignaturesInputBody, _options).pipe(map((apiResponse: HttpInfo<CopyFunctionSignaturesOutputBody>) => apiResponse.data));
    }

    /**
     * Adds user-authored types to an analysis. Many types can be created in one request; the whole request is rejected if any of them is invalid. Ids are assigned by the server and returned here. Stored types get a `source_type` of `USER`. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Create an analysis\'s data types
     * @param analysisId Analysis ID
     * @param createAnalysisDataTypesInputBody
     */
    public v3CreateAnalysisDataTypesWithHttpInfo(analysisId: number, createAnalysisDataTypesInputBody: CreateAnalysisDataTypesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisDataTypesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CreateAnalysisDataTypes(analysisId, createAnalysisDataTypesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CreateAnalysisDataTypesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Adds user-authored types to an analysis. Many types can be created in one request; the whole request is rejected if any of them is invalid. Ids are assigned by the server and returned here. Stored types get a `source_type` of `USER`. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Create an analysis\'s data types
     * @param analysisId Analysis ID
     * @param createAnalysisDataTypesInputBody
     */
    public v3CreateAnalysisDataTypes(analysisId: number, createAnalysisDataTypesInputBody: CreateAnalysisDataTypesInputBody, _options?: ConfigurationOptions): Observable<AnalysisDataTypesOutputBody> {
        return this.v3CreateAnalysisDataTypesWithHttpInfo(analysisId, createAnalysisDataTypesInputBody, _options).pipe(map((apiResponse: HttpInfo<AnalysisDataTypesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns a single data type by its `data_type_id`, byte-identical to the entry the data types list returns for it — same variant, same fields, same definition — so a client can cache and invalidate rows from either endpoint interchangeably.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get one of an analysis\'s data types
     * @param analysisId Analysis ID
     * @param dataTypeId Data type ID, as returned by the data types list for this analysis. 0 is a valid id.
     */
    public v3GetAnalysisDataTypeWithHttpInfo(analysisId: number, dataTypeId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DataTypeEntry>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisDataType(analysisId, dataTypeId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisDataTypeWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a single data type by its `data_type_id`, byte-identical to the entry the data types list returns for it — same variant, same fields, same definition — so a client can cache and invalidate rows from either endpoint interchangeably.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get one of an analysis\'s data types
     * @param analysisId Analysis ID
     * @param dataTypeId Data type ID, as returned by the data types list for this analysis. 0 is a valid id.
     */
    public v3GetAnalysisDataType(analysisId: number, dataTypeId: number, _options?: ConfigurationOptions): Observable<DataTypeEntry> {
        return this.v3GetAnalysisDataTypeWithHttpInfo(analysisId, dataTypeId, _options).pipe(map((apiResponse: HttpInfo<DataTypeEntry>) => apiResponse.data));
    }

    /**
     * The versions a data type has held, newest first, each attributed to the edit that wrote it. The first value is the current value.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a data type\'s edit history
     * @param analysisId Analysis ID
     * @param dataTypeId Data type ID, as returned by the data types list for this analysis. 0 is a valid id.
     */
    public v3GetAnalysisDataTypeHistoryWithHttpInfo(analysisId: number, dataTypeId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetDataTypeHistoryBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisDataTypeHistory(analysisId, dataTypeId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisDataTypeHistoryWithHttpInfo(rsp)));
            }));
    }

    /**
     * The versions a data type has held, newest first, each attributed to the edit that wrote it. The first value is the current value.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a data type\'s edit history
     * @param analysisId Analysis ID
     * @param dataTypeId Data type ID, as returned by the data types list for this analysis. 0 is a valid id.
     */
    public v3GetAnalysisDataTypeHistory(analysisId: number, dataTypeId: number, _options?: ConfigurationOptions): Observable<GetDataTypeHistoryBody> {
        return this.v3GetAnalysisDataTypeHistoryWithHttpInfo(analysisId, dataTypeId, _options).pipe(map((apiResponse: HttpInfo<GetDataTypeHistoryBody>) => apiResponse.data));
    }

    /**
     * Returns the extracted signature for one function: its parameters, return type and calling convention. Pass `include_data_types=true` to also get the data types it names.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a function\'s signature
     * @param analysisId Analysis ID
     * @param functionId Function ID
     * @param [includeDataTypes] Include the data types the signature names in the response.
     */
    public v3GetFunctionSignatureWithHttpInfo(analysisId: number, functionId: number, includeDataTypes?: boolean, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionSignatureBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetFunctionSignature(analysisId, functionId, includeDataTypes, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetFunctionSignatureWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the extracted signature for one function: its parameters, return type and calling convention. Pass `include_data_types=true` to also get the data types it names.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a function\'s signature
     * @param analysisId Analysis ID
     * @param functionId Function ID
     * @param [includeDataTypes] Include the data types the signature names in the response.
     */
    public v3GetFunctionSignature(analysisId: number, functionId: number, includeDataTypes?: boolean, _options?: ConfigurationOptions): Observable<FunctionSignatureBody> {
        return this.v3GetFunctionSignatureWithHttpInfo(analysisId, functionId, includeDataTypes, _options).pipe(map((apiResponse: HttpInfo<FunctionSignatureBody>) => apiResponse.data));
    }

    /**
     * The versions a function\'s signature has held, newest first, each attributed to the edit that wrote it. The first value is the current value.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a function signature\'s edit history
     * @param analysisId Analysis ID
     * @param functionId Function ID
     */
    public v3GetFunctionSignatureHistoryWithHttpInfo(analysisId: number, functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetFunctionSignatureHistoryBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetFunctionSignatureHistory(analysisId, functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetFunctionSignatureHistoryWithHttpInfo(rsp)));
            }));
    }

    /**
     * The versions a function\'s signature has held, newest first, each attributed to the edit that wrote it. The first value is the current value.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a function signature\'s edit history
     * @param analysisId Analysis ID
     * @param functionId Function ID
     */
    public v3GetFunctionSignatureHistory(analysisId: number, functionId: number, _options?: ConfigurationOptions): Observable<GetFunctionSignatureHistoryBody> {
        return this.v3GetFunctionSignatureHistoryWithHttpInfo(analysisId, functionId, _options).pipe(map((apiResponse: HttpInfo<GetFunctionSignatureHistoryBody>) => apiResponse.data));
    }

    /**
     * Paginated, filterable list of the data types extracted from the binary — structs, unions, enums, typedefs and the rest. Every entry carries its full definition, so paging this list once resolves every `data_type_id` a definition or signature refers to; no follow-up request per id is needed.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List an analysis\'s data types
     * @param analysisId Analysis ID
     * @param [offset] Pagination offset.
     * @param [limit] Page size.
     * @param [kind] Only return types of these kinds. Repeat for more than one; empty means no filter.
     * @param [namespace] Only return types in these namespaces, matched exactly. Omit for no filter; pass an empty value (namespace&#x3D;) for the binary\&#39;s own types, which have no namespace.
     * @param [search] Only return types whose name contains this term. Wildcards in the term are matched literally.
     * @param [sourceType] Only return types from these sources. Empty means no filter.
     * @param [orderBy] Field to order by. name orders by namespace, then name, then kind; size orders by size with types of unknown size last, then by namespace, name and kind.
     * @param [order] Sort direction.
     */
    public v3ListAnalysisDataTypesWithHttpInfo(analysisId: number, offset?: number, limit?: number, kind?: Array<'STRUCT' | 'UNION' | 'ENUM' | 'TYPEDEF' | 'POINTER' | 'ARRAY' | 'FUNCTION_DEFINITION' | 'BITFIELD' | 'BASE' | 'UNKNOWN'>, namespace?: Array<string>, search?: string, sourceType?: Array<'SYSTEM' | 'USER' | 'AUTO_UNSTRIP' | 'AI_DECOMP'>, orderBy?: 'name' | 'size', order?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<HttpInfo<ListAnalysisDataTypesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListAnalysisDataTypes(analysisId, offset, limit, kind, namespace, search, sourceType, orderBy, order, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListAnalysisDataTypesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Paginated, filterable list of the data types extracted from the binary — structs, unions, enums, typedefs and the rest. Every entry carries its full definition, so paging this list once resolves every `data_type_id` a definition or signature refers to; no follow-up request per id is needed.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List an analysis\'s data types
     * @param analysisId Analysis ID
     * @param [offset] Pagination offset.
     * @param [limit] Page size.
     * @param [kind] Only return types of these kinds. Repeat for more than one; empty means no filter.
     * @param [namespace] Only return types in these namespaces, matched exactly. Omit for no filter; pass an empty value (namespace&#x3D;) for the binary\&#39;s own types, which have no namespace.
     * @param [search] Only return types whose name contains this term. Wildcards in the term are matched literally.
     * @param [sourceType] Only return types from these sources. Empty means no filter.
     * @param [orderBy] Field to order by. name orders by namespace, then name, then kind; size orders by size with types of unknown size last, then by namespace, name and kind.
     * @param [order] Sort direction.
     */
    public v3ListAnalysisDataTypes(analysisId: number, offset?: number, limit?: number, kind?: Array<'STRUCT' | 'UNION' | 'ENUM' | 'TYPEDEF' | 'POINTER' | 'ARRAY' | 'FUNCTION_DEFINITION' | 'BITFIELD' | 'BASE' | 'UNKNOWN'>, namespace?: Array<string>, search?: string, sourceType?: Array<'SYSTEM' | 'USER' | 'AUTO_UNSTRIP' | 'AI_DECOMP'>, orderBy?: 'name' | 'size', order?: 'ASC' | 'DESC', _options?: ConfigurationOptions): Observable<ListAnalysisDataTypesOutputBody> {
        return this.v3ListAnalysisDataTypesWithHttpInfo(analysisId, offset, limit, kind, namespace, search, sourceType, orderBy, order, _options).pipe(map((apiResponse: HttpInfo<ListAnalysisDataTypesOutputBody>) => apiResponse.data));
    }

    /**
     * Functions that use this data type, each listed once with how it uses it in `usage_kinds`: in its signature (return or parameter type), in-line (its AI decompilation names the type in its code), or as a member (its AI decompilation reads a struct or union member of this type, or it references a global variable of this type).  A function using a pointer to, typedef of or array of the type uses the type too, so a function taking `sockaddr_in *` is listed under `sockaddr_in`. The reverse does not hold: a function using `sockaddr_in` is not listed under `sockaddr_in *`.  In-line and member uses come from a function\'s latest AI decompilation, so a function not decompiled since this was introduced shows only its signature and global variable uses. Ordered by function ID. There is no total count; page with `after_function_id`.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List the functions using a data type
     * @param analysisId Analysis ID
     * @param dataTypeId Data type ID, as returned by the data types list for this analysis. 0 is a valid id.
     * @param [pageSize] Page size.
     * @param [afterFunctionId] Return functions with an ID greater than this. Pass the previous page\&#39;s next_after_function_id; 0 starts at the first function.
     */
    public v3ListDataTypeFunctionsWithHttpInfo(analysisId: number, dataTypeId: number, pageSize?: number, afterFunctionId?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListDataTypeFunctionsBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListDataTypeFunctions(analysisId, dataTypeId, pageSize, afterFunctionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListDataTypeFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Functions that use this data type, each listed once with how it uses it in `usage_kinds`: in its signature (return or parameter type), in-line (its AI decompilation names the type in its code), or as a member (its AI decompilation reads a struct or union member of this type, or it references a global variable of this type).  A function using a pointer to, typedef of or array of the type uses the type too, so a function taking `sockaddr_in *` is listed under `sockaddr_in`. The reverse does not hold: a function using `sockaddr_in` is not listed under `sockaddr_in *`.  In-line and member uses come from a function\'s latest AI decompilation, so a function not decompiled since this was introduced shows only its signature and global variable uses. Ordered by function ID. There is no total count; page with `after_function_id`.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List the functions using a data type
     * @param analysisId Analysis ID
     * @param dataTypeId Data type ID, as returned by the data types list for this analysis. 0 is a valid id.
     * @param [pageSize] Page size.
     * @param [afterFunctionId] Return functions with an ID greater than this. Pass the previous page\&#39;s next_after_function_id; 0 starts at the first function.
     */
    public v3ListDataTypeFunctions(analysisId: number, dataTypeId: number, pageSize?: number, afterFunctionId?: number, _options?: ConfigurationOptions): Observable<ListDataTypeFunctionsBody> {
        return this.v3ListDataTypeFunctionsWithHttpInfo(analysisId, dataTypeId, pageSize, afterFunctionId, _options).pipe(map((apiResponse: HttpInfo<ListDataTypeFunctionsBody>) => apiResponse.data));
    }

    /**
     * Returns the extracted signature for each supplied function ID, in request order. The functions need not share an analysis; each entry names the analysis its `data_type_id`s resolve against. Pass `include_data_types=true` to also get those data types, grouped by analysis. The caller must have read access to every function or the request is rejected.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Get signatures for many functions
     * @param functionIds Function IDs to fetch signatures for.
     * @param [includeDataTypes] Include the data types the signatures name in the response.
     */
    public v3ListFunctionSignaturesWithHttpInfo(functionIds: Array<number>, includeDataTypes?: boolean, _options?: ConfigurationOptions): Observable<HttpInfo<ListFunctionSignaturesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListFunctionSignatures(functionIds, includeDataTypes, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListFunctionSignaturesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the extracted signature for each supplied function ID, in request order. The functions need not share an analysis; each entry names the analysis its `data_type_id`s resolve against. Pass `include_data_types=true` to also get those data types, grouped by analysis. The caller must have read access to every function or the request is rejected.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Get signatures for many functions
     * @param functionIds Function IDs to fetch signatures for.
     * @param [includeDataTypes] Include the data types the signatures name in the response.
     */
    public v3ListFunctionSignatures(functionIds: Array<number>, includeDataTypes?: boolean, _options?: ConfigurationOptions): Observable<ListFunctionSignaturesOutputBody> {
        return this.v3ListFunctionSignaturesWithHttpInfo(functionIds, includeDataTypes, _options).pipe(map((apiResponse: HttpInfo<ListFunctionSignaturesOutputBody>) => apiResponse.data));
    }

    /**
     * Replaces stored types in full: a field left out of the request is cleared. Many types can be updated in one request; the whole request is rejected if any of them is invalid. `kind` may be changed, and the definition must then match the new kind. Updated types get a `source_type` of `USER`, and their previous value is retained. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Update an analysis\'s data types
     * @param analysisId Analysis ID
     * @param updateAnalysisDataTypesInputBody
     */
    public v3UpdateAnalysisDataTypesWithHttpInfo(analysisId: number, updateAnalysisDataTypesInputBody: UpdateAnalysisDataTypesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<AnalysisDataTypesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpdateAnalysisDataTypes(analysisId, updateAnalysisDataTypesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpdateAnalysisDataTypesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Replaces stored types in full: a field left out of the request is cleared. Many types can be updated in one request; the whole request is rejected if any of them is invalid. `kind` may be changed, and the definition must then match the new kind. Updated types get a `source_type` of `USER`, and their previous value is retained. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Update an analysis\'s data types
     * @param analysisId Analysis ID
     * @param updateAnalysisDataTypesInputBody
     */
    public v3UpdateAnalysisDataTypes(analysisId: number, updateAnalysisDataTypesInputBody: UpdateAnalysisDataTypesInputBody, _options?: ConfigurationOptions): Observable<AnalysisDataTypesOutputBody> {
        return this.v3UpdateAnalysisDataTypesWithHttpInfo(analysisId, updateAnalysisDataTypesInputBody, _options).pipe(map((apiResponse: HttpInfo<AnalysisDataTypesOutputBody>) => apiResponse.data));
    }

    /**
     * Replaces a function\'s parameters, return type and calling convention in full — anything left out of the request is cleared. Parameter and return types are `data_type_id`s belonging to this analysis. Edits an extracted signature only: a function with `has_signature` false is rejected with 404. The stored signature gets a `source_type` of `USER`, and its previous value is retained. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Update a function\'s signature
     * @param analysisId Analysis ID
     * @param functionId Function ID
     * @param updateFunctionSignatureInputBody
     */
    public v3UpdateFunctionSignatureWithHttpInfo(analysisId: number, functionId: number, updateFunctionSignatureInputBody: UpdateFunctionSignatureInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionSignatureEntry>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpdateFunctionSignature(analysisId, functionId, updateFunctionSignatureInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpdateFunctionSignatureWithHttpInfo(rsp)));
            }));
    }

    /**
     * Replaces a function\'s parameters, return type and calling convention in full — anything left out of the request is cleared. Parameter and return types are `data_type_id`s belonging to this analysis. Edits an extracted signature only: a function with `has_signature` false is rejected with 404. The stored signature gets a `source_type` of `USER`, and its previous value is retained. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Update a function\'s signature
     * @param analysisId Analysis ID
     * @param functionId Function ID
     * @param updateFunctionSignatureInputBody
     */
    public v3UpdateFunctionSignature(analysisId: number, functionId: number, updateFunctionSignatureInputBody: UpdateFunctionSignatureInputBody, _options?: ConfigurationOptions): Observable<FunctionSignatureEntry> {
        return this.v3UpdateFunctionSignatureWithHttpInfo(analysisId, functionId, updateFunctionSignatureInputBody, _options).pipe(map((apiResponse: HttpInfo<FunctionSignatureEntry>) => apiResponse.data));
    }

}

import { ExternalSourcesApiRequestFactory, ExternalSourcesApiResponseProcessor} from "../apis/ExternalSourcesApi";
export class ObservableExternalSourcesApi {
    private requestFactory: ExternalSourcesApiRequestFactory;
    private responseProcessor: ExternalSourcesApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ExternalSourcesApiRequestFactory,
        responseProcessor?: ExternalSourcesApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ExternalSourcesApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ExternalSourcesApiResponseProcessor();
    }

    /**
     * Returns the current state of the most recently triggered VirusTotal lookup for this binary.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a VirusTotal scan operation.
     * @param binaryId Binary ID
     */
    public v3GetVirustotalScanOperationWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationVirusTotalScanMetadataVirusTotalScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetVirustotalScanOperation(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetVirustotalScanOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the current state of the most recently triggered VirusTotal lookup for this binary.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a VirusTotal scan operation.
     * @param binaryId Binary ID
     */
    public v3GetVirustotalScanOperation(binaryId: number, _options?: ConfigurationOptions): Observable<OperationVirusTotalScanMetadataVirusTotalScanResult> {
        return this.v3GetVirustotalScanOperationWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<OperationVirusTotalScanMetadataVirusTotalScanResult>) => apiResponse.data));
    }

    /**
     * Starts a lookup of the binary\'s content hash against VirusTotal, using the team\'s registered API key, and returns the operation to poll for its outcome. Returns 403 if the team has no valid key registered, and 409 while a lookup is already in progress for this binary.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `403` [`NO_VIRUSTOTAL_KEY`](/errors/NO_VIRUSTOTAL_KEY) — No VirusTotal Key
     * Trigger a VirusTotal lookup for a binary.
     * @param binaryId Binary ID
     */
    public v3RunVirustotalScanWithHttpInfo(binaryId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationVirusTotalScanMetadataVirusTotalScanResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RunVirustotalScan(binaryId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RunVirustotalScanWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts a lookup of the binary\'s content hash against VirusTotal, using the team\'s registered API key, and returns the operation to poll for its outcome. Returns 403 if the team has no valid key registered, and 409 while a lookup is already in progress for this binary.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `403` [`NO_VIRUSTOTAL_KEY`](/errors/NO_VIRUSTOTAL_KEY) — No VirusTotal Key
     * Trigger a VirusTotal lookup for a binary.
     * @param binaryId Binary ID
     */
    public v3RunVirustotalScan(binaryId: number, _options?: ConfigurationOptions): Observable<OperationVirusTotalScanMetadataVirusTotalScanResult> {
        return this.v3RunVirustotalScanWithHttpInfo(binaryId, _options).pipe(map((apiResponse: HttpInfo<OperationVirusTotalScanMetadataVirusTotalScanResult>) => apiResponse.data));
    }

}

import { FunctionGroupsApiRequestFactory, FunctionGroupsApiResponseProcessor} from "../apis/FunctionGroupsApi";
export class ObservableFunctionGroupsApi {
    private requestFactory: FunctionGroupsApiRequestFactory;
    private responseProcessor: FunctionGroupsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FunctionGroupsApiRequestFactory,
        responseProcessor?: FunctionGroupsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FunctionGroupsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FunctionGroupsApiResponseProcessor();
    }

    /**
     * Adds functions to one of the caller\'s function groups. Functions already in the group are ignored. If any function does not exist or the caller cannot read it, nothing is added.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Add functions to a function group.
     * @param functionGroupId
     * @param functionGroupFunctionsInputBody
     */
    public v3AddFunctionGroupFunctionsWithHttpInfo(functionGroupId: number, functionGroupFunctionsInputBody: FunctionGroupFunctionsInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3AddFunctionGroupFunctions(functionGroupId, functionGroupFunctionsInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3AddFunctionGroupFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Adds functions to one of the caller\'s function groups. Functions already in the group are ignored. If any function does not exist or the caller cannot read it, nothing is added.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Add functions to a function group.
     * @param functionGroupId
     * @param functionGroupFunctionsInputBody
     */
    public v3AddFunctionGroupFunctions(functionGroupId: number, functionGroupFunctionsInputBody: FunctionGroupFunctionsInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3AddFunctionGroupFunctionsWithHttpInfo(functionGroupId, functionGroupFunctionsInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Creates an empty function group owned by the caller. Only the owner can read, change or delete it.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Create a function group.
     * @param createFunctionGroupInputBody
     */
    public v3CreateFunctionGroupWithHttpInfo(createFunctionGroupInputBody: CreateFunctionGroupInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionGroupBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CreateFunctionGroup(createFunctionGroupInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CreateFunctionGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Creates an empty function group owned by the caller. Only the owner can read, change or delete it.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Create a function group.
     * @param createFunctionGroupInputBody
     */
    public v3CreateFunctionGroup(createFunctionGroupInputBody: CreateFunctionGroupInputBody, _options?: ConfigurationOptions): Observable<FunctionGroupBody> {
        return this.v3CreateFunctionGroupWithHttpInfo(createFunctionGroupInputBody, _options).pipe(map((apiResponse: HttpInfo<FunctionGroupBody>) => apiResponse.data));
    }

    /**
     * Deletes one of the caller\'s function groups and its memberships. The functions themselves are not deleted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Delete a function group.
     * @param functionGroupId
     */
    public v3DeleteFunctionGroupWithHttpInfo(functionGroupId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DeleteFunctionGroup(functionGroupId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DeleteFunctionGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deletes one of the caller\'s function groups and its memberships. The functions themselves are not deleted.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Delete a function group.
     * @param functionGroupId
     */
    public v3DeleteFunctionGroup(functionGroupId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DeleteFunctionGroupWithHttpInfo(functionGroupId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Gets one of the caller\'s function groups with a page of its members, each with when it was added.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Get a function group.
     * @param functionGroupId
     * @param [page] Page number of members (1-indexed).
     * @param [pageSize] Number of members per page.
     */
    public v3GetFunctionGroupWithHttpInfo(functionGroupId: number, page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetFunctionGroupOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetFunctionGroup(functionGroupId, page, pageSize, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetFunctionGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets one of the caller\'s function groups with a page of its members, each with when it was added.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Get a function group.
     * @param functionGroupId
     * @param [page] Page number of members (1-indexed).
     * @param [pageSize] Number of members per page.
     */
    public v3GetFunctionGroup(functionGroupId: number, page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<GetFunctionGroupOutputBody> {
        return this.v3GetFunctionGroupWithHttpInfo(functionGroupId, page, pageSize, _options).pipe(map((apiResponse: HttpInfo<GetFunctionGroupOutputBody>) => apiResponse.data));
    }

    /**
     * Lists the caller\'s function groups, paged.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List function groups.
     * @param [page] Page number (1-indexed).
     * @param [pageSize]
     */
    public v3ListFunctionGroupsWithHttpInfo(page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListFunctionGroupsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListFunctionGroups(page, pageSize, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListFunctionGroupsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists the caller\'s function groups, paged.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List function groups.
     * @param [page] Page number (1-indexed).
     * @param [pageSize]
     */
    public v3ListFunctionGroups(page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<ListFunctionGroupsOutputBody> {
        return this.v3ListFunctionGroupsWithHttpInfo(page, pageSize, _options).pipe(map((apiResponse: HttpInfo<ListFunctionGroupsOutputBody>) => apiResponse.data));
    }

    /**
     * Removes functions from one of the caller\'s function groups. Functions not in the group are ignored.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Remove functions from a function group.
     * @param functionGroupId
     * @param functionGroupFunctionsInputBody
     */
    public v3RemoveFunctionGroupFunctionsWithHttpInfo(functionGroupId: number, functionGroupFunctionsInputBody: FunctionGroupFunctionsInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RemoveFunctionGroupFunctions(functionGroupId, functionGroupFunctionsInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RemoveFunctionGroupFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Removes functions from one of the caller\'s function groups. Functions not in the group are ignored.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Remove functions from a function group.
     * @param functionGroupId
     * @param functionGroupFunctionsInputBody
     */
    public v3RemoveFunctionGroupFunctions(functionGroupId: number, functionGroupFunctionsInputBody: FunctionGroupFunctionsInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3RemoveFunctionGroupFunctionsWithHttpInfo(functionGroupId, functionGroupFunctionsInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

}

import { FunctionsAIDecompilationApiRequestFactory, FunctionsAIDecompilationApiResponseProcessor} from "../apis/FunctionsAIDecompilationApi";
export class ObservableFunctionsAIDecompilationApi {
    private requestFactory: FunctionsAIDecompilationApiRequestFactory;
    private responseProcessor: FunctionsAIDecompilationApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FunctionsAIDecompilationApiRequestFactory,
        responseProcessor?: FunctionsAIDecompilationApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FunctionsAIDecompilationApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FunctionsAIDecompilationApiResponseProcessor();
    }

    /**
     * Begins the AI decompilation process for a function. Charges team credits and starts the workflow. Replacing an existing completed decompilation requires write access to the analysis; any caller with read access can decompile a function that has no completed result. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Start AI decompilation
     * @param functionId Function ID
     * @param [temperature] LLM temperature (0.0-1.0). Overrides the server default when set. Omit or set to -1 to use the server default.
     * @param [typeSuggestions] Ask the language model to name the suggested types and their members. Set to false to skip the model call; the statically derived layouts are still computed and stored. Cannot re-enable the pass when the server has it off.
     * @param [naming] Ask the language model to name the placeholder variables. Set to false to skip the model call; the generic names are kept. Cannot re-enable the pass when the server has it off.
     * @param [applyTypes] Store the suggested types as data types of this function\&#39;s analysis, with a source_type of AI_DECOMP. Set to false to leave them as suggestions only. Cannot re-enable the pass when the server has it off.
     * @param [repair] Turn post-processing on. Either repair or refine is enough; postprocess_mode then picks which of the two workflows runs. A refine-only request with the default mode runs quick, so it no longer refines broken output. Off unless requested: post-processing spends model calls on top of the decompilation. Runs after the result is stored, so it amends a decompilation you can already read. Cannot enable the pass when the server has it off.
     * @param [refine] Turn post-processing on. Same effect as repair; kept for compatibility. Either one is enough, and postprocess_mode picks the workflow that runs. Cannot enable the pass when the server has it off.
     * @param [postprocessMode] Which post-processing workflow runs when repair or refine is requested; any combination of the two runs this mode\&#39;s workflow, and both false is off. quick is one model call bounded to about 30 seconds that resolves the unmatched placeholders it can ground and leaves the rest; it never refines. max is a reviewed repair followed by a reviewed refinement, of the repaired output when the repair was accepted and of the original output otherwise, and it also refines degenerate, truncated or empty output; it can take several minutes.
     */
    public createAiDecompilationWithHttpInfo(functionId: number, temperature?: number, typeSuggestions?: boolean, naming?: boolean, applyTypes?: boolean, repair?: boolean, refine?: boolean, postprocessMode?: 'quick' | 'max', _options?: ConfigurationOptions): Observable<HttpInfo<CreateAIDecompOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createAiDecompilation(functionId, temperature, typeSuggestions, naming, applyTypes, repair, refine, postprocessMode, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createAiDecompilationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Begins the AI decompilation process for a function. Charges team credits and starts the workflow. Replacing an existing completed decompilation requires write access to the analysis; any caller with read access can decompile a function that has no completed result. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Start AI decompilation
     * @param functionId Function ID
     * @param [temperature] LLM temperature (0.0-1.0). Overrides the server default when set. Omit or set to -1 to use the server default.
     * @param [typeSuggestions] Ask the language model to name the suggested types and their members. Set to false to skip the model call; the statically derived layouts are still computed and stored. Cannot re-enable the pass when the server has it off.
     * @param [naming] Ask the language model to name the placeholder variables. Set to false to skip the model call; the generic names are kept. Cannot re-enable the pass when the server has it off.
     * @param [applyTypes] Store the suggested types as data types of this function\&#39;s analysis, with a source_type of AI_DECOMP. Set to false to leave them as suggestions only. Cannot re-enable the pass when the server has it off.
     * @param [repair] Turn post-processing on. Either repair or refine is enough; postprocess_mode then picks which of the two workflows runs. A refine-only request with the default mode runs quick, so it no longer refines broken output. Off unless requested: post-processing spends model calls on top of the decompilation. Runs after the result is stored, so it amends a decompilation you can already read. Cannot enable the pass when the server has it off.
     * @param [refine] Turn post-processing on. Same effect as repair; kept for compatibility. Either one is enough, and postprocess_mode picks the workflow that runs. Cannot enable the pass when the server has it off.
     * @param [postprocessMode] Which post-processing workflow runs when repair or refine is requested; any combination of the two runs this mode\&#39;s workflow, and both false is off. quick is one model call bounded to about 30 seconds that resolves the unmatched placeholders it can ground and leaves the rest; it never refines. max is a reviewed repair followed by a reviewed refinement, of the repaired output when the repair was accepted and of the original output otherwise, and it also refines degenerate, truncated or empty output; it can take several minutes.
     */
    public createAiDecompilation(functionId: number, temperature?: number, typeSuggestions?: boolean, naming?: boolean, applyTypes?: boolean, repair?: boolean, refine?: boolean, postprocessMode?: 'quick' | 'max', _options?: ConfigurationOptions): Observable<CreateAIDecompOutputBody> {
        return this.createAiDecompilationWithHttpInfo(functionId, temperature, typeSuggestions, naming, applyTypes, repair, refine, postprocessMode, _options).pipe(map((apiResponse: HttpInfo<CreateAIDecompOutputBody>) => apiResponse.data));
    }

    /**
     * Removes the comment for the given line number. Requires write access to the analysis and comments to have been generated first. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Delete a single inline comment
     * @param functionId Function ID
     * @param line Line number of the comment to delete
     */
    public deleteAiDecompilationInlineCommentWithHttpInfo(functionId: number, line: number, _options?: ConfigurationOptions): Observable<HttpInfo<CommentsData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteAiDecompilationInlineComment(functionId, line, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteAiDecompilationInlineCommentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Removes the comment for the given line number. Requires write access to the analysis and comments to have been generated first. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Delete a single inline comment
     * @param functionId Function ID
     * @param line Line number of the comment to delete
     */
    public deleteAiDecompilationInlineComment(functionId: number, line: number, _options?: ConfigurationOptions): Observable<CommentsData> {
        return this.deleteAiDecompilationInlineCommentWithHttpInfo(functionId, line, _options).pipe(map((apiResponse: HttpInfo<CommentsData>) => apiResponse.data));
    }

    /**
     * Returns the decompilation source code.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation result
     * @param functionId Function ID
     */
    public getAiDecompilationWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DecompilationData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAiDecompilation(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAiDecompilationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the decompilation source code.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation result
     * @param functionId Function ID
     */
    public getAiDecompilation(functionId: number, _options?: ConfigurationOptions): Observable<DecompilationData> {
        return this.getAiDecompilationWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<DecompilationData>) => apiResponse.data));
    }

    /**
     * Returns the commented source if available. Returns pending status if comments are still being generated.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get AI decompilation inline comments
     * @param functionId Function ID
     */
    public getAiDecompilationInlineCommentsWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<CommentsData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAiDecompilationInlineComments(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAiDecompilationInlineCommentsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the commented source if available. Returns pending status if comments are still being generated.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get AI decompilation inline comments
     * @param functionId Function ID
     */
    public getAiDecompilationInlineComments(functionId: number, _options?: ConfigurationOptions): Observable<CommentsData> {
        return this.getAiDecompilationInlineCommentsWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<CommentsData>) => apiResponse.data));
    }

    /**
     * Returns fine-grained progress of the inline comments generation workflow.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get inline comments generation workflow status
     * @param functionId Function ID
     */
    public getAiDecompilationInlineCommentsStatusWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<WorkflowProgress>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAiDecompilationInlineCommentsStatus(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAiDecompilationInlineCommentsStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns fine-grained progress of the inline comments generation workflow.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get inline comments generation workflow status
     * @param functionId Function ID
     */
    public getAiDecompilationInlineCommentsStatus(functionId: number, _options?: ConfigurationOptions): Observable<WorkflowProgress> {
        return this.getAiDecompilationInlineCommentsStatusWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<WorkflowProgress>) => apiResponse.data));
    }

    /**
     * Get rating for AI decompilation
     * @param functionId The ID of the function for which to get the rating
     */
    public getAiDecompilationRatingWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseUnionGetAiDecompilationRatingResponseNoneType>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAiDecompilationRating(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAiDecompilationRatingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get rating for AI decompilation
     * @param functionId The ID of the function for which to get the rating
     */
    public getAiDecompilationRating(functionId: number, _options?: ConfigurationOptions): Observable<BaseResponseUnionGetAiDecompilationRatingResponseNoneType> {
        return this.getAiDecompilationRatingWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseUnionGetAiDecompilationRatingResponseNoneType>) => apiResponse.data));
    }

    /**
     * Returns fine-grained progress of the running workflow including current step, total steps, and messages. Falls back to the database task status when no workflow is running.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get AI decompilation workflow status
     * @param functionId Function ID
     */
    public getAiDecompilationStatusWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<WorkflowProgress>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAiDecompilationStatus(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAiDecompilationStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns fine-grained progress of the running workflow including current step, total steps, and messages. Falls back to the database task status when no workflow is running.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get AI decompilation workflow status
     * @param functionId Function ID
     */
    public getAiDecompilationStatus(functionId: number, _options?: ConfigurationOptions): Observable<WorkflowProgress> {
        return this.getAiDecompilationStatusWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<WorkflowProgress>) => apiResponse.data));
    }

    /**
     * Returns the summary if available. Returns pending status if summary is still being generated.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get AI decompilation summary
     * @param functionId Function ID
     */
    public getAiDecompilationSummaryWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<SummaryData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAiDecompilationSummary(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAiDecompilationSummaryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the summary if available. Returns pending status if summary is still being generated.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get AI decompilation summary
     * @param functionId Function ID
     */
    public getAiDecompilationSummary(functionId: number, _options?: ConfigurationOptions): Observable<SummaryData> {
        return this.getAiDecompilationSummaryWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<SummaryData>) => apiResponse.data));
    }

    /**
     * Returns fine-grained progress of the summary generation workflow.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get summary generation workflow status
     * @param functionId Function ID
     */
    public getAiDecompilationSummaryStatusWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<WorkflowProgress>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAiDecompilationSummaryStatus(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAiDecompilationSummaryStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns fine-grained progress of the summary generation workflow.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get summary generation workflow status
     * @param functionId Function ID
     */
    public getAiDecompilationSummaryStatus(functionId: number, _options?: ConfigurationOptions): Observable<WorkflowProgress> {
        return this.getAiDecompilationSummaryStatusWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<WorkflowProgress>) => apiResponse.data));
    }

    /**
     * Merges a single line comment into the existing AI-generated inline comments. Requires write access to the analysis and comments to have been generated first. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Update a single inline comment
     * @param functionId Function ID
     * @param patchCommentBody
     */
    public patchAiDecompilationInlineCommentWithHttpInfo(functionId: number, patchCommentBody: PatchCommentBody, _options?: ConfigurationOptions): Observable<HttpInfo<CommentsData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.patchAiDecompilationInlineComment(functionId, patchCommentBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.patchAiDecompilationInlineCommentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Merges a single line comment into the existing AI-generated inline comments. Requires write access to the analysis and comments to have been generated first. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Update a single inline comment
     * @param functionId Function ID
     * @param patchCommentBody
     */
    public patchAiDecompilationInlineComment(functionId: number, patchCommentBody: PatchCommentBody, _options?: ConfigurationOptions): Observable<CommentsData> {
        return this.patchAiDecompilationInlineCommentWithHttpInfo(functionId, patchCommentBody, _options).pipe(map((apiResponse: HttpInfo<CommentsData>) => apiResponse.data));
    }

    /**
     * Starts a new inline comments generation workflow for the function. Requires write access to the analysis and an existing decompilation with a summary. Rejected while a decompilation is running: its naming and type-suggestion passes are still changing the identifiers the comments would reference. Poll the inline comments status endpoint, which reports PENDING until then. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Regenerate AI decompilation inline comments
     * @param functionId Function ID
     */
    public regenerateAiDecompilationInlineCommentsWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<RegenerateOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.regenerateAiDecompilationInlineComments(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.regenerateAiDecompilationInlineCommentsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts a new inline comments generation workflow for the function. Requires write access to the analysis and an existing decompilation with a summary. Rejected while a decompilation is running: its naming and type-suggestion passes are still changing the identifiers the comments would reference. Poll the inline comments status endpoint, which reports PENDING until then. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Regenerate AI decompilation inline comments
     * @param functionId Function ID
     */
    public regenerateAiDecompilationInlineComments(functionId: number, _options?: ConfigurationOptions): Observable<RegenerateOutputBody> {
        return this.regenerateAiDecompilationInlineCommentsWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<RegenerateOutputBody>) => apiResponse.data));
    }

    /**
     * Starts a new summary generation workflow for the function. Requires write access to the analysis and an existing decompilation. Rejected while a decompilation is running: its naming and type-suggestion passes are still changing the identifiers a summary would describe. Poll the summary status endpoint, which reports PENDING until then. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Regenerate AI decompilation summary
     * @param functionId Function ID
     */
    public regenerateAiDecompilationSummaryWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<RegenerateOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.regenerateAiDecompilationSummary(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.regenerateAiDecompilationSummaryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts a new summary generation workflow for the function. Requires write access to the analysis and an existing decompilation. Rejected while a decompilation is running: its naming and type-suggestion passes are still changing the identifiers a summary would describe. Poll the summary status endpoint, which reports PENDING until then. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Regenerate AI decompilation summary
     * @param functionId Function ID
     */
    public regenerateAiDecompilationSummary(functionId: number, _options?: ConfigurationOptions): Observable<RegenerateOutputBody> {
        return this.regenerateAiDecompilationSummaryWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<RegenerateOutputBody>) => apiResponse.data));
    }

    /**
     * Opens a Server-Sent Events stream of incremental decompilation events for the given function. Each event has a `type` discriminator (also used as the SSE `event:` line) and a per-attempt monotonic `seq`.  **Terminal events — the stream closes on these:** `names_finished` (success) and `decomp_failed` (all retries exhausted). `names_finished` is published on every success path, including when the naming pass is disabled, produces nothing, or fails, so a successful run always closes.  **`decomp_finished` is NOT terminal.** It marks the end of the model call, not the end of the run: entity restore, the result write, the placeholder-naming pass and the type-suggestion pass all follow it, and the last two rewrite the identifiers the source renders with. Reading the decompilation at `decomp_finished` therefore returns names that are about to change — wait for `names_finished`. `attempt_failed` is per-attempt and non-terminal too: Temporal may retry, and clients disambiguate on `attempt`, which they should treat as a reset signal.  `last_event_id` is not supported — clients fall back to polling the standard GET endpoint after the stream ends.
     * Stream live AI decompilation output (SSE)
     * @param functionId Function ID
     */
    public streamAiDecompilationWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<StreamAiDecompilation200ResponseInner>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.streamAiDecompilation(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.streamAiDecompilationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Opens a Server-Sent Events stream of incremental decompilation events for the given function. Each event has a `type` discriminator (also used as the SSE `event:` line) and a per-attempt monotonic `seq`.  **Terminal events — the stream closes on these:** `names_finished` (success) and `decomp_failed` (all retries exhausted). `names_finished` is published on every success path, including when the naming pass is disabled, produces nothing, or fails, so a successful run always closes.  **`decomp_finished` is NOT terminal.** It marks the end of the model call, not the end of the run: entity restore, the result write, the placeholder-naming pass and the type-suggestion pass all follow it, and the last two rewrite the identifiers the source renders with. Reading the decompilation at `decomp_finished` therefore returns names that are about to change — wait for `names_finished`. `attempt_failed` is per-attempt and non-terminal too: Temporal may retry, and clients disambiguate on `attempt`, which they should treat as a reset signal.  `last_event_id` is not supported — clients fall back to polling the standard GET endpoint after the stream ends.
     * Stream live AI decompilation output (SSE)
     * @param functionId Function ID
     */
    public streamAiDecompilation(functionId: number, _options?: ConfigurationOptions): Observable<Array<StreamAiDecompilation200ResponseInner>> {
        return this.streamAiDecompilationWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<Array<StreamAiDecompilation200ResponseInner>>) => apiResponse.data));
    }

    /**
     * Upsert rating for AI decompilation
     * @param functionId The ID of the function being rated
     * @param upsertAiDecomplationRatingRequest
     */
    public upsertAiDecompilationRatingWithHttpInfo(functionId: number, upsertAiDecomplationRatingRequest: UpsertAiDecomplationRatingRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.upsertAiDecompilationRating(functionId, upsertAiDecomplationRatingRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.upsertAiDecompilationRatingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Upsert rating for AI decompilation
     * @param functionId The ID of the function being rated
     * @param upsertAiDecomplationRatingRequest
     */
    public upsertAiDecompilationRating(functionId: number, upsertAiDecomplationRatingRequest: UpsertAiDecomplationRatingRequest, _options?: ConfigurationOptions): Observable<BaseResponse> {
        return this.upsertAiDecompilationRatingWithHttpInfo(functionId, upsertAiDecomplationRatingRequest, _options).pipe(map((apiResponse: HttpInfo<BaseResponse>) => apiResponse.data));
    }

    /**
     * Stops the repair or refinement running on the function\'s decompilation. The pass in flight is cancelled, the passes after it are not run, and nothing they produced is stored, including a repair max mode was holding for its refinement: the function keeps the base decompilation, which stays charged. The status endpoint reports the stopped pass as `stopped` with reason `cancelled` and the passes after it as `skipped` with reason `stopped`. Accepted again while the run is still going, and accepted without effect once the last pass is being stored. Requires write access to the analysis. 409 when no decompilation is running for the function, or when the running one was started before post-processing could be stopped. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Stop AI decompilation post-processing
     * @param functionId Function ID
     */
    public v3AbortAiDecompilationPostprocessWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<AbortPostprocessOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3AbortAiDecompilationPostprocess(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3AbortAiDecompilationPostprocessWithHttpInfo(rsp)));
            }));
    }

    /**
     * Stops the repair or refinement running on the function\'s decompilation. The pass in flight is cancelled, the passes after it are not run, and nothing they produced is stored, including a repair max mode was holding for its refinement: the function keeps the base decompilation, which stays charged. The status endpoint reports the stopped pass as `stopped` with reason `cancelled` and the passes after it as `skipped` with reason `stopped`. Accepted again while the run is still going, and accepted without effect once the last pass is being stored. Requires write access to the analysis. 409 when no decompilation is running for the function, or when the running one was started before post-processing could be stopped. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Stop AI decompilation post-processing
     * @param functionId Function ID
     */
    public v3AbortAiDecompilationPostprocess(functionId: number, _options?: ConfigurationOptions): Observable<AbortPostprocessOutputBody> {
        return this.v3AbortAiDecompilationPostprocessWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<AbortPostprocessOutputBody>) => apiResponse.data));
    }

    /**
     * Stores the named type suggestions as data types of this function\'s analysis, with a `source_type` of `AI_DECOMP` and this function as their `source_function_id`.  Each suggestion is stored as the type suggestions endpoint renders it: a `STRUCT` where members were placed and a `TYPEDEF` where the suggestion is a name for a scalar. A suggestion nothing gave a shape to is left out, so `accepted` can be shorter than the keys requested. A member with no offset or width is left out and counted in `skipped_members`. A type expression a member names is matched against the analysis by name alone and created where nothing matches: `char *` creates a `char` `BASE` type and a `POINTER` type pointing at it, reusing either where the analysis already holds it. A member naming another suggestion accepted by the same request resolves to it. Only a trailing `*` is taken apart, so a name like `int &` stands for one type.  No size is stored: the widths a suggestion carries are lower bounds rather than the type\'s own. A suggestion the analysis already holds a type of that name and kind for resolves to it, so repeating a request stores nothing further. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Accept AI decompilation type suggestions
     * @param functionId Function ID
     * @param acceptTypeSuggestionsInputBody
     */
    public v3AcceptAiDecompilationTypeSuggestionsWithHttpInfo(functionId: number, acceptTypeSuggestionsInputBody: AcceptTypeSuggestionsInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<AcceptTypeSuggestionsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3AcceptAiDecompilationTypeSuggestions(functionId, acceptTypeSuggestionsInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3AcceptAiDecompilationTypeSuggestionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Stores the named type suggestions as data types of this function\'s analysis, with a `source_type` of `AI_DECOMP` and this function as their `source_function_id`.  Each suggestion is stored as the type suggestions endpoint renders it: a `STRUCT` where members were placed and a `TYPEDEF` where the suggestion is a name for a scalar. A suggestion nothing gave a shape to is left out, so `accepted` can be shorter than the keys requested. A member with no offset or width is left out and counted in `skipped_members`. A type expression a member names is matched against the analysis by name alone and created where nothing matches: `char *` creates a `char` `BASE` type and a `POINTER` type pointing at it, reusing either where the analysis already holds it. A member naming another suggestion accepted by the same request resolves to it. Only a trailing `*` is taken apart, so a name like `int &` stands for one type.  No size is stored: the widths a suggestion carries are lower bounds rather than the type\'s own. A suggestion the analysis already holds a type of that name and kind for resolves to it, so repeating a request stores nothing further. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Accept AI decompilation type suggestions
     * @param functionId Function ID
     * @param acceptTypeSuggestionsInputBody
     */
    public v3AcceptAiDecompilationTypeSuggestions(functionId: number, acceptTypeSuggestionsInputBody: AcceptTypeSuggestionsInputBody, _options?: ConfigurationOptions): Observable<AcceptTypeSuggestionsOutputBody> {
        return this.v3AcceptAiDecompilationTypeSuggestionsWithHttpInfo(functionId, acceptTypeSuggestionsInputBody, _options).pipe(map((apiResponse: HttpInfo<AcceptTypeSuggestionsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the correspondence between the function\'s disassembly line numbers and its AI-decompilation line numbers, grouped by disassembly line. Both sides are 0-indexed and the correspondence has a many-to-many relationship. The mapping is empty until a completed run has produced one, and is empty for a run that produced none.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation line attributions
     * @param functionId Function ID
     */
    public v3GetAiDecompilationLineAttributionsWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<LineAttributionsData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAiDecompilationLineAttributions(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAiDecompilationLineAttributionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the correspondence between the function\'s disassembly line numbers and its AI-decompilation line numbers, grouped by disassembly line. Both sides are 0-indexed and the correspondence has a many-to-many relationship. The mapping is empty until a completed run has produced one, and is empty for a run that produced none.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation line attributions
     * @param functionId Function ID
     */
    public v3GetAiDecompilationLineAttributions(functionId: number, _options?: ConfigurationOptions): Observable<LineAttributionsData> {
        return this.v3GetAiDecompilationLineAttributionsWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<LineAttributionsData>) => apiResponse.data));
    }

    /**
     * Returns the caller\'s rating and reason for a function\'s AI decompilation, or null fields when they have not rated it yet.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation rating
     * @param functionId Function ID
     */
    public v3GetAiDecompilationRatingWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<RatingOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAiDecompilationRating(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAiDecompilationRatingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the caller\'s rating and reason for a function\'s AI decompilation, or null fields when they have not rated it yet.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation rating
     * @param functionId Function ID
     */
    public v3GetAiDecompilationRating(functionId: number, _options?: ConfigurationOptions): Observable<RatingOutputBody> {
        return this.v3GetAiDecompilationRatingWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<RatingOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the tokenised AI-decompilation source, the value each token resolves to, and the user\'s overrides as a separate unmerged map. The source is empty and the overrides are null until a run has succeeded.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation tokens and user overrides
     * @param functionId Function ID
     */
    public v3GetAiDecompilationTokensWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetTokensResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAiDecompilationTokens(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAiDecompilationTokensWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the tokenised AI-decompilation source, the value each token resolves to, and the user\'s overrides as a separate unmerged map. The source is empty and the overrides are null until a run has succeeded.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation tokens and user overrides
     * @param functionId Function ID
     */
    public v3GetAiDecompilationTokens(functionId: number, _options?: ConfigurationOptions): Observable<GetTokensResponse> {
        return this.v3GetAiDecompilationTokensWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<GetTokensResponse>) => apiResponse.data));
    }

    /**
     * Returns the aggregate types the AI decompilation inferred for this function: a suggested name for each type and each of its members, the members\' offsets and widths, and the gaps between them. Members revealed only by a caller or callee are included and marked by origin, as are members the model placed rather than observed. Nothing here is a data type row — these are proposals, and creating a row from one is the client\'s call. The list is empty until a run has produced suggestions, which is ordinary and not an error.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation type suggestions
     * @param functionId Function ID
     */
    public v3GetAiDecompilationTypeSuggestionsWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<TypeSuggestionsData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAiDecompilationTypeSuggestions(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAiDecompilationTypeSuggestionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the aggregate types the AI decompilation inferred for this function: a suggested name for each type and each of its members, the members\' offsets and widths, and the gaps between them. Members revealed only by a caller or callee are included and marked by origin, as are members the model placed rather than observed. Nothing here is a data type row — these are proposals, and creating a row from one is the client\'s call. The list is empty until a run has produced suggestions, which is ordinary and not an error.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Get AI decompilation type suggestions
     * @param functionId Function ID
     */
    public v3GetAiDecompilationTypeSuggestions(functionId: number, _options?: ConfigurationOptions): Observable<TypeSuggestionsData> {
        return this.v3GetAiDecompilationTypeSuggestionsWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<TypeSuggestionsData>) => apiResponse.data));
    }

    /**
     * Returns fine-grained progress of the type suggestion workflow. Reports PENDING while a decompilation is running, because its own type-naming pass produces the same suggestions.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get type suggestion workflow status
     * @param functionId Function ID
     */
    public v3GetAiDecompilationTypeSuggestionsStatusWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<WorkflowProgress>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAiDecompilationTypeSuggestionsStatus(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAiDecompilationTypeSuggestionsStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns fine-grained progress of the type suggestion workflow. Reports PENDING while a decompilation is running, because its own type-naming pass produces the same suggestions.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get type suggestion workflow status
     * @param functionId Function ID
     */
    public v3GetAiDecompilationTypeSuggestionsStatus(functionId: number, _options?: ConfigurationOptions): Observable<WorkflowProgress> {
        return this.v3GetAiDecompilationTypeSuggestionsStatusWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<WorkflowProgress>) => apiResponse.data));
    }

    /**
     * Starts a new type suggestion workflow for the function, discarding the suggestions already stored. Requires write access to the analysis and a successful decompilation; it re-runs only the type-naming pass, so it costs no decompilation credit. The regenerated types are stored as data types of the analysis unless `apply_types=false`; types a previous run stored are not removed. Rejected while a decompilation is running: it runs the same pass itself once its output settles. Poll the type-suggestions status endpoint, which reports PENDING until then, and read the result from the type-suggestions endpoint. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Regenerate AI decompilation type suggestions
     * @param functionId Function ID
     * @param [applyTypes] Store the regenerated types as data types of this function\&#39;s analysis, with a source_type of AI_DECOMP. Set to false to leave them as suggestions only. Cannot re-enable the pass when the server has it off.
     */
    public v3RegenerateAiDecompilationTypeSuggestionsWithHttpInfo(functionId: number, applyTypes?: boolean, _options?: ConfigurationOptions): Observable<HttpInfo<RegenerateOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3RegenerateAiDecompilationTypeSuggestions(functionId, applyTypes, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3RegenerateAiDecompilationTypeSuggestionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts a new type suggestion workflow for the function, discarding the suggestions already stored. Requires write access to the analysis and a successful decompilation; it re-runs only the type-naming pass, so it costs no decompilation credit. The regenerated types are stored as data types of the analysis unless `apply_types=false`; types a previous run stored are not removed. Rejected while a decompilation is running: it runs the same pass itself once its output settles. Poll the type-suggestions status endpoint, which reports PENDING until then, and read the result from the type-suggestions endpoint. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Regenerate AI decompilation type suggestions
     * @param functionId Function ID
     * @param [applyTypes] Store the regenerated types as data types of this function\&#39;s analysis, with a source_type of AI_DECOMP. Set to false to leave them as suggestions only. Cannot re-enable the pass when the server has it off.
     */
    public v3RegenerateAiDecompilationTypeSuggestions(functionId: number, applyTypes?: boolean, _options?: ConfigurationOptions): Observable<RegenerateOutputBody> {
        return this.v3RegenerateAiDecompilationTypeSuggestionsWithHttpInfo(functionId, applyTypes, _options).pipe(map((apiResponse: HttpInfo<RegenerateOutputBody>) => apiResponse.data));
    }

    /**
     * Applies user-provided name overrides to placeholder tokens in the decompilation. Requires write access to the analysis. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Upsert variable/function name overrides
     * @param functionId Function ID
     * @param upsertOverridesInputBody
     */
    public v3UpsertAiDecompilationOverridesWithHttpInfo(functionId: number, upsertOverridesInputBody: UpsertOverridesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<UpsertOverridesData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpsertAiDecompilationOverrides(functionId, upsertOverridesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpsertAiDecompilationOverridesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Applies user-provided name overrides to placeholder tokens in the decompilation. Requires write access to the analysis. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Upsert variable/function name overrides
     * @param functionId Function ID
     * @param upsertOverridesInputBody
     */
    public v3UpsertAiDecompilationOverrides(functionId: number, upsertOverridesInputBody: UpsertOverridesInputBody, _options?: ConfigurationOptions): Observable<UpsertOverridesData> {
        return this.v3UpsertAiDecompilationOverridesWithHttpInfo(functionId, upsertOverridesInputBody, _options).pipe(map((apiResponse: HttpInfo<UpsertOverridesData>) => apiResponse.data));
    }

    /**
     * Records the caller\'s rating and optional reason for a function\'s AI decompilation, replacing any they recorded before. Requires an existing decompilation.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Upsert AI decompilation rating
     * @param functionId Function ID
     * @param upsertRatingInputBody
     */
    public v3UpsertAiDecompilationRatingWithHttpInfo(functionId: number, upsertRatingInputBody: UpsertRatingInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpsertAiDecompilationRating(functionId, upsertRatingInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpsertAiDecompilationRatingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Records the caller\'s rating and optional reason for a function\'s AI decompilation, replacing any they recorded before. Requires an existing decompilation.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `500` [`INTERNAL_ERROR`](/errors/INTERNAL_ERROR) — Internal Server Error
     * Upsert AI decompilation rating
     * @param functionId Function ID
     * @param upsertRatingInputBody
     */
    public v3UpsertAiDecompilationRating(functionId: number, upsertRatingInputBody: UpsertRatingInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3UpsertAiDecompilationRatingWithHttpInfo(functionId, upsertRatingInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

}

import { FunctionsCoreApiRequestFactory, FunctionsCoreApiResponseProcessor} from "../apis/FunctionsCoreApi";
export class ObservableFunctionsCoreApi {
    private requestFactory: FunctionsCoreApiRequestFactory;
    private responseProcessor: FunctionsCoreApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FunctionsCoreApiRequestFactory,
        responseProcessor?: FunctionsCoreApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FunctionsCoreApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FunctionsCoreApiResponseProcessor();
    }

    /**
     * Records an outgoing call edge from the given function to a callee. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Add a callee to a function
     * @param functionId Function ID
     * @param addCalleeInputBody
     */
    public addFunctionCalleeWithHttpInfo(functionId: number, addCalleeInputBody: AddCalleeInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<any>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.addFunctionCallee(functionId, addCalleeInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.addFunctionCalleeWithHttpInfo(rsp)));
            }));
    }

    /**
     * Records an outgoing call edge from the given function to a callee. Returns 409 until the analysis is Complete.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Add a callee to a function
     * @param functionId Function ID
     * @param addCalleeInputBody
     */
    public addFunctionCallee(functionId: number, addCalleeInputBody: AddCalleeInputBody, _options?: ConfigurationOptions): Observable<any> {
        return this.addFunctionCalleeWithHttpInfo(functionId, addCalleeInputBody, _options).pipe(map((apiResponse: HttpInfo<any>) => apiResponse.data));
    }

    /**
     * Attaches a user-provided string to a function at the given virtual address. The string is stored with source `USER` and complements strings discovered automatically during analysis. Requires write access to the analysis. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Add a user-provided string to a function.
     * @param functionId Function ID
     * @param addUserStringToFunctionInputBody
     */
    public addUserStringToFunctionWithHttpInfo(functionId: number, addUserStringToFunctionInputBody: AddUserStringToFunctionInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<any>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.addUserStringToFunction(functionId, addUserStringToFunctionInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.addUserStringToFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Attaches a user-provided string to a function at the given virtual address. The string is stored with source `USER` and complements strings discovered automatically during analysis. Requires write access to the analysis. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Add a user-provided string to a function.
     * @param functionId Function ID
     * @param addUserStringToFunctionInputBody
     */
    public addUserStringToFunction(functionId: number, addUserStringToFunctionInputBody: AddUserStringToFunctionInputBody, _options?: ConfigurationOptions): Observable<any> {
        return this.addUserStringToFunctionWithHttpInfo(functionId, addUserStringToFunctionInputBody, _options).pipe(map((apiResponse: HttpInfo<any>) => apiResponse.data));
    }

    /**
     * Get disassembly blocks related to the function
     * Get disassembly blocks related to the function
     * @param functionId
     */
    public getFunctionBlocksWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseFunctionBlocksResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionBlocks(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionBlocksWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get disassembly blocks related to the function
     * Get disassembly blocks related to the function
     * @param functionId
     */
    public getFunctionBlocks(functionId: number, _options?: ConfigurationOptions): Observable<BaseResponseFunctionBlocksResponse> {
        return this.getFunctionBlocksWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseFunctionBlocksResponse>) => apiResponse.data));
    }

    /**
     * Returns the function\'s disassembly metadata (JSON blob containing basic blocks + local variables). Parameters and return type are not part of the disassembly; read them from GET /v3/analyses/{analysis_id}/functions/{function_id}/signature. A function that carries no disassembly (externals, thunks) returns 200 with the block fields omitted; disassembly that exists but cannot be read yet returns 409 ANALYSIS_NOT_READY.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get function disassembly
     * @param functionId Function ID
     */
    public getFunctionBlocks_1WithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<DisassemblyOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionBlocks_1(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionBlocks_1WithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the function\'s disassembly metadata (JSON blob containing basic blocks + local variables). Parameters and return type are not part of the disassembly; read them from GET /v3/analyses/{analysis_id}/functions/{function_id}/signature. A function that carries no disassembly (externals, thunks) returns 200 with the block fields omitted; disassembly that exists but cannot be read yet returns 409 ANALYSIS_NOT_READY.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Get function disassembly
     * @param functionId Function ID
     */
    public getFunctionBlocks_1(functionId: number, _options?: ConfigurationOptions): Observable<DisassemblyOutputBody> {
        return this.getFunctionBlocks_1WithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<DisassemblyOutputBody>) => apiResponse.data));
    }

    /**
     * Get list of functions that call or are called by the specified function
     * @param functionId
     */
    public getFunctionCalleesCallersWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCalleesCallerFunctionsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionCalleesCallers(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionCalleesCallersWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get list of functions that call or are called by the specified function
     * @param functionId
     */
    public getFunctionCalleesCallers(functionId: number, _options?: ConfigurationOptions): Observable<BaseResponseCalleesCallerFunctionsResponse> {
        return this.getFunctionCalleesCallersWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCalleesCallerFunctionsResponse>) => apiResponse.data));
    }

    /**
     * Get list of functions that call or are called for a list of functions
     * @param functionIds
     */
    public getFunctionCalleesCallersBulkWithHttpInfo(functionIds: Array<number>, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseListCalleesCallerFunctionsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionCalleesCallersBulk(functionIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionCalleesCallersBulkWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get list of functions that call or are called for a list of functions
     * @param functionIds
     */
    public getFunctionCalleesCallersBulk(functionIds: Array<number>, _options?: ConfigurationOptions): Observable<BaseResponseListCalleesCallerFunctionsResponse> {
        return this.getFunctionCalleesCallersBulkWithHttpInfo(functionIds, _options).pipe(map((apiResponse: HttpInfo<BaseResponseListCalleesCallerFunctionsResponse>) => apiResponse.data));
    }

    /**
     * Returns both the outgoing call edges (callees) and incoming call edges (callers) for a single function.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get callees and callers for a function
     * @param functionId Function ID
     */
    public getFunctionCalleesCallers_2WithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<CallEdgesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionCalleesCallers_2(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionCalleesCallers_2WithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns both the outgoing call edges (callees) and incoming call edges (callers) for a single function.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get callees and callers for a function
     * @param functionId Function ID
     */
    public getFunctionCalleesCallers_2(functionId: number, _options?: ConfigurationOptions): Observable<CallEdgesOutputBody> {
        return this.getFunctionCalleesCallers_2WithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<CallEdgesOutputBody>) => apiResponse.data));
    }

    /**
     * Retrieve a functions capabilities
     * @param functionId
     */
    public getFunctionCapabilitiesWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseFunctionCapabilityResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionCapabilities(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionCapabilitiesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve a functions capabilities
     * @param functionId
     */
    public getFunctionCapabilities(functionId: number, _options?: ConfigurationOptions): Observable<BaseResponseFunctionCapabilityResponse> {
        return this.getFunctionCapabilitiesWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseFunctionCapabilityResponse>) => apiResponse.data));
    }

    /**
     * Returns the capability findings (CAPA-style behaviour matches) associated with the given function.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get capabilities for a function
     * @param functionId Function ID
     */
    public getFunctionCapabilities_3WithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<CapabilitiesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionCapabilities_3(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionCapabilities_3WithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the capability findings (CAPA-style behaviour matches) associated with the given function.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get capabilities for a function
     * @param functionId Function ID
     */
    public getFunctionCapabilities_3(functionId: number, _options?: ConfigurationOptions): Observable<CapabilitiesOutputBody> {
        return this.getFunctionCapabilities_3WithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<CapabilitiesOutputBody>) => apiResponse.data));
    }

    /**
     * Get function details
     * @param functionId
     */
    public getFunctionDetailsWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseFunctionsDetailResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionDetails(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionDetailsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get function details
     * @param functionId
     */
    public getFunctionDetails(functionId: number, _options?: ConfigurationOptions): Observable<BaseResponseFunctionsDetailResponse> {
        return this.getFunctionDetailsWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseFunctionsDetailResponse>) => apiResponse.data));
    }

    /**
     * Returns metadata for a single function — name, virtual address, size, debug status, binary it belongs to.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get function details
     * @param functionId Function ID
     */
    public getFunctionDetails_4WithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<FunctionDetailsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionDetails_4(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionDetails_4WithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns metadata for a single function — name, virtual address, size, debug status, binary it belongs to.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get function details
     * @param functionId Function ID
     */
    public getFunctionDetails_4(functionId: number, _options?: ConfigurationOptions): Observable<FunctionDetailsOutputBody> {
        return this.getFunctionDetails_4WithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<FunctionDetailsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the function\'s indirect call instructions with their resolved call target.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get indirect call sites for a function
     * @param functionId Function ID
     */
    public getFunctionIndirectCallSitesWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<IndirectCallSitesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionIndirectCallSites(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionIndirectCallSitesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the function\'s indirect call instructions with their resolved call target.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get indirect call sites for a function
     * @param functionId Function ID
     */
    public getFunctionIndirectCallSites(functionId: number, _options?: ConfigurationOptions): Observable<IndirectCallSitesOutputBody> {
        return this.getFunctionIndirectCallSitesWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<IndirectCallSitesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the strings discovered in a function. Supports value search and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List strings for a function.
     * @param functionId Function ID
     * @param [page] Page number (1-indexed).
     * @param [pageSize] Number of results per page.
     * @param [search] Filter by string value (case-insensitive substring match).
     */
    public getFunctionStringsWithHttpInfo(functionId: number, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ListFunctionStringsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionStrings(functionId, page, pageSize, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionStringsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the strings discovered in a function. Supports value search and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List strings for a function.
     * @param functionId Function ID
     * @param [page] Page number (1-indexed).
     * @param [pageSize] Number of results per page.
     * @param [search] Filter by string value (case-insensitive substring match).
     */
    public getFunctionStrings(functionId: number, page?: number, pageSize?: number, search?: string, _options?: ConfigurationOptions): Observable<ListFunctionStringsOutputBody> {
        return this.getFunctionStringsWithHttpInfo(functionId, page, pageSize, search, _options).pipe(map((apiResponse: HttpInfo<ListFunctionStringsOutputBody>) => apiResponse.data));
    }

    /**
     * Bulk variant — pass `function_ids` as a query parameter (comma-separated or repeated). Caller must have access to every supplied function or the whole request is rejected.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get callees and callers for many functions
     * @param functionIds Function IDs to fetch edges for.
     */
    public getFunctionsCalleesCallersWithHttpInfo(functionIds: Array<number>, _options?: ConfigurationOptions): Observable<HttpInfo<CallEdgesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionsCalleesCallers(functionIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionsCalleesCallersWithHttpInfo(rsp)));
            }));
    }

    /**
     * Bulk variant — pass `function_ids` as a query parameter (comma-separated or repeated). Caller must have access to every supplied function or the whole request is rejected.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get callees and callers for many functions
     * @param functionIds Function IDs to fetch edges for.
     */
    public getFunctionsCalleesCallers(functionIds: Array<number>, _options?: ConfigurationOptions): Observable<CallEdgesOutputBody> {
        return this.getFunctionsCalleesCallersWithHttpInfo(functionIds, _options).pipe(map((apiResponse: HttpInfo<CallEdgesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the matches blob when the matching workflow has completed. While the workflow is in progress this endpoint returns the current status with no matches; use /matches/status to poll progress. An unknown or inaccessible ID in function_ids fails the request (404).  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get function-matching results for an explicit set of functions
     * @param [matchId] Opaque token from a start-matching response. When supplied, returns that specific run instead of the latest.
     * @param [functionIds] Source function IDs whose matches to fetch. Required unless match_id is supplied.
     */
    public getFunctionsMatchesWithHttpInfo(matchId?: string, functionIds?: Array<number>, _options?: ConfigurationOptions): Observable<HttpInfo<GetMatchesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionsMatches(matchId, functionIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionsMatchesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the matches blob when the matching workflow has completed. While the workflow is in progress this endpoint returns the current status with no matches; use /matches/status to poll progress. An unknown or inaccessible ID in function_ids fails the request (404).  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get function-matching results for an explicit set of functions
     * @param [matchId] Opaque token from a start-matching response. When supplied, returns that specific run instead of the latest.
     * @param [functionIds] Source function IDs whose matches to fetch. Required unless match_id is supplied.
     */
    public getFunctionsMatches(matchId?: string, functionIds?: Array<number>, _options?: ConfigurationOptions): Observable<GetMatchesOutputBody> {
        return this.getFunctionsMatchesWithHttpInfo(matchId, functionIds, _options).pipe(map((apiResponse: HttpInfo<GetMatchesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the matching workflow\'s current status for the supplied function IDs. Does not include the matches blob — use GET /matches for that. An unknown or inaccessible ID in function_ids fails the request (404).  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get function-matching status for an explicit set of functions
     * @param [matchId] Opaque token from a start-matching response. When supplied, returns that specific run instead of the latest.
     * @param [functionIds] Source function IDs whose matches to fetch. Required unless match_id is supplied.
     */
    public getFunctionsMatchingStatusWithHttpInfo(matchId?: string, functionIds?: Array<number>, _options?: ConfigurationOptions): Observable<HttpInfo<GetMatchesStatusOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionsMatchingStatus(matchId, functionIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionsMatchingStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the matching workflow\'s current status for the supplied function IDs. Does not include the matches blob — use GET /matches for that. An unknown or inaccessible ID in function_ids fails the request (404).  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request
     * Get function-matching status for an explicit set of functions
     * @param [matchId] Opaque token from a start-matching response. When supplied, returns that specific run instead of the latest.
     * @param [functionIds] Source function IDs whose matches to fetch. Required unless match_id is supplied.
     */
    public getFunctionsMatchingStatus(matchId?: string, functionIds?: Array<number>, _options?: ConfigurationOptions): Observable<GetMatchesStatusOutputBody> {
        return this.getFunctionsMatchingStatusWithHttpInfo(matchId, functionIds, _options).pipe(map((apiResponse: HttpInfo<GetMatchesStatusOutputBody>) => apiResponse.data));
    }

    /**
     * Returns a single imported symbol plus the internal functions that call it, resolved via the import\'s PLT/stub addresses within the binary. Answers \"which functions call `free`?\" for binary navigation.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an imported function with its callers
     * @param analysisId Analysis ID
     * @param importedFunctionId Imported function ID
     */
    public getImportedFunctionWithHttpInfo(analysisId: number, importedFunctionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<ImportedFunctionDetailOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getImportedFunction(analysisId, importedFunctionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getImportedFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a single imported symbol plus the internal functions that call it, resolved via the import\'s PLT/stub addresses within the binary. Answers \"which functions call `free`?\" for binary navigation.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an imported function with its callers
     * @param analysisId Analysis ID
     * @param importedFunctionId Imported function ID
     */
    public getImportedFunction(analysisId: number, importedFunctionId: number, _options?: ConfigurationOptions): Observable<ImportedFunctionDetailOutputBody> {
        return this.getImportedFunctionWithHttpInfo(analysisId, importedFunctionId, _options).pipe(map((apiResponse: HttpInfo<ImportedFunctionDetailOutputBody>) => apiResponse.data));
    }

    /**
     * Returns a paginated list of functions belonging to the analysis. `total_count` is the full population size, ignoring pagination.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List functions in an analysis
     * @param analysisId Analysis ID
     * @param [offset] Pagination offset. Defaults to 0.
     * @param [limit] Page size. Defaults to 100.
     */
    public listAnalysisFunctionsWithHttpInfo(analysisId: number, offset?: number, limit?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListAnalysisFunctionsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listAnalysisFunctions(analysisId, offset, limit, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listAnalysisFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a paginated list of functions belonging to the analysis. `total_count` is the full population size, ignoring pagination.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List functions in an analysis
     * @param analysisId Analysis ID
     * @param [offset] Pagination offset. Defaults to 0.
     * @param [limit] Page size. Defaults to 100.
     */
    public listAnalysisFunctions(analysisId: number, offset?: number, limit?: number, _options?: ConfigurationOptions): Observable<ListAnalysisFunctionsOutputBody> {
        return this.listAnalysisFunctionsWithHttpInfo(analysisId, offset, limit, _options).pipe(map((apiResponse: HttpInfo<ListAnalysisFunctionsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns a paginated list of external/imported symbols (e.g. libc\'s `free`) linked by the analysis\'s binary. These are display-only: they carry no embeddings, cannot be renamed, and never participate in match/diff. `total_count` is the full population size, ignoring pagination.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List imported functions in an analysis
     * @param analysisId Analysis ID
     * @param [offset] Pagination offset. Defaults to 0.
     * @param [limit] Page size. Defaults to 100.
     */
    public listImportedFunctionsWithHttpInfo(analysisId: number, offset?: number, limit?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListImportedFunctionsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listImportedFunctions(analysisId, offset, limit, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listImportedFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a paginated list of external/imported symbols (e.g. libc\'s `free`) linked by the analysis\'s binary. These are display-only: they carry no embeddings, cannot be renamed, and never participate in match/diff. `total_count` is the full population size, ignoring pagination.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List imported functions in an analysis
     * @param analysisId Analysis ID
     * @param [offset] Pagination offset. Defaults to 0.
     * @param [limit] Page size. Defaults to 100.
     */
    public listImportedFunctions(analysisId: number, offset?: number, limit?: number, _options?: ConfigurationOptions): Observable<ListImportedFunctionsOutputBody> {
        return this.listImportedFunctionsWithHttpInfo(analysisId, offset, limit, _options).pipe(map((apiResponse: HttpInfo<ListImportedFunctionsOutputBody>) => apiResponse.data));
    }

    /**
     * Dispatches the function-matching workflow against the provided function IDs. All IDs must belong to one analysis (400). An unknown or inaccessible ID fails the whole request (404). Returns immediately. Poll the status endpoint for progress; fetch results from the matches endpoint when status=COMPLETED. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Start function matching for an explicit set of functions
     * @param startMatchingForFunctionsInputBody
     */
    public startFunctionsMatchingWithHttpInfo(startMatchingForFunctionsInputBody: StartMatchingForFunctionsInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<StartMatchingOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.startFunctionsMatching(startMatchingForFunctionsInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.startFunctionsMatchingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Dispatches the function-matching workflow against the provided function IDs. All IDs must belong to one analysis (400). An unknown or inaccessible ID fails the whole request (404). Returns immediately. Poll the status endpoint for progress; fetch results from the matches endpoint when status=COMPLETED. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Start function matching for an explicit set of functions
     * @param startMatchingForFunctionsInputBody
     */
    public startFunctionsMatching(startMatchingForFunctionsInputBody: StartMatchingForFunctionsInputBody, _options?: ConfigurationOptions): Observable<StartMatchingOutputBody> {
        return this.startFunctionsMatchingWithHttpInfo(startMatchingForFunctionsInputBody, _options).pipe(map((apiResponse: HttpInfo<StartMatchingOutputBody>) => apiResponse.data));
    }

    /**
     * Accepts up to 25 raw function names, 256 KiB in all, and returns their canonical forms in the same order. A name with no canonical form is returned unchanged.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `503` [`SERVICE_UNAVAILABLE`](/errors/SERVICE_UNAVAILABLE) — Service Unavailable
     * Canonicalize a batch of function names
     * @param canonicalizeNamesInputBody
     */
    public v3CanonicalizeFunctionNamesWithHttpInfo(canonicalizeNamesInputBody: CanonicalizeNamesInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<CanonicalizeNamesOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CanonicalizeFunctionNames(canonicalizeNamesInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CanonicalizeFunctionNamesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Accepts up to 25 raw function names, 256 KiB in all, and returns their canonical forms in the same order. A name with no canonical form is returned unchanged.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed - `503` [`SERVICE_UNAVAILABLE`](/errors/SERVICE_UNAVAILABLE) — Service Unavailable
     * Canonicalize a batch of function names
     * @param canonicalizeNamesInputBody
     */
    public v3CanonicalizeFunctionNames(canonicalizeNamesInputBody: CanonicalizeNamesInputBody, _options?: ConfigurationOptions): Observable<CanonicalizeNamesOutputBody> {
        return this.v3CanonicalizeFunctionNamesWithHttpInfo(canonicalizeNamesInputBody, _options).pipe(map((apiResponse: HttpInfo<CanonicalizeNamesOutputBody>) => apiResponse.data));
    }

    /**
     * Returns maps built from every function in the analysis\'s binary: function ID to virtual address, its inverse, and virtual address to function name, plus function ID to address space for functions outside the primary space. Empty maps for a binary with no functions yet.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get function ID/address maps for an analysis
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisFuncMapsWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetFunctionMapsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetAnalysisFuncMaps(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetAnalysisFuncMapsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns maps built from every function in the analysis\'s binary: function ID to virtual address, its inverse, and virtual address to function name, plus function ID to address space for functions outside the primary space. Empty maps for a binary with no functions yet.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get function ID/address maps for an analysis
     * @param analysisId Analysis ID
     */
    public v3GetAnalysisFuncMaps(analysisId: number, _options?: ConfigurationOptions): Observable<GetFunctionMapsOutputBody> {
        return this.v3GetAnalysisFuncMapsWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<GetFunctionMapsOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the feedback the caller recorded for one kind of result on this function, or null fields when they have not recorded any.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get the caller\'s feedback on a function.
     * @param functionId Function ID
     * @param type What the feedback is about
     */
    public v3GetFunctionFeedbackWithHttpInfo(functionId: number, type: 'function-matching', _options?: ConfigurationOptions): Observable<HttpInfo<RecordedFeedback>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetFunctionFeedback(functionId, type, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetFunctionFeedbackWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the feedback the caller recorded for one kind of result on this function, or null fields when they have not recorded any.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Get the caller\'s feedback on a function.
     * @param functionId Function ID
     * @param type What the feedback is about
     */
    public v3GetFunctionFeedback(functionId: number, type: 'function-matching', _options?: ConfigurationOptions): Observable<RecordedFeedback> {
        return this.v3GetFunctionFeedbackWithHttpInfo(functionId, type, _options).pipe(map((apiResponse: HttpInfo<RecordedFeedback>) => apiResponse.data));
    }

    /**
     * Returns the global variables referenced by the function, ordered by address.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List the global variables a function references.
     * @param functionId Function ID
     */
    public v3ListFunctionGlobalsWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListFunctionGlobalsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListFunctionGlobals(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListFunctionGlobalsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the global variables referenced by the function, ordered by address.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * List the global variables a function references.
     * @param functionId Function ID
     */
    public v3ListFunctionGlobals(functionId: number, _options?: ConfigurationOptions): Observable<ListFunctionGlobalsOutputBody> {
        return this.v3ListFunctionGlobalsWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<ListFunctionGlobalsOutputBody>) => apiResponse.data));
    }

    /**
     * Searches for functions visible to the caller. At least one of partial_name or model_name must be provided.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Search functions
     * @param [partialName] Partial or full function name to search for
     * @param [modelName] Restrict results to functions analysed with this model
     * @param [limit] Maximum results to return
     * @param [offset] Number of results to skip
     */
    public v3SearchFunctionsWithHttpInfo(partialName?: string, modelName?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<SearchFunctionsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3SearchFunctions(partialName, modelName, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3SearchFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Searches for functions visible to the caller. At least one of partial_name or model_name must be provided.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Search functions
     * @param [partialName] Partial or full function name to search for
     * @param [modelName] Restrict results to functions analysed with this model
     * @param [limit] Maximum results to return
     * @param [offset] Number of results to skip
     */
    public v3SearchFunctions(partialName?: string, modelName?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<SearchFunctionsOutputBody> {
        return this.v3SearchFunctionsWithHttpInfo(partialName, modelName, limit, offset, _options).pipe(map((apiResponse: HttpInfo<SearchFunctionsOutputBody>) => apiResponse.data));
    }

    /**
     * Records how useful the caller found one kind of result for this function, with any context the client captured. Replaces any feedback they recorded previously. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Record feedback on a function.
     * @param functionId Function ID
     * @param type What the feedback is about
     * @param feedbackSubmission
     */
    public v3UpsertFunctionFeedbackWithHttpInfo(functionId: number, type: 'function-matching', feedbackSubmission: FeedbackSubmission, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UpsertFunctionFeedback(functionId, type, feedbackSubmission, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UpsertFunctionFeedbackWithHttpInfo(rsp)));
            }));
    }

    /**
     * Records how useful the caller found one kind of result for this function, with any context the client captured. Replaces any feedback they recorded previously. Returns 409 until the analysis is Complete.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Record feedback on a function.
     * @param functionId Function ID
     * @param type What the feedback is about
     * @param feedbackSubmission
     */
    public v3UpsertFunctionFeedback(functionId: number, type: 'function-matching', feedbackSubmission: FeedbackSubmission, _options?: ConfigurationOptions): Observable<void> {
        return this.v3UpsertFunctionFeedbackWithHttpInfo(functionId, type, feedbackSubmission, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

}

import { FunctionsRenamingHistoryApiRequestFactory, FunctionsRenamingHistoryApiResponseProcessor} from "../apis/FunctionsRenamingHistoryApi";
export class ObservableFunctionsRenamingHistoryApi {
    private requestFactory: FunctionsRenamingHistoryApiRequestFactory;
    private responseProcessor: FunctionsRenamingHistoryApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FunctionsRenamingHistoryApiRequestFactory,
        responseProcessor?: FunctionsRenamingHistoryApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FunctionsRenamingHistoryApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FunctionsRenamingHistoryApiResponseProcessor();
    }

    /**
     * Renames a list of functions using the function IDs   Will record name changes in history
     * Batch Rename Functions
     * @param functionsListRename
     */
    public batchRenameFunctionWithHttpInfo(functionsListRename: FunctionsListRename, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.batchRenameFunction(functionsListRename, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.batchRenameFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Renames a list of functions using the function IDs   Will record name changes in history
     * Batch Rename Functions
     * @param functionsListRename
     */
    public batchRenameFunction(functionsListRename: FunctionsListRename, _options?: ConfigurationOptions): Observable<BaseResponse> {
        return this.batchRenameFunctionWithHttpInfo(functionsListRename, _options).pipe(map((apiResponse: HttpInfo<BaseResponse>) => apiResponse.data));
    }

    /**
     * Renames multiple functions in a single request. Records name changes in history. The batch is applied whole or not at all: if any function is missing or not writable by the caller, nothing is renamed and the request fails with 404. An item\'s `source_function_id` records the function its name was transferred from; if the caller cannot read any of those functions, nothing is renamed and the request fails with 404.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Batch rename functions
     * @param batchRenameInputBody
     */
    public batchRenameFunctionsWithHttpInfo(batchRenameInputBody: BatchRenameInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<BatchRenameOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.batchRenameFunctions(batchRenameInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.batchRenameFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Renames multiple functions in a single request. Records name changes in history. The batch is applied whole or not at all: if any function is missing or not writable by the caller, nothing is renamed and the request fails with 404. An item\'s `source_function_id` records the function its name was transferred from; if the caller cannot read any of those functions, nothing is renamed and the request fails with 404.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Batch rename functions
     * @param batchRenameInputBody
     */
    public batchRenameFunctions(batchRenameInputBody: BatchRenameInputBody, _options?: ConfigurationOptions): Observable<BatchRenameOutputBody> {
        return this.batchRenameFunctionsWithHttpInfo(batchRenameInputBody, _options).pipe(map((apiResponse: HttpInfo<BatchRenameOutputBody>) => apiResponse.data));
    }

    /**
     * Returns the name change history for a function, newest first.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get function name history
     * @param functionId Function ID
     */
    public getFunctionHistoryWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<HistoryEntry>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionHistory(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionHistoryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the name change history for a function, newest first.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get function name history
     * @param functionId Function ID
     */
    public getFunctionHistory(functionId: number, _options?: ConfigurationOptions): Observable<Array<HistoryEntry>> {
        return this.getFunctionHistoryWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<Array<HistoryEntry>>) => apiResponse.data));
    }

    /**
     * Gets the name history of a function using the function ID
     * Get Function Name History
     * @param functionId
     */
    public getFunctionNameHistoryWithHttpInfo(functionId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseListFunctionNameHistory>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFunctionNameHistory(functionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFunctionNameHistoryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets the name history of a function using the function ID
     * Get Function Name History
     * @param functionId
     */
    public getFunctionNameHistory(functionId: number, _options?: ConfigurationOptions): Observable<BaseResponseListFunctionNameHistory> {
        return this.getFunctionNameHistoryWithHttpInfo(functionId, _options).pipe(map((apiResponse: HttpInfo<BaseResponseListFunctionNameHistory>) => apiResponse.data));
    }

    /**
     * Renames a single function and records the change in history. `source_type` defaults to USER when omitted. `source_function_id` records the function the name was transferred from; the request fails with 404 if the caller cannot read that function.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Rename a function
     * @param functionId Function ID
     * @param renameInputBody
     */
    public renameFunctionWithHttpInfo(functionId: number, renameInputBody: RenameInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<RenameOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.renameFunction(functionId, renameInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.renameFunctionWithHttpInfo(rsp)));
            }));
    }

    /**
     * Renames a single function and records the change in history. `source_type` defaults to USER when omitted. `source_function_id` records the function the name was transferred from; the request fails with 404 if the caller cannot read that function.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Rename a function
     * @param functionId Function ID
     * @param renameInputBody
     */
    public renameFunction(functionId: number, renameInputBody: RenameInputBody, _options?: ConfigurationOptions): Observable<RenameOutputBody> {
        return this.renameFunctionWithHttpInfo(functionId, renameInputBody, _options).pipe(map((apiResponse: HttpInfo<RenameOutputBody>) => apiResponse.data));
    }

    /**
     * Renames a function using the function ID   Will record name change history
     * Rename Function
     * @param functionId
     * @param functionRename
     */
    public renameFunctionIdWithHttpInfo(functionId: number, functionRename: FunctionRename, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.renameFunctionId(functionId, functionRename, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.renameFunctionIdWithHttpInfo(rsp)));
            }));
    }

    /**
     * Renames a function using the function ID   Will record name change history
     * Rename Function
     * @param functionId
     * @param functionRename
     */
    public renameFunctionId(functionId: number, functionRename: FunctionRename, _options?: ConfigurationOptions): Observable<BaseResponse> {
        return this.renameFunctionIdWithHttpInfo(functionId, functionRename, _options).pipe(map((apiResponse: HttpInfo<BaseResponse>) => apiResponse.data));
    }

    /**
     * Reverts the function name to a previous name using the function ID and history ID
     * Revert the function name
     * @param functionId
     * @param historyId
     */
    public revertFunctionNameWithHttpInfo(functionId: number, historyId: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.revertFunctionName(functionId, historyId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.revertFunctionNameWithHttpInfo(rsp)));
            }));
    }

    /**
     * Reverts the function name to a previous name using the function ID and history ID
     * Revert the function name
     * @param functionId
     * @param historyId
     */
    public revertFunctionName(functionId: number, historyId: number, _options?: ConfigurationOptions): Observable<BaseResponse> {
        return this.revertFunctionNameWithHttpInfo(functionId, historyId, _options).pipe(map((apiResponse: HttpInfo<BaseResponse>) => apiResponse.data));
    }

    /**
     * Reverts a function\'s name to a previous value from its history. Fails with 404 if the function is missing or not readable by the caller, or if the history entry is not one of the function\'s own, and with 403 if the caller can read the function but not write it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Revert function name
     * @param functionId Function ID
     * @param historyId History ID to revert to
     */
    public revertFunctionName_1WithHttpInfo(functionId: number, historyId: number, _options?: ConfigurationOptions): Observable<HttpInfo<any>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.revertFunctionName_1(functionId, historyId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.revertFunctionName_1WithHttpInfo(rsp)));
            }));
    }

    /**
     * Reverts a function\'s name to a previous value from its history. Fails with 404 if the function is missing or not readable by the caller, or if the history entry is not one of the function\'s own, and with 403 if the caller can read the function but not write it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Revert function name
     * @param functionId Function ID
     * @param historyId History ID to revert to
     */
    public revertFunctionName_1(functionId: number, historyId: number, _options?: ConfigurationOptions): Observable<any> {
        return this.revertFunctionName_1WithHttpInfo(functionId, historyId, _options).pipe(map((apiResponse: HttpInfo<any>) => apiResponse.data));
    }

}

import { IAMUsersApiRequestFactory, IAMUsersApiResponseProcessor} from "../apis/IAMUsersApi";
export class ObservableIAMUsersApi {
    private requestFactory: IAMUsersApiRequestFactory;
    private responseProcessor: IAMUsersApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: IAMUsersApiRequestFactory,
        responseProcessor?: IAMUsersApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new IAMUsersApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new IAMUsersApiResponseProcessor();
    }

    /**
     * Returns the authenticated user\'s own information, and how they sign in.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get current user
     */
    public getMeWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<CurrentUser>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getMe(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getMeWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the authenticated user\'s own information, and how they sign in.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get current user
     */
    public getMe(_options?: ConfigurationOptions): Observable<CurrentUser> {
        return this.getMeWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<CurrentUser>) => apiResponse.data));
    }

    /**
     * Returns the feature permissions granted to the authenticated user based on their subscription tier. Use this as the single source of truth for feature gating across web, CLI, and plugin clients.
     * Get current user permissions
     */
    public getMyPermissionsWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<Permissions>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getMyPermissions(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getMyPermissionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the feature permissions granted to the authenticated user based on their subscription tier. Use this as the single source of truth for feature gating across web, CLI, and plugin clients.
     * Get current user permissions
     */
    public getMyPermissions(_options?: ConfigurationOptions): Observable<Permissions> {
        return this.getMyPermissionsWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<Permissions>) => apiResponse.data));
    }

}

import { InvestigationsApiRequestFactory, InvestigationsApiResponseProcessor} from "../apis/InvestigationsApi";
export class ObservableInvestigationsApi {
    private requestFactory: InvestigationsApiRequestFactory;
    private responseProcessor: InvestigationsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: InvestigationsApiRequestFactory,
        responseProcessor?: InvestigationsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new InvestigationsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new InvestigationsApiResponseProcessor();
    }

    /**
     * Creates a new analysis of a file held as evidence and records it on the same evidence, which keeps its ID, name, file and added time. Findings that cite the evidence keep citing it, and it is listed as the analysis while the analysis is active, and as the file again once the analysis is deleted. An unpack is always run too, and anything it unpacks is added as evidence under this one. The current model is used. The analysis is TEAM-scoped for an investigation shared with a team and PRIVATE otherwise, unless `analysis_scope` says otherwise. Credits and tier rules apply as on POST /v3/analyses. Only the owner can analyse evidence, and only evidence that is not already read as an analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large
     * Analyse a file held as evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     * @param analyseEvidenceRequest
     */
    public v3AnalyseInvestigationEvidenceWithHttpInfo(investigationId: number, evidenceId: number, analyseEvidenceRequest: AnalyseEvidenceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<EvidenceBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3AnalyseInvestigationEvidence(investigationId, evidenceId, analyseEvidenceRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3AnalyseInvestigationEvidenceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Creates a new analysis of a file held as evidence and records it on the same evidence, which keeps its ID, name, file and added time. Findings that cite the evidence keep citing it, and it is listed as the analysis while the analysis is active, and as the file again once the analysis is deleted. An unpack is always run too, and anything it unpacks is added as evidence under this one. The current model is used. The analysis is TEAM-scoped for an investigation shared with a team and PRIVATE otherwise, unless `analysis_scope` says otherwise. Credits and tier rules apply as on POST /v3/analyses. Only the owner can analyse evidence, and only evidence that is not already read as an analysis.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `402` [`INSUFFICIENT_CREDITS`](/errors/INSUFFICIENT_CREDITS) — Insufficient Credits - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large
     * Analyse a file held as evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     * @param analyseEvidenceRequest
     */
    public v3AnalyseInvestigationEvidence(investigationId: number, evidenceId: number, analyseEvidenceRequest: AnalyseEvidenceRequest, _options?: ConfigurationOptions): Observable<EvidenceBody> {
        return this.v3AnalyseInvestigationEvidenceWithHttpInfo(investigationId, evidenceId, analyseEvidenceRequest, _options).pipe(map((apiResponse: HttpInfo<EvidenceBody>) => apiResponse.data));
    }

    /**
     * Creates an investigation owned by the caller, initially open and empty.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Create an investigation.
     * @param createInvestigationInputBody
     */
    public v3CreateInvestigationWithHttpInfo(createInvestigationInputBody: CreateInvestigationInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<InvestigationBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CreateInvestigation(createInvestigationInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CreateInvestigationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Creates an investigation owned by the caller, initially open and empty.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Create an investigation.
     * @param createInvestigationInputBody
     */
    public v3CreateInvestigation(createInvestigationInputBody: CreateInvestigationInputBody, _options?: ConfigurationOptions): Observable<InvestigationBody> {
        return this.v3CreateInvestigationWithHttpInfo(createInvestigationInputBody, _options).pipe(map((apiResponse: HttpInfo<InvestigationBody>) => apiResponse.data));
    }

    /**
     * Returns the investigation\'s chat conversation, starting it on the first call. An investigation has one conversation. Anyone who can see the investigation can call this. Send messages in it with the /v2/conversations endpoints; only users who can edit the investigation can send messages in it or control its runs, and each run acts as the user who sent its message. Deleting the investigation deletes its conversation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Get or start the conversation of an investigation.
     * @param investigationId
     * @param createConversationInputBody
     */
    public v3CreateInvestigationConversationWithHttpInfo(investigationId: number, createConversationInputBody: CreateConversationInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<ConversationBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3CreateInvestigationConversation(investigationId, createConversationInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3CreateInvestigationConversationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the investigation\'s chat conversation, starting it on the first call. An investigation has one conversation. Anyone who can see the investigation can call this. Send messages in it with the /v2/conversations endpoints; only users who can edit the investigation can send messages in it or control its runs, and each run acts as the user who sent its message. Deleting the investigation deletes its conversation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Get or start the conversation of an investigation.
     * @param investigationId
     * @param createConversationInputBody
     */
    public v3CreateInvestigationConversation(investigationId: number, createConversationInputBody: CreateConversationInputBody, _options?: ConfigurationOptions): Observable<ConversationBody> {
        return this.v3CreateInvestigationConversationWithHttpInfo(investigationId, createConversationInputBody, _options).pipe(map((apiResponse: HttpInfo<ConversationBody>) => apiResponse.data));
    }

    /**
     * Deletes an investigation with its evidence, findings and conversations. The analyses it held are not deleted. Only the owner can delete an investigation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete an investigation.
     * @param investigationId
     */
    public v3DeleteInvestigationWithHttpInfo(investigationId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DeleteInvestigation(investigationId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DeleteInvestigationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Deletes an investigation with its evidence, findings and conversations. The analyses it held are not deleted. Only the owner can delete an investigation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Delete an investigation.
     * @param investigationId
     */
    public v3DeleteInvestigation(investigationId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DeleteInvestigationWithHttpInfo(investigationId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Takes an analysis or file out of the investigation, together with any evidence derived from it, such as the files extracted from an archive. Analyses are not deleted. Findings that cite removed evidence are kept and no longer refer to it. Only the owner can remove evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Remove a piece of evidence from an investigation.
     * @param investigationId
     * @param evidenceId
     */
    public v3DeleteInvestigationEvidenceWithHttpInfo(investigationId: number, evidenceId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DeleteInvestigationEvidence(investigationId, evidenceId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DeleteInvestigationEvidenceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Takes an analysis or file out of the investigation, together with any evidence derived from it, such as the files extracted from an archive. Analyses are not deleted. Findings that cite removed evidence are kept and no longer refer to it. Only the owner can remove evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Remove a piece of evidence from an investigation.
     * @param investigationId
     * @param evidenceId
     */
    public v3DeleteInvestigationEvidence(investigationId: number, evidenceId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DeleteInvestigationEvidenceWithHttpInfo(investigationId, evidenceId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Streams the evidence\'s content as a zip protected with the password `infected`, holding one entry named after the file or the analysis\'s binary. Evidence that holds a file, analysed or not, can be downloaded by anyone who can see the investigation. Any other analysis\'s binary can only be downloaded by those who may download it from /v3/binaries/{binary_id}/download-zipped: its owner or an admin.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Download a piece of evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     */
    public v3DownloadInvestigationEvidenceWithHttpInfo(investigationId: number, evidenceId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DownloadInvestigationEvidence(investigationId, evidenceId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DownloadInvestigationEvidenceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams the evidence\'s content as a zip protected with the password `infected`, holding one entry named after the file or the analysis\'s binary. Evidence that holds a file, analysed or not, can be downloaded by anyone who can see the investigation. Any other analysis\'s binary can only be downloaded by those who may download it from /v3/binaries/{binary_id}/download-zipped: its owner or an admin.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied
     * Download a piece of evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     */
    public v3DownloadInvestigationEvidence(investigationId: number, evidenceId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DownloadInvestigationEvidenceWithHttpInfo(investigationId, evidenceId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Downloads a finished export as `investigation-{investigation_id}.zip`, protected with the password `infected`. Returns 404 if the export isn\'t finished, isn\'t yours or is no longer available; start the export again if it is gone.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Download an investigation export.
     * @param investigationId
     * @param taskId Task ID returned by starting the export
     */
    public v3DownloadInvestigationExportWithHttpInfo(investigationId: number, taskId: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3DownloadInvestigationExport(investigationId, taskId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3DownloadInvestigationExportWithHttpInfo(rsp)));
            }));
    }

    /**
     * Downloads a finished export as `investigation-{investigation_id}.zip`, protected with the password `infected`. Returns 404 if the export isn\'t finished, isn\'t yours or is no longer available; start the export again if it is gone.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Download an investigation export.
     * @param investigationId
     * @param taskId Task ID returned by starting the export
     */
    public v3DownloadInvestigationExport(investigationId: number, taskId: string, _options?: ConfigurationOptions): Observable<void> {
        return this.v3DownloadInvestigationExportWithHttpInfo(investigationId, taskId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Starts extracting a .zip, .7z, .rar, .tar, .tgz, .tar.gz, .tar.xz or .tar.bz2 archive held as evidence and returns at once, setting the evidence\'s `extraction_status` to EXTRACTING. Each file inside, including those in nested archives, is added as file evidence under the archive; files it already has are not added again. An archive with over 500 files, or a file over the evidence size limit, adds nothing and ends TOO_LARGE. Give `password` for an archive that needs one; without it, the archive is tried with no password and then with the password `infected`. When it ends, `extraction_status` says how it went and you receive an INVESTIGATION.EVIDENCE_UPDATED notification. An archive can be extracted again whatever its status, except while it is being extracted. Only the owner can extract evidence, and only evidence with `can_extract` set.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict
     * Extract an archive held as evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     * @param [extractEvidenceInputBody]
     */
    public v3ExtractInvestigationEvidenceWithHttpInfo(investigationId: number, evidenceId: number, extractEvidenceInputBody?: ExtractEvidenceInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ExtractInvestigationEvidence(investigationId, evidenceId, extractEvidenceInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ExtractInvestigationEvidenceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts extracting a .zip, .7z, .rar, .tar, .tgz, .tar.gz, .tar.xz or .tar.bz2 archive held as evidence and returns at once, setting the evidence\'s `extraction_status` to EXTRACTING. Each file inside, including those in nested archives, is added as file evidence under the archive; files it already has are not added again. An archive with over 500 files, or a file over the evidence size limit, adds nothing and ends TOO_LARGE. Give `password` for an archive that needs one; without it, the archive is tried with no password and then with the password `infected`. When it ends, `extraction_status` says how it went and you receive an INVESTIGATION.EVIDENCE_UPDATED notification. An archive can be extracted again whatever its status, except while it is being extracted. Only the owner can extract evidence, and only evidence with `can_extract` set.  **Error codes:** - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`CONFLICT`](/errors/CONFLICT) — Conflict
     * Extract an archive held as evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     * @param [extractEvidenceInputBody]
     */
    public v3ExtractInvestigationEvidence(investigationId: number, evidenceId: number, extractEvidenceInputBody?: ExtractEvidenceInputBody, _options?: ConfigurationOptions): Observable<void> {
        return this.v3ExtractInvestigationEvidenceWithHttpInfo(investigationId, evidenceId, extractEvidenceInputBody, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Gets a single investigation, including the IDs of the analyses in it that the caller may see.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an investigation.
     * @param investigationId
     */
    public v3GetInvestigationWithHttpInfo(investigationId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetInvestigationOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetInvestigation(investigationId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetInvestigationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets a single investigation, including the IDs of the analyses in it that the caller may see.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an investigation.
     * @param investigationId
     */
    public v3GetInvestigation(investigationId: number, _options?: ConfigurationOptions): Observable<GetInvestigationOutputBody> {
        return this.v3GetInvestigationWithHttpInfo(investigationId, _options).pipe(map((apiResponse: HttpInfo<GetInvestigationOutputBody>) => apiResponse.data));
    }

    /**
     * Returns one analysis or file held as evidence by the investigation, as the evidence list shows it. Visible to anyone who can see the investigation. Evidence that holds only a deleted analysis is not found.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get one piece of evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     */
    public v3GetInvestigationEvidenceWithHttpInfo(investigationId: number, evidenceId: number, _options?: ConfigurationOptions): Observable<HttpInfo<EvidenceBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetInvestigationEvidence(investigationId, evidenceId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetInvestigationEvidenceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns one analysis or file held as evidence by the investigation, as the evidence list shows it. Visible to anyone who can see the investigation. Evidence that holds only a deleted analysis is not found.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get one piece of evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     */
    public v3GetInvestigationEvidence(investigationId: number, evidenceId: number, _options?: ConfigurationOptions): Observable<EvidenceBody> {
        return this.v3GetInvestigationEvidenceWithHttpInfo(investigationId, evidenceId, _options).pipe(map((apiResponse: HttpInfo<EvidenceBody>) => apiResponse.data));
    }

    /**
     * Returns the state of an export you started. `done` is the only readiness signal: while false, poll again; once true, exactly one of `response` or `error` is set. Returns 404 for an export that isn\'t yours or is no longer available; start the export again in that case.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an investigation export operation.
     * @param taskId Task ID returned by starting the export
     */
    public v3GetInvestigationExportOperationWithHttpInfo(taskId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationInvestigationExportMetadataInvestigationExportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetInvestigationExportOperation(taskId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetInvestigationExportOperationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the state of an export you started. `done` is the only readiness signal: while false, poll again; once true, exactly one of `response` or `error` is set. Returns 404 for an export that isn\'t yours or is no longer available; start the export again in that case.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get an investigation export operation.
     * @param taskId Task ID returned by starting the export
     */
    public v3GetInvestigationExportOperation(taskId: string, _options?: ConfigurationOptions): Observable<OperationInvestigationExportMetadataInvestigationExportResult> {
        return this.v3GetInvestigationExportOperationWithHttpInfo(taskId, _options).pipe(map((apiResponse: HttpInfo<OperationInvestigationExportMetadataInvestigationExportResult>) => apiResponse.data));
    }

    /**
     * Gets a single finding, including the IDs of the evidence it cites and of the analyses it was derived from. Both include analyses the caller could not see on their own; opening such an analysis still requires access to it.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a finding of an investigation.
     * @param investigationId
     * @param findingId
     */
    public v3GetInvestigationFindingWithHttpInfo(investigationId: number, findingId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetFindingOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3GetInvestigationFinding(investigationId, findingId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3GetInvestigationFindingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets a single finding, including the IDs of the evidence it cites and of the analyses it was derived from. Both include analyses the caller could not see on their own; opening such an analysis still requires access to it.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get a finding of an investigation.
     * @param investigationId
     * @param findingId
     */
    public v3GetInvestigationFinding(investigationId: number, findingId: number, _options?: ConfigurationOptions): Observable<GetFindingOutputBody> {
        return this.v3GetInvestigationFindingWithHttpInfo(investigationId, findingId, _options).pipe(map((apiResponse: HttpInfo<GetFindingOutputBody>) => apiResponse.data));
    }

    /**
     * Lists the runs of agents on the files of the investigations you can see, most recently updated first, each with a summary of its result once it is done. A run on a file held by several investigations is listed once for each. Only files you may see are included. Supports narrowing to one investigation, filtering by the investigations\' owner, status, severity and name, and pagination.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List agent runs on investigations.
     * @param [investigationId] Only return runs on the files of this investigation. 0 returns runs across every investigation you can see.
     * @param [ownerId] Only return runs in investigations owned by one of these user IDs.
     * @param [status] Only return runs in investigations in one of these statuses.
     * @param [severity] Only return runs in investigations with one of these severities.
     * @param [search] Only return runs in investigations whose name contains this text, ignoring case.
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationAgentRunsWithHttpInfo(investigationId?: number, ownerId?: Array<number>, status?: Array<'OPEN' | 'IN_PROGRESS' | 'ON_HOLD' | 'CLOSED'>, severity?: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>, search?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListAgentRunsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListInvestigationAgentRuns(investigationId, ownerId, status, severity, search, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListInvestigationAgentRunsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists the runs of agents on the files of the investigations you can see, most recently updated first, each with a summary of its result once it is done. A run on a file held by several investigations is listed once for each. Only files you may see are included. Supports narrowing to one investigation, filtering by the investigations\' owner, status, severity and name, and pagination.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List agent runs on investigations.
     * @param [investigationId] Only return runs on the files of this investigation. 0 returns runs across every investigation you can see.
     * @param [ownerId] Only return runs in investigations owned by one of these user IDs.
     * @param [status] Only return runs in investigations in one of these statuses.
     * @param [severity] Only return runs in investigations with one of these severities.
     * @param [search] Only return runs in investigations whose name contains this text, ignoring case.
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationAgentRuns(investigationId?: number, ownerId?: Array<number>, status?: Array<'OPEN' | 'IN_PROGRESS' | 'ON_HOLD' | 'CLOSED'>, severity?: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>, search?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListAgentRunsOutputBody> {
        return this.v3ListInvestigationAgentRunsWithHttpInfo(investigationId, ownerId, status, severity, search, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListAgentRunsOutputBody>) => apiResponse.data));
    }

    /**
     * Lists the chat conversations held by the investigation, whoever started them, most recently active first. Visible to anyone who can see the investigation. Supports pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List the conversations of an investigation.
     * @param investigationId
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationConversationsWithHttpInfo(investigationId: number, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListConversationsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListInvestigationConversations(investigationId, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListInvestigationConversationsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists the chat conversations held by the investigation, whoever started them, most recently active first. Visible to anyone who can see the investigation. Supports pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List the conversations of an investigation.
     * @param investigationId
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationConversations(investigationId: number, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListConversationsOutputBody> {
        return this.v3ListInvestigationConversationsWithHttpInfo(investigationId, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListConversationsOutputBody>) => apiResponse.data));
    }

    /**
     * Lists the events of an investigation with a seq greater than after, in ascending seq. Events about analyses you can\'t see are left out, so seq can have gaps. Follow next_after to page through the rest; it is absent on the last page.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List an investigation\'s events.
     * @param investigationId
     * @param [after] Return events with a seq greater than this. Pass the previous page\&#39;s next_after; 0 starts at the first event.
     * @param [limit] Most events to return.
     */
    public v3ListInvestigationEventsWithHttpInfo(investigationId: number, after?: number, limit?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListEventsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListInvestigationEvents(investigationId, after, limit, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListInvestigationEventsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists the events of an investigation with a seq greater than after, in ascending seq. Events about analyses you can\'t see are left out, so seq can have gaps. Follow next_after to page through the rest; it is absent on the last page.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List an investigation\'s events.
     * @param investigationId
     * @param [after] Return events with a seq greater than this. Pass the previous page\&#39;s next_after; 0 starts at the first event.
     * @param [limit] Most events to return.
     */
    public v3ListInvestigationEvents(investigationId: number, after?: number, limit?: number, _options?: ConfigurationOptions): Observable<ListEventsOutputBody> {
        return this.v3ListInvestigationEventsWithHttpInfo(investigationId, after, limit, _options).pipe(map((apiResponse: HttpInfo<ListEventsOutputBody>) => apiResponse.data));
    }

    /**
     * Lists every analysis and file held as evidence by the investigation, in the order they were added. Visible to anyone who can see the investigation, including analyses they could not see on their own; opening such an analysis still requires access to it. Deleted analyses are left out. Not paginated.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the evidence of an investigation.
     * @param investigationId
     */
    public v3ListInvestigationEvidenceWithHttpInfo(investigationId: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListEvidenceOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListInvestigationEvidence(investigationId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListInvestigationEvidenceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists every analysis and file held as evidence by the investigation, in the order they were added. Visible to anyone who can see the investigation, including analyses they could not see on their own; opening such an analysis still requires access to it. Deleted analyses are left out. Not paginated.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * List the evidence of an investigation.
     * @param investigationId
     */
    public v3ListInvestigationEvidence(investigationId: number, _options?: ConfigurationOptions): Observable<ListEvidenceOutputBody> {
        return this.v3ListInvestigationEvidenceWithHttpInfo(investigationId, _options).pipe(map((apiResponse: HttpInfo<ListEvidenceOutputBody>) => apiResponse.data));
    }

    /**
     * Lists what the investigation has found, most severe first and then most recent first. Visible to anyone who can see the investigation. Supports filtering by finding type and severity, and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List the findings of an investigation.
     * @param investigationId
     * @param [findingType] Only return findings of one of these types.
     * @param [severity] Only return findings with one of these severities.
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationFindingsWithHttpInfo(investigationId: number, findingType?: Array<'IOC' | 'CAPABILITY' | 'VULNERABILITY' | 'CROSS_FILE_FLOW'>, severity?: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListFindingsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListInvestigationFindings(investigationId, findingType, severity, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListInvestigationFindingsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists what the investigation has found, most severe first and then most recent first. Visible to anyone who can see the investigation. Supports filtering by finding type and severity, and pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List the findings of an investigation.
     * @param investigationId
     * @param [findingType] Only return findings of one of these types.
     * @param [severity] Only return findings with one of these severities.
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationFindings(investigationId: number, findingType?: Array<'IOC' | 'CAPABILITY' | 'VULNERABILITY' | 'CROSS_FILE_FLOW'>, severity?: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListFindingsOutputBody> {
        return this.v3ListInvestigationFindingsWithHttpInfo(investigationId, findingType, severity, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListFindingsOutputBody>) => apiResponse.data));
    }

    /**
     * Lists the credits charged for the investigation\'s conversation turns and the agents run from it, newest first. Visible to anyone who can see the investigation. Supports pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List what an investigation spent.
     * @param investigationId
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationSpendWithHttpInfo(investigationId: number, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListSpendOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListInvestigationSpend(investigationId, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListInvestigationSpendWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists the credits charged for the investigation\'s conversation turns and the agents run from it, newest first. Visible to anyone who can see the investigation. Supports pagination.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List what an investigation spent.
     * @param investigationId
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationSpend(investigationId: number, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListSpendOutputBody> {
        return this.v3ListInvestigationSpendWithHttpInfo(investigationId, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListSpendOutputBody>) => apiResponse.data));
    }

    /**
     * Lists the investigations the caller owns or that are shared with the caller\'s team, most recently updated first by default. Supports filtering by status, severity, case type and owner, a name search, and pagination.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List investigations.
     * @param [status] Only return investigations in one of these statuses.
     * @param [severity] Only return investigations with one of these severities.
     * @param [caseType] Only return investigations of one of these case types.
     * @param [ownerId] Only return investigations owned by one of these user IDs.
     * @param [search] Only return investigations whose name contains this text, ignoring case.
     * @param [orderBy]
     * @param [order]
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigationsWithHttpInfo(status?: Array<'OPEN' | 'IN_PROGRESS' | 'ON_HOLD' | 'CLOSED'>, severity?: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>, caseType?: Array<'REVERSE_ENGINEERING' | 'MALWARE_ANALYSIS' | 'VULNERABILITY_DISCOVERY'>, ownerId?: Array<number>, search?: string, orderBy?: 'updated' | 'created' | 'name', order?: 'ASC' | 'DESC', limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListInvestigationsOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3ListInvestigations(status, severity, caseType, ownerId, search, orderBy, order, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3ListInvestigationsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Lists the investigations the caller owns or that are shared with the caller\'s team, most recently updated first by default. Supports filtering by status, severity, case type and owner, a name search, and pagination.  **Error codes:** - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * List investigations.
     * @param [status] Only return investigations in one of these statuses.
     * @param [severity] Only return investigations with one of these severities.
     * @param [caseType] Only return investigations of one of these case types.
     * @param [ownerId] Only return investigations owned by one of these user IDs.
     * @param [search] Only return investigations whose name contains this text, ignoring case.
     * @param [orderBy]
     * @param [order]
     * @param [limit]
     * @param [offset]
     */
    public v3ListInvestigations(status?: Array<'OPEN' | 'IN_PROGRESS' | 'ON_HOLD' | 'CLOSED'>, severity?: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>, caseType?: Array<'REVERSE_ENGINEERING' | 'MALWARE_ANALYSIS' | 'VULNERABILITY_DISCOVERY'>, ownerId?: Array<number>, search?: string, orderBy?: 'updated' | 'created' | 'name', order?: 'ASC' | 'DESC', limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListInvestigationsOutputBody> {
        return this.v3ListInvestigationsWithHttpInfo(status, severity, caseType, ownerId, search, orderBy, order, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListInvestigationsOutputBody>) => apiResponse.data));
    }

    /**
     * Updates an investigation\'s name, case type, severity, status and/or scope. Omitted fields keep their existing values. Only the owner can update an investigation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Update an investigation.
     * @param investigationId
     * @param patchInvestigationInputBody
     */
    public v3PatchInvestigationWithHttpInfo(investigationId: number, patchInvestigationInputBody: PatchInvestigationInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<InvestigationBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3PatchInvestigation(investigationId, patchInvestigationInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3PatchInvestigationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates an investigation\'s name, case type, severity, status and/or scope. Omitted fields keep their existing values. Only the owner can update an investigation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Update an investigation.
     * @param investigationId
     * @param patchInvestigationInputBody
     */
    public v3PatchInvestigation(investigationId: number, patchInvestigationInputBody: PatchInvestigationInputBody, _options?: ConfigurationOptions): Observable<InvestigationBody> {
        return this.v3PatchInvestigationWithHttpInfo(investigationId, patchInvestigationInputBody, _options).pipe(map((apiResponse: HttpInfo<InvestigationBody>) => apiResponse.data));
    }

    /**
     * Renames evidence that holds a file, analysed or not, and returns it as the evidence list shows it. The name belongs to the evidence in this investigation: the file\'s analysis and the same file held elsewhere keep their names. Evidence that holds only an analysis can\'t be renamed. Only the owner can rename evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Rename a piece of evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     * @param patchEvidenceInputBody
     */
    public v3PatchInvestigationEvidenceWithHttpInfo(investigationId: number, evidenceId: number, patchEvidenceInputBody: PatchEvidenceInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<EvidenceBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3PatchInvestigationEvidence(investigationId, evidenceId, patchEvidenceInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3PatchInvestigationEvidenceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Renames evidence that holds a file, analysed or not, and returns it as the evidence list shows it. The name belongs to the evidence in this investigation: the file\'s analysis and the same file held elsewhere keep their names. Evidence that holds only an analysis can\'t be renamed. Only the owner can rename evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Rename a piece of evidence of an investigation.
     * @param investigationId
     * @param evidenceId
     * @param patchEvidenceInputBody
     */
    public v3PatchInvestigationEvidence(investigationId: number, evidenceId: number, patchEvidenceInputBody: PatchEvidenceInputBody, _options?: ConfigurationOptions): Observable<EvidenceBody> {
        return this.v3PatchInvestigationEvidenceWithHttpInfo(investigationId, evidenceId, patchEvidenceInputBody, _options).pipe(map((apiResponse: HttpInfo<EvidenceBody>) => apiResponse.data));
    }

    /**
     * Starts preparing the investigation\'s export in the background and returns the operation to poll for it. The export is one zip protected with the password `infected`. It holds the evidence you can download, a PDF report for each analysis when your plan includes PDF reports, a transcript of each of the investigation\'s chats and a summary of them. Poll `GET /v3/{name}` with the returned operation\'s `name` until `done` is true, then download the zip from `GET /v3/investigations/{investigation_id}/export/{task_id}`. Starting again while your export of the investigation is still being prepared returns the same operation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Start exporting an investigation.
     * @param investigationId
     */
    public v3QueueInvestigationExportWithHttpInfo(investigationId: number, _options?: ConfigurationOptions): Observable<HttpInfo<OperationInvestigationExportMetadataInvestigationExportResult>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3QueueInvestigationExport(investigationId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3QueueInvestigationExportWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts preparing the investigation\'s export in the background and returns the operation to poll for it. The export is one zip protected with the password `infected`. It holds the evidence you can download, a PDF report for each analysis when your plan includes PDF reports, a transcript of each of the investigation\'s chats and a summary of them. Poll `GET /v3/{name}` with the returned operation\'s `name` until `done` is true, then download the zip from `GET /v3/investigations/{investigation_id}/export/{task_id}`. Starting again while your export of the investigation is still being prepared returns the same operation.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Start exporting an investigation.
     * @param investigationId
     */
    public v3QueueInvestigationExport(investigationId: number, _options?: ConfigurationOptions): Observable<OperationInvestigationExportMetadataInvestigationExportResult> {
        return this.v3QueueInvestigationExportWithHttpInfo(investigationId, _options).pipe(map((apiResponse: HttpInfo<OperationInvestigationExportMetadataInvestigationExportResult>) => apiResponse.data));
    }

    /**
     * Sets the most credits the investigation may spend on its conversations and the agents run from it, or removes the limit with null. Once the budget is spent, no new message or agent run is started from the investigation; work already under way finishes, so spend can go a little past the budget. Only the owner can set the budget.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Set the budget of an investigation.
     * @param investigationId
     * @param setBudgetInputBody
     */
    public v3SetInvestigationBudgetWithHttpInfo(investigationId: number, setBudgetInputBody: SetBudgetInputBody, _options?: ConfigurationOptions): Observable<HttpInfo<BudgetBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3SetInvestigationBudget(investigationId, setBudgetInputBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3SetInvestigationBudgetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Sets the most credits the investigation may spend on its conversations and the agents run from it, or removes the limit with null. Once the budget is spent, no new message or agent run is started from the investigation; work already under way finishes, so spend can go a little past the budget. Only the owner can set the budget.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Set the budget of an investigation.
     * @param investigationId
     * @param setBudgetInputBody
     */
    public v3SetInvestigationBudget(investigationId: number, setBudgetInputBody: SetBudgetInputBody, _options?: ConfigurationOptions): Observable<BudgetBody> {
        return this.v3SetInvestigationBudgetWithHttpInfo(investigationId, setBudgetInputBody, _options).pipe(map((apiResponse: HttpInfo<BudgetBody>) => apiResponse.data));
    }

    /**
     * Adds one file of any type, up to 4 GiB, to the investigation as evidence named after the uploaded filename. The response gives the file\'s SHA-256 and media type. The same content can be added again, each time as new evidence. An archive with `can_extract` set starts extracting straight away, as with POST /v3/investigations/{investigation_id}/evidence/{evidence_id}/extract, and is returned with `extraction_status` EXTRACTING, or FAILED if its extraction could not start. Only the owner can upload evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Upload a file as evidence of an investigation.
     * @param investigationId
     * @param file The file\\\&#39;s raw bytes. Its filename becomes the evidence\\\&#39;s name.
     */
    public v3UploadInvestigationEvidenceWithHttpInfo(investigationId: number, file: HttpFile, _options?: ConfigurationOptions): Observable<HttpInfo<EvidenceBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3UploadInvestigationEvidence(investigationId, file, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3UploadInvestigationEvidenceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Adds one file of any type, up to 4 GiB, to the investigation as evidence named after the uploaded filename. The response gives the file\'s SHA-256 and media type. The same content can be added again, each time as new evidence. An archive with `can_extract` set starts extracting straight away, as with POST /v3/investigations/{investigation_id}/evidence/{evidence_id}/extract, and is returned with `extraction_status` EXTRACTING, or FAILED if its extraction could not start. Only the owner can upload evidence.  **Error codes:** - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `400` [`BAD_REQUEST`](/errors/BAD_REQUEST) — Bad Request - `413` [`REQUEST_ENTITY_TOO_LARGE`](/errors/REQUEST_ENTITY_TOO_LARGE) — Request Entity Too Large - `422` [`VALIDATION_FAILED`](/errors/VALIDATION_FAILED) — Validation Failed
     * Upload a file as evidence of an investigation.
     * @param investigationId
     * @param file The file\\\&#39;s raw bytes. Its filename becomes the evidence\\\&#39;s name.
     */
    public v3UploadInvestigationEvidence(investigationId: number, file: HttpFile, _options?: ConfigurationOptions): Observable<EvidenceBody> {
        return this.v3UploadInvestigationEvidenceWithHttpInfo(investigationId, file, _options).pipe(map((apiResponse: HttpInfo<EvidenceBody>) => apiResponse.data));
    }

    /**
     * Opens the caller\'s WebSocket. This operation only documents the frames: the endpoint is a WebSocket upgrade, so the request body is the set of frames a client sends and the 101 response the set of frames the server sends about investigation subscriptions.  On connect the server sends `{\"type\":\"auth_success\"}`, then forwards the caller\'s notifications as they happen (`uuid`, `timestamp`, `event`, `data`). Neither is part of the documented unions.  `subscribe` sends every event of the investigation after `after_seq` in ascending seq, then `subscribed`, then each new event once as it happens. A connection holds at most 10 subscriptions. On reconnect, subscribe again with the last seq received.
     * Open the WebSocket.
     * @param [wSClientMessage]
     */
    public v3WebsocketWithHttpInfo(wSClientMessage?: WSClientMessage, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.v3Websocket(wSClientMessage, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.v3WebsocketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Opens the caller\'s WebSocket. This operation only documents the frames: the endpoint is a WebSocket upgrade, so the request body is the set of frames a client sends and the 101 response the set of frames the server sends about investigation subscriptions.  On connect the server sends `{\"type\":\"auth_success\"}`, then forwards the caller\'s notifications as they happen (`uuid`, `timestamp`, `event`, `data`). Neither is part of the documented unions.  `subscribe` sends every event of the investigation after `after_seq` in ascending seq, then `subscribed`, then each new event once as it happens. A connection holds at most 10 subscriptions. On reconnect, subscribe again with the last seq received.
     * Open the WebSocket.
     * @param [wSClientMessage]
     */
    public v3Websocket(wSClientMessage?: WSClientMessage, _options?: ConfigurationOptions): Observable<void> {
        return this.v3WebsocketWithHttpInfo(wSClientMessage, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

}

import { ModelsApiRequestFactory, ModelsApiResponseProcessor} from "../apis/ModelsApi";
export class ObservableModelsApi {
    private requestFactory: ModelsApiRequestFactory;
    private responseProcessor: ModelsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ModelsApiRequestFactory,
        responseProcessor?: ModelsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ModelsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ModelsApiResponseProcessor();
    }

    /**
     * Gets active models available for analysis.
     * Gets models
     */
    public getModelsWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseModelsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getModels(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getModelsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Gets active models available for analysis.
     * Gets models
     */
    public getModels(_options?: ConfigurationOptions): Observable<BaseResponseModelsResponse> {
        return this.getModelsWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<BaseResponseModelsResponse>) => apiResponse.data));
    }

}

import { ReportsApiRequestFactory, ReportsApiResponseProcessor} from "../apis/ReportsApi";
export class ObservableReportsApi {
    private requestFactory: ReportsApiRequestFactory;
    private responseProcessor: ReportsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ReportsApiRequestFactory,
        responseProcessor?: ReportsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ReportsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ReportsApiResponseProcessor();
    }

    /**
     * Starts an asynchronous PDF report generation workflow for the given analysis. Poll status and download the resulting PDF using the same analysis ID. Idempotent: if a workflow is already running for this analysis and user, the response sets `already_running: true` and the caller rejoins the in-flight workflow. Returns 409 when the analysis is not Complete yet.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Start PDF report generation
     * @param analysisId Analysis ID
     */
    public createPdfReportWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<GeneratePDFOutputBody>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createPdfReport(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createPdfReportWithHttpInfo(rsp)));
            }));
    }

    /**
     * Starts an asynchronous PDF report generation workflow for the given analysis. Poll status and download the resulting PDF using the same analysis ID. Idempotent: if a workflow is already running for this analysis and user, the response sets `already_running: true` and the caller rejoins the in-flight workflow. Returns 409 when the analysis is not Complete yet.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready
     * Start PDF report generation
     * @param analysisId Analysis ID
     */
    public createPdfReport(analysisId: number, _options?: ConfigurationOptions): Observable<GeneratePDFOutputBody> {
        return this.createPdfReportWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<GeneratePDFOutputBody>) => apiResponse.data));
    }

    /**
     * Streams the rendered PDF report. Returns 409 when the workflow is still running and 404 when no report generation exists for this analysis or the caller is not authorised to see it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready - `500` [`REPORT_RENDER_FAILED`](/errors/REPORT_RENDER_FAILED) — Report Render Failed
     * Download generated PDF report
     * @param analysisId Analysis ID
     */
    public downloadPdfReportWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.downloadPdfReport(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.downloadPdfReportWithHttpInfo(rsp)));
            }));
    }

    /**
     * Streams the rendered PDF report. Returns 409 when the workflow is still running and 404 when no report generation exists for this analysis or the caller is not authorised to see it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found - `409` [`ANALYSIS_NOT_READY`](/errors/ANALYSIS_NOT_READY) — Analysis Not Ready - `500` [`REPORT_RENDER_FAILED`](/errors/REPORT_RENDER_FAILED) — Report Render Failed
     * Download generated PDF report
     * @param analysisId Analysis ID
     */
    public downloadPdfReport(analysisId: number, _options?: ConfigurationOptions): Observable<void> {
        return this.downloadPdfReportWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns live workflow progress for the given analysis. Returns 404 when no report generation exists for this analysis or the caller is not authorised to see it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get PDF report workflow status
     * @param analysisId Analysis ID
     */
    public getPdfReportStatusWithHttpInfo(analysisId: number, _options?: ConfigurationOptions): Observable<HttpInfo<WorkflowProgress>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getPdfReportStatus(analysisId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getPdfReportStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns live workflow progress for the given analysis. Returns 404 when no report generation exists for this analysis or the caller is not authorised to see it.  **Error codes:** - `403` [`ACCESS_DENIED`](/errors/ACCESS_DENIED) — Access Denied - `404` [`NOT_FOUND`](/errors/NOT_FOUND) — Not Found
     * Get PDF report workflow status
     * @param analysisId Analysis ID
     */
    public getPdfReportStatus(analysisId: number, _options?: ConfigurationOptions): Observable<WorkflowProgress> {
        return this.getPdfReportStatusWithHttpInfo(analysisId, _options).pipe(map((apiResponse: HttpInfo<WorkflowProgress>) => apiResponse.data));
    }

}

import { SearchApiRequestFactory, SearchApiResponseProcessor} from "../apis/SearchApi";
export class ObservableSearchApi {
    private requestFactory: SearchApiRequestFactory;
    private responseProcessor: SearchApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: SearchApiRequestFactory,
        responseProcessor?: SearchApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new SearchApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new SearchApiResponseProcessor();
    }

    /**
     * Searches for a specific binary
     * Binaries search
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     * @param [partialName] The partial or full name of the binary being searched
     * @param [partialSha256] The partial or full sha256 of the binary being searched
     * @param [tags] The tags to be searched for
     * @param [modelName] The name of the model used to analyze the binary the function belongs to
     * @param [userFilesOnly] Whether to only search user\&#39;s uploaded files
     * @param [excludeBinaryId] A binary ID to exclude from the results
     * @param [userIds] Restrict the search to binaries owned by these user IDs
     */
    public searchBinariesWithHttpInfo(page?: number, pageSize?: number, partialName?: string, partialSha256?: string, tags?: Array<string>, modelName?: string, userFilesOnly?: boolean, excludeBinaryId?: number, userIds?: Array<number>, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseBinarySearchResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.searchBinaries(page, pageSize, partialName, partialSha256, tags, modelName, userFilesOnly, excludeBinaryId, userIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.searchBinariesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Searches for a specific binary
     * Binaries search
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     * @param [partialName] The partial or full name of the binary being searched
     * @param [partialSha256] The partial or full sha256 of the binary being searched
     * @param [tags] The tags to be searched for
     * @param [modelName] The name of the model used to analyze the binary the function belongs to
     * @param [userFilesOnly] Whether to only search user\&#39;s uploaded files
     * @param [excludeBinaryId] A binary ID to exclude from the results
     * @param [userIds] Restrict the search to binaries owned by these user IDs
     */
    public searchBinaries(page?: number, pageSize?: number, partialName?: string, partialSha256?: string, tags?: Array<string>, modelName?: string, userFilesOnly?: boolean, excludeBinaryId?: number, userIds?: Array<number>, _options?: ConfigurationOptions): Observable<BaseResponseBinarySearchResponse> {
        return this.searchBinariesWithHttpInfo(page, pageSize, partialName, partialSha256, tags, modelName, userFilesOnly, excludeBinaryId, userIds, _options).pipe(map((apiResponse: HttpInfo<BaseResponseBinarySearchResponse>) => apiResponse.data));
    }

    /**
     * Searches for a specific collection
     * Collections search
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     * @param [partialCollectionName] The partial or full name of the collection being searched
     * @param [partialBinaryName] The partial or full name of the binary belonging to the collection
     * @param [partialBinarySha256] The partial or full sha256 of the binary belonging to the collection
     * @param [tags] The tags to be searched for
     * @param [filters] The filters to be used for the search
     * @param [orderBy] The field to sort the order by in the results
     * @param [orderByDirection] The order direction in which to return results
     * @param [userIds] Restrict the search to collections owned by these user IDs
     */
    public searchCollectionsWithHttpInfo(page?: number, pageSize?: number, partialCollectionName?: string, partialBinaryName?: string, partialBinarySha256?: string, tags?: Array<string>, filters?: Array<Filters>, orderBy?: AppApiRestV2CollectionsEnumsOrderBy, orderByDirection?: Order, userIds?: Array<number>, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseCollectionSearchResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.searchCollections(page, pageSize, partialCollectionName, partialBinaryName, partialBinarySha256, tags, filters, orderBy, orderByDirection, userIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.searchCollectionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Searches for a specific collection
     * Collections search
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     * @param [partialCollectionName] The partial or full name of the collection being searched
     * @param [partialBinaryName] The partial or full name of the binary belonging to the collection
     * @param [partialBinarySha256] The partial or full sha256 of the binary belonging to the collection
     * @param [tags] The tags to be searched for
     * @param [filters] The filters to be used for the search
     * @param [orderBy] The field to sort the order by in the results
     * @param [orderByDirection] The order direction in which to return results
     * @param [userIds] Restrict the search to collections owned by these user IDs
     */
    public searchCollections(page?: number, pageSize?: number, partialCollectionName?: string, partialBinaryName?: string, partialBinarySha256?: string, tags?: Array<string>, filters?: Array<Filters>, orderBy?: AppApiRestV2CollectionsEnumsOrderBy, orderByDirection?: Order, userIds?: Array<number>, _options?: ConfigurationOptions): Observable<BaseResponseCollectionSearchResponse> {
        return this.searchCollectionsWithHttpInfo(page, pageSize, partialCollectionName, partialBinaryName, partialBinarySha256, tags, filters, orderBy, orderByDirection, userIds, _options).pipe(map((apiResponse: HttpInfo<BaseResponseCollectionSearchResponse>) => apiResponse.data));
    }

    /**
     * Searches for a specific function
     * Functions search
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     * @param [partialName] The partial or full name of the function being searched
     * @param [modelName] The name of the model used to analyze the binary the function belongs to
     */
    public searchFunctionsWithHttpInfo(page?: number, pageSize?: number, partialName?: string, modelName?: string, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseFunctionSearchResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.searchFunctions(page, pageSize, partialName, modelName, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.searchFunctionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Searches for a specific function
     * Functions search
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     * @param [partialName] The partial or full name of the function being searched
     * @param [modelName] The name of the model used to analyze the binary the function belongs to
     */
    public searchFunctions(page?: number, pageSize?: number, partialName?: string, modelName?: string, _options?: ConfigurationOptions): Observable<BaseResponseFunctionSearchResponse> {
        return this.searchFunctionsWithHttpInfo(page, pageSize, partialName, modelName, _options).pipe(map((apiResponse: HttpInfo<BaseResponseFunctionSearchResponse>) => apiResponse.data));
    }

    /**
     * Searches for tags by there name
     * Tags search
     * @param partialName The partial or full name of the tag to search for
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     */
    public searchTagsWithHttpInfo(partialName: string, page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<HttpInfo<BaseResponseTagSearchResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.searchTags(partialName, page, pageSize, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.searchTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Searches for tags by there name
     * Tags search
     * @param partialName The partial or full name of the tag to search for
     * @param [page] The page number to retrieve.
     * @param [pageSize] Number of items per page.
     */
    public searchTags(partialName: string, page?: number, pageSize?: number, _options?: ConfigurationOptions): Observable<BaseResponseTagSearchResponse> {
        return this.searchTagsWithHttpInfo(partialName, page, pageSize, _options).pipe(map((apiResponse: HttpInfo<BaseResponseTagSearchResponse>) => apiResponse.data));
    }

}
