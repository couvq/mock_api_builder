import { z } from "zod";

export const FakerFlatSchema = z.enum([
  // string (uuid kept first: it is the client's default faker type; fromCharacters omitted: requires a characters argument)
  "fake.string.uuid",
  "fake.string.alpha",
  "fake.string.alphanumeric",
  "fake.string.binary",
  "fake.string.hexadecimal",
  "fake.string.nanoid",
  "fake.string.numeric",
  "fake.string.octal",
  "fake.string.sample",
  "fake.string.symbol",
  "fake.string.ulid",
  // airline
  "fake.airline.aircraftType",
  "fake.airline",
  "fake.airline.airplane",
  "fake.airline.airport",
  "fake.airline.flightNumber",
  "fake.airline.recordLocator",
  "fake.airline.seat",
  // animal
  "fake.animal.bear",
  "fake.animal.bird",
  "fake.animal.cat",
  "fake.animal.cetacean",
  "fake.animal.cow",
  "fake.animal.crocodilia",
  "fake.animal.dog",
  "fake.animal.fish",
  "fake.animal.horse",
  "fake.animal.insect",
  "fake.animal.lion",
  "fake.animal.petName",
  "fake.animal.rabbit",
  "fake.animal.rodent",
  "fake.animal.snake",
  "fake.animal.type",
  // book
  "fake.book.author",
  "fake.book.format",
  "fake.book.genre",
  "fake.book.publisher",
  "fake.book.series",
  "fake.book.title",
  // color
  "fake.color.cmyk",
  "fake.color.colorByCSSColorSpace",
  "fake.color.cssSupportedFunction",
  "fake.color.cssSupportedSpace",
  "fake.color.hsl",
  "fake.color.human",
  "fake.color.hwb",
  "fake.color.lab",
  "fake.color.lch",
  "fake.color.rgb",
  "fake.color.space",
  // commerce
  "fake.commerce.department",
  "fake.commerce.isbn",
  "fake.commerce.price",
  "fake.commerce.product",
  "fake.commerce.productAdjective",
  "fake.commerce.productDescription",
  "fake.commerce.productMaterial",
  "fake.commerce.productName",
  "fake.commerce.upc",
  // company
  "fake.company.buzzAdjective",
  "fake.company.buzzNoun",
  "fake.company.buzzPhrase",
  "fake.company.buzzVerb",
  "fake.company.catchPhrase",
  "fake.company.catchPhraseAdjective",
  "fake.company.catchPhraseDescriptor",
  "fake.company.catchPhraseNoun",
  "fake.company.name",
  // database
  "fake.database.collation",
  "fake.database.column",
  "fake.database.engine",
  "fake.database.mongodbObjectId",
  "fake.database.type",
  // datatype
  "fake.datatype.boolean",
  // date (between/betweens omitted: they require from/to arguments)
  "fake.date.anytime",
  "fake.date.birthdate",
  "fake.date.future",
  "fake.date.month",
  "fake.date.past",
  "fake.date.recent",
  "fake.date.soon",
  "fake.date.timeZone",
  "fake.date.today",
  "fake.date.weekday",
  // finance (currency omitted: returns an object, composable from the string-returning currency* methods)
  "fake.finance.accountName",
  "fake.finance.accountNumber",
  "fake.finance.amount",
  "fake.finance.bic",
  "fake.finance.bitcoinAddress",
  "fake.finance.creditCardCVV",
  "fake.finance.creditCardIssuer",
  "fake.finance.creditCardNumber",
  "fake.finance.currencyCode",
  "fake.finance.currencyName",
  "fake.finance.currencyNumericCode",
  "fake.finance.currencySymbol",
  "fake.finance.ethereumAddress",
  "fake.finance.iban",
  "fake.finance.litecoinAddress",
  "fake.finance.pin",
  "fake.finance.routingNumber",
  "fake.finance.transactionDescription",
  "fake.finance.transactionType",
  // food
  "fake.food.adjective",
  "fake.food.description",
  "fake.food.dish",
  "fake.food.ethnicCategory",
  "fake.food.fruit",
  "fake.food.ingredient",
  "fake.food.meat",
  "fake.food.spice",
  "fake.food.vegetable",
  // git
  "fake.git.branch",
  "fake.git.commitDate",
  "fake.git.commitEntry",
  "fake.git.commitMessage",
  "fake.git.commitSha",
  // hacker
  "fake.hacker.abbreviation",
  "fake.hacker.adjective",
  "fake.hacker.ingverb",
  "fake.hacker.noun",
  "fake.hacker.phrase",
  "fake.hacker.verb",
  // image (urlLoremFlickr omitted: deprecated, LoremFlickr links are broken)
  "fake.image.avatar",
  "fake.image.avatarGitHub",
  "fake.image.dataUri",
  "fake.image.personPortrait",
  "fake.image.url",
  "fake.image.urlPicsumPhotos",
  // internet
  "fake.internet.displayName",
  "fake.internet.domainName",
  "fake.internet.domainSuffix",
  "fake.internet.domainWord",
  "fake.internet.email",
  "fake.internet.emoji",
  "fake.internet.exampleEmail",
  "fake.internet.httpMethod",
  "fake.internet.httpStatusCode",
  "fake.internet.ip",
  "fake.internet.ipv4",
  "fake.internet.ipv6",
  "fake.internet.jwt",
  "fake.internet.jwtAlgorithm",
  "fake.internet.mac",
  "fake.internet.password",
  "fake.internet.port",
  "fake.internet.protocol",
  "fake.internet.url",
  "fake.internet.userAgent",
  "fake.internet.username",
  // location
  "fake.location.buildingNumber",
  "fake.location.cardinalDirection",
  "fake.location.city",
  "fake.location.continent",
  "fake.location.country",
  "fake.location.countryCode",
  "fake.location.county",
  "fake.location.direction",
  "fake.location.language",
  "fake.location.latitude",
  "fake.location.longitude",
  "fake.location.nearbyGPSCoordinate",
  "fake.location.ordinalDirection",
  "fake.location.postalAddress",
  "fake.location.secondaryAddress",
  "fake.location.state",
  "fake.location.street",
  "fake.location.streetAddress",
  "fake.location.timeZone",
  "fake.location.zipCode",
  // lorem
  "fake.lorem.lines",
  "fake.lorem.paragraph",
  "fake.lorem.paragraphs",
  "fake.lorem.sentence",
  "fake.lorem.sentences",
  "fake.lorem.slug",
  "fake.lorem.text",
  "fake.lorem.word",
  "fake.lorem.words",
  // music
  "fake.music.album",
  "fake.music.artist",
  "fake.music.genre",
  "fake.music.songName",
  // number (bigInt omitted: returns a bigint that JSON.stringify cannot serialize)
  "fake.number.int",
  "fake.number.float",
  "fake.number.binary",
  "fake.number.hex",
  "fake.number.octal",
  "fake.number.romanNumeral",
  // person (sexType omitted: documented as a parameter helper, not display data)
  "fake.person.bio",
  "fake.person.firstName",
  "fake.person.fullName",
  "fake.person.gender",
  "fake.person.jobArea",
  "fake.person.jobDescriptor",
  "fake.person.jobTitle",
  "fake.person.jobType",
  "fake.person.lastName",
  "fake.person.middleName",
  "fake.person.prefix",
  "fake.person.sex",
  "fake.person.suffix",
  "fake.person.zodiacSign",
  // phone
  "fake.phone.imei",
  "fake.phone.number",
  // science
  "fake.science.chemicalElement",
  "fake.science.unit",
  // system
  "fake.system.commonFileExt",
  "fake.system.commonFileName",
  "fake.system.commonFileType",
  "fake.system.cron",
  "fake.system.directoryPath",
  "fake.system.fileExt",
  "fake.system.fileName",
  "fake.system.filePath",
  "fake.system.fileType",
  "fake.system.mimeType",
  "fake.system.networkInterface",
  "fake.system.semver",
  // vehicle
  "fake.vehicle.bicycle",
  "fake.vehicle.color",
  "fake.vehicle.fuel",
  "fake.vehicle.manufacturer",
  "fake.vehicle.model",
  "fake.vehicle.type",
  "fake.vehicle.vehicle",
  "fake.vehicle.vin",
  "fake.vehicle.vrm",
  // word
  "fake.word.adjective",
  "fake.word.adverb",
  "fake.word.conjunction",
  "fake.word.interjection",
  "fake.word.noun",
  "fake.word.preposition",
  "fake.word.sample",
  "fake.word.verb",
  "fake.word.words",
]);

