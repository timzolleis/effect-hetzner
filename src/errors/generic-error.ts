import {Schema} from "effect";

export class HetznerForbiddenError extends Schema.TaggedError<HetznerForbiddenError>()("HetznerForbiddenError", {
    code: Schema.Literal("forbidden"),
    message: Schema.NonEmptyString,
}) {
}

export class HetznerUnauthorizedError extends Schema.TaggedError<HetznerUnauthorizedError>()("HetznerUnauthorizedError", {
    code: Schema.Literal("unauthorized"),
    message: Schema.NonEmptyString
}) {
}

export class HetznerInvalidInputError extends Schema.TaggedError<HetznerInvalidInputError>()("HetznerInvalidInputError", {
    code: Schema.Literal("invalid_input"),
    message: Schema.NonEmptyString,
    details: Schema.Struct({
        fields: Schema.Array(Schema.Struct({
            name: Schema.NonEmptyString,
            messages: Schema.Array(Schema.NonEmptyString)
        }))
    })
}) {
}

export class HetznerJsonError extends Schema.TaggedError<HetznerJsonError>()("HetznerJsonError", {
    code: Schema.Literal("json_error"),
    message: Schema.NonEmptyString
}) {
}

export class HetznerLockedError extends Schema.TaggedError<HetznerLockedError>()("HetznerLockedError", {
    code: Schema.Literal("locked"),
    message: Schema.NonEmptyString
}) {
}

export class HetznerNotFoundError extends Schema.TaggedError<HetznerNotFoundError>()("HetznerNotFoundError", {
    code: Schema.Literal("not_found"),
    message: Schema.NonEmptyString
}) {
}

export class HetznerRateLimitExceededError extends Schema.TaggedError<HetznerRateLimitExceededError>()("HetznerRateLimitExceededError", {
    code: Schema.Literal("rate_limit_exceeded"),
    message: Schema.NonEmptyString
}) {
}

export class HetznerResourceLimitExceededError extends Schema.TaggedError<HetznerResourceLimitExceededError>()("HetznerResourceLimitExceededError", {
    code: Schema.Literal("resource_limit_exceeded"),
    message: Schema.NonEmptyString,
    details: Schema.Struct({
        limits: Schema.Array(Schema.Struct({name: Schema.NonEmptyString}))
    })
}) {
}

export class HetznerResourceUnavailableError extends Schema.TaggedError<HetznerResourceUnavailableError>()("HetznerResourceUnavailableError", {
    code: Schema.Literal("resource_unavailable"),
    message: Schema.NonEmptyString
}) {
}

export class HetznerServerError extends Schema.TaggedError<HetznerServerError>()("HetznerServerError", {
    code: Schema.Literal("server_error"),
    message: Schema.NonEmptyString
}) {
}

export class HetznerServiceError extends Schema.TaggedError<HetznerServiceError>()("HetznerServiceError", {
    code: Schema.Literal("service_error"),
    message: Schema.NonEmptyString
}) {
}

export class HetznerUniquenessError extends Schema.TaggedError<HetznerUniquenessError>()("HetznerUniquenessError", {
    code: Schema.Literal("uniqueness_error"),
    message: Schema.NonEmptyString,
    details: Schema.Struct({fields: Schema.Array(Schema.Struct({name: Schema.NonEmptyString}))})
}) {
}

export class HetznerProtectedError extends Schema.TaggedError<HetznerProtectedError>()("HetznerProtectedError", {
    code: Schema.Literal("protected"),
    message: Schema.NonEmptyString
}) {}

export class HetznerMaintenanceError extends Schema.TaggedError<HetznerMaintenanceError>()("HetznerMaintenanceError", {
    code: Schema.Literal("maintenance"),
    message: Schema.NonEmptyString,
}) {}


export class HetznerConflictError extends Schema.TaggedError<HetznerConflictError>()("HetznerConflictError", {
    code: Schema.Literal("conflict"),
    message: Schema.NonEmptyString
}) {}

export class HetznerUnsupportedActionError extends Schema.TaggedError<HetznerUnsupportedActionError>()("HetznerUnsupportedActionError", {
    code: Schema.Literal("unsupported_error"),
    message: Schema.NonEmptyString
}) {}

export class HetznerTokenReadonlyError extends Schema.TaggedError<HetznerTokenReadonlyError>()("HetznerTokenReadonlyError", {
    code: Schema.Literal("token_readonly"),
    message: Schema.NonEmptyString
}) {}

export class HetznerUnavailableError extends Schema.TaggedError<HetznerUnavailableError>()("HetznerUnavailableError", {
    code: Schema.Literal("unavailable"),
    message: Schema.NonEmptyString
}) {}

export class HetznerDeprecatedError extends Schema.TaggedError<HetznerDeprecatedError>()("HetznerDeprecatedError", {
   code: Schema.Literal("deprecated_api_endpoint"),
    message: Schema.NonEmptyString
}) {}

export class HetznerTimeoutError extends Schema.TaggedError<HetznerTimeoutError>()("HetznerTimeoutError", {
    code: Schema.Literal("timeout"),
    message: Schema.NonEmptyString
}) {}

export class HetznerMethodNotAllowedError extends Schema.TaggedError<HetznerMethodNotAllowedError>()("HetznerMethodNotAllowedError", {
    code: Schema.Literal("method_not_allowed"),
    message: Schema.NonEmptyString
}) {}

