export const ErrorCatalogTable = () => {
  // BEGIN GENERATED ERRORS
  // AUTO-GENERATED - DO NOT EDIT DIRECTLY
  // Generated from errors.yaml by scripts/generate-errors-data.mjs
  // Run "npm run gen:errors" to regenerate
  const errors =[
    {
      "error_code": 1000,
      "error_type": "uncataloged_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "An unexpected error occurred. The error has been logged.",
      "user_action": "Please retry or contact support with the error details.",
      "retriable": false
    },
    {
      "error_code": 1001,
      "error_type": "credentials_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "Authentication failed. Check your credentials and try again.",
      "user_action": "Verify API keys or credentials in integration settings.",
      "http_status_code": 401,
      "retriable": false
    },
    {
      "error_code": 1002,
      "error_type": "llm_api_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "The AI provider rate-limited the request.",
      "user_action": "Retry later, or contact the AI provider to raise your rate limit.",
      "retriable": true,
      "http_status_code": 429
    },
    {
      "error_code": 1003,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "Payload exceeds the provider's context window.",
      "user_action": "Shorten the prompt or split it into smaller requests.",
      "retriable": false
    },
    {
      "error_code": 1004,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The model's response wasn't valid JSON or didn't have the expected structure.",
      "user_action": "Recompute the metric. If it keeps failing and you use a custom integration, turn on JSON schema support for this model in the integration settings. Otherwise, use a judge model whose integration enforces structured output.",
      "retriable": true
    },
    {
      "error_code": 1005,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "Temporary connectivity issue communicating with the provider.",
      "user_action": "Retry the request; check provider status if it persists.",
      "retriable": true
    },
    {
      "error_code": 1006,
      "error_type": "not_found_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The requested resource could not be found.",
      "user_action": "Verify the identifier and try again.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 1007,
      "error_type": "credentials_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "Integration credentials are invalid or expired.",
      "user_action": "Update the integration credentials and retry.",
      "retriable": false
    },
    {
      "error_code": 1008,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "Temporary issue fetching insights. Please retry shortly.",
      "user_action": "Retry after a few minutes or contact support if it persists.",
      "retriable": true
    },
    {
      "error_code": 1009,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "Data ingestion failed due to an internal error.",
      "user_action": "Retry the operation; if it persists, contact support with the run ID.",
      "retriable": false
    },
    {
      "error_code": 1010,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "Internal HTTP request failed while processing this job.",
      "user_action": "Retry the request; if the issue continues, contact support.",
      "retriable": true
    },
    {
      "error_code": 1011,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The resource is already shared with the specified user or group.",
      "user_action": "Consider updating the existing share permissions instead.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 1012,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "Personal email providers are not allowed.",
      "user_action": "Work email is required to create an account.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 1013,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "This endpoint does not support sharing via user_email; please provide user_id.",
      "user_action": "Use user_id instead of user_email for this endpoint.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 1014,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The request references the same user multiple times.",
      "user_action": "Ensure each user is specified only once.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 1015,
      "error_type": "configuration_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "A configuration error prevented the operation from completing.",
      "user_action": "Check your integration configuration and retry.",
      "retriable": false
    },
    {
      "error_code": 1016,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "Input data failed validation checks.",
      "user_action": "Check your input data format and retry.",
      "retriable": false
    },
    {
      "error_code": 1017,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "Invalid role specified in share request.",
      "user_action": "Make sure the role is one of the allowed values.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 1018,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "Outbound requests to this host are not allowed.",
      "user_action": "Use a publicly resolvable URL. To reach a private endpoint, ask your operator to add it to the SSRF allowlist.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 1019,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The URL's host could not be resolved.",
      "user_action": "Check the URL is correct and its domain is publicly resolvable.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 1020,
      "error_type": "configuration_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "SMTP authentication failed; the configured mail credentials were rejected.",
      "user_action": "Verify GALILEO_EXT_SMTP_USERNAME / PASSWORD and the service account's relay permissions.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 1021,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "Could not queue background work because the messaging service is temporarily unavailable.",
      "user_action": "Please retry in a few moments; if it persists, contact support.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 1022,
      "error_type": "configuration_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "The selected provider model is invalid or unavailable for this integration.",
      "user_action": "Choose a different model, or ensure the model (and any required inference profile) is enabled for your integration and region.",
      "retriable": false
    },
    {
      "error_code": 1023,
      "error_type": "configuration_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "This endpoint is not available on O11y Cloud. Use the GDI ingestion endpoint.",
      "user_action": "Send telemetry through the O11y Cloud GDI ingestion endpoint.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 1024,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The analytics query service is at capacity; please retry shortly.",
      "user_action": "Please retry in a few moments.",
      "retriable": true,
      "http_status_code": 429
    },
    {
      "error_code": 1025,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "The analytics query service is temporarily unavailable; please retry shortly.",
      "user_action": "Please retry in a few moments.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 1026,
      "error_type": "llm_api_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "The LLM provider rejected the request.",
      "user_action": "Check the metric configuration or LLM integration settings and retry.",
      "retriable": false
    },
    {
      "error_code": 1027,
      "error_type": "timeout_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The AI provider call timed out.",
      "user_action": "The provider was slow to respond. Please retry; if it persists, check the provider's status page.",
      "retriable": true
    },
    {
      "error_code": 1028,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The judge model's response was cut off before it finished, so this metric couldn't be scored.",
      "user_action": "Switch to a less verbose judge model, or turn off step-by-step reasoning or ask for a concise rationale in the metric's prompt. To change these settings on a preset metric, duplicate it first.",
      "retriable": true
    },
    {
      "error_code": 1029,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "low",
      "default_message": "A filter or sort in this request is not valid.",
      "user_action": "Check the filter and sort names, operators and values in the request, then try again.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 1030,
      "error_type": "data_validation_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "A run with this name and task type already exists in this project.",
      "user_action": "Please use another run name.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 1031,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "medium",
      "default_message": "The configuration sync from S3 failed. The service keeps serving its local copy.",
      "user_action": "Check the feature-flag reader credentials and the cluster's access to S3.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 1032,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "The streaming pipeline is temporarily unavailable, so the write could not be confirmed. Some records may already be stored.",
      "user_action": "Retry the same request after the Retry-After delay, with the same record ids and created_at values; if it persists, contact support.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 1034,
      "error_type": "system_error",
      "error_group": "shared",
      "severity": "high",
      "default_message": "The scorer settings were saved, but the metric computation could not be queued.",
      "user_action": "Do not save the same settings again. Request a metric recompute of the run for the changed scorers.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 1403,
      "error_type": "permission_error",
      "error_group": "shared",
      "severity": "low",
      "default_message": "You don't have access to this operation.",
      "user_action": "Check that the feature is enabled for your organization and that your credentials can perform this operation.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2000,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "Metric job failed due to missing scorer settings.",
      "user_action": "Provide scorer settings for this job and retry.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 2001,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "Invalid JSON format in request parameter.",
      "user_action": "Check that filters and sort parameters are valid JSON.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 2002,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "Scorer file exceeds maximum allowed size of 1 MB.",
      "user_action": "Reduce the scorer file size and try again.",
      "http_status_code": 413,
      "retriable": false
    },
    {
      "error_code": 2003,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "Invalid request parameters.",
      "user_action": "Check your request parameters and try again.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 2004,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "The scorer version does not belong to the specified scorer.",
      "user_action": "Verify that the scorer version ID matches the scorer and try again.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 2005,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "Cannot perform this operation while the metric feedback queue is not accepting new feedback.",
      "user_action": "Please either let the feedback queue finish applying to the metric, or abort the generating/reviewing feedback queue.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 2006,
      "error_type": "workflow_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "Custom scorer validation failed.",
      "user_action": "Check your custom scorer code for errors.",
      "retriable": false
    },
    {
      "error_code": 2007,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "Scorer name conflicts with a reserved Galileo metric suffix.",
      "user_action": "Rename your scorer to avoid names ending with reserved suffixes. Reserved suffixes are used internally by Galileo to store metric metadata (e.g., _status, _error_message, _explanation, _rationale, _metric_cost). Choose a name that does not end with any of these.\n",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2008,
      "error_type": "system_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "The scoring model is temporarily unavailable.",
      "user_action": "Please retry. If the issue persists, contact support.",
      "retriable": true
    },
    {
      "error_code": 2009,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "Required input data for this metric is missing.",
      "user_action": "Ensure all required fields (e.g., ground truth, tools) are provided for this metric.",
      "retriable": false
    },
    {
      "error_code": 2010,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This record returned an error, so the metric cannot be computed.",
      "user_action": "Investigate the error on the original record. Metrics are computed once the record succeeds.",
      "retriable": false
    },
    {
      "error_code": 2011,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This record was excluded by metric sampling settings.",
      "user_action": "Adjust your sampling rules if you want this record scored.",
      "retriable": false
    },
    {
      "error_code": 2012,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "No child spans are eligible for this metric.",
      "user_action": "Check that child spans match the metric's required types.",
      "retriable": false
    },
    {
      "error_code": 2013,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This metric does not apply to this record type.",
      "user_action": "This metric only applies to specific span types. No action needed.",
      "retriable": false
    },
    {
      "error_code": 2014,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This record was excluded by a metric filter condition.",
      "user_action": "Adjust the metric's filter conditions if you want this record scored.",
      "retriable": false
    },
    {
      "error_code": 2015,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This metric does not aggregate scores from child spans.",
      "user_action": "See individual child spans for their scores.",
      "retriable": false
    },
    {
      "error_code": 2016,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "Cannot recompute metrics because the number of matching traces exceeds the allowed limit.",
      "user_action": "Refine your filters to reduce the number of traces before recomputing metrics.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2017,
      "error_type": "llm_api_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "File upload(s) to LLM Provider failed.",
      "user_action": "Update LLM Provider configuration.",
      "retriable": false
    },
    {
      "error_code": 2018,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This metric does not support the file modalities attached to this record.",
      "user_action": "Use metrics that provide the required multimodal capabilities for files attached to this record.",
      "retriable": false
    },
    {
      "error_code": 2019,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "Metrics were not computed because the trace is structurally incomplete — one or more spans reference a parent that has not been ingested.",
      "user_action": "No action needed. Metrics will be computed automatically once the missing span(s) arrive and the trace is complete.",
      "retriable": false
    },
    {
      "error_code": 2020,
      "error_type": "timeout_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "Metric computation timed out before it could finish.",
      "user_action": "The scoring budget for this record was exhausted before it completed. Please retry; if it persists, contact support.",
      "retriable": true
    },
    {
      "error_code": 2021,
      "error_type": "system_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "Metric computation failed due to an internal error.",
      "user_action": "Please retry; if it persists, check the error details and contact support.",
      "retriable": true
    },
    {
      "error_code": 2022,
      "error_type": "llm_api_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "The selected model is no longer available from the provider.",
      "user_action": "Update the saved metric or prompt to use an available model, then rerun.",
      "retriable": false
    },
    {
      "error_code": 2023,
      "error_type": "system_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "This metric was not scored in time and was stopped.",
      "user_action": "Please retry; if it persists, contact support.",
      "retriable": true
    },
    {
      "error_code": 2024,
      "error_type": "timeout_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "Session-level scores could not be computed because roll-up timed out while aggregating this session's child scores.",
      "user_action": "This roll-up was not retried automatically. It may recover when the session's child scores are next re-driven (the hourly self-heal sweep) or a later child write supersedes it; if it persists, rerun the affected run or contact support.",
      "retriable": true
    },
    {
      "error_code": 2025,
      "error_type": "system_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "The scoring service is temporarily busy.",
      "user_action": "Please retry shortly.",
      "retriable": true
    },
    {
      "error_code": 2026,
      "error_type": "configuration_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This scorer cannot be run through direct evaluator execution.",
      "user_action": "Composite, multimodal and system-metric scorers, and scorers hidden on this cluster, are not supported here. Choose a different scorer, or run it through the standard scoring pipeline.",
      "retriable": false
    },
    {
      "error_code": 2027,
      "error_type": "timeout_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "Galileo's model server timed out while computing this metric.",
      "user_action": "The model server was slow to respond, possibly due to a large input. Please retry; if it persists, contact support.",
      "retriable": true
    },
    {
      "error_code": 2028,
      "error_type": "configuration_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This scorer needs an authenticated user to look up its provider credentials.",
      "user_action": "Call this scorer with a user in the execution context.",
      "retriable": false
    },
    {
      "error_code": 2029,
      "error_type": "permission_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "Decision evaluators are not enabled on this cluster.",
      "user_action": "Ask your Galileo administrator to enable decision evaluators.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2030,
      "error_type": "workflow_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "This metric version's stored code does not match the code that was uploaded for it, so it was not run.",
      "user_action": "Save the metric's code again to create a new version. If the metric is synced from another cluster, or this persists, contact support.",
      "retriable": false
    },
    {
      "error_code": 2031,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "Session-level metrics were not computed because this session's traces could not be read when it was scored.",
      "user_action": "Recompute this session's metrics. If this persists, contact support.",
      "retriable": true
    },
    {
      "error_code": 2032,
      "error_type": "workflow_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "This metric version has no record of the code uploaded for it, so it was not run.",
      "user_action": "Save the metric's code again to create a new version, and select it in any run whose metric settings pin the old version. If the metric is synced from another cluster, or this persists, contact support.",
      "retriable": false
    },
    {
      "error_code": 2033,
      "error_type": "not_applicable_reason",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "We do not support scoring for spans under an llm or control span.",
      "user_action": "The rest of the trace is scored as usual. No action needed.",
      "retriable": false
    },
    {
      "error_code": 2034,
      "error_type": "workflow_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "This code metric cannot be turned on because of the package policy.",
      "user_action": "Save the metric again so that its packages are checked. If the message names a blocked package version, declare an allowed version, or wait until the policy allows one. If the message says a package is not on the allowed package list, remove that dependency, or ask your administrator to allow the package.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2035,
      "error_type": "workflow_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "This code metric cannot run because of the package policy.",
      "user_action": "When the message says to save the metric, saving creates a new version, so select it in any run whose metric settings pin the old version, and make it the default if the metric has an explicit default version. If the metric is synced from another cluster, or this persists, contact support.",
      "retriable": false
    },
    {
      "error_code": 2036,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This trace has more spans than the scorer can read, so it was not scored.",
      "user_action": "To score this work, split it into smaller traces. If this persists, contact support.",
      "retriable": false
    },
    {
      "error_code": 2037,
      "error_type": "configuration_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "The organization has insufficient Luna decision model input tokens for this evaluation.",
      "user_action": "Check the organization's remaining Luna allowance for more details.",
      "retriable": false,
      "http_status_code": 402
    },
    {
      "error_code": 2038,
      "error_type": "system_error",
      "error_group": "metrics",
      "severity": "medium",
      "default_message": "The Luna input-token allowance could not be verified.",
      "user_action": "Retry the evaluation later. Contact support if the problem persists.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 2039,
      "error_type": "workflow_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This metric was not computed because an evaluator budget for this month is used up.",
      "user_action": "Metrics skipped while the budget is used up are not computed later on their own. After the budget resets or the cap is raised, recompute them.",
      "retriable": false
    },
    {
      "error_code": 2040,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This session is larger than the scorer can read, so its session metrics were not computed.",
      "user_action": "To score this work, split it into smaller sessions. If this persists, contact support.",
      "retriable": false
    },
    {
      "error_code": 2041,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "The selected evaluator version does not have a saved prompt to preview.",
      "user_action": "Save a new evaluator version before previewing its prompt.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2042,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "The saved evaluator prompt could not be loaded for preview.",
      "user_action": "Save a new evaluator version and try again. Contact support if the problem persists.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2043,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "The selected record could not be found in this run for prompt preview.",
      "user_action": "Select a record from the requested run and try again.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2044,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "The selected record is structurally incomplete and cannot be previewed yet.",
      "user_action": "Wait for the record's spans to arrive, then try the prompt preview again.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2045,
      "error_type": "not_found_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "Evaluator cost caps are not enabled.",
      "user_action": "Ask your Galileo administrator to enable evaluator cost caps.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2046,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "The project cap is above the organization cap.",
      "user_action": "Set a project cap at or below the organization cap.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2047,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "The cap id does not belong to this organization or project.",
      "user_action": "Leave out the id to create a new cap, or send the id of the current cap.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2048,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This organization or project already has the maximum number of evaluator cost alerts.",
      "user_action": "Delete an alert that you no longer need, then try again.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2049,
      "error_type": "system_error",
      "error_group": "metrics",
      "severity": "high",
      "default_message": "Grouped metrics from different record levels could not be combined.",
      "user_action": "Retry after the deployment finishes rolling out. If it persists, contact support.",
      "retriable": true,
      "http_status_code": 500
    },
    {
      "error_code": 2050,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This trace is larger than the scorer can read, so it was not scored.",
      "user_action": "To score this work, reduce the size of large span inputs or outputs, or split it into smaller traces. If this persists, contact support.",
      "retriable": false
    },
    {
      "error_code": 2051,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "This trace has more spans than one trace read returns, so it can't be marked complete.",
      "user_action": "Split this work into smaller traces. If this persists, contact support.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2053,
      "error_type": "data_validation_error",
      "error_group": "metrics",
      "severity": "low",
      "default_message": "The evaluator prompt template is not supported, so it was not filled in.",
      "user_action": "Use only supported placeholder names such as {query} and {response}, at most 5 placeholders, at most 100,000 characters, and no format specs, conversions or attribute access. Then save a new evaluator version.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2500,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Invalid pagination cursor.",
      "user_action": "Refresh the page and retry with the cursor returned by the previous response.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 2501,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "A directory import is already in progress.",
      "user_action": "Wait for the current directory import to finish and retry.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 2502,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Invalid directory file name.",
      "user_action": "Upload a file with a .csv extension and a supported filename length.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 2503,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Unsupported directory file content type.",
      "user_action": "Upload the directory as a CSV file using a supported CSV content type.",
      "http_status_code": 415,
      "retriable": false
    },
    {
      "error_code": 2504,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Directory file exceeds the maximum allowed size.",
      "user_action": "Reduce the CSV file size and upload it again.",
      "http_status_code": 413,
      "retriable": false
    },
    {
      "error_code": 2505,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Directory generation verification failed.",
      "user_action": "Retry the directory operation. If the issue persists, contact support.",
      "retriable": true,
      "http_status_code": 500
    },
    {
      "error_code": 2506,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Directory generation contains invalid identity data.",
      "user_action": "Contact support to repair or replace the directory generation.",
      "retriable": false,
      "http_status_code": 500
    },
    {
      "error_code": 2507,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Tokenomics data changed while the requested user page was being read.",
      "user_action": "Retry the request.",
      "retriable": true,
      "http_status_code": 500
    },
    {
      "error_code": 2508,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Tokenomics data was republished for this time window since the request was prepared.",
      "user_action": "Reload the page to fetch the latest published data.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2509,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Cannot delete a directory generation referenced by historical hierarchy rows.",
      "user_action": "Keep this directory generation; it is still used by historical hierarchy data.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2510,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "No active complete tokenomics directory generation is available.",
      "user_action": "Import and publish a tokenomics directory before requesting this data.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2511,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Tokenomics directory import is not ready for publication.",
      "user_action": "Wait for the directory import to finish projecting and retry.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 2512,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Tokenomics access is not available.",
      "user_action": "Ask an organization administrator for access to AI usage data.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2513,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Organization-wide tokenomics access is not available.",
      "user_action": "Use the team or individual view, or ask an administrator for organization-wide access.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2514,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Tokenomics directory data is not available for this organization.",
      "user_action": "Import and publish a tokenomics directory, then retry.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2515,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Tokenomics access is not available for this user.",
      "user_action": "Ask an administrator to confirm your email is in the imported tokenomics directory.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2516,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Team tokenomics access is not available.",
      "user_action": "Team view is available to people with reports; use the individual view instead.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2517,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Tokenomics authorization could not be resolved.",
      "user_action": "Retry the request; contact support if it persists.",
      "retriable": true,
      "http_status_code": 500
    },
    {
      "error_code": 2518,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Team navigation is not available.",
      "user_action": "You can only view people within your own reporting line.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2519,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Leadership filtering is not available.",
      "user_action": "Clear the selected leader and choose a manager available in the current view.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2520,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The requested fiscal calendar version was not found.",
      "user_action": "Check the version ID or list the organization's fiscal calendar history and retry.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2521,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The organization for the fiscal calendar was not found.",
      "user_action": "Reload the organization and try again if it still exists.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2522,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The fiscal calendar changed after these settings were loaded.",
      "user_action": "Reload the active fiscal calendar, reapply the change, and retry.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2523,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The selected fiscal calendar version does not cover the requested date range.",
      "user_action": "Select a covered date range or use a fiscal calendar version that defines the requested dates.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2524,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Data service returned an invalid usage trend bucket.",
      "user_action": "Contact support.",
      "retriable": false,
      "http_status_code": 502
    },
    {
      "error_code": 2525,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Finance hierarchy generation verification failed.",
      "user_action": "Retry the finance hierarchy operation. If the issue persists, contact support.",
      "retriable": true,
      "http_status_code": 500
    },
    {
      "error_code": 2526,
      "error_type": "workflow_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "A finance hierarchy generation is already being prepared.",
      "user_action": "Wait for the current finance hierarchy import to finish, then retry.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 2527,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "No active finance hierarchy is available.",
      "user_action": "Import a finance hierarchy and wait for it to become active.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2528,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Finance hierarchy generation not found.",
      "user_action": "Check the generation ID, or request the current active finance hierarchy.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2529,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Finance hierarchy input must use a CSV filename.",
      "user_action": "Rename the finance hierarchy file with a .csv extension and upload it again.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2530,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Unsupported finance hierarchy file content type.",
      "user_action": "Upload the finance hierarchy file using a supported CSV content type.",
      "retriable": false,
      "http_status_code": 415
    },
    {
      "error_code": 2531,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Finance hierarchy file exceeds the maximum allowed size.",
      "user_action": "Reduce the CSV file size and upload it again.",
      "retriable": false,
      "http_status_code": 413
    },
    {
      "error_code": 2532,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Data service returned an invalid adoption trend bucket.",
      "user_action": "Contact support.",
      "retriable": false,
      "http_status_code": 502
    },
    {
      "error_code": 2533,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Invalid directory effective date.",
      "user_action": "Use an effective date between 1970-01-02 and 2149-06-06.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 2534,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Forced tree rebuild sent without resolved tree-table write flags.",
      "user_action": "No action needed; the rebuild is retried from a worker that resolves the write flags.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 2535,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Finance hierarchy access is not available for this user.",
      "user_action": "Ask a finance administrator to assign you to a department or hierarchy node.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2536,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Individual WC usage and hidden WC hierarchy nodes are not available.",
      "user_action": "Request usage for a visible hierarchy node instead.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2537,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The Efficiency section is not available in the individual view.",
      "user_action": "The Efficiency section is available to people with reports and to organization viewers.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2538,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Tokenomics design enhancements are not enabled.",
      "user_action": "No action needed.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2539,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Insights are not available in the individual view.",
      "user_action": "Insights are available to people with reports and to organization viewers.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2540,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "A use case with this name already exists.",
      "user_action": "Choose a different use case name.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2543,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The use case does not exist.",
      "user_action": "Reload the use case list and select a use case again.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2545,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The organization has the maximum number of use cases.",
      "user_action": "Delete a use case that you no longer need, then try again.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2546,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The use case has reached its edit limit.",
      "user_action": "Create a new use case with the current definition.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2547,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "An active directory hierarchy is required before importing generic accounts.",
      "user_action": "Upload and activate a directory hierarchy, then retry the generic-account import.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 2548,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "A generic-account snapshot is already active or being imported.",
      "user_action": "Wait for the current import to finish, then retry with the updated snapshot.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 2549,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The generic-account CSV failed validation.",
      "user_action": "Correct the listed CSV errors and upload the file again.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2550,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Generic-account import could not be projected and verified.",
      "user_action": "Retry the import. The previously active snapshot remains in use.",
      "retriable": true,
      "http_status_code": 502
    },
    {
      "error_code": 2551,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The generic-account upload must be a supported CSV file.",
      "user_action": "Upload a .csv file with a filename no longer than 255 characters.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2552,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The generic-account CSV content type is not supported.",
      "user_action": "Upload the CSV using a supported CSV content type.",
      "retriable": false,
      "http_status_code": 415
    },
    {
      "error_code": 2553,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The generic-account file exceeds the maximum allowed size.",
      "user_action": "Reduce the file size to 25 MiB or less and upload it again.",
      "retriable": false,
      "http_status_code": 413
    },
    {
      "error_code": 2554,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Provider pricing schedule has changed. Reload and review your edits.",
      "user_action": "Reload and review pricing. Contact support if the problem persists.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2555,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Tokenomics ROI catalog is unavailable.",
      "user_action": "Retry after thirty seconds. If the error persists, contact support.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 2556,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Provider pricing action target is not active in this working schedule.",
      "user_action": "Reload and review pricing. Contact support if the problem persists.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2557,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Replacement pricing is not supported for this provider account.",
      "user_action": "Reload and review pricing. Contact support if the problem persists.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2558,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Provider pricing metadata reconciliation is incomplete.",
      "user_action": "Ask your administrator to complete the compatible-writer drain and provider pricing metadata reconciliation before enabling schedules. Reloading and previews cannot repair missing metadata. Contact support if the problem persists.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 2559,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Provider pricing retry key was used for a different request.",
      "user_action": "Reconcile the original request using its original retry key and unchanged payload. Use a new key only for a separately reviewed operation. Contact support if reconciliation fails.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2560,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "CUR connection APIs are not enabled.",
      "user_action": "Contact an administrator about enabling the feature.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2561,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "CUR connection not found.",
      "user_action": "Verify the connection identifier and organization.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2562,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "CUR connection conflicts with its current state.",
      "user_action": "Refresh the connection and retry with its current version.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2563,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Invalid connection cursor.",
      "user_action": "Restart pagination from the first page.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 2564,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "CUR connection configuration is unavailable.",
      "user_action": "Contact an administrator to check the connection and reader identity.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 2565,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "CUR preflight is not implemented.",
      "user_action": "Wait for preflight support before starting ingestion.",
      "retriable": false,
      "http_status_code": 501
    },
    {
      "error_code": 2566,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "CUR connection was disabled, but its response is unavailable.",
      "user_action": "Contact an administrator to check the connection configuration and reader identity.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 2570,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Delegation APIs are not enabled.",
      "user_action": "Contact an administrator about enabling the feature.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2571,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Delegation not found.",
      "user_action": "Refresh the list. The delegation may have been removed.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2572,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "This endpoint does not accept a delegation proxy context.",
      "user_action": "Send the request as yourself, without the delegation header.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 2573,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "A pending or active delegation already exists.",
      "user_action": "Use the existing delegation, or end it before you create a new one.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2574,
      "error_type": "workflow_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The delegation is no longer in a state that allows this action.",
      "user_action": "Refresh the delegation and check its current status.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2575,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "You are not an eligible delegation owner.",
      "user_action": "Only a manager with Tokenomics access can grant or approve a delegation.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2576,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "One or more selected people cannot be selected.",
      "user_action": "Remove the listed people and try again.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2577,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "This action belongs to the other participant.",
      "user_action": "Ask the other participant to take this action.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2578,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "The page cursor is not valid. Start again from the first page.",
      "user_action": "Reload the list from the first page with the same filters.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2579,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The delegation changed at the same time. Retry the request.",
      "user_action": "Retry the request.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 2580,
      "error_type": "permission_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Use the participant action for your own delegation.",
      "user_action": "Use the owner or delegate action instead of the admin action.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 2581,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Delegation owner authorization is unavailable.",
      "user_action": "Retry the operation. If it still fails, ask an administrator to check the identity service.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 2582,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Forecast team daily cost requires HR tree reads.",
      "user_action": "Enable HR tree-table reads and retry the forecast request.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2583,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "high",
      "default_message": "Forecast team daily cost cannot be calculated for teams with unattributed usage.",
      "user_action": "Enable generic-account nodes or resolve the unattributed usage, then retry the forecast.",
      "retriable": false,
      "http_status_code": 500
    },
    {
      "error_code": 2584,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Finance node not found.",
      "user_action": "Refresh the Finance hierarchy and choose a visible node.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2585,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Finance publication could not be verified.",
      "user_action": "Retry the report after published Tokenomics data is available.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 2586,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "A required Finance Employee read is disabled.",
      "user_action": "Ask an administrator to check the Finance Employee reporting configuration.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2587,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Finance tree reads are required for Mission Control.",
      "user_action": "Enable Finance tree-table reads after verifying their backfill.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 2588,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Finance publication changed while reading Mission Control.",
      "user_action": "Reload Mission Control after the Finance publication completes.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 2589,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Finance Mission Control exceeds the supported provider-scope limit.",
      "user_action": "Ask support to review provider connections and the report's supported limit.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 2590,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Finance Teams is unavailable because Finance tree reads are disabled.",
      "user_action": "Ask your administrator to enable Finance tree reads and retry after the configuration is updated.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 2591,
      "error_type": "system_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The ROI rollup slice is unavailable.",
      "user_action": "Retry the rollup slice with the same attempt and start time.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 2592,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Invalid ROI rollup snapshot.",
      "user_action": "Check the API logs for the invalid rollup snapshot.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2593,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Unclassified finance data is available only at the Finance root.",
      "user_action": "Select the Finance root or clear include_unclassified.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2594,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Finance reporting exceeds the supported ingestion commit limit.",
      "user_action": "Select a shorter report period. If it still fails, contact support to review ingestion history.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 2595,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "A newer overlapping cost run owns days of this window.",
      "user_action": "Resolve the held run as the provider commit runbook describes, then start a new provider job for the window.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2600,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Spend control not found.",
      "user_action": "Check the spend control key and organization.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2601,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The spend control changed.",
      "user_action": "Reload the current spend control and reapply the change.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2602,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The spend control node is unavailable or changed.",
      "user_action": "Choose an existing node from the active hierarchy and retain it across revisions.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2603,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Another spend control reserves this node, metric, and period.",
      "user_action": "Choose a separate period or archive the existing spend control.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2604,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The spend control schedule cannot produce a valid period.",
      "user_action": "Check the UTC boundaries and fiscal calendar version.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2605,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Finance spend controls cannot be activated until stable bindings are available.",
      "user_action": "Save the finance spend control as paused.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2606,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Spend control APIs are not enabled.",
      "user_action": "Ask your administrator to enable spend controls.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2607,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Retained spend control metrics must keep their logical limit keys.",
      "user_action": "Reuse the logical limit key for each existing metric. The response detail includes the required key.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2608,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "A spend control schedule cannot change.",
      "user_action": "Archive the spend control and create a new spend control with the required schedule.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2609,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The requested spend control lifecycle transition is not allowed.",
      "user_action": "Reload the spend control and choose a valid transition to a different state.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2610,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "An archived spend control cannot be edited.",
      "user_action": "Resume the spend control before editing it, or create a replacement.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 2611,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Existing spend control rules and notification actions must retain their logical keys.",
      "user_action": "Reuse rule and action keys for matching definitions in the current configuration.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2612,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Webex notification actions cannot be added or changed yet.",
      "user_action": "Choose another notification channel or contact an administrator about enabling Webex configuration.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2613,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "The spend control node was not found in the active hierarchy.",
      "user_action": "Select a node from the active hierarchy and retry.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2614,
      "error_type": "not_found_error",
      "error_group": "tokenomics",
      "severity": "low",
      "default_message": "Spend control APIs are not enabled.",
      "user_action": "Ask an administrator to enable the spend control feature.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 2615,
      "error_type": "data_validation_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Invalid spend control configuration.",
      "user_action": "Check the scope, control settings, and alert settings.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 2616,
      "error_type": "configuration_error",
      "error_group": "tokenomics",
      "severity": "medium",
      "default_message": "Spend control configuration is busy. Retry shortly.",
      "user_action": "Retry after the current configuration or applicability transaction completes.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 3000,
      "error_type": "configuration_error",
      "error_group": "playground",
      "severity": "high",
      "default_message": "Prompt configuration is missing required fields.",
      "user_action": "Reconfigure the playground prompt settings and retry.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 3006,
      "error_type": "data_validation_error",
      "error_group": "playground",
      "severity": "medium",
      "default_message": "A playground with this name already exists in this project.",
      "user_action": "Try a different name, or turn on auto-naming to add a unique suffix.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3007,
      "error_type": "not_found_error",
      "error_group": "playground",
      "severity": "medium",
      "default_message": "The playground run couldn't be found.",
      "user_action": "Check your experiment history for available runs, or start a new one.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 3008,
      "error_type": "not_found_error",
      "error_group": "playground",
      "severity": "medium",
      "default_message": "This prompt doesn't exist in the playground.",
      "user_action": "Add a new prompt or select from your existing prompts.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 3009,
      "error_type": "not_found_error",
      "error_group": "playground",
      "severity": "medium",
      "default_message": "This playground doesn't exist or was deleted.",
      "user_action": "Go back to your project and select an existing playground, or create a new one.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 3010,
      "error_type": "not_found_error",
      "error_group": "playground",
      "severity": "medium",
      "default_message": "This snapshot doesn't exist or was deleted.",
      "user_action": "Check your run history for available snapshots to restore.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 3011,
      "error_type": "data_validation_error",
      "error_group": "playground",
      "severity": "medium",
      "default_message": "Luna multimodal metrics require logged records and cannot run in experiments or Playground.",
      "user_action": "Remove Luna multimodal metrics from experiment or Playground settings.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3501,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "An experiment with this name already exists for this project.",
      "user_action": "Please use a different experiment name.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3502,
      "error_type": "not_found_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "The requested experiment could not be found.",
      "user_action": "Verify the experiment ID and try again.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3503,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "The experiment is not associated with the specified project.",
      "user_action": "Make sure you're viewing the correct project. The experiment may have been moved or deleted.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3504,
      "error_type": "configuration_error",
      "error_group": "experiment",
      "severity": "high",
      "default_message": "Prompt template version ID is required to trigger experiment.",
      "user_action": "Select a prompt template from the dropdown, or create a new template if needed.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3505,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "The experiment task type does not match the project type.",
      "user_action": "Create this experiment in a compatible project, or change the experiment type to match this project.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3506,
      "error_type": "not_found_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "One or more metrics are not found or not available in this project.",
      "user_action": "Choose a metric that is global or shared with this project, or ask an admin to share it.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 3507,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "A roll-up method was set for a metric that has no roll-up configuration.",
      "user_action": "Remove the roll-up method for this metric, or configure a roll-up on the metric first.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 3508,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "The selected roll-up method is not allowed for this metric.",
      "user_action": "Choose one of the roll-up methods allowed for this metric.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 3509,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "A composite metric cannot be enabled because its required metrics are not enabled.",
      "user_action": "Enable the required metrics for the composite metric first.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3510,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "A batched playground experiment cannot be run on an empty dataset.",
      "user_action": "Add rows to the dataset, or select a dataset that contains data.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3511,
      "error_type": "not_found_error",
      "error_group": "experiment",
      "severity": "high",
      "default_message": "The specified dataset version does not exist.",
      "user_action": "Select a different version from the dataset version dropdown, or use the latest version.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 3512,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "high",
      "default_message": "Your selected Dataset doesn't have generated output values. Please provide a Prompt that uses {{input}} to generate outputs.",
      "user_action": "Upload a dataset with a non-empty 'generated_output' column, or provide a Prompt that uses {{input}} to generate outputs.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 3513,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "high",
      "default_message": "A dataset is required for the generated output flow.",
      "user_action": "Attach a dataset to the experiment before triggering it.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 3514,
      "error_type": "configuration_error",
      "error_group": "experiment",
      "severity": "high",
      "default_message": "A model must be configured to run a prompt template. Please select a model and integration before running the experiment.",
      "user_action": "Select a model and integration in the experiment settings before running.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 3515,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "Playground jobs cannot be created on experiments that already have traces.",
      "user_action": "Create a new experiment run, or use an experiment that has no existing traces.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3520,
      "error_type": "not_found_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "The specified experiment group could not be found in this project.",
      "user_action": "Verify the experiment group ID and try again, or use an experiment group name to create one automatically.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 3521,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "The target experiment group belongs to a different project.",
      "user_action": "Choose an experiment group from the current project and try again.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3522,
      "error_type": "not_found_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "The target experiment group could not be found.",
      "user_action": "Verify the target experiment group and try again.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 3523,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "System experiment groups are managed by the platform and cannot be renamed or deleted.",
      "user_action": "Choose a different experiment group or create a new custom experiment group.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3525,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "An experiment group with this name already exists in this project.",
      "user_action": "Choose a different experiment group name and try again.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3527,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "The experiment group move request is invalid.",
      "user_action": "Verify the experiments and target experiment group, then try again.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 3528,
      "error_type": "data_validation_error",
      "error_group": "experiment",
      "severity": "medium",
      "default_message": "This job cannot be created through POST /jobs.",
      "user_action": "Create a playground_run job for an experiment or playground run.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 4000,
      "error_type": "system_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Could not acquire lock for dataset operation.",
      "user_action": "Wait for other operations to complete and try again.",
      "http_status_code": 423,
      "retriable": false
    },
    {
      "error_code": 4001,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Too many records to copy to the dataset.",
      "user_action": "Select fewer records to copy and try again.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4002,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Either prompt_template_version_id or prompt_template must be provided.",
      "user_action": "Provide either a prompt template version ID or a prompt template string.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 4003,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Prompt template is empty.",
      "user_action": "Provide a non-empty prompt template.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 4004,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Prompt template is invalid.",
      "user_action": "Check the prompt template format and try again.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4005,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset columns cannot contain reserved column names.",
      "user_action": "Remove or rename columns with reserved names and upload again.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4006,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset columns cannot contain duplicates.",
      "user_action": "Remove duplicate column names and upload again.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4007,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset is missing required standard columns.",
      "user_action": "Ensure the dataset has the required standard columns.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4008,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "You cannot provide both a file and a dataset ID to copy from.",
      "user_action": "Provide either a file upload or a dataset ID to copy, not both.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4009,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Column mapping can only be applied to draft datasets.",
      "user_action": "Create a new draft dataset or work with the existing column structure.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4010,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "ETag does not match the current entity tag of the resource.",
      "user_action": "Refresh the dataset and retry your operation.",
      "http_status_code": 412,
      "retriable": false
    },
    {
      "error_code": 4011,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Draft datasets do not have versions.",
      "user_action": "Finalize the dataset before working with versions.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4012,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Column mapping validation failed. No columns were provided for mapping.",
      "user_action": "Provide at least one column mapping for input, ground_truth, generated_output, or metadata.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4013,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset column validation failed. The 'input' column is required, or invalid columns are present.",
      "user_action": "Ensure your dataset contains the 'input' column. Optional columns are ground_truth, generated_output, and metadata.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4014,
      "error_type": "system_error",
      "error_group": "dataset",
      "severity": "high",
      "default_message": "Dataset could not be loaded after creation.",
      "user_action": "Retry the operation; if it persists, contact support with the dataset ID.",
      "http_status_code": 500,
      "retriable": false
    },
    {
      "error_code": 4015,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "If-Match is required for draft preview.",
      "user_action": "Send the selected draft_revision in the If-Match header and retry the preview.",
      "http_status_code": 428,
      "retriable": false
    },
    {
      "error_code": 4016,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Draft content is missing, unreadable, or has no usable revision.",
      "user_action": "Check the selected draft content. Restore missing or unreadable content only if intended, or select another dataset. Use its usable revision in If-Match.",
      "http_status_code": 412,
      "retriable": false
    },
    {
      "error_code": 4017,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "The selected draft revision has changed.",
      "user_action": "Read current_revision from the conflict detail or the dataset content endpoint, review the current content, and retry explicitly.",
      "http_status_code": 412,
      "retriable": false
    },
    {
      "error_code": 4018,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "The revision precondition must identify one exact snapshot.",
      "user_action": "Send one bare revision or strong quoted revision in If-Match. Weak tags, wildcards, and multiple tags cannot select an exact snapshot.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4019,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset mappings name missing or reserved source columns.",
      "user_action": "Correct the mappings listed in field_errors using available source columns.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4020,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "The dataset preview cursor is invalid for this snapshot.",
      "user_action": "Restart preview pagination for the same exact dataset reference and mappings, using only server-issued next_cursor values.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4022,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset preview exceeds the response size limit.",
      "user_action": "Reduce the selected mappings or source-column names and request a new preview.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4023,
      "error_type": "not_found_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "The selected immutable version or its content is unavailable or unreadable.",
      "user_action": "Select an available exact dataset version with readable content before requesting a preview. Contact support if the expected version is missing or unreadable.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 4024,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset preview pagination is invalid.",
      "user_action": "Use a limit between 1 and 100, server-issued cursors for semantic preview, and non-negative offsets for legacy preview.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4025,
      "error_type": "not_found_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset is unavailable in this organization.",
      "user_action": "Select an available dataset in the current organization and retry the upload.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 4026,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset is published and no longer accepts a draft preview precondition.",
      "user_action": "Reload dataset details. If it is published, preview without If-Match or choose an exact dataset version.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4027,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Generated content request exceeds the encoded request limit.",
      "user_action": "Send fewer generated rows or smaller values, then retry with a request within the encoded limit.",
      "http_status_code": 413,
      "retriable": false
    },
    {
      "error_code": 4028,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset role columns require explicit column mapping before publication.",
      "user_action": "Apply complete column_mapping with PATCH /datasets/{dataset_id}. Include source columns for input, output, generated_output, or metadata alongside the named role columns, then publish.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 4029,
      "error_type": "system_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset revision storage is temporarily unavailable.",
      "user_action": "Wait for storage to recover, then retry revision discovery without changing draft content.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 4030,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset metadata exceeds the revision inspection limit.",
      "user_action": "Select a dataset with smaller schema metadata, or contact support about the inspection limit. Keep the existing content.",
      "http_status_code": 413,
      "retriable": false
    },
    {
      "error_code": 4031,
      "error_type": "system_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Dataset version allocation is unavailable.",
      "user_action": "Preserve the dataset and original request. Contact support with the dataset ID and error code before retrying publication, content edits, or copy. Do not delete reservations or overwrite content to clear this error.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 4032,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "A training instruction is unavailable for this evaluator version.",
      "user_action": "Select another evaluator version with a training instruction, or confirm that the API service runs the expected release. Open a support case with the error code and the evaluator version if the error persists.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 4033,
      "error_type": "credentials_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "The dataset service grant is invalid or does not match its sealed authority.",
      "user_action": "Request new dataset authority from Galileo, then request a new dataset grant from Luna and retry.",
      "retriable": false,
      "http_status_code": 401
    },
    {
      "error_code": 4034,
      "error_type": "configuration_error",
      "error_group": "dataset",
      "severity": "high",
      "default_message": "Dataset service grants are unavailable.",
      "user_action": "Ask an administrator to configure the Luna dataset grant public keys and the Galileo seal keys.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 4035,
      "error_type": "credentials_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "The caller credentials have expired or have no valid expiry.",
      "user_action": "Sign in again or use an unexpired API key, then request dataset authority again.",
      "retriable": false,
      "http_status_code": 401
    },
    {
      "error_code": 4036,
      "error_type": "permission_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "Project-scoped API keys cannot authorize dataset workers.",
      "user_action": "Use an organization API key or a signed-in session to request dataset authority.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 4037,
      "error_type": "data_validation_error",
      "error_group": "dataset",
      "severity": "medium",
      "default_message": "The dataset authority exceeds the size limit.",
      "user_action": "Reduce the dataset capabilities of the caller, or open a support case with the error code.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 5000,
      "error_type": "credentials_error",
      "error_group": "signals",
      "severity": "high",
      "default_message": "Signals authentication failed. The LLM provider rejected the credentials.",
      "user_action": "Verify your LLM provider API key and update it if expired.",
      "retriable": false
    },
    {
      "error_code": 5001,
      "error_type": "llm_api_error",
      "error_group": "signals",
      "severity": "high",
      "default_message": "The LLM provider rate limit was exceeded.",
      "user_action": "Wait a moment and retry, or check your LLM provider quota.",
      "retriable": true
    },
    {
      "error_code": 5002,
      "error_type": "configuration_error",
      "error_group": "signals",
      "severity": "high",
      "default_message": "Signals model access failed. The configured LLM provider does not allow the selected model or inference type.",
      "user_action": "Enable the recommended Signals model for this provider or configure an allowed model.",
      "retriable": false
    },
    {
      "error_code": 5003,
      "error_type": "workflow_error",
      "error_group": "signals",
      "severity": "medium",
      "default_message": "Signals configuration changed while saving.",
      "user_action": "Refresh the Signals configuration and try again.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 7000,
      "error_type": "credentials_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "Integration authentication failed. The external service rejected the credentials.",
      "user_action": "Verify your integration credentials and update them if expired.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 7001,
      "error_type": "llm_api_error",
      "error_group": "integrations",
      "severity": "medium",
      "default_message": "The external service rate limit was exceeded.",
      "user_action": "Wait a moment and retry, or check your service quota.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 7002,
      "error_type": "system_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "The external service encountered an error.",
      "user_action": "Retry in a few minutes; check the external service status page if it persists.",
      "retriable": true,
      "http_status_code": 502
    },
    {
      "error_code": 7003,
      "error_type": "system_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "Could not connect to the external service.",
      "user_action": "Check your network connection and the external service endpoint configuration.",
      "retriable": true,
      "http_status_code": 502
    },
    {
      "error_code": 7004,
      "error_type": "system_error",
      "error_group": "integrations",
      "severity": "medium",
      "default_message": "The external service request timed out.",
      "user_action": "Retry the request; the external service may be temporarily slow.",
      "retriable": true,
      "http_status_code": 504
    },
    {
      "error_code": 7005,
      "error_type": "system_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "Received an unexpected response from the external service.",
      "user_action": "Verify the integration configuration; contact support if it persists.",
      "http_status_code": 502,
      "retriable": false
    },
    {
      "error_code": 7006,
      "error_type": "credentials_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "Failed to validate integration credentials.",
      "user_action": "Check your credentials and try again.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 7007,
      "error_type": "configuration_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "Failed to import the specified CustomLLM module.",
      "user_action": "Ensure the module is installed and accessible in the environment.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 7008,
      "error_type": "configuration_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "The specified class was not found in the module.",
      "user_action": "Verify the class name exists in the specified module.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 7009,
      "error_type": "configuration_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "The specified attribute is not a class.",
      "user_action": "Ensure the class_name refers to an actual class, not a variable or function.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 7010,
      "error_type": "configuration_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "The specified class is not a valid CustomLLM subclass.",
      "user_action": "Ensure the class extends litellm.CustomLLM.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 7011,
      "error_type": "configuration_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "Failed to instantiate the CustomLLM class with the provided init_kwargs.",
      "user_action": "Check the init_kwargs match the class constructor parameters.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 7012,
      "error_type": "not_found_error",
      "error_group": "integrations",
      "severity": "medium",
      "default_message": "No integration of this type was found for your account.",
      "user_action": "Verify you have access to an integration of this type.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 7013,
      "error_type": "not_found_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "The selected model is not available in this integration or deployment.",
      "user_action": "Verify that the model is deployed and available in the integration configuration.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 7014,
      "error_type": "data_validation_error",
      "error_group": "integrations",
      "severity": "medium",
      "default_message": "No testable generic webhook destination is configured.",
      "user_action": "Add a generic webhook destination before running a test, or retest a destination that is in untested state.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 7015,
      "error_type": "not_found_error",
      "error_group": "integrations",
      "severity": "medium",
      "default_message": "The selected model integration is unavailable to the simulation request.",
      "user_action": "Select an integration and model available to the requested owner.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 7016,
      "error_type": "llm_api_error",
      "error_group": "integrations",
      "severity": "high",
      "default_message": "The model returned an invalid simulation reply.",
      "user_action": "Retry the request. Contact support if the model continues to return invalid replies.",
      "retriable": true,
      "http_status_code": 502
    },
    {
      "error_code": 7017,
      "error_type": "data_validation_error",
      "error_group": "integrations",
      "severity": "low",
      "default_message": "auth_value is required because no single stored secret matches this webhook's URL, auth type, and username.",
      "user_action": "Enter the token or password again. A stored secret is reused only when exactly one stored webhook has the same URL, auth type, and username.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 7018,
      "error_type": "data_validation_error",
      "error_group": "integrations",
      "severity": "low",
      "default_message": "Enter the full Slack webhook URL. The masked URL matches no single stored webhook.",
      "user_action": "Paste the full Slack webhook URL. A masked URL keeps a webhook only when exactly one stored webhook has that masked form.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 7019,
      "error_type": "data_validation_error",
      "error_group": "integrations",
      "severity": "medium",
      "default_message": "No testable Slack webhook is configured.",
      "user_action": "Add a Slack webhook, or resume a paused one, before sending a test message.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 7500,
      "error_type": "configuration_error",
      "error_group": "provider_management_api",
      "severity": "medium",
      "default_message": "The provider management API integration is missing a required provider identifier.",
      "user_action": "Provide the identifier required by this provider (e.g. workspace id for Codex, organization or enterprise slug for GitHub Copilot).",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 7501,
      "error_type": "not_found_error",
      "error_group": "provider_management_api",
      "severity": "medium",
      "default_message": "No provider management API integration was found for this provider.",
      "user_action": "Create an integration for this provider before reading or deleting it.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 7502,
      "error_type": "data_validation_error",
      "error_group": "provider_management_api",
      "severity": "medium",
      "default_message": "A provider management API integration already exists for this provider scope.",
      "user_action": "Rotate the existing integration credential, or choose a different provider scope.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 7503,
      "error_type": "credentials_error",
      "error_group": "provider_management_api",
      "severity": "medium",
      "default_message": "Invalid provider workspace or api key.",
      "user_action": "Verify the provider workspace or organization identifier and provide a valid provider API key.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 7504,
      "error_type": "system_error",
      "error_group": "provider_management_api",
      "severity": "medium",
      "default_message": "Provider credential validation could not be completed.",
      "user_action": "Retry after the provider API is available.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 7650,
      "error_type": "credentials_error",
      "error_group": "tokenomics_directory",
      "severity": "medium",
      "default_message": "Workday credentials or worker access are invalid.",
      "user_action": "Verify the client ID and secret, and confirm the credentials can read workers from the configured endpoint.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 7651,
      "error_type": "data_validation_error",
      "error_group": "tokenomics_directory",
      "severity": "medium",
      "default_message": "The Workday workers endpoint returned an unexpected response.",
      "user_action": "Verify the workers URL and that it points to the expected worker-list endpoint.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 7652,
      "error_type": "system_error",
      "error_group": "tokenomics_directory",
      "severity": "medium",
      "default_message": "Workday connection validation could not be completed.",
      "user_action": "Retry after confirming the Workday service and API outbound connection are available.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 7653,
      "error_type": "configuration_error",
      "error_group": "tokenomics_directory",
      "severity": "medium",
      "default_message": "Directory OAuth endpoint is not configured for this organization.",
      "user_action": "Contact your deployment administrator to configure the directory OAuth endpoint for this organization.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 8000,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "An annotation queue with this name already exists in this project.",
      "user_action": "Try a different name, or turn on auto-naming to add a unique suffix.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8001,
      "error_type": "not_found_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "This annotation queue doesn't exist or was deleted.",
      "user_action": "Go back to your project and select an existing annotation queue, or create a new one.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 8002,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "This user is already assigned as an annotator to this annotation queue.",
      "user_action": "The user is already an annotator for this queue. No action needed.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 8003,
      "error_type": "not_found_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "This user is not assigned as an annotator to this annotation queue.",
      "user_action": "Verify the user ID and annotation queue are correct.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 8004,
      "error_type": "not_found_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "User not found.",
      "user_action": "Check the user ID and try again.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 8005,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "Too many records to add to the annotation queue.",
      "user_action": "Select fewer records to add and try again.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8006,
      "error_type": "permission_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "You do not have permission to perform this action on the annotation queue.",
      "user_action": "Verify you have the required permissions (read, update, etc.) for this annotation queue.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 8007,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "A rubric with this name already exists in this annotation queue.",
      "user_action": "Try a different name that is not already present in the listed rubrics of this queue.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8008,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "New ordering must include all rubrics in the queue, and only rubrics in this queue.",
      "user_action": "Ensure your ordering includes all rubrics currently in the queue, with no extra or missing rubric IDs.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8009,
      "error_type": "system_error",
      "error_group": "annotations",
      "severity": "high",
      "default_message": "Failed to create rating for annotation.",
      "user_action": "Retry the request; if it persists, contact support with the annotation ID and details.",
      "http_status_code": 500,
      "retriable": false
    },
    {
      "error_code": 8010,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "The annotation rating is not valid for this annotation template.",
      "user_action": "Check the rating value against the template's allowed values and try again.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 8011,
      "error_type": "system_error",
      "error_group": "annotations",
      "severity": "high",
      "default_message": "Failed to save the rating change.",
      "user_action": "Retry the request; if it persists, contact support with the project ID and details.",
      "retriable": true,
      "http_status_code": 500
    },
    {
      "error_code": 8012,
      "error_type": "timeout_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "Some selected records or annotation queue changes are not yet visible.",
      "user_action": "Retry in a few moments; if it persists, open a support case with the queue ID and the time window.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 8013,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "The first rubric field in a queue must be required.",
      "user_action": "Set the field to required, or create a required field first.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 8014,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "This is the only required rubric field in the queue, so it cannot be set to optional.",
      "user_action": "Make another rubric field required first, then set this field to optional.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 8015,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "This is the only required rubric field in the queue, so it cannot be deleted.",
      "user_action": "Make another rubric field required first, then delete this field.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 8016,
      "error_type": "timeout_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "The rating change was saved but is not yet visible.",
      "user_action": "Retry in a few moments; if it persists, open a support case with the record ID and the time window.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 8017,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "medium",
      "default_message": "This annotation queue has too many record assignments to read at once.",
      "user_action": "Split the work into smaller annotation queues, or contact support with the queue ID.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8018,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "low",
      "default_message": "This annotation queue cannot hold more record assignments.",
      "user_action": "Assign or add fewer records, remove records from the queue, or split the work into smaller annotation queues.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8019,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "low",
      "default_message": "This annotation queue has too many assignees to filter or sort by status or assignee.",
      "user_action": "Remove the status or assignee filter or sort, or split the work into smaller annotation queues.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8020,
      "error_type": "data_validation_error",
      "error_group": "annotations",
      "severity": "low",
      "default_message": "One or more of the selected users cannot be assigned items in this annotation queue.",
      "user_action": "Choose queue members with the owner or annotator role, or add the users to the queue as annotators first.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 8500,
      "error_type": "credentials_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "Social login verification failed.",
      "user_action": "Verify the SSO provider configuration and try again.",
      "http_status_code": 401,
      "retriable": false
    },
    {
      "error_code": 8501,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Unsupported social login provider.",
      "user_action": "Use a supported SSO provider and retry.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8502,
      "error_type": "configuration_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "SAML is not configured for this environment.",
      "user_action": "Contact your administrator to enable SAML authentication.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 8503,
      "error_type": "credentials_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "SAML response validation or authentication failed.",
      "user_action": "Contact your administrator to verify the IdP configuration and try again.",
      "http_status_code": 401,
      "retriable": false
    },
    {
      "error_code": 8504,
      "error_type": "credentials_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "Failed to fetch GitHub user information with provided access token.",
      "user_action": "Re-authenticate with GitHub and try again.",
      "http_status_code": 401,
      "retriable": false
    },
    {
      "error_code": 8505,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Could not determine email from GitHub account.",
      "user_action": "Ensure the GitHub account has a verified email address.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 8506,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Email or subject not found in SSO token.",
      "user_action": "Contact your administrator to configure the identity provider to send email claims.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 8507,
      "error_type": "system_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "Failed to create system user.",
      "user_action": "Retry the request or contact support if it persists.",
      "http_status_code": 500,
      "retriable": false
    },
    {
      "error_code": 8508,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "You do not have permission to perform this action.",
      "user_action": "Verify you have the required permissions.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 8509,
      "error_type": "system_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "Failed to resolve organization during SSO role sync.",
      "user_action": "Retry login; if the issue persists, contact support.",
      "http_status_code": 500,
      "retriable": false
    },
    {
      "error_code": 8510,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "No valid organization-role assignments found in the SSO token.",
      "user_action": "Ask your administrator to map organization-role claims in the identity provider.",
      "http_status_code": 401,
      "retriable": false
    },
    {
      "error_code": 8511,
      "error_type": "system_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "Failed to resolve organization after SSO role sync.",
      "user_action": "Retry login; if the issue persists, contact support.",
      "http_status_code": 500,
      "retriable": false
    },
    {
      "error_code": 8512,
      "error_type": "system_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "Failed to resolve user membership after SSO role sync.",
      "user_action": "Retry login; if the issue persists, contact support.",
      "http_status_code": 500,
      "retriable": false
    },
    {
      "error_code": 8513,
      "error_type": "system_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "Organization could not be loaded after SSO-driven creation.",
      "user_action": "Retry login; if the issue persists, contact support.",
      "http_status_code": 500,
      "retriable": false
    },
    {
      "error_code": 8515,
      "error_type": "configuration_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Email and password login is disabled for this environment.",
      "user_action": "Use your organization's SSO provider to log in, or contact your administrator.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 8516,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Your email is not allowed. Please contact Galileo's support.",
      "user_action": "Verify that you are using an authorized email address, or contact support for assistance.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 8517,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "This user account has been disabled. Please contact Galileo's support.",
      "user_action": "Contact Galileo's support team to resolve account access.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 8518,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Email addresses with '+' suffixes are not allowed.",
      "user_action": "Use your primary email address without the '+' suffix.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 8519,
      "error_type": "rate_limit_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Too many invite requests. Please try again later.",
      "user_action": "Wait a bit before sending more invitations.",
      "retriable": true,
      "http_status_code": 429
    },
    {
      "error_code": 8520,
      "error_type": "rate_limit_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Too many password reset requests. Please try again later.",
      "user_action": "Wait a bit before requesting another password reset.",
      "retriable": true,
      "http_status_code": 429
    },
    {
      "error_code": 8521,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "No valid organization-role assignments found for this user.",
      "user_action": "Try signing in again. If it keeps failing, ask your administrator to check your Galileo access.",
      "retriable": false,
      "http_status_code": 401
    },
    {
      "error_code": 8522,
      "error_type": "configuration_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "SSO login is not available due to a server configuration error.",
      "user_action": "Contact your Galileo administrator; SSO role provisioning is misconfigured.",
      "retriable": false,
      "http_status_code": 500
    },
    {
      "error_code": 8523,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "Self-service signup is disabled for SSO. Please sign in through your identity provider.",
      "user_action": "Sign in through your identity provider instead of signing up.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8524,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "The capability-based role cannot be granted to, or removed from, an existing user.",
      "user_action": "Provision a new user with the intended role; this role is fixed when the user is created.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8525,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "At least one local admin must remain in the organization.",
      "user_action": "Assign another local admin in the same organization before removing or demoting this admin.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 8526,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "An invitation is required to use this sign-in provider.",
      "user_action": "Ask your Galileo administrator to send an invitation.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8527,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "A valid signup invitation is required.",
      "user_action": "Use your invitation link. If you started signup without an invite, use your verification email. If you already have an account, sign in or reset your password.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8528,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "New account creation is disabled for this environment.",
      "user_action": "Contact your Galileo administrator.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8529,
      "error_type": "system_error",
      "error_group": "authentication",
      "severity": "high",
      "default_message": "Sign-in is temporarily unavailable.",
      "user_action": "Retry in a few moments. If it persists, ask your administrator to check the Auth service.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 8530,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "This account has been disabled and cannot be invited. Please contact Galileo's support.",
      "user_action": "Contact Galileo support to re-enable the account, then send the invitation again.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 8531,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "A mapping already exists for this organization, provider and claim.",
      "user_action": "Update the existing mapping or use a different claim.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 8532,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "SSO role mapping requires a natively authenticated system admin.",
      "user_action": "Sign in as a system admin with native authentication.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8533,
      "error_type": "not_found_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "SSO role mapping not found.",
      "user_action": "List the mappings for the provider and check the mapping ID.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 8534,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "Complete the verification and try signing in again.",
      "user_action": "Complete a new verification on the sign-in page.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8535,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "This action requires an interactive login, not an API key.",
      "user_action": "Sign in to Galileo and repeat the action without an API key.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8536,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "A user already exists with this email.",
      "user_action": "Sign in with this email, or reset your password.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 8537,
      "error_type": "system_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "The user was added, but the invitation email could not be sent.",
      "user_action": "Ask your administrator to check the mail provider settings, then retry the invitation.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 8538,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "This email domain can no longer be used for Galileo accounts.",
      "user_action": "Ask an administrator to move the account to an active managed email address.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 8539,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "This invitation link is no longer valid.",
      "user_action": "Use the most recent invitation link, or ask your administrator to send a new one.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 8540,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "medium",
      "default_message": "Duplicate organization names found for SSO org-role provisioning.",
      "user_action": "Ask your administrator to give each organization a unique name and update the SSO role assignments.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 8541,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "This action requires a recent login. Sign in again and retry.",
      "user_action": "Sign out, sign in to Galileo again, and repeat the action.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 8542,
      "error_type": "data_validation_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "This email address is already verified.",
      "user_action": "Use your usual sign-in method. If you use email and haven't set a password, choose Forgot password.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 8543,
      "error_type": "permission_error",
      "error_group": "authentication",
      "severity": "low",
      "default_message": "Invalid verification attempt.",
      "user_action": "Open the link from your latest verification email, with the email address it was sent to. If your account waits for approval, ask your administrator.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 9000,
      "error_type": "not_found_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The view does not exist in the current project, or you do not have access to it.",
      "user_action": "Go back to your project and select an existing view, or create a new one.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 9001,
      "error_type": "not_found_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The requested view could not be found.",
      "user_action": "Please verify and try again.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 9002,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The view does not belong to this resource.",
      "user_action": "Please choose a different view.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 9003,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The view does not belong to the current project.",
      "user_action": "Please choose a valid view for the current project.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 9004,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "A view with this name already exists in this project.",
      "user_action": "Please try with a different name for this view.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 9005,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "Cannot change the view from project-level to user-level.",
      "user_action": "Create a new user-level view instead of changing visibility from Project to User.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 9006,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "Cannot delete the default view.",
      "user_action": "Set a different view as default before deleting this one.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 9007,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "Cannot change visibility of the default view.",
      "user_action": "Set a different view as default before changing visibility of this one.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 9008,
      "error_type": "permission_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The current user does not have access to this view.",
      "user_action": "Please choose a view you own or a project-visible view.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 9009,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "A view or run required by a restricted access level cannot be deleted.",
      "user_action": "Add a replacement view or change the level's access before deleting the last assigned view or its run.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 9010,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "Access filters are only supported for logstream views.",
      "user_action": "Remove the filter or select a logstream view.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 9011,
      "error_type": "permission_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "Sharing permission is required to change an access view filter.",
      "user_action": "Ask a project owner to change this filter.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 9012,
      "error_type": "permission_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "Sharing permission is required to delete an access view.",
      "user_action": "Ask a project owner to delete this view or change the access level.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 9020,
      "error_type": "not_found_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The custom access level was not found in this project.",
      "user_action": "Select an access level from this project.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 9021,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "low",
      "default_message": "This custom access level name is unavailable.",
      "user_action": "Enter a distinct name that is not a standard role name.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 9022,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "This custom access level still has members.",
      "user_action": "Reassign its users and groups before deleting it.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 9023,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The selected view cannot grant access to this run.",
      "user_action": "Select a same-project logstream view without empty filter groups or annotation-queue filters.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 9024,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The selected view has filters the access level or current view editor cannot represent.",
      "user_action": "Save a supported access filter on the view before assigning it, or update the filter_tree directly.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 9026,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "medium",
      "default_message": "The custom access level changed before the assignment was saved.",
      "user_action": "Retry the assignment using a current access level.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 9027,
      "error_type": "data_validation_error",
      "error_group": "component_view",
      "severity": "low",
      "default_message": "This custom access level name is already in use.",
      "user_action": "Enter a distinct name for this project.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 9500,
      "error_type": "system_error",
      "error_group": "authorization",
      "severity": "high",
      "default_message": "The authorization service is temporarily unavailable.",
      "user_action": "Please retry in a few moments. If the problem persists, contact your administrator to verify the health of the authorization service.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 9501,
      "error_type": "permission_error",
      "error_group": "authorization",
      "severity": "low",
      "default_message": "API keys cannot choose the value of a new API key.",
      "user_action": "Omit api_key so the server generates the value, or sign in to create the key.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 9502,
      "error_type": "data_validation_error",
      "error_group": "authorization",
      "severity": "low",
      "default_message": "An API key created with an API key must expire within the default lifetime and no later than the calling key.",
      "user_action": "Omit expires_at to get the latest expiry allowed, or set an earlier one.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 9503,
      "error_type": "permission_error",
      "error_group": "authorization",
      "severity": "low",
      "default_message": "This API key is too many levels below a key created by a user to create another API key.",
      "user_action": "Sign in, or use a key created by a user, to create the key.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 10000,
      "error_type": "data_validation_error",
      "error_group": "user_preferences",
      "severity": "medium",
      "default_message": "Invalid preference scope. For project-scoped preferences, include project_id and either log_stream_id or experiment_id. For global preferences, omit them.",
      "user_action": "Check the scope rules and provide only the IDs required for that scope.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 10001,
      "error_type": "configuration_error",
      "error_group": "user_preferences",
      "severity": "medium",
      "default_message": "Only organization admins can set global preferences.",
      "user_action": "Ask an org admin to update the global preferences.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 10002,
      "error_type": "configuration_error",
      "error_group": "user_preferences",
      "severity": "medium",
      "default_message": "You can only set preferences for your own account.",
      "user_action": "Use your own user account when updating preferences.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 10003,
      "error_type": "not_found_error",
      "error_group": "user_preferences",
      "severity": "low",
      "default_message": "User preference not found.",
      "user_action": "Please save the user preferences first and try again.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 10004,
      "error_type": "data_validation_error",
      "error_group": "user_preferences",
      "severity": "medium",
      "default_message": "Preference already exists.",
      "user_action": "Please retry updating the preference again.",
      "retriable": true,
      "http_status_code": 409
    },
    {
      "error_code": 10500,
      "error_type": "data_validation_error",
      "error_group": "logstream",
      "severity": "medium",
      "default_message": "A log stream with this name already exists for this project.",
      "user_action": "Please use another name.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 10501,
      "error_type": "data_validation_error",
      "error_group": "logstream",
      "severity": "medium",
      "default_message": "Log stream cannot be created in this project type.",
      "user_action": "Use a different project that supports log streams.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 10502,
      "error_type": "system_error",
      "error_group": "logstream",
      "severity": "high",
      "default_message": "Failed to load created log stream.",
      "user_action": "Retry the operation; if it persists, contact support.",
      "http_status_code": 500,
      "retriable": false
    },
    {
      "error_code": 10503,
      "error_type": "data_validation_error",
      "error_group": "logstream",
      "severity": "medium",
      "default_message": "Unknown column requested in log stream query.",
      "user_action": "Check the column names in your query and try again.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 10504,
      "error_type": "not_found_error",
      "error_group": "logstream",
      "severity": "low",
      "default_message": "Log stream not found.",
      "user_action": "Check the log stream ID or name and the project it belongs to, then try again.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 10505,
      "error_type": "data_validation_error",
      "error_group": "logstream",
      "severity": "medium",
      "default_message": "Log query is outside the authorized scope.",
      "user_action": "Choose a permitted log view, record type, and time range.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 10506,
      "error_type": "data_validation_error",
      "error_group": "logstream",
      "severity": "medium",
      "default_message": "The alert condition uses a field that is not a supported root column.",
      "user_action": "Use status_code for a root column condition, or use metric/numeric/v2 for a metric such as duration_ns.",
      "retriable": false,
      "http_status_code": 400
    },
    {
      "error_code": 10507,
      "error_type": "data_validation_error",
      "error_group": "logstream",
      "severity": "medium",
      "default_message": "This delete matches more than 5,000 records.",
      "user_action": "Delete at most 5,000 records per request, for example with a narrower filter or a list of record ids. For one session or trace of more than 5,000 records, first delete its traces or spans in smaller groups, inner spans before their parent. Then delete it.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 10508,
      "error_type": "timeout_error",
      "error_group": "logstream",
      "severity": "medium",
      "default_message": "This search took too long on this log stream.",
      "user_action": "Add a time range, or combine the \"contains\" or regex filter with a narrower filter, then try again.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 10509,
      "error_type": "data_validation_error",
      "error_group": "logstream",
      "severity": "low",
      "default_message": "This agent stream is used by a simulation scenario.",
      "user_action": "Keep the stream while a scenario uses it.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 11000,
      "error_type": "data_validation_error",
      "error_group": "organization",
      "severity": "medium",
      "default_message": "Organization name results in a slug that is too long.",
      "user_action": "Use a shorter organization name and try again.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 11001,
      "error_type": "data_validation_error",
      "error_group": "organization",
      "severity": "medium",
      "default_message": "Organization already exists.",
      "user_action": "Use a different organization external ID or update the existing organization.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 11002,
      "error_type": "data_validation_error",
      "error_group": "organization",
      "severity": "medium",
      "default_message": "System user already exists.",
      "user_action": "Use a different system user external ID or update the existing system user.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 11003,
      "error_type": "data_validation_error",
      "error_group": "organization",
      "severity": "medium",
      "default_message": "Organization membership already exists.",
      "user_action": "Update the existing organization membership instead of creating a new one.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 11004,
      "error_type": "system_error",
      "error_group": "organization",
      "severity": "low",
      "default_message": "The project is being created concurrently. Please retry.",
      "user_action": "Retry the request; the concurrent creation should resolve on the next attempt.",
      "retriable": true,
      "http_status_code": 500
    },
    {
      "error_code": 11005,
      "error_type": "configuration_error",
      "error_group": "organization",
      "severity": "high",
      "default_message": "Luna tenant lifecycle integration is not configured correctly.",
      "user_action": "Ask an administrator to enable and configure the dedicated Luna provisioner credentials, database role, and connection.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 11006,
      "error_type": "system_error",
      "error_group": "organization",
      "severity": "high",
      "default_message": "Luna tenant lifecycle integration is unavailable.",
      "user_action": "Retry after checking Luna availability. For an action, reuse the same operation ID and unchanged request. If this persists, ask an administrator to verify the database connection and lifecycle contract.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 11007,
      "error_type": "workflow_error",
      "error_group": "organization",
      "severity": "medium",
      "default_message": "Luna tenant lifecycle state conflicts with this request.",
      "user_action": "Read or reconcile the tenant status first. For a stale lifecycle generation, read the current lifecycle_generation of each organization in the request, then submit the action again with those values and a new operation ID. A reassignment needs both expected_source_generation and expected_target_generation. For a state or drain conflict, resolve the conflict before submitting a compatible action.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 11008,
      "error_type": "data_validation_error",
      "error_group": "organization",
      "severity": "medium",
      "default_message": "Luna rejected the tenant lifecycle request.",
      "user_action": "Correct the tenant lifecycle action parameters and submit the request again.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 11009,
      "error_type": "permission_error",
      "error_group": "organization",
      "severity": "high",
      "default_message": "Luna tenant lifecycle request was not authorized.",
      "user_action": "Ask an administrator to verify the dedicated provisioner database role and its grants on the tenant lifecycle functions.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 11010,
      "error_type": "permission_error",
      "error_group": "organization",
      "severity": "medium",
      "default_message": "The default organization cannot be renamed or deleted.",
      "user_action": "Choose a different organization.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 11011,
      "error_type": "permission_error",
      "error_group": "organization",
      "severity": "medium",
      "default_message": "The metrics export setting can be changed only through organization provisioning in this deployment.",
      "user_action": "Ask the deployment operator to change it through the provisioning API.",
      "http_status_code": 403,
      "retriable": false
    },
    {
      "error_code": 11012,
      "error_type": "data_validation_error",
      "error_group": "organization",
      "severity": "low",
      "default_message": "Signals export is not available yet.",
      "user_action": "Set signals to false in the metrics export setting.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 12000,
      "error_type": "configuration_error",
      "error_group": "assistant",
      "severity": "high",
      "default_message": "No LLM integration is configured for the assistant.",
      "user_action": "Configure an LLM integration in your organization settings.",
      "retriable": false
    },
    {
      "error_code": 12002,
      "error_type": "data_validation_error",
      "error_group": "assistant",
      "severity": "medium",
      "default_message": "The conversation history exceeds the model's context limit.",
      "user_action": "Start a new conversation to continue.",
      "retriable": false
    },
    {
      "error_code": 12003,
      "error_type": "not_found_error",
      "error_group": "assistant",
      "severity": "low",
      "default_message": "Conversation not found.",
      "user_action": "Refresh the page and try again. If the issue persists, contact support.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 12004,
      "error_type": "data_validation_error",
      "error_group": "assistant",
      "severity": "low",
      "default_message": "Invalid pagination cursor.",
      "user_action": "Reload the conversation and try again.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 12005,
      "error_type": "not_found_error",
      "error_group": "assistant",
      "severity": "low",
      "default_message": "Message not found.",
      "user_action": "Refresh the page and try again.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 12006,
      "error_type": "system_error",
      "error_group": "assistant",
      "severity": "high",
      "default_message": "The assistant did not respond in time.",
      "user_action": "Retry your message.",
      "retriable": true
    },
    {
      "error_code": 12007,
      "error_type": "system_error",
      "error_group": "assistant",
      "severity": "high",
      "default_message": "The assistant turn timed out.",
      "user_action": "Retry your message.",
      "retriable": true
    },
    {
      "error_code": 12008,
      "error_type": "configuration_error",
      "error_group": "assistant",
      "severity": "high",
      "default_message": "The selected model does not support the AI assistant.",
      "user_action": "Select a different model to use with the AI assistant.",
      "retriable": false
    },
    {
      "error_code": 12009,
      "error_type": "data_validation_error",
      "error_group": "assistant",
      "severity": "low",
      "default_message": "This request conflicts with an existing message or active turn.",
      "user_action": "Refresh the page and try again.",
      "http_status_code": 409,
      "retriable": false
    },
    {
      "error_code": 12010,
      "error_type": "system_error",
      "error_group": "assistant",
      "severity": "medium",
      "default_message": "The model did not respond in time.",
      "user_action": "Retry your message. If this keeps happening, try a different model.",
      "retriable": true
    },
    {
      "error_code": 12011,
      "error_type": "system_error",
      "error_group": "assistant",
      "severity": "high",
      "default_message": "An unexpected error occurred while communicating with the model.",
      "user_action": "Retry your message. If this persists, contact support.",
      "retriable": true
    },
    {
      "error_code": 12012,
      "error_type": "not_found_error",
      "error_group": "assistant",
      "severity": "low",
      "default_message": "Signals are not available for this target.",
      "user_action": "Generate signals and try again.",
      "http_status_code": 404,
      "retriable": false
    },
    {
      "error_code": 12013,
      "error_type": "data_validation_error",
      "error_group": "assistant",
      "severity": "low",
      "default_message": "The delegated turn identifiers do not match the conversation.",
      "user_action": "Retry the request from the originating O11y Assistant turn.",
      "http_status_code": 400,
      "retriable": false
    },
    {
      "error_code": 12014,
      "error_type": "configuration_error",
      "error_group": "assistant",
      "severity": "medium",
      "default_message": "No LLM is configured for Toki.",
      "user_action": "Select a model from an LLM integration and send the message again.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 12015,
      "error_type": "data_validation_error",
      "error_group": "assistant",
      "severity": "low",
      "default_message": "This assistant turn requires a model.",
      "user_action": "Select a model and send the message again.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 12016,
      "error_type": "credentials_error",
      "error_group": "assistant",
      "severity": "low",
      "default_message": "The assistant session expired. Send your message again.",
      "user_action": "Send the message again to start a new turn.",
      "retriable": false,
      "http_status_code": 401
    },
    {
      "error_code": 12500,
      "error_type": "system_error",
      "error_group": "clickhouse",
      "severity": "high",
      "default_message": "ClickHouse request failed.",
      "user_action": "Retry after a few minutes or contact support if it persists.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 12501,
      "error_type": "system_error",
      "error_group": "clickhouse",
      "severity": "high",
      "default_message": "Timed out waiting on ClickHouse.",
      "user_action": "The query is too slow to complete; narrow its scope or contact support if it persists.",
      "retriable": false,
      "http_status_code": 504
    },
    {
      "error_code": 12502,
      "error_type": "system_error",
      "error_group": "clickhouse",
      "severity": "medium",
      "default_message": "Failed to load available columns. Please try again or narrow the time range.",
      "user_action": "Please try again or narrow the time range.",
      "http_status_code": 504,
      "retriable": false
    },
    {
      "error_code": 12503,
      "error_type": "system_error",
      "error_group": "clickhouse",
      "severity": "medium",
      "default_message": "Failed to load available columns. Please try again or narrow the time range.",
      "user_action": "Please try again or narrow the time range.",
      "http_status_code": 504,
      "retriable": false
    },
    {
      "error_code": 12504,
      "error_type": "system_error",
      "error_group": "clickhouse",
      "severity": "high",
      "default_message": "Timed out writing to ClickHouse.",
      "user_action": "The write may or may not have completed; check before retrying, or contact support if it persists.",
      "retriable": false,
      "http_status_code": 504
    },
    {
      "error_code": 12505,
      "error_type": "system_error",
      "error_group": "clickhouse",
      "severity": "high",
      "default_message": "ClickHouse is overloaded.",
      "user_action": "Retry after a short wait, or contact support if it persists.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 12506,
      "error_type": "system_error",
      "error_group": "clickhouse",
      "severity": "medium",
      "default_message": "The ClickHouse result is larger than max_result_bytes.",
      "user_action": "Narrow the request, for example a shorter time range or a smaller page. If this persists, contact support.",
      "retriable": false,
      "http_status_code": 500
    },
    {
      "error_code": 12507,
      "error_type": "system_error",
      "error_group": "clickhouse",
      "severity": "high",
      "default_message": "ClickHouse ran out of memory for the write.",
      "user_action": "The write may not have completed. Retry it later, or contact support if it persists.",
      "retriable": false,
      "http_status_code": 503
    },
    {
      "error_code": 13000,
      "error_type": "system_error",
      "error_group": "agent_observability",
      "severity": "medium",
      "default_message": "This metric took too long to calculate for the selected time range.",
      "user_action": "Narrow the time range or select fewer projects, then retry.",
      "retriable": true,
      "http_status_code": 504
    },
    {
      "error_code": 13001,
      "error_type": "system_error",
      "error_group": "agent_observability",
      "severity": "medium",
      "default_message": "This metric needed more memory than is available for the selected time range.",
      "user_action": "Narrow the time range or select fewer projects, then retry.",
      "retriable": true,
      "http_status_code": 507
    },
    {
      "error_code": 13002,
      "error_type": "system_error",
      "error_group": "agent_observability",
      "severity": "medium",
      "default_message": "This metric could not be calculated.",
      "user_action": "Retry. If this persists, contact support.",
      "retriable": true,
      "http_status_code": 500
    },
    {
      "error_code": 13003,
      "error_type": "data_validation_error",
      "error_group": "agent_observability",
      "severity": "low",
      "default_message": "The selected time range is too long for this interval.",
      "user_action": "Choose a coarser interval or a shorter time range.",
      "http_status_code": 422,
      "retriable": false
    },
    {
      "error_code": 13004,
      "error_type": "not_found_error",
      "error_group": "agent_observability",
      "severity": "low",
      "default_message": "The requested dashboard scope was not found.",
      "user_action": "Check the selected projects or log streams and try again.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13005,
      "error_type": "not_found_error",
      "error_group": "agent_observability",
      "severity": "low",
      "default_message": "One or more of the requested projects were not found or cannot be searched.",
      "user_action": "Check the project IDs and that you have full log access to each project.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13006,
      "error_type": "data_validation_error",
      "error_group": "agent_observability",
      "severity": "low",
      "default_message": "The selected projects and time range cover more log streams than one search supports.",
      "user_action": "Select fewer projects or a shorter time range.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13007,
      "error_type": "system_error",
      "error_group": "agent_observability",
      "severity": "medium",
      "default_message": "The log streams of the selected projects could not be resolved.",
      "user_action": "Retry. If this persists, contact support.",
      "retriable": true,
      "http_status_code": 503
    },
    {
      "error_code": 13008,
      "error_type": "system_error",
      "error_group": "agent_observability",
      "severity": "high",
      "default_message": "The log streams found for the selected projects do not match their project records.",
      "user_action": "Contact support with the project IDs.",
      "retriable": false,
      "http_status_code": 500
    },
    {
      "error_code": 13009,
      "error_type": "not_found_error",
      "error_group": "agent_observability",
      "severity": "low",
      "default_message": "Organization not found.",
      "user_action": "Check the org_id and that it matches your authenticated organization.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13010,
      "error_type": "not_found_error",
      "error_group": "agent_observability",
      "severity": "low",
      "default_message": "Log stream not found.",
      "user_action": "Check the log stream id or name and that it belongs to the given project.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13011,
      "error_type": "not_found_error",
      "error_group": "agent_observability",
      "severity": "low",
      "default_message": "No record matched the provided ID.",
      "user_action": "Check the trace_id/span_id and start_time.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13500,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The brief generation request is invalid.",
      "user_action": "Fix the fields that the message names, then start the run again.",
      "retriable": false
    },
    {
      "error_code": 13501,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The scenario is invalid.",
      "user_action": "Fix the scenario fields that the message names, then start the run again.",
      "retriable": false
    },
    {
      "error_code": 13502,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The number of briefs must be from 1 to 1000.",
      "user_action": "Request between 1 and 1000 briefs.",
      "retriable": false
    },
    {
      "error_code": 13503,
      "error_type": "configuration_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The chosen model integration is not available to the user who started the run.",
      "user_action": "Choose an integration that this user can read, or share the integration with them.",
      "retriable": false
    },
    {
      "error_code": 13505,
      "error_type": "llm_api_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "No brief was written, because the model's drafts were rejected for every candidate.",
      "user_action": "Read the run's warnings for the rejection reasons, adjust the scenario or the model, then start the run again.",
      "retriable": true
    },
    {
      "error_code": 13506,
      "error_type": "system_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The run did not finish within its deadline.",
      "user_action": "Request fewer briefs, or choose a faster model, then start the run again.",
      "retriable": true
    },
    {
      "error_code": 13507,
      "error_type": "system_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The api did not confirm that the briefs were stored in the scenario.",
      "user_action": "Read the scenario's briefs before you start the run again. A new run adds to the briefs that this run stored.",
      "retriable": true
    },
    {
      "error_code": 13509,
      "error_type": "system_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The api refused to store the briefs in the scenario.",
      "user_action": "Read the api's answer in the run's error log line, and fix its cause before you start the run again.",
      "retriable": false
    },
    {
      "error_code": 13510,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "Simulations are not enabled.",
      "user_action": "Ask your Galileo administrator to enable simulations.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13550,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The actor template was not found in this project.",
      "user_action": "Check the actor template ID. A custom template is available only in the project that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13551,
      "error_type": "permission_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "Built-in actor templates are read-only.",
      "user_action": "Duplicate the built-in template, then change the copy.",
      "retriable": false,
      "http_status_code": 403
    },
    {
      "error_code": 13552,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "An actor template with this name already exists in this project.",
      "user_action": "Choose a different name. The comparison ignores letter case and leading or trailing spaces.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13553,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The actor template is in use by scenarios in this project.",
      "user_action": "Remove the template from each scenario's actor mix, and archive the current briefs that follow it. Then delete the template again.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13554,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The actor template changed since the version that the update expected.",
      "user_action": "Read the template again, check the other changes, then retry the update with its current version.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13600,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The scenario was not found in this project.",
      "user_action": "Check the scenario ID. A scenario is available only in the project that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13601,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "A scenario with this name already exists in this project.",
      "user_action": "Choose a different name. The comparison ignores letter case and leading or trailing spaces.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13602,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The scenario is in use by simulation runs.",
      "user_action": "Keep the scenario. A scenario that simulation runs refer to cannot be deleted, because each run links to it.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13603,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The selected integration and model pair is unavailable.",
      "user_action": "Select an LLM integration available to you and a model it offers. If provider credentials are invalid or expired, refresh them before retrying.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13604,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The scenario name must contain at least one ASCII letter or digit.",
      "user_action": "Include a letter from A to Z or a digit in the scenario name.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13650,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The goal was not found in this scenario.",
      "user_action": "Check the scenario ID and the goal ID. Each goal is available only in the scenario that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13651,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The actor mix entry was not found in this scenario.",
      "user_action": "Check the scenario ID and the actor mix entry ID. Each actor mix entry is available only in the scenario that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13652,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The fact was not found in this scenario.",
      "user_action": "Check the scenario ID and the fact ID. Each fact is available only in the scenario that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13653,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The simulated tool was not found in this scenario.",
      "user_action": "Check the scenario ID and the simulated tool ID. Each simulated tool is available only in the scenario that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13654,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The evaluation item was not found in this scenario.",
      "user_action": "Check the scenario ID and the evaluation item ID. Each evaluation item is available only in the scenario that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13655,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The scenario already has the maximum number of parts of this kind.",
      "user_action": "Delete a part of this kind from the scenario, then add the new one.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13656,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The actor template is already in the scenario's actor mix.",
      "user_action": "Change the weight of the existing entry instead of adding the template again.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13657,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "A fact with this key already exists in this scenario.",
      "user_action": "Choose a different key, or change the existing fact. The comparison is case-sensitive.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13658,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "A simulated tool with this name already exists in this scenario.",
      "user_action": "Choose a different name, or change the existing tool. The comparison is case-sensitive.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13659,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The evaluator is already in the scenario's evaluation items.",
      "user_action": "Change the existing evaluation item instead of adding the evaluator again.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13660,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The selected actor template is unavailable.",
      "user_action": "Select a built-in actor template or a custom template from this scenario's project.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13661,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The selected evaluator is unavailable for this project.",
      "user_action": "Select an available evaluator that you can access and use in this scenario's project.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13662,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The selected evaluator has no grading thresholds.",
      "user_action": "Configure the evaluator's grading thresholds or select an evaluator with thresholds, then save the evaluation item again.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13700,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The actor brief was not found in this scenario.",
      "user_action": "Check the scenario ID and the brief ID. Each brief is available only in the scenario that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13701,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The scenario already has the maximum number of active briefs.",
      "user_action": "Archive a brief of the scenario, then add the new one.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13703,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The actor template version of the brief is not available in this project.",
      "user_action": "Choose a built-in template or a template of this project, and one of its versions.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13704,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The actor brief generation was not found in this scenario.",
      "user_action": "Check the scenario ID and the generation ID. Each generation is available only in the scenario that owns it.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13750,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The scenario snapshot was not found.",
      "user_action": "Start a new brief generation. It takes a new snapshot of the scenario.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13751,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The scenario snapshot names an actor template that no longer exists.",
      "user_action": "Start a new brief generation. It takes a new snapshot without the deleted template.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13752,
      "error_type": "system_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The brief generation run could not read the scenario snapshot from the api.",
      "user_action": "Start the run again. If it fails again, read the api's answer in the run's error log line.",
      "retriable": true
    },
    {
      "error_code": 13753,
      "error_type": "system_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The briefs were stored, but the api did not record which scenario snapshot they came from.",
      "user_action": "Read the scenario's briefs before you start a new run. A new run adds to the briefs that this run stored.",
      "retriable": false
    },
    {
      "error_code": 13754,
      "error_type": "system_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The brief generation run cannot use the api's answer for the scenario snapshot.",
      "user_action": "Read the run's error log line, and fix its cause before you start the run again.",
      "retriable": false
    },
    {
      "error_code": 13755,
      "error_type": "system_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The run stopped without reporting its result.",
      "user_action": "Read the scenario's briefs, which keep the briefs that the run stored, then start a new run if you need more.",
      "retriable": true
    },
    {
      "error_code": 13756,
      "error_type": "workflow_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "Another task already runs this brief generation.",
      "user_action": "No action is needed. The first task continues the run, and this task stops.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13757,
      "error_type": "system_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The api did not record the start of this brief generation.",
      "user_action": "Start a new brief generation. This run stored no briefs.",
      "retriable": true
    },
    {
      "error_code": 13800,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The simulation run was not found.",
      "user_action": "Check the run ID. A run is available only in the project and the scenario that it ran in.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13801,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The scenario has no actor briefs.",
      "user_action": "Generate or upload actor briefs for the scenario, then start the run again. Archived briefs do not count.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13802,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "Provide only the scenario's Agent Stream as log_stream_id when filtering by simulation run.",
      "user_action": "Use the scenario's Agent Stream ID and omit experiment_id and metrics_testing_id.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13803,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "This simulation run has too many sessions to show its records.",
      "user_action": "Open the scenario's Agent Stream to browse its records.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13850,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The actor brief is not part of this simulation run.",
      "user_action": "Choose a brief that the scenario had when the run started. A session can play only a brief of its run.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13851,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The simulation session was not found in this run.",
      "user_action": "Check the session ID. A session is available only in the run that it belongs to.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13852,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The simulation run has ended.",
      "user_action": "Start a new simulation run, then start its sessions.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13853,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The simulation run has no actor briefs.",
      "user_action": "Add actor briefs to the scenario, then start a new simulation run. A run plays only the briefs that the scenario had when it started.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13854,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The simulation run has ended, so its sessions take no new messages.",
      "user_action": "Start a new simulation run, then start its sessions.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13855,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "medium",
      "default_message": "The tool has a JSON Schema that the simulation cannot use.",
      "user_action": "Fix the tool's arguments_schema or response_format in the scenario, then start a new simulation run. A run uses the tools that the scenario had when it started.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13856,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The tool call arguments contain NaN, Infinity or an unpaired UTF-16 surrogate, which JSON cannot carry.",
      "user_action": "Replace each NaN or Infinity in the tool call arguments with a finite number, a string or null. Send text as valid Unicode, without a lone half of a surrogate pair, which a string cut inside an emoji can leave.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13857,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The simulation session has ended.",
      "user_action": "Start a new session of the run. If the run has ended too, start a new simulation run. The state of an ended session stays readable.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13858,
      "error_type": "not_found_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The state document was not found in this session's collection.",
      "user_action": "Check the collection name and the document key. List the collection to see its keys.",
      "retriable": false,
      "http_status_code": 404
    },
    {
      "error_code": 13859,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The collection already has a state document with this key.",
      "user_action": "Use another key, or send no key so that the server generates one. To replace the document, use PUT.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13860,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The If-Match header does not match the state document's current version.",
      "user_action": "Read the document again to get its current version, then retry the write with that version.",
      "retriable": false,
      "http_status_code": 412
    },
    {
      "error_code": 13861,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The state document is larger than the document limit.",
      "user_action": "Keep each state document at 1 MiB or less, counted as Postgres prints it, with a space after each colon and comma and numbers without an exponent. Split a large value into several documents.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13862,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The write would put the session's state over its quota.",
      "user_action": "Delete documents that the session no longer needs. A session's state holds at most 10 MiB and 10,000 documents.",
      "retriable": false,
      "http_status_code": 409
    },
    {
      "error_code": 13863,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The session's state is too large for a simulated tool call.",
      "user_action": "Delete the state documents that the session's tools do not need, or make them smaller. A tool call can use a state of at most 128 KiB as compact JSON.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 13864,
      "error_type": "data_validation_error",
      "error_group": "simulations",
      "severity": "low",
      "default_message": "The initial state is over the session's quota.",
      "user_action": "Start the session with an initial state of at most 10 MiB and 10,000 documents. The size counts each value as Postgres prints it, with a space after each colon and comma and numbers without an exponent.",
      "retriable": false,
      "http_status_code": 422
    },
    {
      "error_code": 14000,
      "error_type": "data_validation_error",
      "error_group": "wizard",
      "severity": "medium",
      "default_message": "The input is too long to calculate this metric. Shorten the input and try again.",
      "user_action": "Shorten the conversation, tool definitions, or response used by the metric, then recompute it.",
      "retriable": false,
      "http_status_code": 400
    }
  ];
  // END GENERATED ERRORS

  const groups = [...new Set(errors.map(e => e.error_group))].sort();
  const severities = [...new Set(errors.map(e => e.severity))].sort();

  const [sortColumn, setSortColumn] = useState('error_code');
  const [sortDirection, setSortDirection] = useState('asc');
  const [filterGroup, setFilterGroup] = useState('All');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [targetedErrorCode, setTargetedErrorCode] = useState(null);
  const [copiedErrorCode, setCopiedErrorCode] = useState(null);
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    // Detect dark mode via Mintlify's "dark" class on <html> or via prefers-color-scheme
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const checkDark = () => {
            const htmlEl = document.documentElement;
            // Mintlify adds class "dark" to <html> when dark mode is active
            if (htmlEl.classList.contains('dark')) {
                setIsDark(true);
            } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches && !htmlEl.classList.contains('light')) {
                setIsDark(true);
            } else {
                setIsDark(false);
            }
        };

        checkDark();

        // Observe class changes on <html> for dynamic theme switching
        const observer = new MutationObserver(checkDark);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

        // Also listen to system preference changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', checkDark);

        return () => {
            observer.disconnect();
            mediaQuery.removeEventListener('change', checkDark);
        };
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return undefined;
        }

        const applyHashTarget = () => {
            const hash = window.location.hash || '';
            const match = hash.match(/^#error-(\d+)$/);
            if (!match) {
                setTargetedErrorCode(null);
                return;
            }

            const code = Number(match[1]);
            setTargetedErrorCode(code);

            window.requestAnimationFrame(() => {
                const row = document.getElementById(`error-${code}`);
                if (row) {
                    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        };

        applyHashTarget();
        window.addEventListener('hashchange', applyHashTarget);

        return () => {
            window.removeEventListener('hashchange', applyHashTarget);
        };
    }, []);

    useEffect(() => {
        if (targetedErrorCode === null) {
            return undefined;
        }

        const timeoutId = window.setTimeout(() => {
            setTargetedErrorCode(null);
        }, 2200);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [targetedErrorCode]);

    // Theme-aware colors
    const colors = isDark
        ? {
            bg: '#1a1a1a',
            bgAlt: '#262626',
            border: '#3f3f46',
            text: '#e4e4e7',
            textMuted: '#a1a1aa',
            selectBg: '#27272a',
            selectBorder: '#3f3f46',
            link: '#38bdf8',
            severityHigh: '#f87171',
            severityMedium: '#fbbf24',
            severityLow: '#4ade80',
            severityCritical: '#ef4444',
        }
        : {
            bg: '#ffffff',
            bgAlt: '#f9fafb',
            border: '#e5e7eb',
            text: '#111827',
            textMuted: '#6b7280',
            selectBg: '#ffffff',
            selectBorder: '#d1d5db',
            link: '#1098F7',
            severityHigh: '#dc2626',
            severityMedium: '#d97706',
            severityLow: '#16a34a',
            severityCritical: '#b91c1c',
        };

    const handleSort = (column) => {
        if (sortColumn === column) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('asc');
        }
    };

    const normalizeString = (value) => String(value || '').toLowerCase();

    const matchesSearchTerm = (error) => {
        if (!normalizedSearchTerm) {
            return true;
        }

        return (
            String(error.error_code).includes(normalizedSearchTerm) ||
            normalizeString(error.error_type).includes(normalizedSearchTerm) ||
            normalizeString(error.error_group).includes(normalizedSearchTerm) ||
            normalizeString(error.default_message).includes(normalizedSearchTerm) ||
            normalizeString(error.user_action).includes(normalizedSearchTerm)
        );
    };

    const compareErrors = (a, b) => {
        const direction = sortDirection === 'asc' ? 1 : -1;
        if (sortColumn === 'error_code') {
            return (a.error_code - b.error_code) * direction;
        }

        const leftValue = normalizeString(a[sortColumn]);
        const rightValue = normalizeString(b[sortColumn]);
        return leftValue.localeCompare(rightValue) * direction;
    };

    const filteredAndSortedErrors = errors
        .filter((error) => filterGroup === 'All' || error.error_group === filterGroup)
        .filter((error) => filterSeverity === 'All' || error.severity === filterSeverity)
        .filter(matchesSearchTerm)
        .sort(compareErrors);

    // Group errors by error_group for section anchors
    const groupedErrors = filteredAndSortedErrors.reduce((acc, error) => {
        if (!acc[error.error_group]) {
            acc[error.error_group] = [];
        }
        acc[error.error_group].push(error);
        return acc;
    }, {});

    const selectStyle = {
        padding: '0.25rem 0.5rem',
        border: `1px solid ${colors.selectBorder}`,
        borderRadius: '0.375rem',
        fontSize: '0.875rem',
        background: colors.selectBg,
        color: colors.text,
    };

    const headerStyle = {
        cursor: 'pointer',
        userSelect: 'none',
        whiteSpace: 'nowrap',
        color: colors.text,
    };
    const contentInset = '0';
    const controlRowStyle = {
        display: 'flex',
        gap: '0.625rem',
        marginBottom: '0.625rem',
        flexWrap: 'wrap',
        alignItems: 'center',
        paddingInline: contentInset,
    };
    const tableScrollWrapperStyle = {
        overflowX: 'auto',
        maxWidth: '100%',
        paddingInline: '0.75rem',
        boxSizing: 'border-box',
    };
    const tableStyle = {
        minWidth: '1136px',
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: '0.8rem',
        tableLayout: 'auto',
    };
    const cellPaddingX = '0.375rem';
    const cellPaddingY = '0.5rem';
    const baseCellStyle = {
        padding: `${cellPaddingY} ${cellPaddingX}`,
        verticalAlign: 'top',
        color: colors.text,
    };
    const baseHeaderCellStyle = {
        ...headerStyle,
        padding: `${cellPaddingY} ${cellPaddingX}`,
    };
    const errorCodeColumnPaddingLeft = '1.25rem';
    const errorCodeHeaderCellStyle = {
        ...baseHeaderCellStyle,
        padding: `${cellPaddingY} ${cellPaddingX} ${cellPaddingY} ${errorCodeColumnPaddingLeft}`,
    };
    const errorCodeDataCellStyle = {
        ...baseCellStyle,
        padding: `${cellPaddingY} ${cellPaddingX} ${cellPaddingY} ${errorCodeColumnPaddingLeft}`,
    };
    const clearButtonStyle = {
        border: `1px solid ${colors.selectBorder}`,
        borderRadius: '0.375rem',
        padding: '0.25rem 0.6rem',
        fontSize: '0.8rem',
        background: colors.selectBg,
        color: colors.text,
        cursor: 'pointer',
    };
    const errorCodeCellInnerStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '0.35rem',
        minWidth: 0,
    };
    const errorCodeLinkStyle = {
        color: colors.link,
        textDecoration: 'none',
        fontWeight: 600,
        whiteSpace: 'nowrap',
        flex: '0 0 auto',
    };
    const copyLinkButtonStyle = {
        border: `1px solid ${colors.border}`,
        borderRadius: '0.25rem',
        padding: '0.2rem',
        background: 'transparent',
        color: colors.textMuted,
        cursor: 'pointer',
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 0,
    };

    const getSortIndicator = (column) => {
        if (sortColumn !== column) return ' ↕';
        return sortDirection === 'asc' ? ' ↑' : ' ↓';
    };

    const getSeverityColor = (severity) => {
        switch (severity.toLowerCase()) {
            case 'critical': return colors.severityCritical;
            case 'high': return colors.severityHigh;
            case 'medium': return colors.severityMedium;
            case 'low': return colors.severityLow;
            default: return colors.text;
        }
    };

    const formatGroupName = (group) => {
        return group.charAt(0).toUpperCase() + group.slice(1);
    };

    const getErrorAnchor = (errorCode) => `#error-${errorCode}`;
    const getRowBackgroundColor = (errorCode, rowIndex) => {
        if (targetedErrorCode === errorCode) {
            return isDark ? '#2b2b38' : '#eef6ff';
        }
        return rowIndex % 2 === 0 ? colors.bg : colors.bgAlt;
    };

    const copyErrorLink = async (errorCode) => {
        if (typeof window === 'undefined' || typeof navigator === 'undefined' || !navigator.clipboard) {
            return;
        }

        const directLink = `${window.location.origin}${window.location.pathname}${getErrorAnchor(errorCode)}`;
        try {
            await navigator.clipboard.writeText(directLink);
            setCopiedErrorCode(errorCode);
            window.setTimeout(() => setCopiedErrorCode((value) => (value === errorCode ? null : value)), 1200);
        } catch (_error) {
            // Ignore clipboard failures in environments that block clipboard APIs.
        }
    };
    const clearFilters = () => {
        setSearchTerm('');
        setFilterGroup('All');
        setFilterSeverity('All');
    };

    return (
        <div style={{ overflow: 'visible', color: colors.text, width: '100%', boxSizing: 'border-box' }}>
            {/* Filters */}
            <div style={controlRowStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: colors.text }}>Search:</label>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Code, type, message, action"
                        style={{
                            ...selectStyle,
                            minWidth: '220px',
                        }}
                    />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: colors.text }}>Group:</label>
                    <select 
                        value={filterGroup} 
                        onChange={(e) => setFilterGroup(e.target.value)}
                        style={selectStyle}
                    >
                        <option value="All">All Groups</option>
                        {groups.map(g => <option key={g} value={g}>{formatGroupName(g)}</option>)}
                    </select>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: colors.text }}>Severity:</label>
                    <select 
                        value={filterSeverity} 
                        onChange={(e) => setFilterSeverity(e.target.value)}
                        style={selectStyle}
                    >
                        <option value="All">All Severities</option>
                        {severities.map(s => <option key={s} value={s}>{formatGroupName(s)}</option>)}
                    </select>
                </div>
                <button
                    type="button"
                    onClick={clearFilters}
                    style={clearButtonStyle}
                >
                    Clear
                </button>
                <div style={{ fontSize: '0.75rem', color: colors.textMuted }}>
                    Showing {filteredAndSortedErrors.length} of {errors.length} errors
                </div>
            </div>

            {/* Tables by group — heading outside horizontal scroll */}
            {Object.keys(groupedErrors).sort().map(group => (
                <div key={group} id={`group-${group}`} style={{ marginBottom: '1.25rem' }}>
                    <h3 style={{ 
                        fontSize: '1.1rem', 
                        fontWeight: 600, 
                        marginBottom: '0.5rem', 
                        color: colors.text,
                        borderBottom: `1px solid ${colors.border}`,
                        paddingBottom: '0.35rem'
                    }}>
                        {formatGroupName(group)} Errors
                    </h3>
                    <div style={tableScrollWrapperStyle}>
                        <table style={tableStyle}>
                            <thead>
                                <tr style={{ borderBottom: `2px solid ${colors.border}` }}>
                                    <th style={{ ...errorCodeHeaderCellStyle, textAlign: 'left', minWidth: '7rem' }} onClick={() => handleSort('error_code')}>
                                        Error Code{getSortIndicator('error_code')}
                                    </th>
                                    <th style={{ ...baseHeaderCellStyle, textAlign: 'left', minWidth: '12rem' }} onClick={() => handleSort('error_type')}>
                                        Type{getSortIndicator('error_type')}
                                    </th>
                                    <th style={{ ...baseHeaderCellStyle, textAlign: 'left', minWidth: '8rem' }} onClick={() => handleSort('error_group')}>
                                        Group{getSortIndicator('error_group')}
                                    </th>
                                    <th style={{ ...baseHeaderCellStyle, textAlign: 'left', minWidth: '6rem' }} onClick={() => handleSort('severity')}>
                                        Severity{getSortIndicator('severity')}
                                    </th>
                                    <th style={{ ...baseHeaderCellStyle, textAlign: 'left', minWidth: '16rem' }}>Message</th>
                                    <th style={{ ...baseHeaderCellStyle, textAlign: 'left', minWidth: '16rem' }}>User Action</th>
                                    <th style={{ ...baseHeaderCellStyle, textAlign: 'center', minWidth: '5rem' }} onClick={() => handleSort('retriable')}>
                                        Retriable{getSortIndicator('retriable')}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {groupedErrors[group].map((error, idx) => (
                                    <tr 
                                        key={error.error_code} 
                                        id={`error-${error.error_code}`}
                                        style={{ 
                                            borderBottom: `1px solid ${colors.border}`, 
                                            background: getRowBackgroundColor(error.error_code, idx),
                                            scrollMarginTop: '120px'
                                        }}
                                    >
                                        <td style={{ ...errorCodeDataCellStyle, fontWeight: 500, minWidth: '7rem' }}>
                                            <div style={errorCodeCellInnerStyle}>
                                                <a
                                                    href={getErrorAnchor(error.error_code)}
                                                    style={errorCodeLinkStyle}
                                                    aria-label={`Link to error code ${error.error_code}`}
                                                >
                                                    {error.error_code}
                                                </a>
                                                <button
                                                    type="button"
                                                    onClick={() => copyErrorLink(error.error_code)}
                                                    title="Copy direct link"
                                                    aria-label={`Copy direct link for error ${error.error_code}`}
                                                    style={copyLinkButtonStyle}
                                                >
                                                    {copiedErrorCode === error.error_code ? (
                                                        <svg
                                                            width="14"
                                                            height="14"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            aria-hidden="true"
                                                            focusable="false"
                                                        >
                                                            <path
                                                                d="M20 6L9 17l-5-5"
                                                                stroke={colors.severityLow}
                                                                strokeWidth="2"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            />
                                                        </svg>
                                                    ) : (
                                                        <svg
                                                            width="14"
                                                            height="14"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            aria-hidden="true"
                                                            focusable="false"
                                                        >
                                                            <path
                                                                d="M10 13a5 5 0 0 1 0-7l1-1a5 5 0 0 1 7 7l-1 1"
                                                                stroke={colors.textMuted}
                                                                strokeWidth="2"
                                                                strokeLinecap="round"
                                                            />
                                                            <path
                                                                d="M14 11a5 5 0 0 1 0 7l-1 1a5 5 0 0 1-7-7l1-1"
                                                                stroke={colors.textMuted}
                                                                strokeWidth="2"
                                                                strokeLinecap="round"
                                                            />
                                                        </svg>
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                        <td style={{ ...baseCellStyle, fontFamily: 'monospace', fontSize: '0.75rem', minWidth: '12rem', overflowWrap: 'anywhere' }}>
                                            {error.error_type}
                                        </td>
                                        <td style={{ ...baseCellStyle, minWidth: '8rem' }}>
                                            {formatGroupName(error.error_group)}
                                        </td>
                                        <td style={{ ...baseCellStyle, minWidth: '6rem' }}>
                                            <span style={{ 
                                                color: getSeverityColor(error.severity), 
                                                fontWeight: 600,
                                                textTransform: 'capitalize'
                                            }}>
                                                {error.severity}
                                            </span>
                                        </td>
                                        <td style={{ ...baseCellStyle, minWidth: '16rem', wordBreak: 'break-word' }}>
                                            {error.default_message}
                                        </td>
                                        <td style={{ ...baseCellStyle, minWidth: '16rem', wordBreak: 'break-word' }}>
                                            {error.user_action}
                                        </td>
                                        <td style={{ ...baseCellStyle, textAlign: 'center', minWidth: '5rem' }}>
                                            {error.retriable ? '✓' : '✗'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}

            {filteredAndSortedErrors.length === 0 && (
                <div style={{ padding: '2rem', textAlign: 'center', color: colors.textMuted }}>
                    No errors match the selected filters.
                </div>
            )}
        </div>
    );
};