export type FlatFakerType = z.infer<typeof FakerFlatSchema>;

// Dynamic faker types: the object form `{ fake, options }` that lets a user
// pass per-call options through to faker. Only the subset of flat types with
// useful options needs a dynamic entry. Each entry is its own object literal
// (discriminated on `fake`) so `options` is typed to that method's signature,
// giving per-type validation and editor autocomplete.
//
// A positive-integer count, or an inclusive { min, max } range of them.
// Mirrors faker's `NumberOrRange`.
const CountOrRange = z.union([
  z.number().int().positive(),
  z
    .object({
      min: z.number().int().positive(),
      max: z.number().int().positive(),
    })
    .strict()
    .refine((r) => r.min < r.max, { message: "min must be < max" }),
]);

// fake.airline.flightNumber(options) — https://fakerjs.dev/api/airline.html#flightnumber
const AirlineFlightNumberOptions = z
  .object({
    // Number or range of digits to generate (faker default { min: 1, max: 4 }).
    length: CountOrRange.optional(),
    // Pad the flight number to 4 digits with leading zeros (faker default false).
    addLeadingZeros: z.boolean().optional(),
  })
  .strict();

// fake.airline.recordLocator(options) — https://fakerjs.dev/api/airline.html#recordlocator
const AirlineRecordLocatorOptions = z
  .object({
    // Allow numeric characters (faker default false).
    allowNumerics: z.boolean().optional(),
    // Allow visually similar characters such as '1' and 'I' (faker default false).
    allowVisuallySimilarCharacters: z.boolean().optional(),
  })
  .strict();

// fake.airline.seat(options) — https://fakerjs.dev/api/airline.html#seat
const AirlineSeatOptions = z
  .object({
    // Aircraft type, which determines the seat layout (faker default "narrowbody").
    aircraftType: z.enum(["narrowbody", "regional", "widebody"]).optional(),
  })
  .strict();

