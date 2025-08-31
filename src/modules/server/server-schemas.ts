import {Schema} from "effect";
import {
    DeprecationSchema,
    LabelSchema,
    PlacementGroupSchema,
    PriceSchema,
    ProtectionSchema
} from "../../schemas/shared";
import {DataCenterSchema} from "../../schemas/location";
import {PaginationSchema} from "../../schemas/meta";

const BaseIpSchema = Schema.Struct({
    id: Schema.Number,
    ip: Schema.NonEmptyString,
    blocked: Schema.Boolean,
})


export const ServerResponseDataSchema = Schema.Struct({
    id: Schema.Number,
    name: Schema.NonEmptyString,
    status: Schema.Literal("running", "initializing", "starting", "stopping", "off", "deleting", "migrating", "rebuilding", "unknown"),
    created: Schema.DateFromString,
    public_net: Schema.Struct({
        ipv4: Schema.NullOr(Schema.Struct({
            ...BaseIpSchema.fields,
            dns_ptr: Schema.String
        })),
        ipv6: Schema.NullOr(Schema.Struct({
            ...BaseIpSchema.fields,
            dns_ptr: Schema.NullOr(Schema.Array(Schema.Struct({
                ip: Schema.NonEmptyString,
                dns_ptr: Schema.NonEmptyString
            })))
        }))
    }),
    private_net: Schema.Array(Schema.Struct({
        network: Schema.Number,
        ip: Schema.NonEmptyString,
        alias_ips: Schema.Array(Schema.NonEmptyString),
        mac_address: Schema.NonEmptyString
    })),
    server_type: Schema.Struct({
        id: Schema.Number,
        name: Schema.NonEmptyString,
        description: Schema.NonEmptyString,
        cores: Schema.Number,
        memory: Schema.Number,
        disk: Schema.Number,
        prices: Schema.Array(PriceSchema),
        storage_type: Schema.Literal("local", "network"),
        cpu_type: Schema.Literal("shared", "dedicated"),
        category: Schema.NullOr(Schema.String),
        deprecation: DeprecationSchema
    }),
    datacenter: DataCenterSchema,
    image: Schema.NullOr(Schema.NonEmptyString),
    iso: Schema.NullOr(Schema.NonEmptyString),
    rescue_enabled: Schema.Boolean,
    locked: Schema.Boolean,
    backup_window: Schema.NullOr(Schema.NonEmptyString),
    outgoing_traffic: Schema.NullOr(Schema.Number),
    ingoing_traffic: Schema.NullOr(Schema.Number),
    included_traffic: Schema.NullOr(Schema.Number),
    protection: ProtectionSchema,
    labels: LabelSchema,
    volumes: Schema.Array(Schema.Number),
    load_balancers: Schema.Array(Schema.Number),
    primary_disk_size: Schema.Number,
    placement_group: PlacementGroupSchema
})

export const ListServersResponseSchema = Schema.Struct({
    servers: Schema.Array(ServerResponseDataSchema),
    meta: Schema.Struct({
        pagination: PaginationSchema
    })
})

export const GetServerResponseSchema = Schema.Struct({
    server: ServerResponseDataSchema
})

export const CreateServerRequestSchema = Schema.Struct({
    name: Schema.NonEmptyString,
    location: Schema.String,
    datacenter: Schema.String,
    server_type: Schema.NonEmptyString,
    start_after_create: Schema.UndefinedOr(Schema.Boolean),
    image: Schema.NonEmptyString,
    placement_group: Schema.UndefinedOr(Schema.Number),
    ssh_keys: Schema.UndefinedOr(Schema.Union(Schema.Array(Schema.Number), Schema.Array(Schema.String))),
    volumes: Schema.UndefinedOr(Schema.Array(Schema.Number)),
    networks: Schema.UndefinedOr(Schema.Array(Schema.Number)),
    firewalls: Schema.UndefinedOr(Schema.Array(Schema.Struct({firewall: Schema.Number}))),
    user_data: Schema.UndefinedOr(Schema.String),
    labels: Schema.UndefinedOr(LabelSchema),
    automount: Schema.UndefinedOr(Schema.Boolean),
    public_net: Schema.UndefinedOr(Schema.Struct({
        enable_ipv4: Schema.Boolean,
        enable_ipv6: Schema.Boolean,
        ipv4: Schema.NullOr(Schema.Number),
        ipv6: Schema.NullOr(Schema.Number)
    }))
})