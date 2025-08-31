import {Schema} from "effect";

export const LocationSchema = Schema.Struct({
    id: Schema.Number,
    name: Schema.NonEmptyString,
    description: Schema.Number,
    country: Schema.NonEmptyString,
    city: Schema.NonEmptyString,
    latitude: Schema.Number,
    longitude: Schema.Number,
    network_zone: Schema.NonEmptyString

})

export const DataCenterSchema = Schema.Struct({
    id: Schema.Number,
    name: Schema.NonEmptyString,
    description: Schema.NonEmptyString,
    location: LocationSchema,
    server_types: Schema.Struct({
        supported: Schema.Array(Schema.Number),
        available: Schema.Array(Schema.Number),
        available_for_migration: Schema.Array(Schema.Number)
    })
})