// color method options — https://fakerjs.dev/api/color.html
// Output format of a color (faker default "decimal", which returns number[]).
const ColorFormat = z.enum(["css", "binary", "decimal"]);

// cmyk / hwb / lab / lch all take only a `format`.
const ColorFormatOnlyOptions = z
  .object({ format: ColorFormat.optional() })
  .strict();

// fake.color.colorByCSSColorSpace(options) — adds a CSS color space.
const ColorByCSSColorSpaceOptions = z
  .object({
    format: ColorFormat.optional(),
    // CSS color space to generate for (faker default "sRGB").
    space: z
      .enum(["sRGB", "display-p3", "rec2020", "a98-rgb", "prophoto-rgb"])
      .optional(),
  })
  .strict();

// fake.color.hsl(options) — format plus an optional alpha channel.
const ColorHslOptions = z
  .object({
    format: ColorFormat.optional(),
    // Include an alpha channel (faker default false).
    includeAlpha: z.boolean().optional(),
  })
  .strict();

// fake.color.rgb(options) — hex-capable format plus prefix/casing/alpha.
const ColorRgbOptions = z
  .object({
    // Prefix for a hex color (faker default "#").
    prefix: z.string().optional(),
    // Casing of a hex color (faker default "lower").
    casing: z.enum(["upper", "lower", "mixed"]).optional(),
    // rgb also accepts "hex" (faker default "hex").
    format: z.enum(["hex", "css", "binary", "decimal"]).optional(),
    includeAlpha: z.boolean().optional(),
  })
  .strict();

// fake.commerce.price(options) — https://fakerjs.dev/api/commerce.html#price
const CommercePriceOptions = z
  .object({
    // Lower/upper price bounds (faker defaults 1 / 1000).
    min: z.number().nonnegative().optional(),
    max: z.number().nonnegative().optional(),
    // Decimal places (faker default 2).
    dec: z.number().int().nonnegative().optional(),
    // Currency symbol prepended to the price (faker default "").
    symbol: z.string().optional(),
  })
  .strict();

// fake.commerce.isbn(options) — https://fakerjs.dev/api/commerce.html#isbn
// (faker also accepts a bare 10 | 13; we take the object form for consistency.)
const CommerceIsbnOptions = z
  .object({
    // ISBN variant to generate (faker default 13).
    variant: z.union([z.literal(10), z.literal(13)]).optional(),
    // Separator between ISBN groups (faker default "-").
    separator: z.string().optional(),
  })
  .strict();

// fake.commerce.upc(options) — https://fakerjs.dev/api/commerce.html#upc
const CommerceUpcOptions = z
  .object({
    // Prefix the UPC must start with (faker default "").
    prefix: z.string().optional(),
  })
  .strict();

// fake.datatype.boolean(options) — https://fakerjs.dev/api/datatype.html#boolean
// (faker also accepts a bare number as the probability; we take the object form.)
const DatatypeBooleanOptions = z
  .object({
    // Probability of returning true, 0–1 (faker default 0.5).
    probability: z.number().min(0).max(1).optional(),
  })
  .strict();

// date methods — https://fakerjs.dev/api/date.html (timeZone omitted: no options)
// A reference/boundary date: an ISO string or epoch ms. (faker also accepts a
// Date object, which isn't JSON-representable, so it's excluded here.)
const DateInput = z.union([z.string(), z.number()]);

// anytime, and the base form of birthdate: just a reference date.
const DateRefDateOptions = z.object({ refDate: DateInput.optional() }).strict();

// between: a date within an (inclusive) range — from/to are required.
const DateBetweenOptions = z
  .object({ from: DateInput, to: DateInput })
  .strict();

// betweens: `count` dates within a range (faker count default 3).
const DateBetweensOptions = z
  .object({ from: DateInput, to: DateInput, count: CountOrRange.optional() })
  .strict();

// birthdate: either just a refDate, or an age/year range (mode + min + max).
const DateBirthdateOptions = z.union([
  DateRefDateOptions,
  z
    .object({
      mode: z.enum(["age", "year"]),
      min: z.number().int(),
      max: z.number().int(),
      refDate: DateInput.optional(),
    })
    .strict(),
]);

// future / past: a number of years before/after the reference date.
const DateYearsOptions = z
  .object({ years: CountOrRange.optional(), refDate: DateInput.optional() })
  .strict();

// recent / soon: a number of days before/after the reference date.
const DateDaysOptions = z
  .object({ days: CountOrRange.optional(), refDate: DateInput.optional() })
  .strict();

// month / weekday: return a name string, optionally abbreviated/context form.
const DateNameOptions = z
  .object({
    abbreviated: z.boolean().optional(),
    context: z.boolean().optional(),
  })
  .strict();

// finance methods — https://fakerjs.dev/api/finance.html
// accountNumber / pin: a number of digits (faker also accepts a bare number).
const FinanceLengthOptions = z
  .object({ length: z.number().int().positive().optional() })
  .strict();

