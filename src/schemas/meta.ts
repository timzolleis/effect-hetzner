import {Schema} from "effect";

export const PaginationSchema = Schema.Struct({
    page: Schema.Number,
    per_page: Schema.Number,
    previous_page: Schema.NullOr(Schema.Number),
    next_page: Schema.NullOr(Schema.Number),
    last_page: Schema.NullOr(Schema.Number),
    total_entries: Schema.NullOr(Schema.Number)
})