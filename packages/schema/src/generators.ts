import { faker } from "@faker-js/faker";
import type { DynamicFakerType } from "./faker_dynamic.js";
import type { FlatFakerType } from "./faker_flat.js";

export type Airline = ReturnType<typeof faker.airline.airline>;
export type Airplane = ReturnType<typeof faker.airline.airplane>;
export type Airport = ReturnType<typeof faker.airline.airport>;
export type Language = ReturnType<typeof faker.location.language>;
export type ChemicalElement = ReturnType<typeof faker.science.chemicalElement>;
export type Unit = ReturnType<typeof faker.science.unit>;

// Every value a faker generator can produce; shared by the flat and dynamic maps.
export type FakerGeneratedValue =
  | string
  | string[]
  | Airline
  | Airplane
  | Airport
  | number[]
  | boolean
  | number
  | Language
  | ChemicalElement
  | Unit;

export const fakerGeneratorsFlat: Record<
  FlatFakerType,
  () => FakerGeneratedValue
> = {
  // string (uuid kept first: it is the client's default faker type; fromCharacters omitted: requires a characters argument)
  "fake.string.uuid": () => faker.string.uuid(),
  "fake.string.alpha": () =>
    faker.string.alpha({ length: { min: 6, max: 12 } }),
  "fake.string.alphanumeric": () =>
    faker.string.alphanumeric({ length: { min: 6, max: 12 } }),
  "fake.string.binary": () => faker.string.binary({ length: 8 }),
  "fake.string.hexadecimal": () => faker.string.hexadecimal({ length: 8 }),
  "fake.string.nanoid": () => faker.string.nanoid(),
  "fake.string.numeric": () => faker.string.numeric({ length: 6 }),
  "fake.string.octal": () => faker.string.octal({ length: 8 }),
  "fake.string.sample": () => faker.string.sample(),
  "fake.string.symbol": () => faker.string.symbol(6),
  "fake.string.ulid": () => faker.string.ulid(),
  // airline
  "fake.airline.aircraftType": () => faker.airline.aircraftType(),
  "fake.airline": () => faker.airline.airline(),
  "fake.airline.airplane": () => faker.airline.airplane(),
  "fake.airline.airport": () => faker.airline.airport(),
  "fake.airline.flightNumber": () =>
    faker.airline.flightNumber({ length: { min: 3, max: 4 } }),
  "fake.airline.recordLocator": () => faker.airline.recordLocator(),
  "fake.airline.seat": () => faker.airline.seat(),
  // animal
  "fake.animal.bear": () => faker.animal.bear(),
  "fake.animal.bird": () => faker.animal.bird(),
  "fake.animal.cat": () => faker.animal.cat(),
  "fake.animal.cetacean": () => faker.animal.cetacean(),
  "fake.animal.cow": () => faker.animal.cow(),
  "fake.animal.crocodilia": () => faker.animal.crocodilia(),
  "fake.animal.dog": () => faker.animal.dog(),
  "fake.animal.fish": () => faker.animal.fish(),
  "fake.animal.horse": () => faker.animal.horse(),
  "fake.animal.insect": () => faker.animal.insect(),
  "fake.animal.lion": () => faker.animal.lion(),
  "fake.animal.petName": () => faker.animal.petName(),
  "fake.animal.rabbit": () => faker.animal.rabbit(),
  "fake.animal.rodent": () => faker.animal.rodent(),
  "fake.animal.snake": () => faker.animal.snake(),
  "fake.animal.type": () => faker.animal.type(),
  // book
  "fake.book.author": () => faker.book.author(),
  "fake.book.format": () => faker.book.format(),
  "fake.book.genre": () => faker.book.genre(),
  "fake.book.publisher": () => faker.book.publisher(),
  "fake.book.series": () => faker.book.series(),
  "fake.book.title": () => faker.book.title(),
  // color
  "fake.color.cmyk": () => faker.color.cmyk(),
  "fake.color.colorByCSSColorSpace": () => faker.color.colorByCSSColorSpace(),
  "fake.color.cssSupportedFunction": () => faker.color.cssSupportedFunction(),
  "fake.color.cssSupportedSpace": () => faker.color.cssSupportedSpace(),
  "fake.color.hsl": () => faker.color.hsl(),
  "fake.color.human": () => faker.color.human(),
  "fake.color.hwb": () => faker.color.hwb(),
  "fake.color.lab": () => faker.color.lab(),
  "fake.color.lch": () => faker.color.lch(),
  "fake.color.rgb": () => faker.color.rgb(),
  "fake.color.space": () => faker.color.space(),
  // commerce
  "fake.commerce.department": () => faker.commerce.department(),
  "fake.commerce.isbn": () => faker.commerce.isbn(),
  "fake.commerce.price": () => faker.commerce.price(),
  "fake.commerce.product": () => faker.commerce.product(),
  "fake.commerce.productAdjective": () => faker.commerce.productAdjective(),
  "fake.commerce.productDescription": () => faker.commerce.productDescription(),
  "fake.commerce.productMaterial": () => faker.commerce.productMaterial(),
  "fake.commerce.productName": () => faker.commerce.productName(),
  "fake.commerce.upc": () => faker.commerce.upc(),
  // company
  "fake.company.buzzAdjective": () => faker.company.buzzAdjective(),
  "fake.company.buzzNoun": () => faker.company.buzzNoun(),
  "fake.company.buzzPhrase": () => faker.company.buzzPhrase(),
  "fake.company.buzzVerb": () => faker.company.buzzVerb(),
  "fake.company.catchPhrase": () => faker.company.catchPhrase(),
  "fake.company.catchPhraseAdjective": () =>
    faker.company.catchPhraseAdjective(),
  "fake.company.catchPhraseDescriptor": () =>
    faker.company.catchPhraseDescriptor(),
  "fake.company.catchPhraseNoun": () => faker.company.catchPhraseNoun(),
  "fake.company.name": () => faker.company.name(),
  // database
  "fake.database.collation": () => faker.database.collation(),
  "fake.database.column": () => faker.database.column(),
  "fake.database.engine": () => faker.database.engine(),
  "fake.database.mongodbObjectId": () => faker.database.mongodbObjectId(),
  "fake.database.type": () => faker.database.type(),
  // datatype
  "fake.datatype.boolean": () => faker.datatype.boolean(),
  // date (between/betweens omitted as selectable types: they require from/to arguments; today presets them to the current day)
  "fake.date.anytime": () => faker.date.anytime().toISOString(),
  "fake.date.birthdate": () => faker.date.birthdate().toISOString(),
  "fake.date.future": () => faker.date.future().toISOString(),
  "fake.date.month": () => faker.date.month(),
  "fake.date.past": () => faker.date.past().toISOString(),
  "fake.date.recent": () => faker.date.recent().toISOString(),
  "fake.date.soon": () => faker.date.soon().toISOString(),
  "fake.date.timeZone": () => faker.date.timeZone(),
  "fake.date.today": () => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    return faker.date.between({ from: start, to: end }).toISOString();
  },
  "fake.date.weekday": () => faker.date.weekday(),
  // finance (currency omitted: returns an object, composable from the string-returning currency* methods)
  "fake.finance.accountName": () => faker.finance.accountName(),
  "fake.finance.accountNumber": () => faker.finance.accountNumber(),
  "fake.finance.amount": () => faker.finance.amount(),
  "fake.finance.bic": () => faker.finance.bic(),
  "fake.finance.bitcoinAddress": () => faker.finance.bitcoinAddress(),
  "fake.finance.creditCardCVV": () => faker.finance.creditCardCVV(),
  "fake.finance.creditCardIssuer": () => faker.finance.creditCardIssuer(),
  "fake.finance.creditCardNumber": () => faker.finance.creditCardNumber(),
  "fake.finance.currencyCode": () => faker.finance.currencyCode(),
  "fake.finance.currencyName": () => faker.finance.currencyName(),
  "fake.finance.currencyNumericCode": () => faker.finance.currencyNumericCode(),
  "fake.finance.currencySymbol": () => faker.finance.currencySymbol(),
  "fake.finance.ethereumAddress": () => faker.finance.ethereumAddress(),
  "fake.finance.iban": () => faker.finance.iban(),
  "fake.finance.litecoinAddress": () => faker.finance.litecoinAddress(),
  "fake.finance.pin": () => faker.finance.pin(),
  "fake.finance.routingNumber": () => faker.finance.routingNumber(),
  "fake.finance.transactionDescription": () =>
    faker.finance.transactionDescription(),
  "fake.finance.transactionType": () => faker.finance.transactionType(),
  // food
  "fake.food.adjective": () => faker.food.adjective(),
  "fake.food.description": () => faker.food.description(),
  "fake.food.dish": () => faker.food.dish(),
  "fake.food.ethnicCategory": () => faker.food.ethnicCategory(),
  "fake.food.fruit": () => faker.food.fruit(),
  "fake.food.ingredient": () => faker.food.ingredient(),
  "fake.food.meat": () => faker.food.meat(),
  "fake.food.spice": () => faker.food.spice(),
  "fake.food.vegetable": () => faker.food.vegetable(),
  // git
  "fake.git.branch": () => faker.git.branch(),
  "fake.git.commitDate": () => faker.git.commitDate(),
  "fake.git.commitEntry": () => faker.git.commitEntry(),
  "fake.git.commitMessage": () => faker.git.commitMessage(),
  "fake.git.commitSha": () => faker.git.commitSha(),
  // hacker
  "fake.hacker.abbreviation": () => faker.hacker.abbreviation(),
  "fake.hacker.adjective": () => faker.hacker.adjective(),
  "fake.hacker.ingverb": () => faker.hacker.ingverb(),
  "fake.hacker.noun": () => faker.hacker.noun(),
  "fake.hacker.phrase": () => faker.hacker.phrase(),
  "fake.hacker.verb": () => faker.hacker.verb(),
  // image (urlLoremFlickr omitted: deprecated, LoremFlickr links are broken)
  "fake.image.avatar": () => faker.image.avatar(),
  "fake.image.avatarGitHub": () => faker.image.avatarGitHub(),
  "fake.image.dataUri": () => faker.image.dataUri(),
  "fake.image.personPortrait": () => faker.image.personPortrait(),
  "fake.image.url": () => faker.image.url(),
  "fake.image.urlPicsumPhotos": () => faker.image.urlPicsumPhotos(),
  // internet
  "fake.internet.displayName": () => faker.internet.displayName(),
  "fake.internet.domainName": () => faker.internet.domainName(),
  "fake.internet.domainSuffix": () => faker.internet.domainSuffix(),
  "fake.internet.domainWord": () => faker.internet.domainWord(),
  "fake.internet.email": () => faker.internet.email(),
  "fake.internet.emoji": () => faker.internet.emoji(),
  "fake.internet.exampleEmail": () => faker.internet.exampleEmail(),
  "fake.internet.httpMethod": () => faker.internet.httpMethod(),
  "fake.internet.httpStatusCode": () => faker.internet.httpStatusCode(),
  "fake.internet.ip": () => faker.internet.ip(),
  "fake.internet.ipv4": () => faker.internet.ipv4(),
  "fake.internet.ipv6": () => faker.internet.ipv6(),
  "fake.internet.jwt": () => faker.internet.jwt(),
  "fake.internet.jwtAlgorithm": () => faker.internet.jwtAlgorithm(),
  "fake.internet.mac": () => faker.internet.mac(),
  "fake.internet.password": () => faker.internet.password(),
  "fake.internet.port": () => faker.internet.port(),
  "fake.internet.protocol": () => faker.internet.protocol(),
  "fake.internet.url": () => faker.internet.url(),
  "fake.internet.userAgent": () => faker.internet.userAgent(),
  "fake.internet.username": () => faker.internet.username(),
  // location
  "fake.location.buildingNumber": () => faker.location.buildingNumber(),
  "fake.location.cardinalDirection": () => faker.location.cardinalDirection(),
  "fake.location.city": () => faker.location.city(),
  "fake.location.continent": () => faker.location.continent(),
  "fake.location.country": () => faker.location.country(),
  "fake.location.countryCode": () => faker.location.countryCode(),
  "fake.location.county": () => faker.location.county(),
  "fake.location.direction": () => faker.location.direction(),
  "fake.location.language": () => faker.location.language(),
  "fake.location.latitude": () => faker.location.latitude(),
  "fake.location.longitude": () => faker.location.longitude(),
  "fake.location.nearbyGPSCoordinate": () =>
    faker.location.nearbyGPSCoordinate(),
  "fake.location.ordinalDirection": () => faker.location.ordinalDirection(),
  "fake.location.postalAddress": () => faker.location.postalAddress(),
  "fake.location.secondaryAddress": () => faker.location.secondaryAddress(),
  "fake.location.state": () => faker.location.state(),
  "fake.location.street": () => faker.location.street(),
  "fake.location.streetAddress": () => faker.location.streetAddress(),
  "fake.location.timeZone": () => faker.location.timeZone(),
  "fake.location.zipCode": () => faker.location.zipCode(),
  // lorem
  "fake.lorem.lines": () => faker.lorem.lines(),
  "fake.lorem.paragraph": () => faker.lorem.paragraph(),
  "fake.lorem.paragraphs": () =>
    faker.lorem.paragraphs({ min: 2, max: 4 }, "\n\n"),
  "fake.lorem.sentence": () => faker.lorem.sentence(),
  "fake.lorem.sentences": () => faker.lorem.sentences(),
  "fake.lorem.slug": () => faker.lorem.slug(),
  "fake.lorem.text": () => faker.lorem.text(),
  "fake.lorem.word": () => faker.lorem.word(),
  "fake.lorem.words": () => faker.lorem.words({ min: 3, max: 8 }),
  // music
  "fake.music.album": () => faker.music.album(),
  "fake.music.artist": () => faker.music.artist(),
  "fake.music.genre": () => faker.music.genre(),
  "fake.music.songName": () => faker.music.songName(),
  // number (bigInt omitted: returns a bigint that JSON.stringify cannot serialize)
  "fake.number.int": () => faker.number.int({ min: 1, max: 10000 }),
  "fake.number.float": () =>
    faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
  "fake.number.binary": () => `0b${faker.number.binary({ min: 0, max: 255 })}`,
  "fake.number.hex": () => `0x${faker.number.hex({ min: 0, max: 65535 })}`,
  "fake.number.octal": () => `0o${faker.number.octal({ min: 0, max: 511 })}`,
  "fake.number.romanNumeral": () => faker.number.romanNumeral(),
  // person (sexType omitted: documented as a parameter helper, not display data)
  "fake.person.bio": () => faker.person.bio(),
  "fake.person.firstName": () => faker.person.firstName(),
  "fake.person.fullName": () => faker.person.fullName(),
  "fake.person.gender": () => faker.person.gender(),
  "fake.person.jobArea": () => faker.person.jobArea(),
  "fake.person.jobDescriptor": () => faker.person.jobDescriptor(),
  "fake.person.jobTitle": () => faker.person.jobTitle(),
  "fake.person.jobType": () => faker.person.jobType(),
  "fake.person.lastName": () => faker.person.lastName(),
  "fake.person.middleName": () => faker.person.middleName(),
  "fake.person.prefix": () => faker.person.prefix(),
  "fake.person.sex": () => faker.person.sex(),
  "fake.person.suffix": () => faker.person.suffix(),
  "fake.person.zodiacSign": () => faker.person.zodiacSign(),
  // phone
  "fake.phone.imei": () => faker.phone.imei(),
  "fake.phone.number": () => faker.phone.number(),
  // science
  "fake.science.chemicalElement": () => faker.science.chemicalElement(),
  "fake.science.unit": () => faker.science.unit(),
  // system
  "fake.system.commonFileExt": () => faker.system.commonFileExt(),
  "fake.system.commonFileName": () => faker.system.commonFileName(),
  "fake.system.commonFileType": () => faker.system.commonFileType(),
  "fake.system.cron": () => faker.system.cron(),
  "fake.system.directoryPath": () => faker.system.directoryPath(),
  "fake.system.fileExt": () => faker.system.fileExt(),
  "fake.system.fileName": () => faker.system.fileName(),
  "fake.system.filePath": () => faker.system.filePath(),
  "fake.system.fileType": () => faker.system.fileType(),
  "fake.system.mimeType": () => faker.system.mimeType(),
  "fake.system.networkInterface": () => faker.system.networkInterface(),
  "fake.system.semver": () => faker.system.semver(),
  // vehicle
  "fake.vehicle.bicycle": () => faker.vehicle.bicycle(),
  "fake.vehicle.color": () => faker.vehicle.color(),
  "fake.vehicle.fuel": () => faker.vehicle.fuel(),
  "fake.vehicle.manufacturer": () => faker.vehicle.manufacturer(),
  "fake.vehicle.model": () => faker.vehicle.model(),
  "fake.vehicle.type": () => faker.vehicle.type(),
  "fake.vehicle.vehicle": () => faker.vehicle.vehicle(),
  "fake.vehicle.vin": () => faker.vehicle.vin(),
  "fake.vehicle.vrm": () => faker.vehicle.vrm(),
  // word
  "fake.word.adjective": () => faker.word.adjective(),
  "fake.word.adverb": () => faker.word.adverb(),
  "fake.word.conjunction": () => faker.word.conjunction(),
  "fake.word.interjection": () => faker.word.interjection(),
  "fake.word.noun": () => faker.word.noun(),
  "fake.word.preposition": () => faker.word.preposition(),
  "fake.word.sample": () => faker.word.sample(),
  "fake.word.verb": () => faker.word.verb(),
  "fake.word.words": () => faker.word.words({ count: { min: 2, max: 5 } }),
};