// fake.finance.amount(options) — a monetary amount string.
const FinanceAmountOptions = z
  .object({
    min: z.number().nonnegative().optional(),
    max: z.number().nonnegative().optional(),
    // Decimal places (faker default 2).
    dec: z.number().int().nonnegative().optional(),
    // Symbol prepended to the amount (faker default "").
    symbol: z.string().optional(),
    // Group digits, e.g. "1,000.00" (faker default false).
    autoFormat: z.boolean().optional(),
  })
  .strict();

// fake.finance.bic(options) — bank identifier code.
const FinanceBicOptions = z
  .object({ includeBranchCode: z.boolean().optional() })
  .strict();

// fake.finance.bitcoinAddress(options)
const FinanceBitcoinAddressOptions = z
  .object({
    type: z.enum(["legacy", "segwit", "bech32", "taproot"]).optional(),
    network: z.enum(["mainnet", "testnet"]).optional(),
  })
  .strict();

// fake.finance.creditCardNumber(options) — issuer name or schema (faker also accepts a bare string).
const FinanceCreditCardNumberOptions = z
  .object({ issuer: z.string().optional() })
  .strict();

// fake.finance.iban(options)
const FinanceIbanOptions = z
  .object({
    // Print in grouped, space-separated form (faker default false).
    formatted: z.boolean().optional(),
    // ISO 3166-1 alpha-2 country code to generate the IBAN for.
    countryCode: z.string().optional(),
  })
  .strict();

// git methods — https://fakerjs.dev/api/git.html
// commitDate: a commit date string relative to a reference date.
const GitCommitDateOptions = z
  .object({ refDate: DateInput.optional() })
  .strict();

// commitEntry: a full `git log` entry.
const GitCommitEntryOptions = z
  .object({
    // Include a merge-commit message line (faker default: random).
    merge: z.boolean().optional(),
    // Line ending of the entry (faker default "CRLF").
    eol: z.enum(["LF", "CRLF"]).optional(),
    refDate: DateInput.optional(),
  })
  .strict();

// commitSha: a commit hash of the given length (faker default 40).
const GitCommitShaOptions = z
  .object({ length: z.number().int().positive().optional() })
  .strict();

// image methods — https://fakerjs.dev/api/image.html
// A reusable pixel dimension.
const ImageDimension = z.number().int().positive();

// fake.image.dataUri(options) — an inline SVG data URI.
const ImageDataUriOptions = z
  .object({
    width: ImageDimension.optional(),
    height: ImageDimension.optional(),
    // Fixed background color (faker default: random).
    color: z.string().optional(),
    // Encoding of the data URI (faker default "svg-uri").
    type: z.enum(["svg-uri", "svg-base64"]).optional(),
  })
  .strict();

// fake.image.personPortrait(options)
const ImagePersonPortraitOptions = z
  .object({
    sex: z.enum(["female", "male"]).optional(),
    // Square side length in px (faker default 512).
    size: z
      .union([
        z.literal(32),
        z.literal(64),
        z.literal(128),
        z.literal(256),
        z.literal(512),
      ])
      .optional(),
  })
  .strict();

// fake.image.url(options) — just dimensions.
const ImageUrlOptions = z
  .object({
    width: ImageDimension.optional(),
    height: ImageDimension.optional(),
  })
  .strict();

// fake.image.urlPicsumPhotos(options)
const ImageUrlPicsumPhotosOptions = z
  .object({
    width: ImageDimension.optional(),
    height: ImageDimension.optional(),
    grayscale: z.boolean().optional(),
    // Blur intensity 0–10 (faker default 0).
    blur: z.number().int().min(0).max(10).optional(),
  })
  .strict();

// internet methods — https://fakerjs.dev/api/internet.html
// displayName / username: optionally seeded by a name.
const InternetNameOptions = z
  .object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
  })
  .strict();

// fake.internet.email(options)
const InternetEmailOptions = z
  .object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    // Email provider/domain (faker default: a random free-mail provider).
    provider: z.string().optional(),
    // Allow special characters in the local part (faker default false).
    allowSpecialCharacters: z.boolean().optional(),
  })
  .strict();

// fake.internet.exampleEmail(options) — provider is fixed to an example.* domain.
const InternetExampleEmailOptions = z
  .object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    allowSpecialCharacters: z.boolean().optional(),
  })
  .strict();

// fake.internet.emoji(options) — restrict to one or more categories.
const InternetEmojiOptions = z
  .object({
    types: z
      .array(
        z.enum([
          "smiley",
          "body",
          "person",
          "nature",
          "food",
          "travel",
          "activity",
          "object",
          "symbol",
          "flag",
        ]),
      )
      .optional(),
  })
  .strict();

// fake.internet.httpStatusCode(options) — restrict to one or more categories (returns a number).
const InternetHttpStatusCodeOptions = z
  .object({
    types: z
      .array(
        z.enum([
          "informational",
          "success",
          "redirection",
          "clientError",
          "serverError",
        ]),
      )
      .optional(),
  })
  .strict();

// fake.internet.ipv4(options) — a CIDR block, or a well-known network alias.
const InternetIpv4Options = z.union([
  z.object({ cidrBlock: z.string().optional() }).strict(),
  z
    .object({
      network: z
        .enum([
          "any",
          "loopback",
          "private-a",
          "private-b",
          "private-c",
          "test-net-1",
          "test-net-2",
          "test-net-3",
          "link-local",
          "multicast",
        ])
        .optional(),
    })
    .strict(),
]);

