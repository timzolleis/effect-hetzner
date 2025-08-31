import {Schema} from "effect";

export class HetznerServerPlacementError extends Schema.TaggedError<HetznerServerPlacementError>()("HetznerServerPlacementError", {
    code: Schema.Literal("placement_error"),
    message: Schema.NonEmptyString,
}) {}

export class HetznerServerIpAlreadyAssignedError extends Schema.TaggedError<HetznerServerIpAlreadyAssignedError>()("HetznerServerIpAlreadyAssignedError", {
    code: Schema.Literal("primary_ip_assigned"),
    message: Schema.NonEmptyString
}) {}

export class HetznerServerIpDataCenterMismatchError extends Schema.TaggedError<HetznerServerIpDataCenterMismatchError>()("HetznerServerIpDataCenterMismatchError", {
    code: Schema.Literal("primary_ip_datacenter_mismatch"),
    message: Schema.NonEmptyString
}) {}

export class HetznerServerIpVersionMismatchError extends Schema.TaggedError<HetznerServerIpVersionMismatchError>()("HetznerServerIpVersionMismatchError", {
    code: Schema.Literal("primary_ip_version_mismatch"),
    message: Schema.NonEmptyString
}) {}