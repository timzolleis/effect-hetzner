import {Schema, SchemaAST} from "effect";


export const PriceSchema = Schema.Struct({
    location: Schema.NonEmptyString,
    price_hourly: Schema.Struct({
        net: Schema.NonEmptyString,
        gross: Schema.String
    }),
    price_monthly: Schema.Struct({
        net: Schema.NonEmptyString,
        gross: Schema.String
    }),
    included_traffic: Schema.Number,
    price_per_tb_traffic: Schema.Struct({
        net: Schema.NonEmptyString,
        gross: Schema.String
    })
})

export const DeprecationSchema = Schema.NullOr(Schema.Struct({
    unavailable_after: Schema.DateFromString,
    announced: Schema.DateFromString
}))

export const ProtectionSchema = Schema.Struct({
    delete: Schema.Boolean,
    rebuild: Schema.Boolean
})

export const LabelSchema = Schema.Record({key: Schema.String, value: Schema.String})

export const PlacementGroupSchema = Schema.Struct({
    id: Schema.Number,
    name: Schema.NonEmptyString,
    labels: LabelSchema,
    type: Schema.Literal("spread"),
    created: Schema.DateFromString,
    servers: Schema.Array(Schema.Number)
})