// fake.internet.jwt(options) — override header/payload (arbitrary JSON) and the ref date.
const InternetJwtOptions = z
  .object({
    header: z.record(z.string(), z.unknown()).optional(),
    payload: z.record(z.string(), z.unknown()).optional(),
    refDate: DateInput.optional(),
  })
  .strict();

// fake.internet.mac(options) — separator between octets (faker default ":").
const InternetMacOptions = z
  .object({ separator: z.string().optional() })
  .strict();

// fake.internet.password(options) — faker's RegExp `pattern` option is omitted
// as it isn't JSON-representable.
const InternetPasswordOptions = z
  .object({
    length: z.number().int().positive().optional(),
    memorable: z.boolean().optional(),
    prefix: z.string().optional(),
  })
  .strict();

// fake.internet.url(options)
const InternetUrlOptions = z
  .object({
    // Append a trailing slash (faker default: random).
    appendSlash: z.boolean().optional(),
    protocol: z.enum(["http", "https"]).optional(),
  })
  .strict();

// location methods — https://fakerjs.dev/api/location.html
// cardinalDirection / direction / ordinalDirection / state: full or abbreviated.
const LocationAbbreviatedOptions = z
  .object({ abbreviated: z.boolean().optional() })
  .strict();

// fake.location.countryCode(options) — ISO country-code variant.
const LocationCountryCodeOptions = z
  .object({ variant: z.enum(["alpha-2", "alpha-3", "numeric"]).optional() })
  .strict();

// latitude / longitude: a bounded coordinate (returns a number).
const LocationCoordinateOptions = z
  .object({
    min: z.number().optional(),
    max: z.number().optional(),
    // Decimal places (faker default 4).
    precision: z.number().int().nonnegative().optional(),
  })
  .strict();

// fake.location.nearbyGPSCoordinate(options) — returns [latitude, longitude].
const LocationNearbyGpsOptions = z
  .object({
    origin: z.tuple([z.number(), z.number()]).optional(),
    // Distance from the origin (faker default 10).
    radius: z.number().nonnegative().optional(),
    // Interpret radius as km rather than miles (faker default false).
    isMetric: z.boolean().optional(),
  })
  .strict();

// fake.location.streetAddress(options) — include a secondary address line.
const LocationStreetAddressOptions = z
  .object({ useFullAddress: z.boolean().optional() })
  .strict();

// fake.location.zipCode(options) — constrain to a state or a format pattern.
const LocationZipCodeOptions = z
  .object({
    state: z.string().optional(),
    format: z.string().optional(),
  })
  .strict();

// lorem methods — https://fakerjs.dev/api/lorem.html
// lines / paragraph / sentence / slug / words take a bare count (or { min, max }
// range) directly as their options — CountOrRange mirrors faker's NumberOrRange.

// paragraphs / sentences: a count plus the separator inserted between items.
const LoremCountSeparatorOptions = z
  .object({
    count: CountOrRange.optional(),
    separator: z.string().optional(),
  })
  .strict();

// fake.lorem.word(options) — a single word, optionally length-constrained.
const LoremWordOptions = z.union([
  z.number().int().positive(),
  z
    .object({
      length: CountOrRange.optional(),
      strategy: z
        .enum(["fail", "closest", "shortest", "longest", "any-length"])
        .optional(),
    })
    .strict(),
]);

// number methods — https://fakerjs.dev/api/number.html
// A bare number is treated by faker as the max. bigInt is intentionally excluded
// (its value can't be represented in JSON).

// binary / octal / hex / romanNumeral: a numeric value or { min, max } range.
const NumberRadixOptions = z.union([
  z.number(),
  z.object({ min: z.number().optional(), max: z.number().optional() }).strict(),
]);

// fake.number.int(options) — distributor (a function) is omitted (not JSON-representable).
const NumberIntOptions = z.union([
  z.number(),
  z
    .object({
      min: z.number().optional(),
      max: z.number().optional(),
      multipleOf: z.number().optional(),
    })
    .strict(),
]);

// fake.number.float(options) — distributor (a function) is omitted.
const NumberFloatOptions = z.union([
  z.number(),
  z
    .object({
      min: z.number().optional(),
      max: z.number().optional(),
      fractionDigits: z.number().int().nonnegative().optional(),
      multipleOf: z.number().optional(),
    })
    .strict(),
]);

// person methods — https://fakerjs.dev/api/person.html
// firstName / lastName / middleName / prefix take a bare sex (faker's SexType).
const PersonSexType = z.enum(["female", "generic", "male"]);

// fake.person.fullName(options)
const PersonFullNameOptions = z
  .object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    sex: PersonSexType.optional(),
  })
  .strict();

// fake.person.sexType(options) — dynamic-only (no flat form).
const PersonSexTypeOptions = z
  .object({ includeGeneric: z.boolean().optional() })
  .strict();

// fake.phone.number(options) — https://fakerjs.dev/api/phone.html#number
const PhoneNumberOptions = z
  .object({
    style: z.enum(["human", "national", "international", "mobile"]).optional(),
  })
  .strict();