// Dynamic faker generators: the subset of types that accept per-call options.
// Keyed by the discriminated `$fake` literal; each generator receives that
// type's validated options (see FakerDynamicSchema in mock_schema). To add a
// type, add its entry to FakerDynamicSchema, then a matching entry here.
export const fakerGeneratorsDynamic: {
  [Fake in DynamicFakerType["$fake"]]: (
    options: Extract<DynamicFakerType, { $fake: Fake }>["options"],
  ) => FakerGeneratedValue;
} = {
  // Casts bridge exactOptionalPropertyTypes: zod's `.optional()` yields
  // `T | undefined`, which faker's optional params reject; harmless at
  // runtime (faker treats an undefined option as absent).
  "fake.airline.flightNumber": (options) =>
    faker.airline.flightNumber(
      options as Parameters<typeof faker.airline.flightNumber>[0],
    ),
  "fake.airline.recordLocator": (options) =>
    faker.airline.recordLocator(
      options as Parameters<typeof faker.airline.recordLocator>[0],
    ),
  "fake.airline.seat": (options) =>
    faker.airline.seat(options as Parameters<typeof faker.airline.seat>[0]),
  "fake.color.cmyk": (options) =>
    faker.color.cmyk(options as Parameters<typeof faker.color.cmyk>[0]),
  "fake.color.colorByCSSColorSpace": (options) =>
    faker.color.colorByCSSColorSpace(
      options as Parameters<typeof faker.color.colorByCSSColorSpace>[0],
    ),
  "fake.color.hsl": (options) =>
    faker.color.hsl(options as Parameters<typeof faker.color.hsl>[0]),
  "fake.color.hwb": (options) =>
    faker.color.hwb(options as Parameters<typeof faker.color.hwb>[0]),
  "fake.color.lab": (options) =>
    faker.color.lab(options as Parameters<typeof faker.color.lab>[0]),
  "fake.color.lch": (options) =>
    faker.color.lch(options as Parameters<typeof faker.color.lch>[0]),
  "fake.color.rgb": (options) =>
    faker.color.rgb(options as Parameters<typeof faker.color.rgb>[0]),
  "fake.commerce.price": (options) =>
    faker.commerce.price(options as Parameters<typeof faker.commerce.price>[0]),
  "fake.commerce.isbn": (options) =>
    faker.commerce.isbn(options as Parameters<typeof faker.commerce.isbn>[0]),
  "fake.commerce.upc": (options) =>
    faker.commerce.upc(options as Parameters<typeof faker.commerce.upc>[0]),
  "fake.datatype.boolean": (options) =>
    faker.datatype.boolean(
      options as Parameters<typeof faker.datatype.boolean>[0],
    ),
  // date generators return ISO strings (Date.toISOString), matching the flat
  // date types; month/weekday return a name string; betweens returns an array.
  "fake.date.anytime": (options) =>
    faker.date
      .anytime(options as Parameters<typeof faker.date.anytime>[0])
      .toISOString(),
  "fake.date.between": (options) =>
    faker.date
      .between(options as Parameters<typeof faker.date.between>[0])
      .toISOString(),
  "fake.date.betweens": (options) =>
    faker.date
      .betweens(options as Parameters<typeof faker.date.betweens>[0])
      .map((date) => date.toISOString()),
  "fake.date.birthdate": (options) =>
    faker.date
      .birthdate(options as Parameters<typeof faker.date.birthdate>[0])
      .toISOString(),
  "fake.date.future": (options) =>
    faker.date
      .future(options as Parameters<typeof faker.date.future>[0])
      .toISOString(),
  "fake.date.month": (options) =>
    faker.date.month(options as Parameters<typeof faker.date.month>[0]),
  "fake.date.past": (options) =>
    faker.date
      .past(options as Parameters<typeof faker.date.past>[0])
      .toISOString(),
  "fake.date.recent": (options) =>
    faker.date
      .recent(options as Parameters<typeof faker.date.recent>[0])
      .toISOString(),
  "fake.date.soon": (options) =>
    faker.date
      .soon(options as Parameters<typeof faker.date.soon>[0])
      .toISOString(),
  "fake.date.weekday": (options) =>
    faker.date.weekday(options as Parameters<typeof faker.date.weekday>[0]),
  "fake.finance.accountNumber": (options) =>
    faker.finance.accountNumber(
      options as Parameters<typeof faker.finance.accountNumber>[0],
    ),
  "fake.finance.amount": (options) =>
    faker.finance.amount(options as Parameters<typeof faker.finance.amount>[0]),
  "fake.finance.bic": (options) =>
    faker.finance.bic(options as Parameters<typeof faker.finance.bic>[0]),
  "fake.finance.bitcoinAddress": (options) =>
    faker.finance.bitcoinAddress(
      options as Parameters<typeof faker.finance.bitcoinAddress>[0],
    ),
  "fake.finance.creditCardNumber": (options) =>
    faker.finance.creditCardNumber(
      options as Parameters<typeof faker.finance.creditCardNumber>[0],
    ),
  "fake.finance.iban": (options) =>
    faker.finance.iban(options as Parameters<typeof faker.finance.iban>[0]),
  "fake.finance.pin": (options) =>
    faker.finance.pin(options as Parameters<typeof faker.finance.pin>[0]),
  "fake.git.commitDate": (options) =>
    faker.git.commitDate(options as Parameters<typeof faker.git.commitDate>[0]),
  "fake.git.commitEntry": (options) =>
    faker.git.commitEntry(
      options as Parameters<typeof faker.git.commitEntry>[0],
    ),
  "fake.git.commitSha": (options) =>
    faker.git.commitSha(options as Parameters<typeof faker.git.commitSha>[0]),
  "fake.image.dataUri": (options) =>
    faker.image.dataUri(options as Parameters<typeof faker.image.dataUri>[0]),
  "fake.image.personPortrait": (options) =>
    faker.image.personPortrait(
      options as Parameters<typeof faker.image.personPortrait>[0],
    ),
  "fake.image.url": (options) =>
    faker.image.url(options as Parameters<typeof faker.image.url>[0]),
  "fake.image.urlPicsumPhotos": (options) =>
    faker.image.urlPicsumPhotos(
      options as Parameters<typeof faker.image.urlPicsumPhotos>[0],
    ),
  "fake.internet.displayName": (options) =>
    faker.internet.displayName(
      options as Parameters<typeof faker.internet.displayName>[0],
    ),
  "fake.internet.email": (options) =>
    faker.internet.email(options as Parameters<typeof faker.internet.email>[0]),
  "fake.internet.emoji": (options) =>
    faker.internet.emoji(options as Parameters<typeof faker.internet.emoji>[0]),
  "fake.internet.exampleEmail": (options) =>
    faker.internet.exampleEmail(
      options as Parameters<typeof faker.internet.exampleEmail>[0],
    ),
  "fake.internet.httpStatusCode": (options) =>
    faker.internet.httpStatusCode(
      options as Parameters<typeof faker.internet.httpStatusCode>[0],
    ),
  "fake.internet.ipv4": (options) =>
    faker.internet.ipv4(options as Parameters<typeof faker.internet.ipv4>[0]),
  "fake.internet.jwt": (options) =>
    faker.internet.jwt(options as Parameters<typeof faker.internet.jwt>[0]),
  "fake.internet.mac": (options) =>
    faker.internet.mac(options as Parameters<typeof faker.internet.mac>[0]),
  "fake.internet.password": (options) =>
    faker.internet.password(
      options as Parameters<typeof faker.internet.password>[0],
    ),
  "fake.internet.url": (options) =>
    faker.internet.url(options as Parameters<typeof faker.internet.url>[0]),
  "fake.internet.username": (options) =>
    faker.internet.username(
      options as Parameters<typeof faker.internet.username>[0],
    ),
  "fake.location.cardinalDirection": (options) =>
    faker.location.cardinalDirection(
      options as Parameters<typeof faker.location.cardinalDirection>[0],
    ),
  "fake.location.countryCode": (options) =>
    faker.location.countryCode(
      options as Parameters<typeof faker.location.countryCode>[0],
    ),
  "fake.location.direction": (options) =>
    faker.location.direction(
      options as Parameters<typeof faker.location.direction>[0],
    ),
  "fake.location.latitude": (options) =>
    faker.location.latitude(
      options as Parameters<typeof faker.location.latitude>[0],
    ),
  "fake.location.longitude": (options) =>
    faker.location.longitude(
      options as Parameters<typeof faker.location.longitude>[0],
    ),
  "fake.location.nearbyGPSCoordinate": (options) =>
    faker.location.nearbyGPSCoordinate(
      options as Parameters<typeof faker.location.nearbyGPSCoordinate>[0],
    ),
  "fake.location.ordinalDirection": (options) =>
    faker.location.ordinalDirection(
      options as Parameters<typeof faker.location.ordinalDirection>[0],
    ),
  "fake.location.state": (options) =>
    faker.location.state(options as Parameters<typeof faker.location.state>[0]),
  "fake.location.streetAddress": (options) =>
    faker.location.streetAddress(
      options as Parameters<typeof faker.location.streetAddress>[0],
    ),
  "fake.location.zipCode": (options) =>
    faker.location.zipCode(
      options as Parameters<typeof faker.location.zipCode>[0],
    ),
  "fake.lorem.lines": (options) =>
    faker.lorem.lines(options as Parameters<typeof faker.lorem.lines>[0]),
  "fake.lorem.paragraph": (options) =>
    faker.lorem.paragraph(
      options as Parameters<typeof faker.lorem.paragraph>[0],
    ),
  "fake.lorem.paragraphs": (options) =>
    faker.lorem.paragraphs(
      options.count as Parameters<typeof faker.lorem.paragraphs>[0],
      options.separator,
    ),
  "fake.lorem.sentence": (options) =>
    faker.lorem.sentence(options as Parameters<typeof faker.lorem.sentence>[0]),
  "fake.lorem.sentences": (options) =>
    faker.lorem.sentences(
      options.count as Parameters<typeof faker.lorem.sentences>[0],
      options.separator,
    ),
  "fake.lorem.slug": (options) =>
    faker.lorem.slug(options as Parameters<typeof faker.lorem.slug>[0]),
  "fake.lorem.word": (options) =>
    faker.lorem.word(options as Parameters<typeof faker.lorem.word>[0]),
  "fake.lorem.words": (options) =>
    faker.lorem.words(options as Parameters<typeof faker.lorem.words>[0]),
  "fake.number.binary": (options) =>
    faker.number.binary(options as Parameters<typeof faker.number.binary>[0]),
  "fake.number.float": (options) =>
    faker.number.float(options as Parameters<typeof faker.number.float>[0]),
  "fake.number.hex": (options) =>
    faker.number.hex(options as Parameters<typeof faker.number.hex>[0]),
  "fake.number.int": (options) =>
    faker.number.int(options as Parameters<typeof faker.number.int>[0]),
  "fake.number.octal": (options) =>
    faker.number.octal(options as Parameters<typeof faker.number.octal>[0]),
  "fake.number.romanNumeral": (options) =>
    faker.number.romanNumeral(
      options as Parameters<typeof faker.number.romanNumeral>[0],
    ),
  "fake.person.firstName": (options) =>
    faker.person.firstName(
      options as Parameters<typeof faker.person.firstName>[0],
    ),
  "fake.person.fullName": (options) =>
    faker.person.fullName(
      options as Parameters<typeof faker.person.fullName>[0],
    ),
  "fake.person.lastName": (options) =>
    faker.person.lastName(
      options as Parameters<typeof faker.person.lastName>[0],
    ),
  "fake.person.middleName": (options) =>
    faker.person.middleName(
      options as Parameters<typeof faker.person.middleName>[0],
    ),
  "fake.person.prefix": (options) =>
    faker.person.prefix(options as Parameters<typeof faker.person.prefix>[0]),
  "fake.person.sexType": (options) =>
    faker.person.sexType(options as Parameters<typeof faker.person.sexType>[0]),
  "fake.phone.number": (options) =>
    faker.phone.number(options as Parameters<typeof faker.phone.number>[0]),
  "fake.string.alpha": (options) =>
    faker.string.alpha(options as Parameters<typeof faker.string.alpha>[0]),
  "fake.string.alphanumeric": (options) =>
    faker.string.alphanumeric(
      options as Parameters<typeof faker.string.alphanumeric>[0],
    ),
  "fake.string.binary": (options) =>
    faker.string.binary(options as Parameters<typeof faker.string.binary>[0]),
  "fake.string.fromCharacters": (options) =>
    faker.string.fromCharacters(
      options.characters,
      options.length as Parameters<typeof faker.string.fromCharacters>[1],
    ),
  "fake.string.hexadecimal": (options) =>
    faker.string.hexadecimal(
      options as Parameters<typeof faker.string.hexadecimal>[0],
    ),
  "fake.string.nanoid": (options) =>
    faker.string.nanoid(options as Parameters<typeof faker.string.nanoid>[0]),
  "fake.string.numeric": (options) =>
    faker.string.numeric(options as Parameters<typeof faker.string.numeric>[0]),
  "fake.string.octal": (options) =>
    faker.string.octal(options as Parameters<typeof faker.string.octal>[0]),
  "fake.string.sample": (options) =>
    faker.string.sample(options as Parameters<typeof faker.string.sample>[0]),
  "fake.string.symbol": (options) =>
    faker.string.symbol(options as Parameters<typeof faker.string.symbol>[0]),
  "fake.string.ulid": (options) =>
    faker.string.ulid(options as Parameters<typeof faker.string.ulid>[0]),
  "fake.string.uuid": (options) =>
    faker.string.uuid(options as Parameters<typeof faker.string.uuid>[0]),
  "fake.word.adjective": (options) =>
    faker.word.adjective(options as Parameters<typeof faker.word.adjective>[0]),
  "fake.word.adverb": (options) =>
    faker.word.adverb(options as Parameters<typeof faker.word.adverb>[0]),
  "fake.word.conjunction": (options) =>
    faker.word.conjunction(
      options as Parameters<typeof faker.word.conjunction>[0],
    ),
  "fake.word.interjection": (options) =>
    faker.word.interjection(
      options as Parameters<typeof faker.word.interjection>[0],
    ),
  "fake.word.noun": (options) =>
    faker.word.noun(options as Parameters<typeof faker.word.noun>[0]),
  "fake.word.preposition": (options) =>
    faker.word.preposition(
      options as Parameters<typeof faker.word.preposition>[0],
    ),
  "fake.word.sample": (options) =>
    faker.word.sample(options as Parameters<typeof faker.word.sample>[0]),
  "fake.word.verb": (options) =>
    faker.word.verb(options as Parameters<typeof faker.word.verb>[0]),
  "fake.word.words": (options) =>
    faker.word.words(options as Parameters<typeof faker.word.words>[0]),
  "fake.system.commonFileName": (options) =>
    faker.system.commonFileName(
      options as Parameters<typeof faker.system.commonFileName>[0],
    ),
  "fake.system.cron": (options) =>
    faker.system.cron(options as Parameters<typeof faker.system.cron>[0]),
  "fake.system.fileExt": (options) =>
    faker.system.fileExt(options as Parameters<typeof faker.system.fileExt>[0]),
  "fake.system.fileName": (options) =>
    faker.system.fileName(
      options as Parameters<typeof faker.system.fileName>[0],
    ),
  "fake.system.networkInterface": (options) =>
    faker.system.networkInterface(
      options as Parameters<typeof faker.system.networkInterface>[0],
    ),
};