// string methods — https://fakerjs.dev/api/string.html
const StringCasing = z.enum(["lower", "upper", "mixed"]);
// Characters to leave out, as a string or an array of single chars.
const StringExclude = z.union([z.string(), z.array(z.string())]);

// alpha / alphanumeric: a bare length, or { length, casing, exclude }.
const StringAlphaOptions = z.union([
  z.number().int().positive(),
  z
    .object({
      length: CountOrRange.optional(),
      casing: StringCasing.optional(),
      exclude: StringExclude.optional(),
    })
    .strict(),
]);

// fake.string.numeric(options) — a bare length, or { length, allowLeadingZeros, exclude }.
const StringNumericOptions = z.union([
  z.number().int().positive(),
  z
    .object({
      length: CountOrRange.optional(),
      allowLeadingZeros: z.boolean().optional(),
      exclude: StringExclude.optional(),
    })
    .strict(),
]);

// binary / octal: { length, prefix }.
const StringPrefixedOptions = z
  .object({
    length: CountOrRange.optional(),
    prefix: z.string().optional(),
  })
  .strict();

// fake.string.hexadecimal(options) — { length, casing, prefix }.
const StringHexadecimalOptions = z
  .object({
    length: CountOrRange.optional(),
    casing: StringCasing.optional(),
    prefix: z.string().optional(),
  })
  .strict();

// fake.string.fromCharacters(options) — pick from a given set (characters required).
const StringFromCharactersOptions = z
  .object({
    characters: StringExclude,
    length: CountOrRange.optional(),
  })
  .strict();

// fake.string.ulid(options) — seeded by a reference date.
const StringUlidOptions = z.object({ refDate: DateInput.optional() }).strict();

// fake.string.uuid(options) — faker only accepts version 4.
const StringUuidOptions = z.object({ version: z.literal(4) }).strict();

// word methods — https://fakerjs.dev/api/word.html
// The single-word methods share { length, strategy } (as lorem.word); a bare
// number is treated as the length.
const WordOptions = z.union([
  z.number().int().positive(),
  z
    .object({
      length: CountOrRange.optional(),
      strategy: z
        .enum(["fail", "closest", "shortest", "longest", "any-length"])
        .optional(),
    })
    .strict(),
]);

// fake.word.words(options) — a bare count, or { count }.
const WordWordsOptions = z.union([
  z.number().int().positive(),
  z.object({ count: CountOrRange.optional() }).strict(),
]);

// system methods — https://fakerjs.dev/api/system.html
// commonFileName / fileExt take a bare string (an extension / a mime type).

// fake.system.cron(options)
const SystemCronOptions = z
  .object({
    includeYear: z.boolean().optional(),
    includeNonStandard: z.boolean().optional(),
  })
  .strict();

// fake.system.fileName(options)
const SystemFileNameOptions = z
  .object({ extensionCount: CountOrRange.optional() })
  .strict();

// fake.system.networkInterface(options)
const SystemNetworkInterfaceOptions = z
  .object({
    interfaceType: z.enum(["en", "wl", "ww"]).optional(),
    interfaceSchema: z.enum(["index", "slot", "mac", "pci"]).optional(),
  })
  .strict();

export const FakerDynamicSchema = z.discriminatedUnion("fake", [
  z.object({
    fake: z.literal("fake.airline.flightNumber"),
    options: AirlineFlightNumberOptions,
  }),
  z.object({
    fake: z.literal("fake.airline.recordLocator"),
    options: AirlineRecordLocatorOptions,
  }),
  z.object({
    fake: z.literal("fake.airline.seat"),
    options: AirlineSeatOptions,
  }),
  z.object({
    fake: z.literal("fake.color.cmyk"),
    options: ColorFormatOnlyOptions,
  }),
  z.object({
    fake: z.literal("fake.color.colorByCSSColorSpace"),
    options: ColorByCSSColorSpaceOptions,
  }),
  z.object({
    fake: z.literal("fake.color.hsl"),
    options: ColorHslOptions,
  }),
  z.object({
    fake: z.literal("fake.color.hwb"),
    options: ColorFormatOnlyOptions,
  }),
  z.object({
    fake: z.literal("fake.color.lab"),
    options: ColorFormatOnlyOptions,
  }),
  z.object({
    fake: z.literal("fake.color.lch"),
    options: ColorFormatOnlyOptions,
  }),
  z.object({
    fake: z.literal("fake.color.rgb"),
    options: ColorRgbOptions,
  }),
  z.object({
    fake: z.literal("fake.commerce.price"),
    options: CommercePriceOptions,
  }),
  z.object({
    fake: z.literal("fake.commerce.isbn"),
    options: CommerceIsbnOptions,
  }),
  z.object({
    fake: z.literal("fake.commerce.upc"),
    options: CommerceUpcOptions,
  }),
  z.object({
    fake: z.literal("fake.datatype.boolean"),
    options: DatatypeBooleanOptions,
  }),
  z.object({
    fake: z.literal("fake.date.anytime"),
    options: DateRefDateOptions,
  }),
  z.object({
    fake: z.literal("fake.date.between"),
    options: DateBetweenOptions,
  }),
  z.object({
    fake: z.literal("fake.date.betweens"),
    options: DateBetweensOptions,
  }),
  z.object({
    fake: z.literal("fake.date.birthdate"),
    options: DateBirthdateOptions,
  }),
  z.object({
    fake: z.literal("fake.date.future"),
    options: DateYearsOptions,
  }),
  z.object({
    fake: z.literal("fake.date.month"),
    options: DateNameOptions,
  }),
  z.object({
    fake: z.literal("fake.date.past"),
    options: DateYearsOptions,
  }),
  z.object({
    fake: z.literal("fake.date.recent"),
    options: DateDaysOptions,
  }),
  z.object({
    fake: z.literal("fake.date.soon"),
    options: DateDaysOptions,
  }),
  z.object({
    fake: z.literal("fake.date.weekday"),
    options: DateNameOptions,
  }),
  z.object({
    fake: z.literal("fake.finance.accountNumber"),
    options: FinanceLengthOptions,
  }),
  z.object({
    fake: z.literal("fake.finance.amount"),
    options: FinanceAmountOptions,
  }),
  z.object({
    fake: z.literal("fake.finance.bic"),
    options: FinanceBicOptions,
  }),
  z.object({
    fake: z.literal("fake.finance.bitcoinAddress"),
    options: FinanceBitcoinAddressOptions,
  }),
  z.object({
    fake: z.literal("fake.finance.creditCardNumber"),
    options: FinanceCreditCardNumberOptions,
  }),
  z.object({
    fake: z.literal("fake.finance.iban"),
    options: FinanceIbanOptions,
  }),
  z.object({
    fake: z.literal("fake.finance.pin"),
    options: FinanceLengthOptions,
  }),
  z.object({
    fake: z.literal("fake.git.commitDate"),
    options: GitCommitDateOptions,
  }),
  z.object({
    fake: z.literal("fake.git.commitEntry"),
    options: GitCommitEntryOptions,
  }),
  z.object({
    fake: z.literal("fake.git.commitSha"),
    options: GitCommitShaOptions,
  }),
  z.object({
    fake: z.literal("fake.image.dataUri"),
    options: ImageDataUriOptions,
  }),
  z.object({
    fake: z.literal("fake.image.personPortrait"),
    options: ImagePersonPortraitOptions,
  }),
  z.object({
    fake: z.literal("fake.image.url"),
    options: ImageUrlOptions,
  }),
  z.object({
    fake: z.literal("fake.image.urlPicsumPhotos"),
    options: ImageUrlPicsumPhotosOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.displayName"),
    options: InternetNameOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.email"),
    options: InternetEmailOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.emoji"),
    options: InternetEmojiOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.exampleEmail"),
    options: InternetExampleEmailOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.httpStatusCode"),
    options: InternetHttpStatusCodeOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.ipv4"),
    options: InternetIpv4Options,
  }),
  z.object({
    fake: z.literal("fake.internet.jwt"),
    options: InternetJwtOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.mac"),
    options: InternetMacOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.password"),
    options: InternetPasswordOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.url"),
    options: InternetUrlOptions,
  }),
  z.object({
    fake: z.literal("fake.internet.username"),
    options: InternetNameOptions,
  }),
  z.object({
    fake: z.literal("fake.location.cardinalDirection"),
    options: LocationAbbreviatedOptions,
  }),
  z.object({
    fake: z.literal("fake.location.countryCode"),
    options: LocationCountryCodeOptions,
  }),
  z.object({
    fake: z.literal("fake.location.direction"),
    options: LocationAbbreviatedOptions,
  }),
  z.object({
    fake: z.literal("fake.location.latitude"),
    options: LocationCoordinateOptions,
  }),
  z.object({
    fake: z.literal("fake.location.longitude"),
    options: LocationCoordinateOptions,
  }),
  z.object({
    fake: z.literal("fake.location.nearbyGPSCoordinate"),
    options: LocationNearbyGpsOptions,
  }),
  z.object({
    fake: z.literal("fake.location.ordinalDirection"),
    options: LocationAbbreviatedOptions,
  }),
  z.object({
    fake: z.literal("fake.location.state"),
    options: LocationAbbreviatedOptions,
  }),
  z.object({
    fake: z.literal("fake.location.streetAddress"),
    options: LocationStreetAddressOptions,
  }),
  z.object({
    fake: z.literal("fake.location.zipCode"),
    options: LocationZipCodeOptions,
  }),
  z.object({
    fake: z.literal("fake.lorem.lines"),
    options: CountOrRange,
  }),
  z.object({
    fake: z.literal("fake.lorem.paragraph"),
    options: CountOrRange,
  }),
  z.object({
    fake: z.literal("fake.lorem.paragraphs"),
    options: LoremCountSeparatorOptions,
  }),
  z.object({
    fake: z.literal("fake.lorem.sentence"),
    options: CountOrRange,
  }),
  z.object({
    fake: z.literal("fake.lorem.sentences"),
    options: LoremCountSeparatorOptions,
  }),
  z.object({
    fake: z.literal("fake.lorem.slug"),
    options: CountOrRange,
  }),
  z.object({
    fake: z.literal("fake.lorem.word"),
    options: LoremWordOptions,
  }),
  z.object({
    fake: z.literal("fake.lorem.words"),
    options: CountOrRange,
  }),
  z.object({
    fake: z.literal("fake.number.binary"),
    options: NumberRadixOptions,
  }),
  z.object({
    fake: z.literal("fake.number.float"),
    options: NumberFloatOptions,
  }),
  z.object({
    fake: z.literal("fake.number.hex"),
    options: NumberRadixOptions,
  }),
  z.object({
    fake: z.literal("fake.number.int"),
    options: NumberIntOptions,
  }),
  z.object({
    fake: z.literal("fake.number.octal"),
    options: NumberRadixOptions,
  }),
  z.object({
    fake: z.literal("fake.number.romanNumeral"),
    options: NumberRadixOptions,
  }),
  z.object({
    fake: z.literal("fake.person.firstName"),
    options: PersonSexType,
  }),
  z.object({
    fake: z.literal("fake.person.fullName"),
    options: PersonFullNameOptions,
  }),
  z.object({
    fake: z.literal("fake.person.lastName"),
    options: PersonSexType,
  }),
  z.object({
    fake: z.literal("fake.person.middleName"),
    options: PersonSexType,
  }),
  z.object({
    fake: z.literal("fake.person.prefix"),
    options: PersonSexType,
  }),
  z.object({
    fake: z.literal("fake.person.sexType"),
    options: PersonSexTypeOptions,
  }),
  z.object({
    fake: z.literal("fake.phone.number"),
    options: PhoneNumberOptions,
  }),
  z.object({
    fake: z.literal("fake.string.alpha"),
    options: StringAlphaOptions,
  }),
  z.object({
    fake: z.literal("fake.string.alphanumeric"),
    options: StringAlphaOptions,
  }),
  z.object({
    fake: z.literal("fake.string.binary"),
    options: StringPrefixedOptions,
  }),
  z.object({
    fake: z.literal("fake.string.fromCharacters"),
    options: StringFromCharactersOptions,
  }),
  z.object({
    fake: z.literal("fake.string.hexadecimal"),
    options: StringHexadecimalOptions,
  }),
  z.object({
    fake: z.literal("fake.string.nanoid"),
    options: CountOrRange,
  }),
  z.object({
    fake: z.literal("fake.string.numeric"),
    options: StringNumericOptions,
  }),
  z.object({
    fake: z.literal("fake.string.octal"),
    options: StringPrefixedOptions,
  }),
  z.object({
    fake: z.literal("fake.string.sample"),
    options: CountOrRange,
  }),
  z.object({
    fake: z.literal("fake.string.symbol"),
    options: CountOrRange,
  }),
  z.object({
    fake: z.literal("fake.string.ulid"),
    options: StringUlidOptions,
  }),
  z.object({
    fake: z.literal("fake.string.uuid"),
    options: StringUuidOptions,
  }),
  z.object({
    fake: z.literal("fake.word.adjective"),
    options: WordOptions,
  }),
  z.object({
    fake: z.literal("fake.word.adverb"),
    options: WordOptions,
  }),
  z.object({
    fake: z.literal("fake.word.conjunction"),
    options: WordOptions,
  }),
  z.object({
    fake: z.literal("fake.word.interjection"),
    options: WordOptions,
  }),
  z.object({
    fake: z.literal("fake.word.noun"),
    options: WordOptions,
  }),
  z.object({
    fake: z.literal("fake.word.preposition"),
    options: WordOptions,
  }),
  z.object({
    fake: z.literal("fake.word.sample"),
    options: WordOptions,
  }),
  z.object({
    fake: z.literal("fake.word.verb"),
    options: WordOptions,
  }),
  z.object({
    fake: z.literal("fake.word.words"),
    options: WordWordsOptions,
  }),
  z.object({
    fake: z.literal("fake.system.commonFileName"),
    options: z.string(),
  }),
  z.object({
    fake: z.literal("fake.system.cron"),
    options: SystemCronOptions,
  }),
  z.object({
    fake: z.literal("fake.system.fileExt"),
    options: z.string(),
  }),
  z.object({
    fake: z.literal("fake.system.fileName"),
    options: SystemFileNameOptions,
  }),
  z.object({
    fake: z.literal("fake.system.networkInterface"),
    options: SystemNetworkInterfaceOptions,
  }),
]);

export type DynamicFakerType = z.infer<typeof FakerDynamicSchema>;

export type MockSchemaValueType =
  | FlatFakerType
  | DynamicFakerType
  | string
  | number
  | boolean
  | Array<MockSchemaValueType>
  | { [key: string]: MockSchemaValueType };

export const MockSchemaValue: z.ZodType<MockSchemaValueType> = z.lazy(() =>
  z.union([
    // Dynamic `{ fake, options }` must precede z.record: a dynamic object also
    // validates as a plain record, and z.union returns the first match.
    FakerDynamicSchema,
    FakerFlatSchema,
    z.string(),
    z.number(),
    z.boolean(),
    z.array(MockSchemaValue),
    z.record(z.string(), MockSchemaValue),
  ]),
);

export const MockSchema = MockSchemaValue;

export type MockSchemaType = z.infer<typeof MockSchema>;
