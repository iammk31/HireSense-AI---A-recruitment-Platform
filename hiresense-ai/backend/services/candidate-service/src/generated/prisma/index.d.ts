
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Candidate
 * 
 */
export type Candidate = $Result.DefaultSelection<Prisma.$CandidatePayload>
/**
 * Model CandidatePortalProfile
 * 
 */
export type CandidatePortalProfile = $Result.DefaultSelection<Prisma.$CandidatePortalProfilePayload>
/**
 * Model Resume
 * 
 */
export type Resume = $Result.DefaultSelection<Prisma.$ResumePayload>
/**
 * Model Application
 * 
 */
export type Application = $Result.DefaultSelection<Prisma.$ApplicationPayload>
/**
 * Model ApplicationStatusHistory
 * 
 */
export type ApplicationStatusHistory = $Result.DefaultSelection<Prisma.$ApplicationStatusHistoryPayload>
/**
 * Model CandidateActivity
 * 
 */
export type CandidateActivity = $Result.DefaultSelection<Prisma.$CandidateActivityPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const CandidateSource: {
  UPLOAD: 'UPLOAD',
  REFERRAL: 'REFERRAL',
  PORTAL: 'PORTAL'
};

export type CandidateSource = (typeof CandidateSource)[keyof typeof CandidateSource]


export const StorageProvider: {
  LOCAL: 'LOCAL',
  S3: 'S3',
  CLOUDINARY: 'CLOUDINARY'
};

export type StorageProvider = (typeof StorageProvider)[keyof typeof StorageProvider]


export const ParsingStatus: {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type ParsingStatus = (typeof ParsingStatus)[keyof typeof ParsingStatus]


export const ApplicationStatus: {
  APPLIED: 'APPLIED',
  SCREENING: 'SCREENING',
  SHORTLISTED: 'SHORTLISTED',
  INTERVIEWING: 'INTERVIEWING',
  OFFER: 'OFFER',
  REJECTED: 'REJECTED',
  HIRED: 'HIRED'
};

export type ApplicationStatus = (typeof ApplicationStatus)[keyof typeof ApplicationStatus]

}

export type CandidateSource = $Enums.CandidateSource

export const CandidateSource: typeof $Enums.CandidateSource

export type StorageProvider = $Enums.StorageProvider

export const StorageProvider: typeof $Enums.StorageProvider

export type ParsingStatus = $Enums.ParsingStatus

export const ParsingStatus: typeof $Enums.ParsingStatus

export type ApplicationStatus = $Enums.ApplicationStatus

export const ApplicationStatus: typeof $Enums.ApplicationStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Candidates
 * const candidates = await prisma.candidate.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Candidates
   * const candidates = await prisma.candidate.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.candidate`: Exposes CRUD operations for the **Candidate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Candidates
    * const candidates = await prisma.candidate.findMany()
    * ```
    */
  get candidate(): Prisma.CandidateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.candidatePortalProfile`: Exposes CRUD operations for the **CandidatePortalProfile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CandidatePortalProfiles
    * const candidatePortalProfiles = await prisma.candidatePortalProfile.findMany()
    * ```
    */
  get candidatePortalProfile(): Prisma.CandidatePortalProfileDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.resume`: Exposes CRUD operations for the **Resume** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Resumes
    * const resumes = await prisma.resume.findMany()
    * ```
    */
  get resume(): Prisma.ResumeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.application`: Exposes CRUD operations for the **Application** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Applications
    * const applications = await prisma.application.findMany()
    * ```
    */
  get application(): Prisma.ApplicationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.applicationStatusHistory`: Exposes CRUD operations for the **ApplicationStatusHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ApplicationStatusHistories
    * const applicationStatusHistories = await prisma.applicationStatusHistory.findMany()
    * ```
    */
  get applicationStatusHistory(): Prisma.ApplicationStatusHistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.candidateActivity`: Exposes CRUD operations for the **CandidateActivity** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CandidateActivities
    * const candidateActivities = await prisma.candidateActivity.findMany()
    * ```
    */
  get candidateActivity(): Prisma.CandidateActivityDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Candidate: 'Candidate',
    CandidatePortalProfile: 'CandidatePortalProfile',
    Resume: 'Resume',
    Application: 'Application',
    ApplicationStatusHistory: 'ApplicationStatusHistory',
    CandidateActivity: 'CandidateActivity'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "candidate" | "candidatePortalProfile" | "resume" | "application" | "applicationStatusHistory" | "candidateActivity"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Candidate: {
        payload: Prisma.$CandidatePayload<ExtArgs>
        fields: Prisma.CandidateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          findFirst: {
            args: Prisma.CandidateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          findMany: {
            args: Prisma.CandidateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>[]
          }
          create: {
            args: Prisma.CandidateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          createMany: {
            args: Prisma.CandidateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>[]
          }
          delete: {
            args: Prisma.CandidateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          update: {
            args: Prisma.CandidateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          deleteMany: {
            args: Prisma.CandidateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CandidateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>[]
          }
          upsert: {
            args: Prisma.CandidateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          aggregate: {
            args: Prisma.CandidateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidate>
          }
          groupBy: {
            args: Prisma.CandidateGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidateGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidateCountArgs<ExtArgs>
            result: $Utils.Optional<CandidateCountAggregateOutputType> | number
          }
        }
      }
      CandidatePortalProfile: {
        payload: Prisma.$CandidatePortalProfilePayload<ExtArgs>
        fields: Prisma.CandidatePortalProfileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidatePortalProfileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidatePortalProfileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>
          }
          findFirst: {
            args: Prisma.CandidatePortalProfileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidatePortalProfileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>
          }
          findMany: {
            args: Prisma.CandidatePortalProfileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>[]
          }
          create: {
            args: Prisma.CandidatePortalProfileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>
          }
          createMany: {
            args: Prisma.CandidatePortalProfileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidatePortalProfileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>[]
          }
          delete: {
            args: Prisma.CandidatePortalProfileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>
          }
          update: {
            args: Prisma.CandidatePortalProfileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>
          }
          deleteMany: {
            args: Prisma.CandidatePortalProfileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidatePortalProfileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CandidatePortalProfileUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>[]
          }
          upsert: {
            args: Prisma.CandidatePortalProfileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePortalProfilePayload>
          }
          aggregate: {
            args: Prisma.CandidatePortalProfileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidatePortalProfile>
          }
          groupBy: {
            args: Prisma.CandidatePortalProfileGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidatePortalProfileGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidatePortalProfileCountArgs<ExtArgs>
            result: $Utils.Optional<CandidatePortalProfileCountAggregateOutputType> | number
          }
        }
      }
      Resume: {
        payload: Prisma.$ResumePayload<ExtArgs>
        fields: Prisma.ResumeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResumeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResumeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          findFirst: {
            args: Prisma.ResumeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResumeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          findMany: {
            args: Prisma.ResumeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>[]
          }
          create: {
            args: Prisma.ResumeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          createMany: {
            args: Prisma.ResumeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResumeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>[]
          }
          delete: {
            args: Prisma.ResumeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          update: {
            args: Prisma.ResumeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          deleteMany: {
            args: Prisma.ResumeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResumeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResumeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>[]
          }
          upsert: {
            args: Prisma.ResumeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumePayload>
          }
          aggregate: {
            args: Prisma.ResumeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResume>
          }
          groupBy: {
            args: Prisma.ResumeGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResumeGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResumeCountArgs<ExtArgs>
            result: $Utils.Optional<ResumeCountAggregateOutputType> | number
          }
        }
      }
      Application: {
        payload: Prisma.$ApplicationPayload<ExtArgs>
        fields: Prisma.ApplicationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApplicationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApplicationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          findFirst: {
            args: Prisma.ApplicationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApplicationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          findMany: {
            args: Prisma.ApplicationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>[]
          }
          create: {
            args: Prisma.ApplicationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          createMany: {
            args: Prisma.ApplicationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApplicationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>[]
          }
          delete: {
            args: Prisma.ApplicationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          update: {
            args: Prisma.ApplicationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          deleteMany: {
            args: Prisma.ApplicationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApplicationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ApplicationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>[]
          }
          upsert: {
            args: Prisma.ApplicationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationPayload>
          }
          aggregate: {
            args: Prisma.ApplicationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApplication>
          }
          groupBy: {
            args: Prisma.ApplicationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApplicationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApplicationCountArgs<ExtArgs>
            result: $Utils.Optional<ApplicationCountAggregateOutputType> | number
          }
        }
      }
      ApplicationStatusHistory: {
        payload: Prisma.$ApplicationStatusHistoryPayload<ExtArgs>
        fields: Prisma.ApplicationStatusHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApplicationStatusHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApplicationStatusHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>
          }
          findFirst: {
            args: Prisma.ApplicationStatusHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApplicationStatusHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>
          }
          findMany: {
            args: Prisma.ApplicationStatusHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>[]
          }
          create: {
            args: Prisma.ApplicationStatusHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>
          }
          createMany: {
            args: Prisma.ApplicationStatusHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApplicationStatusHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>[]
          }
          delete: {
            args: Prisma.ApplicationStatusHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>
          }
          update: {
            args: Prisma.ApplicationStatusHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>
          }
          deleteMany: {
            args: Prisma.ApplicationStatusHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApplicationStatusHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ApplicationStatusHistoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>[]
          }
          upsert: {
            args: Prisma.ApplicationStatusHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApplicationStatusHistoryPayload>
          }
          aggregate: {
            args: Prisma.ApplicationStatusHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApplicationStatusHistory>
          }
          groupBy: {
            args: Prisma.ApplicationStatusHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApplicationStatusHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApplicationStatusHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<ApplicationStatusHistoryCountAggregateOutputType> | number
          }
        }
      }
      CandidateActivity: {
        payload: Prisma.$CandidateActivityPayload<ExtArgs>
        fields: Prisma.CandidateActivityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidateActivityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidateActivityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>
          }
          findFirst: {
            args: Prisma.CandidateActivityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidateActivityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>
          }
          findMany: {
            args: Prisma.CandidateActivityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>[]
          }
          create: {
            args: Prisma.CandidateActivityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>
          }
          createMany: {
            args: Prisma.CandidateActivityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidateActivityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>[]
          }
          delete: {
            args: Prisma.CandidateActivityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>
          }
          update: {
            args: Prisma.CandidateActivityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>
          }
          deleteMany: {
            args: Prisma.CandidateActivityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidateActivityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CandidateActivityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>[]
          }
          upsert: {
            args: Prisma.CandidateActivityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateActivityPayload>
          }
          aggregate: {
            args: Prisma.CandidateActivityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidateActivity>
          }
          groupBy: {
            args: Prisma.CandidateActivityGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidateActivityGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidateActivityCountArgs<ExtArgs>
            result: $Utils.Optional<CandidateActivityCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    candidate?: CandidateOmit
    candidatePortalProfile?: CandidatePortalProfileOmit
    resume?: ResumeOmit
    application?: ApplicationOmit
    applicationStatusHistory?: ApplicationStatusHistoryOmit
    candidateActivity?: CandidateActivityOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type CandidateCountOutputType
   */

  export type CandidateCountOutputType = {
    resumes: number
    applications: number
    activities: number
  }

  export type CandidateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resumes?: boolean | CandidateCountOutputTypeCountResumesArgs
    applications?: boolean | CandidateCountOutputTypeCountApplicationsArgs
    activities?: boolean | CandidateCountOutputTypeCountActivitiesArgs
  }

  // Custom InputTypes
  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateCountOutputType
     */
    select?: CandidateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeCountResumesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResumeWhereInput
  }

  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeCountApplicationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicationWhereInput
  }

  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeCountActivitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateActivityWhereInput
  }


  /**
   * Count Type ResumeCountOutputType
   */

  export type ResumeCountOutputType = {
    applications: number
  }

  export type ResumeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    applications?: boolean | ResumeCountOutputTypeCountApplicationsArgs
  }

  // Custom InputTypes
  /**
   * ResumeCountOutputType without action
   */
  export type ResumeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeCountOutputType
     */
    select?: ResumeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ResumeCountOutputType without action
   */
  export type ResumeCountOutputTypeCountApplicationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicationWhereInput
  }


  /**
   * Count Type ApplicationCountOutputType
   */

  export type ApplicationCountOutputType = {
    statusHistory: number
  }

  export type ApplicationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    statusHistory?: boolean | ApplicationCountOutputTypeCountStatusHistoryArgs
  }

  // Custom InputTypes
  /**
   * ApplicationCountOutputType without action
   */
  export type ApplicationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationCountOutputType
     */
    select?: ApplicationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ApplicationCountOutputType without action
   */
  export type ApplicationCountOutputTypeCountStatusHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicationStatusHistoryWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Candidate
   */

  export type AggregateCandidate = {
    _count: CandidateCountAggregateOutputType | null
    _avg: CandidateAvgAggregateOutputType | null
    _sum: CandidateSumAggregateOutputType | null
    _min: CandidateMinAggregateOutputType | null
    _max: CandidateMaxAggregateOutputType | null
  }

  export type CandidateAvgAggregateOutputType = {
    totalExperienceYears: number | null
  }

  export type CandidateSumAggregateOutputType = {
    totalExperienceYears: number | null
  }

  export type CandidateMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    userId: string | null
    fullName: string | null
    email: string | null
    phone: string | null
    location: string | null
    linkedinUrl: string | null
    githubUrl: string | null
    portfolioUrl: string | null
    totalExperienceYears: number | null
    currentTitle: string | null
    source: $Enums.CandidateSource | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CandidateMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    userId: string | null
    fullName: string | null
    email: string | null
    phone: string | null
    location: string | null
    linkedinUrl: string | null
    githubUrl: string | null
    portfolioUrl: string | null
    totalExperienceYears: number | null
    currentTitle: string | null
    source: $Enums.CandidateSource | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CandidateCountAggregateOutputType = {
    id: number
    companyId: number
    userId: number
    fullName: number
    email: number
    phone: number
    location: number
    linkedinUrl: number
    githubUrl: number
    portfolioUrl: number
    totalExperienceYears: number
    currentTitle: number
    source: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CandidateAvgAggregateInputType = {
    totalExperienceYears?: true
  }

  export type CandidateSumAggregateInputType = {
    totalExperienceYears?: true
  }

  export type CandidateMinAggregateInputType = {
    id?: true
    companyId?: true
    userId?: true
    fullName?: true
    email?: true
    phone?: true
    location?: true
    linkedinUrl?: true
    githubUrl?: true
    portfolioUrl?: true
    totalExperienceYears?: true
    currentTitle?: true
    source?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CandidateMaxAggregateInputType = {
    id?: true
    companyId?: true
    userId?: true
    fullName?: true
    email?: true
    phone?: true
    location?: true
    linkedinUrl?: true
    githubUrl?: true
    portfolioUrl?: true
    totalExperienceYears?: true
    currentTitle?: true
    source?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CandidateCountAggregateInputType = {
    id?: true
    companyId?: true
    userId?: true
    fullName?: true
    email?: true
    phone?: true
    location?: true
    linkedinUrl?: true
    githubUrl?: true
    portfolioUrl?: true
    totalExperienceYears?: true
    currentTitle?: true
    source?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CandidateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Candidate to aggregate.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Candidates
    **/
    _count?: true | CandidateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CandidateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CandidateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidateMaxAggregateInputType
  }

  export type GetCandidateAggregateType<T extends CandidateAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidate[P]>
      : GetScalarType<T[P], AggregateCandidate[P]>
  }




  export type CandidateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateWhereInput
    orderBy?: CandidateOrderByWithAggregationInput | CandidateOrderByWithAggregationInput[]
    by: CandidateScalarFieldEnum[] | CandidateScalarFieldEnum
    having?: CandidateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidateCountAggregateInputType | true
    _avg?: CandidateAvgAggregateInputType
    _sum?: CandidateSumAggregateInputType
    _min?: CandidateMinAggregateInputType
    _max?: CandidateMaxAggregateInputType
  }

  export type CandidateGroupByOutputType = {
    id: string
    companyId: string
    userId: string | null
    fullName: string
    email: string
    phone: string | null
    location: string | null
    linkedinUrl: string | null
    githubUrl: string | null
    portfolioUrl: string | null
    totalExperienceYears: number | null
    currentTitle: string | null
    source: $Enums.CandidateSource
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: CandidateCountAggregateOutputType | null
    _avg: CandidateAvgAggregateOutputType | null
    _sum: CandidateSumAggregateOutputType | null
    _min: CandidateMinAggregateOutputType | null
    _max: CandidateMaxAggregateOutputType | null
  }

  type GetCandidateGroupByPayload<T extends CandidateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidateGroupByOutputType[P]>
            : GetScalarType<T[P], CandidateGroupByOutputType[P]>
        }
      >
    >


  export type CandidateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    userId?: boolean
    fullName?: boolean
    email?: boolean
    phone?: boolean
    location?: boolean
    linkedinUrl?: boolean
    githubUrl?: boolean
    portfolioUrl?: boolean
    totalExperienceYears?: boolean
    currentTitle?: boolean
    source?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    resumes?: boolean | Candidate$resumesArgs<ExtArgs>
    applications?: boolean | Candidate$applicationsArgs<ExtArgs>
    activities?: boolean | Candidate$activitiesArgs<ExtArgs>
    _count?: boolean | CandidateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidate"]>

  export type CandidateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    userId?: boolean
    fullName?: boolean
    email?: boolean
    phone?: boolean
    location?: boolean
    linkedinUrl?: boolean
    githubUrl?: boolean
    portfolioUrl?: boolean
    totalExperienceYears?: boolean
    currentTitle?: boolean
    source?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidate"]>

  export type CandidateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    userId?: boolean
    fullName?: boolean
    email?: boolean
    phone?: boolean
    location?: boolean
    linkedinUrl?: boolean
    githubUrl?: boolean
    portfolioUrl?: boolean
    totalExperienceYears?: boolean
    currentTitle?: boolean
    source?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidate"]>

  export type CandidateSelectScalar = {
    id?: boolean
    companyId?: boolean
    userId?: boolean
    fullName?: boolean
    email?: boolean
    phone?: boolean
    location?: boolean
    linkedinUrl?: boolean
    githubUrl?: boolean
    portfolioUrl?: boolean
    totalExperienceYears?: boolean
    currentTitle?: boolean
    source?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CandidateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "userId" | "fullName" | "email" | "phone" | "location" | "linkedinUrl" | "githubUrl" | "portfolioUrl" | "totalExperienceYears" | "currentTitle" | "source" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["candidate"]>
  export type CandidateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    resumes?: boolean | Candidate$resumesArgs<ExtArgs>
    applications?: boolean | Candidate$applicationsArgs<ExtArgs>
    activities?: boolean | Candidate$activitiesArgs<ExtArgs>
    _count?: boolean | CandidateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CandidateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CandidateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CandidatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Candidate"
    objects: {
      resumes: Prisma.$ResumePayload<ExtArgs>[]
      applications: Prisma.$ApplicationPayload<ExtArgs>[]
      activities: Prisma.$CandidateActivityPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      userId: string | null
      fullName: string
      email: string
      phone: string | null
      location: string | null
      linkedinUrl: string | null
      githubUrl: string | null
      portfolioUrl: string | null
      totalExperienceYears: number | null
      currentTitle: string | null
      source: $Enums.CandidateSource
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["candidate"]>
    composites: {}
  }

  type CandidateGetPayload<S extends boolean | null | undefined | CandidateDefaultArgs> = $Result.GetResult<Prisma.$CandidatePayload, S>

  type CandidateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CandidateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CandidateCountAggregateInputType | true
    }

  export interface CandidateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Candidate'], meta: { name: 'Candidate' } }
    /**
     * Find zero or one Candidate that matches the filter.
     * @param {CandidateFindUniqueArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidateFindUniqueArgs>(args: SelectSubset<T, CandidateFindUniqueArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Candidate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CandidateFindUniqueOrThrowArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidateFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Candidate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindFirstArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidateFindFirstArgs>(args?: SelectSubset<T, CandidateFindFirstArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Candidate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindFirstOrThrowArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidateFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidateFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Candidates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Candidates
     * const candidates = await prisma.candidate.findMany()
     * 
     * // Get first 10 Candidates
     * const candidates = await prisma.candidate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const candidateWithIdOnly = await prisma.candidate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CandidateFindManyArgs>(args?: SelectSubset<T, CandidateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Candidate.
     * @param {CandidateCreateArgs} args - Arguments to create a Candidate.
     * @example
     * // Create one Candidate
     * const Candidate = await prisma.candidate.create({
     *   data: {
     *     // ... data to create a Candidate
     *   }
     * })
     * 
     */
    create<T extends CandidateCreateArgs>(args: SelectSubset<T, CandidateCreateArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Candidates.
     * @param {CandidateCreateManyArgs} args - Arguments to create many Candidates.
     * @example
     * // Create many Candidates
     * const candidate = await prisma.candidate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidateCreateManyArgs>(args?: SelectSubset<T, CandidateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Candidates and returns the data saved in the database.
     * @param {CandidateCreateManyAndReturnArgs} args - Arguments to create many Candidates.
     * @example
     * // Create many Candidates
     * const candidate = await prisma.candidate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Candidates and only return the `id`
     * const candidateWithIdOnly = await prisma.candidate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidateCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Candidate.
     * @param {CandidateDeleteArgs} args - Arguments to delete one Candidate.
     * @example
     * // Delete one Candidate
     * const Candidate = await prisma.candidate.delete({
     *   where: {
     *     // ... filter to delete one Candidate
     *   }
     * })
     * 
     */
    delete<T extends CandidateDeleteArgs>(args: SelectSubset<T, CandidateDeleteArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Candidate.
     * @param {CandidateUpdateArgs} args - Arguments to update one Candidate.
     * @example
     * // Update one Candidate
     * const candidate = await prisma.candidate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidateUpdateArgs>(args: SelectSubset<T, CandidateUpdateArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Candidates.
     * @param {CandidateDeleteManyArgs} args - Arguments to filter Candidates to delete.
     * @example
     * // Delete a few Candidates
     * const { count } = await prisma.candidate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidateDeleteManyArgs>(args?: SelectSubset<T, CandidateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Candidates
     * const candidate = await prisma.candidate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidateUpdateManyArgs>(args: SelectSubset<T, CandidateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidates and returns the data updated in the database.
     * @param {CandidateUpdateManyAndReturnArgs} args - Arguments to update many Candidates.
     * @example
     * // Update many Candidates
     * const candidate = await prisma.candidate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Candidates and only return the `id`
     * const candidateWithIdOnly = await prisma.candidate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CandidateUpdateManyAndReturnArgs>(args: SelectSubset<T, CandidateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Candidate.
     * @param {CandidateUpsertArgs} args - Arguments to update or create a Candidate.
     * @example
     * // Update or create a Candidate
     * const candidate = await prisma.candidate.upsert({
     *   create: {
     *     // ... data to create a Candidate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Candidate we want to update
     *   }
     * })
     */
    upsert<T extends CandidateUpsertArgs>(args: SelectSubset<T, CandidateUpsertArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Candidates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateCountArgs} args - Arguments to filter Candidates to count.
     * @example
     * // Count the number of Candidates
     * const count = await prisma.candidate.count({
     *   where: {
     *     // ... the filter for the Candidates we want to count
     *   }
     * })
    **/
    count<T extends CandidateCountArgs>(
      args?: Subset<T, CandidateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Candidate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CandidateAggregateArgs>(args: Subset<T, CandidateAggregateArgs>): Prisma.PrismaPromise<GetCandidateAggregateType<T>>

    /**
     * Group by Candidate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CandidateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidateGroupByArgs['orderBy'] }
        : { orderBy?: CandidateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CandidateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Candidate model
   */
  readonly fields: CandidateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Candidate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    resumes<T extends Candidate$resumesArgs<ExtArgs> = {}>(args?: Subset<T, Candidate$resumesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    applications<T extends Candidate$applicationsArgs<ExtArgs> = {}>(args?: Subset<T, Candidate$applicationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    activities<T extends Candidate$activitiesArgs<ExtArgs> = {}>(args?: Subset<T, Candidate$activitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Candidate model
   */
  interface CandidateFieldRefs {
    readonly id: FieldRef<"Candidate", 'String'>
    readonly companyId: FieldRef<"Candidate", 'String'>
    readonly userId: FieldRef<"Candidate", 'String'>
    readonly fullName: FieldRef<"Candidate", 'String'>
    readonly email: FieldRef<"Candidate", 'String'>
    readonly phone: FieldRef<"Candidate", 'String'>
    readonly location: FieldRef<"Candidate", 'String'>
    readonly linkedinUrl: FieldRef<"Candidate", 'String'>
    readonly githubUrl: FieldRef<"Candidate", 'String'>
    readonly portfolioUrl: FieldRef<"Candidate", 'String'>
    readonly totalExperienceYears: FieldRef<"Candidate", 'Float'>
    readonly currentTitle: FieldRef<"Candidate", 'String'>
    readonly source: FieldRef<"Candidate", 'CandidateSource'>
    readonly deletedAt: FieldRef<"Candidate", 'DateTime'>
    readonly createdAt: FieldRef<"Candidate", 'DateTime'>
    readonly updatedAt: FieldRef<"Candidate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Candidate findUnique
   */
  export type CandidateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate findUniqueOrThrow
   */
  export type CandidateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate findFirst
   */
  export type CandidateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidates.
     */
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate findFirstOrThrow
   */
  export type CandidateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidates.
     */
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate findMany
   */
  export type CandidateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidates to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate create
   */
  export type CandidateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The data needed to create a Candidate.
     */
    data: XOR<CandidateCreateInput, CandidateUncheckedCreateInput>
  }

  /**
   * Candidate createMany
   */
  export type CandidateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Candidates.
     */
    data: CandidateCreateManyInput | CandidateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Candidate createManyAndReturn
   */
  export type CandidateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * The data used to create many Candidates.
     */
    data: CandidateCreateManyInput | CandidateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Candidate update
   */
  export type CandidateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The data needed to update a Candidate.
     */
    data: XOR<CandidateUpdateInput, CandidateUncheckedUpdateInput>
    /**
     * Choose, which Candidate to update.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate updateMany
   */
  export type CandidateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Candidates.
     */
    data: XOR<CandidateUpdateManyMutationInput, CandidateUncheckedUpdateManyInput>
    /**
     * Filter which Candidates to update
     */
    where?: CandidateWhereInput
    /**
     * Limit how many Candidates to update.
     */
    limit?: number
  }

  /**
   * Candidate updateManyAndReturn
   */
  export type CandidateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * The data used to update Candidates.
     */
    data: XOR<CandidateUpdateManyMutationInput, CandidateUncheckedUpdateManyInput>
    /**
     * Filter which Candidates to update
     */
    where?: CandidateWhereInput
    /**
     * Limit how many Candidates to update.
     */
    limit?: number
  }

  /**
   * Candidate upsert
   */
  export type CandidateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The filter to search for the Candidate to update in case it exists.
     */
    where: CandidateWhereUniqueInput
    /**
     * In case the Candidate found by the `where` argument doesn't exist, create a new Candidate with this data.
     */
    create: XOR<CandidateCreateInput, CandidateUncheckedCreateInput>
    /**
     * In case the Candidate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidateUpdateInput, CandidateUncheckedUpdateInput>
  }

  /**
   * Candidate delete
   */
  export type CandidateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter which Candidate to delete.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate deleteMany
   */
  export type CandidateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Candidates to delete
     */
    where?: CandidateWhereInput
    /**
     * Limit how many Candidates to delete.
     */
    limit?: number
  }

  /**
   * Candidate.resumes
   */
  export type Candidate$resumesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    where?: ResumeWhereInput
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    cursor?: ResumeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResumeScalarFieldEnum | ResumeScalarFieldEnum[]
  }

  /**
   * Candidate.applications
   */
  export type Candidate$applicationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    where?: ApplicationWhereInput
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    cursor?: ApplicationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Candidate.activities
   */
  export type Candidate$activitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    where?: CandidateActivityWhereInput
    orderBy?: CandidateActivityOrderByWithRelationInput | CandidateActivityOrderByWithRelationInput[]
    cursor?: CandidateActivityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CandidateActivityScalarFieldEnum | CandidateActivityScalarFieldEnum[]
  }

  /**
   * Candidate without action
   */
  export type CandidateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
  }


  /**
   * Model CandidatePortalProfile
   */

  export type AggregateCandidatePortalProfile = {
    _count: CandidatePortalProfileCountAggregateOutputType | null
    _avg: CandidatePortalProfileAvgAggregateOutputType | null
    _sum: CandidatePortalProfileSumAggregateOutputType | null
    _min: CandidatePortalProfileMinAggregateOutputType | null
    _max: CandidatePortalProfileMaxAggregateOutputType | null
  }

  export type CandidatePortalProfileAvgAggregateOutputType = {
    totalExperienceYears: number | null
    fileSizeBytes: number | null
  }

  export type CandidatePortalProfileSumAggregateOutputType = {
    totalExperienceYears: number | null
    fileSizeBytes: number | null
  }

  export type CandidatePortalProfileMinAggregateOutputType = {
    id: string | null
    userId: string | null
    email: string | null
    fullName: string | null
    phone: string | null
    location: string | null
    currentTitle: string | null
    totalExperienceYears: number | null
    linkedinUrl: string | null
    githubUrl: string | null
    portfolioUrl: string | null
    latestResumeId: string | null
    originalFileName: string | null
    mimeType: string | null
    fileSizeBytes: number | null
    storageProvider: $Enums.StorageProvider | null
    storageKey: string | null
    fileUrl: string | null
    checksumSha256: string | null
    parsingStatus: $Enums.ParsingStatus | null
    extractionMethod: string | null
    rawOcrText: string | null
    aiSummary: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CandidatePortalProfileMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    email: string | null
    fullName: string | null
    phone: string | null
    location: string | null
    currentTitle: string | null
    totalExperienceYears: number | null
    linkedinUrl: string | null
    githubUrl: string | null
    portfolioUrl: string | null
    latestResumeId: string | null
    originalFileName: string | null
    mimeType: string | null
    fileSizeBytes: number | null
    storageProvider: $Enums.StorageProvider | null
    storageKey: string | null
    fileUrl: string | null
    checksumSha256: string | null
    parsingStatus: $Enums.ParsingStatus | null
    extractionMethod: string | null
    rawOcrText: string | null
    aiSummary: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CandidatePortalProfileCountAggregateOutputType = {
    id: number
    userId: number
    email: number
    fullName: number
    phone: number
    location: number
    currentTitle: number
    totalExperienceYears: number
    linkedinUrl: number
    githubUrl: number
    portfolioUrl: number
    latestResumeId: number
    originalFileName: number
    mimeType: number
    fileSizeBytes: number
    storageProvider: number
    storageKey: number
    fileUrl: number
    checksumSha256: number
    parsingStatus: number
    extractionMethod: number
    rawOcrText: number
    aiSummary: number
    extractedProfile: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CandidatePortalProfileAvgAggregateInputType = {
    totalExperienceYears?: true
    fileSizeBytes?: true
  }

  export type CandidatePortalProfileSumAggregateInputType = {
    totalExperienceYears?: true
    fileSizeBytes?: true
  }

  export type CandidatePortalProfileMinAggregateInputType = {
    id?: true
    userId?: true
    email?: true
    fullName?: true
    phone?: true
    location?: true
    currentTitle?: true
    totalExperienceYears?: true
    linkedinUrl?: true
    githubUrl?: true
    portfolioUrl?: true
    latestResumeId?: true
    originalFileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storageProvider?: true
    storageKey?: true
    fileUrl?: true
    checksumSha256?: true
    parsingStatus?: true
    extractionMethod?: true
    rawOcrText?: true
    aiSummary?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CandidatePortalProfileMaxAggregateInputType = {
    id?: true
    userId?: true
    email?: true
    fullName?: true
    phone?: true
    location?: true
    currentTitle?: true
    totalExperienceYears?: true
    linkedinUrl?: true
    githubUrl?: true
    portfolioUrl?: true
    latestResumeId?: true
    originalFileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storageProvider?: true
    storageKey?: true
    fileUrl?: true
    checksumSha256?: true
    parsingStatus?: true
    extractionMethod?: true
    rawOcrText?: true
    aiSummary?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CandidatePortalProfileCountAggregateInputType = {
    id?: true
    userId?: true
    email?: true
    fullName?: true
    phone?: true
    location?: true
    currentTitle?: true
    totalExperienceYears?: true
    linkedinUrl?: true
    githubUrl?: true
    portfolioUrl?: true
    latestResumeId?: true
    originalFileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storageProvider?: true
    storageKey?: true
    fileUrl?: true
    checksumSha256?: true
    parsingStatus?: true
    extractionMethod?: true
    rawOcrText?: true
    aiSummary?: true
    extractedProfile?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CandidatePortalProfileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidatePortalProfile to aggregate.
     */
    where?: CandidatePortalProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidatePortalProfiles to fetch.
     */
    orderBy?: CandidatePortalProfileOrderByWithRelationInput | CandidatePortalProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidatePortalProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidatePortalProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidatePortalProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CandidatePortalProfiles
    **/
    _count?: true | CandidatePortalProfileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CandidatePortalProfileAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CandidatePortalProfileSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidatePortalProfileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidatePortalProfileMaxAggregateInputType
  }

  export type GetCandidatePortalProfileAggregateType<T extends CandidatePortalProfileAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidatePortalProfile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidatePortalProfile[P]>
      : GetScalarType<T[P], AggregateCandidatePortalProfile[P]>
  }




  export type CandidatePortalProfileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidatePortalProfileWhereInput
    orderBy?: CandidatePortalProfileOrderByWithAggregationInput | CandidatePortalProfileOrderByWithAggregationInput[]
    by: CandidatePortalProfileScalarFieldEnum[] | CandidatePortalProfileScalarFieldEnum
    having?: CandidatePortalProfileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidatePortalProfileCountAggregateInputType | true
    _avg?: CandidatePortalProfileAvgAggregateInputType
    _sum?: CandidatePortalProfileSumAggregateInputType
    _min?: CandidatePortalProfileMinAggregateInputType
    _max?: CandidatePortalProfileMaxAggregateInputType
  }

  export type CandidatePortalProfileGroupByOutputType = {
    id: string
    userId: string
    email: string
    fullName: string
    phone: string | null
    location: string | null
    currentTitle: string | null
    totalExperienceYears: number | null
    linkedinUrl: string | null
    githubUrl: string | null
    portfolioUrl: string | null
    latestResumeId: string | null
    originalFileName: string | null
    mimeType: string | null
    fileSizeBytes: number | null
    storageProvider: $Enums.StorageProvider | null
    storageKey: string | null
    fileUrl: string | null
    checksumSha256: string | null
    parsingStatus: $Enums.ParsingStatus
    extractionMethod: string | null
    rawOcrText: string | null
    aiSummary: string | null
    extractedProfile: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: CandidatePortalProfileCountAggregateOutputType | null
    _avg: CandidatePortalProfileAvgAggregateOutputType | null
    _sum: CandidatePortalProfileSumAggregateOutputType | null
    _min: CandidatePortalProfileMinAggregateOutputType | null
    _max: CandidatePortalProfileMaxAggregateOutputType | null
  }

  type GetCandidatePortalProfileGroupByPayload<T extends CandidatePortalProfileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidatePortalProfileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidatePortalProfileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidatePortalProfileGroupByOutputType[P]>
            : GetScalarType<T[P], CandidatePortalProfileGroupByOutputType[P]>
        }
      >
    >


  export type CandidatePortalProfileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    location?: boolean
    currentTitle?: boolean
    totalExperienceYears?: boolean
    linkedinUrl?: boolean
    githubUrl?: boolean
    portfolioUrl?: boolean
    latestResumeId?: boolean
    originalFileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storageProvider?: boolean
    storageKey?: boolean
    fileUrl?: boolean
    checksumSha256?: boolean
    parsingStatus?: boolean
    extractionMethod?: boolean
    rawOcrText?: boolean
    aiSummary?: boolean
    extractedProfile?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidatePortalProfile"]>

  export type CandidatePortalProfileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    location?: boolean
    currentTitle?: boolean
    totalExperienceYears?: boolean
    linkedinUrl?: boolean
    githubUrl?: boolean
    portfolioUrl?: boolean
    latestResumeId?: boolean
    originalFileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storageProvider?: boolean
    storageKey?: boolean
    fileUrl?: boolean
    checksumSha256?: boolean
    parsingStatus?: boolean
    extractionMethod?: boolean
    rawOcrText?: boolean
    aiSummary?: boolean
    extractedProfile?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidatePortalProfile"]>

  export type CandidatePortalProfileSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    location?: boolean
    currentTitle?: boolean
    totalExperienceYears?: boolean
    linkedinUrl?: boolean
    githubUrl?: boolean
    portfolioUrl?: boolean
    latestResumeId?: boolean
    originalFileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storageProvider?: boolean
    storageKey?: boolean
    fileUrl?: boolean
    checksumSha256?: boolean
    parsingStatus?: boolean
    extractionMethod?: boolean
    rawOcrText?: boolean
    aiSummary?: boolean
    extractedProfile?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["candidatePortalProfile"]>

  export type CandidatePortalProfileSelectScalar = {
    id?: boolean
    userId?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    location?: boolean
    currentTitle?: boolean
    totalExperienceYears?: boolean
    linkedinUrl?: boolean
    githubUrl?: boolean
    portfolioUrl?: boolean
    latestResumeId?: boolean
    originalFileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storageProvider?: boolean
    storageKey?: boolean
    fileUrl?: boolean
    checksumSha256?: boolean
    parsingStatus?: boolean
    extractionMethod?: boolean
    rawOcrText?: boolean
    aiSummary?: boolean
    extractedProfile?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CandidatePortalProfileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "email" | "fullName" | "phone" | "location" | "currentTitle" | "totalExperienceYears" | "linkedinUrl" | "githubUrl" | "portfolioUrl" | "latestResumeId" | "originalFileName" | "mimeType" | "fileSizeBytes" | "storageProvider" | "storageKey" | "fileUrl" | "checksumSha256" | "parsingStatus" | "extractionMethod" | "rawOcrText" | "aiSummary" | "extractedProfile" | "createdAt" | "updatedAt", ExtArgs["result"]["candidatePortalProfile"]>

  export type $CandidatePortalProfilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CandidatePortalProfile"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      email: string
      fullName: string
      phone: string | null
      location: string | null
      currentTitle: string | null
      totalExperienceYears: number | null
      linkedinUrl: string | null
      githubUrl: string | null
      portfolioUrl: string | null
      latestResumeId: string | null
      originalFileName: string | null
      mimeType: string | null
      fileSizeBytes: number | null
      storageProvider: $Enums.StorageProvider | null
      storageKey: string | null
      fileUrl: string | null
      checksumSha256: string | null
      parsingStatus: $Enums.ParsingStatus
      extractionMethod: string | null
      rawOcrText: string | null
      aiSummary: string | null
      extractedProfile: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["candidatePortalProfile"]>
    composites: {}
  }

  type CandidatePortalProfileGetPayload<S extends boolean | null | undefined | CandidatePortalProfileDefaultArgs> = $Result.GetResult<Prisma.$CandidatePortalProfilePayload, S>

  type CandidatePortalProfileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CandidatePortalProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CandidatePortalProfileCountAggregateInputType | true
    }

  export interface CandidatePortalProfileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CandidatePortalProfile'], meta: { name: 'CandidatePortalProfile' } }
    /**
     * Find zero or one CandidatePortalProfile that matches the filter.
     * @param {CandidatePortalProfileFindUniqueArgs} args - Arguments to find a CandidatePortalProfile
     * @example
     * // Get one CandidatePortalProfile
     * const candidatePortalProfile = await prisma.candidatePortalProfile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidatePortalProfileFindUniqueArgs>(args: SelectSubset<T, CandidatePortalProfileFindUniqueArgs<ExtArgs>>): Prisma__CandidatePortalProfileClient<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CandidatePortalProfile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CandidatePortalProfileFindUniqueOrThrowArgs} args - Arguments to find a CandidatePortalProfile
     * @example
     * // Get one CandidatePortalProfile
     * const candidatePortalProfile = await prisma.candidatePortalProfile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidatePortalProfileFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidatePortalProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidatePortalProfileClient<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CandidatePortalProfile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatePortalProfileFindFirstArgs} args - Arguments to find a CandidatePortalProfile
     * @example
     * // Get one CandidatePortalProfile
     * const candidatePortalProfile = await prisma.candidatePortalProfile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidatePortalProfileFindFirstArgs>(args?: SelectSubset<T, CandidatePortalProfileFindFirstArgs<ExtArgs>>): Prisma__CandidatePortalProfileClient<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CandidatePortalProfile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatePortalProfileFindFirstOrThrowArgs} args - Arguments to find a CandidatePortalProfile
     * @example
     * // Get one CandidatePortalProfile
     * const candidatePortalProfile = await prisma.candidatePortalProfile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidatePortalProfileFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidatePortalProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidatePortalProfileClient<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CandidatePortalProfiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatePortalProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CandidatePortalProfiles
     * const candidatePortalProfiles = await prisma.candidatePortalProfile.findMany()
     * 
     * // Get first 10 CandidatePortalProfiles
     * const candidatePortalProfiles = await prisma.candidatePortalProfile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const candidatePortalProfileWithIdOnly = await prisma.candidatePortalProfile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CandidatePortalProfileFindManyArgs>(args?: SelectSubset<T, CandidatePortalProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CandidatePortalProfile.
     * @param {CandidatePortalProfileCreateArgs} args - Arguments to create a CandidatePortalProfile.
     * @example
     * // Create one CandidatePortalProfile
     * const CandidatePortalProfile = await prisma.candidatePortalProfile.create({
     *   data: {
     *     // ... data to create a CandidatePortalProfile
     *   }
     * })
     * 
     */
    create<T extends CandidatePortalProfileCreateArgs>(args: SelectSubset<T, CandidatePortalProfileCreateArgs<ExtArgs>>): Prisma__CandidatePortalProfileClient<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CandidatePortalProfiles.
     * @param {CandidatePortalProfileCreateManyArgs} args - Arguments to create many CandidatePortalProfiles.
     * @example
     * // Create many CandidatePortalProfiles
     * const candidatePortalProfile = await prisma.candidatePortalProfile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidatePortalProfileCreateManyArgs>(args?: SelectSubset<T, CandidatePortalProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CandidatePortalProfiles and returns the data saved in the database.
     * @param {CandidatePortalProfileCreateManyAndReturnArgs} args - Arguments to create many CandidatePortalProfiles.
     * @example
     * // Create many CandidatePortalProfiles
     * const candidatePortalProfile = await prisma.candidatePortalProfile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CandidatePortalProfiles and only return the `id`
     * const candidatePortalProfileWithIdOnly = await prisma.candidatePortalProfile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidatePortalProfileCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidatePortalProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CandidatePortalProfile.
     * @param {CandidatePortalProfileDeleteArgs} args - Arguments to delete one CandidatePortalProfile.
     * @example
     * // Delete one CandidatePortalProfile
     * const CandidatePortalProfile = await prisma.candidatePortalProfile.delete({
     *   where: {
     *     // ... filter to delete one CandidatePortalProfile
     *   }
     * })
     * 
     */
    delete<T extends CandidatePortalProfileDeleteArgs>(args: SelectSubset<T, CandidatePortalProfileDeleteArgs<ExtArgs>>): Prisma__CandidatePortalProfileClient<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CandidatePortalProfile.
     * @param {CandidatePortalProfileUpdateArgs} args - Arguments to update one CandidatePortalProfile.
     * @example
     * // Update one CandidatePortalProfile
     * const candidatePortalProfile = await prisma.candidatePortalProfile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidatePortalProfileUpdateArgs>(args: SelectSubset<T, CandidatePortalProfileUpdateArgs<ExtArgs>>): Prisma__CandidatePortalProfileClient<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CandidatePortalProfiles.
     * @param {CandidatePortalProfileDeleteManyArgs} args - Arguments to filter CandidatePortalProfiles to delete.
     * @example
     * // Delete a few CandidatePortalProfiles
     * const { count } = await prisma.candidatePortalProfile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidatePortalProfileDeleteManyArgs>(args?: SelectSubset<T, CandidatePortalProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidatePortalProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatePortalProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CandidatePortalProfiles
     * const candidatePortalProfile = await prisma.candidatePortalProfile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidatePortalProfileUpdateManyArgs>(args: SelectSubset<T, CandidatePortalProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidatePortalProfiles and returns the data updated in the database.
     * @param {CandidatePortalProfileUpdateManyAndReturnArgs} args - Arguments to update many CandidatePortalProfiles.
     * @example
     * // Update many CandidatePortalProfiles
     * const candidatePortalProfile = await prisma.candidatePortalProfile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CandidatePortalProfiles and only return the `id`
     * const candidatePortalProfileWithIdOnly = await prisma.candidatePortalProfile.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CandidatePortalProfileUpdateManyAndReturnArgs>(args: SelectSubset<T, CandidatePortalProfileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CandidatePortalProfile.
     * @param {CandidatePortalProfileUpsertArgs} args - Arguments to update or create a CandidatePortalProfile.
     * @example
     * // Update or create a CandidatePortalProfile
     * const candidatePortalProfile = await prisma.candidatePortalProfile.upsert({
     *   create: {
     *     // ... data to create a CandidatePortalProfile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CandidatePortalProfile we want to update
     *   }
     * })
     */
    upsert<T extends CandidatePortalProfileUpsertArgs>(args: SelectSubset<T, CandidatePortalProfileUpsertArgs<ExtArgs>>): Prisma__CandidatePortalProfileClient<$Result.GetResult<Prisma.$CandidatePortalProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CandidatePortalProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatePortalProfileCountArgs} args - Arguments to filter CandidatePortalProfiles to count.
     * @example
     * // Count the number of CandidatePortalProfiles
     * const count = await prisma.candidatePortalProfile.count({
     *   where: {
     *     // ... the filter for the CandidatePortalProfiles we want to count
     *   }
     * })
    **/
    count<T extends CandidatePortalProfileCountArgs>(
      args?: Subset<T, CandidatePortalProfileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidatePortalProfileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CandidatePortalProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatePortalProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CandidatePortalProfileAggregateArgs>(args: Subset<T, CandidatePortalProfileAggregateArgs>): Prisma.PrismaPromise<GetCandidatePortalProfileAggregateType<T>>

    /**
     * Group by CandidatePortalProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatePortalProfileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CandidatePortalProfileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidatePortalProfileGroupByArgs['orderBy'] }
        : { orderBy?: CandidatePortalProfileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CandidatePortalProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidatePortalProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CandidatePortalProfile model
   */
  readonly fields: CandidatePortalProfileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CandidatePortalProfile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidatePortalProfileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CandidatePortalProfile model
   */
  interface CandidatePortalProfileFieldRefs {
    readonly id: FieldRef<"CandidatePortalProfile", 'String'>
    readonly userId: FieldRef<"CandidatePortalProfile", 'String'>
    readonly email: FieldRef<"CandidatePortalProfile", 'String'>
    readonly fullName: FieldRef<"CandidatePortalProfile", 'String'>
    readonly phone: FieldRef<"CandidatePortalProfile", 'String'>
    readonly location: FieldRef<"CandidatePortalProfile", 'String'>
    readonly currentTitle: FieldRef<"CandidatePortalProfile", 'String'>
    readonly totalExperienceYears: FieldRef<"CandidatePortalProfile", 'Float'>
    readonly linkedinUrl: FieldRef<"CandidatePortalProfile", 'String'>
    readonly githubUrl: FieldRef<"CandidatePortalProfile", 'String'>
    readonly portfolioUrl: FieldRef<"CandidatePortalProfile", 'String'>
    readonly latestResumeId: FieldRef<"CandidatePortalProfile", 'String'>
    readonly originalFileName: FieldRef<"CandidatePortalProfile", 'String'>
    readonly mimeType: FieldRef<"CandidatePortalProfile", 'String'>
    readonly fileSizeBytes: FieldRef<"CandidatePortalProfile", 'Int'>
    readonly storageProvider: FieldRef<"CandidatePortalProfile", 'StorageProvider'>
    readonly storageKey: FieldRef<"CandidatePortalProfile", 'String'>
    readonly fileUrl: FieldRef<"CandidatePortalProfile", 'String'>
    readonly checksumSha256: FieldRef<"CandidatePortalProfile", 'String'>
    readonly parsingStatus: FieldRef<"CandidatePortalProfile", 'ParsingStatus'>
    readonly extractionMethod: FieldRef<"CandidatePortalProfile", 'String'>
    readonly rawOcrText: FieldRef<"CandidatePortalProfile", 'String'>
    readonly aiSummary: FieldRef<"CandidatePortalProfile", 'String'>
    readonly extractedProfile: FieldRef<"CandidatePortalProfile", 'Json'>
    readonly createdAt: FieldRef<"CandidatePortalProfile", 'DateTime'>
    readonly updatedAt: FieldRef<"CandidatePortalProfile", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CandidatePortalProfile findUnique
   */
  export type CandidatePortalProfileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * Filter, which CandidatePortalProfile to fetch.
     */
    where: CandidatePortalProfileWhereUniqueInput
  }

  /**
   * CandidatePortalProfile findUniqueOrThrow
   */
  export type CandidatePortalProfileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * Filter, which CandidatePortalProfile to fetch.
     */
    where: CandidatePortalProfileWhereUniqueInput
  }

  /**
   * CandidatePortalProfile findFirst
   */
  export type CandidatePortalProfileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * Filter, which CandidatePortalProfile to fetch.
     */
    where?: CandidatePortalProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidatePortalProfiles to fetch.
     */
    orderBy?: CandidatePortalProfileOrderByWithRelationInput | CandidatePortalProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidatePortalProfiles.
     */
    cursor?: CandidatePortalProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidatePortalProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidatePortalProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidatePortalProfiles.
     */
    distinct?: CandidatePortalProfileScalarFieldEnum | CandidatePortalProfileScalarFieldEnum[]
  }

  /**
   * CandidatePortalProfile findFirstOrThrow
   */
  export type CandidatePortalProfileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * Filter, which CandidatePortalProfile to fetch.
     */
    where?: CandidatePortalProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidatePortalProfiles to fetch.
     */
    orderBy?: CandidatePortalProfileOrderByWithRelationInput | CandidatePortalProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidatePortalProfiles.
     */
    cursor?: CandidatePortalProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidatePortalProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidatePortalProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidatePortalProfiles.
     */
    distinct?: CandidatePortalProfileScalarFieldEnum | CandidatePortalProfileScalarFieldEnum[]
  }

  /**
   * CandidatePortalProfile findMany
   */
  export type CandidatePortalProfileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * Filter, which CandidatePortalProfiles to fetch.
     */
    where?: CandidatePortalProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidatePortalProfiles to fetch.
     */
    orderBy?: CandidatePortalProfileOrderByWithRelationInput | CandidatePortalProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CandidatePortalProfiles.
     */
    cursor?: CandidatePortalProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidatePortalProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidatePortalProfiles.
     */
    skip?: number
    distinct?: CandidatePortalProfileScalarFieldEnum | CandidatePortalProfileScalarFieldEnum[]
  }

  /**
   * CandidatePortalProfile create
   */
  export type CandidatePortalProfileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * The data needed to create a CandidatePortalProfile.
     */
    data: XOR<CandidatePortalProfileCreateInput, CandidatePortalProfileUncheckedCreateInput>
  }

  /**
   * CandidatePortalProfile createMany
   */
  export type CandidatePortalProfileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CandidatePortalProfiles.
     */
    data: CandidatePortalProfileCreateManyInput | CandidatePortalProfileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CandidatePortalProfile createManyAndReturn
   */
  export type CandidatePortalProfileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * The data used to create many CandidatePortalProfiles.
     */
    data: CandidatePortalProfileCreateManyInput | CandidatePortalProfileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CandidatePortalProfile update
   */
  export type CandidatePortalProfileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * The data needed to update a CandidatePortalProfile.
     */
    data: XOR<CandidatePortalProfileUpdateInput, CandidatePortalProfileUncheckedUpdateInput>
    /**
     * Choose, which CandidatePortalProfile to update.
     */
    where: CandidatePortalProfileWhereUniqueInput
  }

  /**
   * CandidatePortalProfile updateMany
   */
  export type CandidatePortalProfileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CandidatePortalProfiles.
     */
    data: XOR<CandidatePortalProfileUpdateManyMutationInput, CandidatePortalProfileUncheckedUpdateManyInput>
    /**
     * Filter which CandidatePortalProfiles to update
     */
    where?: CandidatePortalProfileWhereInput
    /**
     * Limit how many CandidatePortalProfiles to update.
     */
    limit?: number
  }

  /**
   * CandidatePortalProfile updateManyAndReturn
   */
  export type CandidatePortalProfileUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * The data used to update CandidatePortalProfiles.
     */
    data: XOR<CandidatePortalProfileUpdateManyMutationInput, CandidatePortalProfileUncheckedUpdateManyInput>
    /**
     * Filter which CandidatePortalProfiles to update
     */
    where?: CandidatePortalProfileWhereInput
    /**
     * Limit how many CandidatePortalProfiles to update.
     */
    limit?: number
  }

  /**
   * CandidatePortalProfile upsert
   */
  export type CandidatePortalProfileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * The filter to search for the CandidatePortalProfile to update in case it exists.
     */
    where: CandidatePortalProfileWhereUniqueInput
    /**
     * In case the CandidatePortalProfile found by the `where` argument doesn't exist, create a new CandidatePortalProfile with this data.
     */
    create: XOR<CandidatePortalProfileCreateInput, CandidatePortalProfileUncheckedCreateInput>
    /**
     * In case the CandidatePortalProfile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidatePortalProfileUpdateInput, CandidatePortalProfileUncheckedUpdateInput>
  }

  /**
   * CandidatePortalProfile delete
   */
  export type CandidatePortalProfileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
    /**
     * Filter which CandidatePortalProfile to delete.
     */
    where: CandidatePortalProfileWhereUniqueInput
  }

  /**
   * CandidatePortalProfile deleteMany
   */
  export type CandidatePortalProfileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidatePortalProfiles to delete
     */
    where?: CandidatePortalProfileWhereInput
    /**
     * Limit how many CandidatePortalProfiles to delete.
     */
    limit?: number
  }

  /**
   * CandidatePortalProfile without action
   */
  export type CandidatePortalProfileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidatePortalProfile
     */
    select?: CandidatePortalProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidatePortalProfile
     */
    omit?: CandidatePortalProfileOmit<ExtArgs> | null
  }


  /**
   * Model Resume
   */

  export type AggregateResume = {
    _count: ResumeCountAggregateOutputType | null
    _avg: ResumeAvgAggregateOutputType | null
    _sum: ResumeSumAggregateOutputType | null
    _min: ResumeMinAggregateOutputType | null
    _max: ResumeMaxAggregateOutputType | null
  }

  export type ResumeAvgAggregateOutputType = {
    fileSizeBytes: number | null
  }

  export type ResumeSumAggregateOutputType = {
    fileSizeBytes: number | null
  }

  export type ResumeMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    candidateId: string | null
    originalFileName: string | null
    mimeType: string | null
    fileSizeBytes: number | null
    storageProvider: $Enums.StorageProvider | null
    storageKey: string | null
    fileUrl: string | null
    checksumSha256: string | null
    parsingStatus: $Enums.ParsingStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ResumeMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    candidateId: string | null
    originalFileName: string | null
    mimeType: string | null
    fileSizeBytes: number | null
    storageProvider: $Enums.StorageProvider | null
    storageKey: string | null
    fileUrl: string | null
    checksumSha256: string | null
    parsingStatus: $Enums.ParsingStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ResumeCountAggregateOutputType = {
    id: number
    companyId: number
    candidateId: number
    originalFileName: number
    mimeType: number
    fileSizeBytes: number
    storageProvider: number
    storageKey: number
    fileUrl: number
    checksumSha256: number
    parsingStatus: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ResumeAvgAggregateInputType = {
    fileSizeBytes?: true
  }

  export type ResumeSumAggregateInputType = {
    fileSizeBytes?: true
  }

  export type ResumeMinAggregateInputType = {
    id?: true
    companyId?: true
    candidateId?: true
    originalFileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storageProvider?: true
    storageKey?: true
    fileUrl?: true
    checksumSha256?: true
    parsingStatus?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ResumeMaxAggregateInputType = {
    id?: true
    companyId?: true
    candidateId?: true
    originalFileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storageProvider?: true
    storageKey?: true
    fileUrl?: true
    checksumSha256?: true
    parsingStatus?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ResumeCountAggregateInputType = {
    id?: true
    companyId?: true
    candidateId?: true
    originalFileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storageProvider?: true
    storageKey?: true
    fileUrl?: true
    checksumSha256?: true
    parsingStatus?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ResumeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Resume to aggregate.
     */
    where?: ResumeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Resumes to fetch.
     */
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResumeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Resumes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Resumes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Resumes
    **/
    _count?: true | ResumeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResumeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResumeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResumeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResumeMaxAggregateInputType
  }

  export type GetResumeAggregateType<T extends ResumeAggregateArgs> = {
        [P in keyof T & keyof AggregateResume]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResume[P]>
      : GetScalarType<T[P], AggregateResume[P]>
  }




  export type ResumeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResumeWhereInput
    orderBy?: ResumeOrderByWithAggregationInput | ResumeOrderByWithAggregationInput[]
    by: ResumeScalarFieldEnum[] | ResumeScalarFieldEnum
    having?: ResumeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResumeCountAggregateInputType | true
    _avg?: ResumeAvgAggregateInputType
    _sum?: ResumeSumAggregateInputType
    _min?: ResumeMinAggregateInputType
    _max?: ResumeMaxAggregateInputType
  }

  export type ResumeGroupByOutputType = {
    id: string
    companyId: string
    candidateId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus: $Enums.ParsingStatus
    createdAt: Date
    updatedAt: Date
    _count: ResumeCountAggregateOutputType | null
    _avg: ResumeAvgAggregateOutputType | null
    _sum: ResumeSumAggregateOutputType | null
    _min: ResumeMinAggregateOutputType | null
    _max: ResumeMaxAggregateOutputType | null
  }

  type GetResumeGroupByPayload<T extends ResumeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResumeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResumeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResumeGroupByOutputType[P]>
            : GetScalarType<T[P], ResumeGroupByOutputType[P]>
        }
      >
    >


  export type ResumeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    candidateId?: boolean
    originalFileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storageProvider?: boolean
    storageKey?: boolean
    fileUrl?: boolean
    checksumSha256?: boolean
    parsingStatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
    applications?: boolean | Resume$applicationsArgs<ExtArgs>
    _count?: boolean | ResumeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resume"]>

  export type ResumeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    candidateId?: boolean
    originalFileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storageProvider?: boolean
    storageKey?: boolean
    fileUrl?: boolean
    checksumSha256?: boolean
    parsingStatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resume"]>

  export type ResumeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    candidateId?: boolean
    originalFileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storageProvider?: boolean
    storageKey?: boolean
    fileUrl?: boolean
    checksumSha256?: boolean
    parsingStatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resume"]>

  export type ResumeSelectScalar = {
    id?: boolean
    companyId?: boolean
    candidateId?: boolean
    originalFileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storageProvider?: boolean
    storageKey?: boolean
    fileUrl?: boolean
    checksumSha256?: boolean
    parsingStatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ResumeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "candidateId" | "originalFileName" | "mimeType" | "fileSizeBytes" | "storageProvider" | "storageKey" | "fileUrl" | "checksumSha256" | "parsingStatus" | "createdAt" | "updatedAt", ExtArgs["result"]["resume"]>
  export type ResumeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
    applications?: boolean | Resume$applicationsArgs<ExtArgs>
    _count?: boolean | ResumeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ResumeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }
  export type ResumeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }

  export type $ResumePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Resume"
    objects: {
      candidate: Prisma.$CandidatePayload<ExtArgs>
      applications: Prisma.$ApplicationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      candidateId: string
      originalFileName: string
      mimeType: string
      fileSizeBytes: number
      storageProvider: $Enums.StorageProvider
      storageKey: string
      fileUrl: string
      checksumSha256: string
      parsingStatus: $Enums.ParsingStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["resume"]>
    composites: {}
  }

  type ResumeGetPayload<S extends boolean | null | undefined | ResumeDefaultArgs> = $Result.GetResult<Prisma.$ResumePayload, S>

  type ResumeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResumeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResumeCountAggregateInputType | true
    }

  export interface ResumeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Resume'], meta: { name: 'Resume' } }
    /**
     * Find zero or one Resume that matches the filter.
     * @param {ResumeFindUniqueArgs} args - Arguments to find a Resume
     * @example
     * // Get one Resume
     * const resume = await prisma.resume.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResumeFindUniqueArgs>(args: SelectSubset<T, ResumeFindUniqueArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Resume that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResumeFindUniqueOrThrowArgs} args - Arguments to find a Resume
     * @example
     * // Get one Resume
     * const resume = await prisma.resume.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResumeFindUniqueOrThrowArgs>(args: SelectSubset<T, ResumeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Resume that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeFindFirstArgs} args - Arguments to find a Resume
     * @example
     * // Get one Resume
     * const resume = await prisma.resume.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResumeFindFirstArgs>(args?: SelectSubset<T, ResumeFindFirstArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Resume that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeFindFirstOrThrowArgs} args - Arguments to find a Resume
     * @example
     * // Get one Resume
     * const resume = await prisma.resume.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResumeFindFirstOrThrowArgs>(args?: SelectSubset<T, ResumeFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Resumes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Resumes
     * const resumes = await prisma.resume.findMany()
     * 
     * // Get first 10 Resumes
     * const resumes = await prisma.resume.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const resumeWithIdOnly = await prisma.resume.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResumeFindManyArgs>(args?: SelectSubset<T, ResumeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Resume.
     * @param {ResumeCreateArgs} args - Arguments to create a Resume.
     * @example
     * // Create one Resume
     * const Resume = await prisma.resume.create({
     *   data: {
     *     // ... data to create a Resume
     *   }
     * })
     * 
     */
    create<T extends ResumeCreateArgs>(args: SelectSubset<T, ResumeCreateArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Resumes.
     * @param {ResumeCreateManyArgs} args - Arguments to create many Resumes.
     * @example
     * // Create many Resumes
     * const resume = await prisma.resume.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResumeCreateManyArgs>(args?: SelectSubset<T, ResumeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Resumes and returns the data saved in the database.
     * @param {ResumeCreateManyAndReturnArgs} args - Arguments to create many Resumes.
     * @example
     * // Create many Resumes
     * const resume = await prisma.resume.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Resumes and only return the `id`
     * const resumeWithIdOnly = await prisma.resume.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResumeCreateManyAndReturnArgs>(args?: SelectSubset<T, ResumeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Resume.
     * @param {ResumeDeleteArgs} args - Arguments to delete one Resume.
     * @example
     * // Delete one Resume
     * const Resume = await prisma.resume.delete({
     *   where: {
     *     // ... filter to delete one Resume
     *   }
     * })
     * 
     */
    delete<T extends ResumeDeleteArgs>(args: SelectSubset<T, ResumeDeleteArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Resume.
     * @param {ResumeUpdateArgs} args - Arguments to update one Resume.
     * @example
     * // Update one Resume
     * const resume = await prisma.resume.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResumeUpdateArgs>(args: SelectSubset<T, ResumeUpdateArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Resumes.
     * @param {ResumeDeleteManyArgs} args - Arguments to filter Resumes to delete.
     * @example
     * // Delete a few Resumes
     * const { count } = await prisma.resume.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResumeDeleteManyArgs>(args?: SelectSubset<T, ResumeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Resumes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Resumes
     * const resume = await prisma.resume.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResumeUpdateManyArgs>(args: SelectSubset<T, ResumeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Resumes and returns the data updated in the database.
     * @param {ResumeUpdateManyAndReturnArgs} args - Arguments to update many Resumes.
     * @example
     * // Update many Resumes
     * const resume = await prisma.resume.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Resumes and only return the `id`
     * const resumeWithIdOnly = await prisma.resume.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResumeUpdateManyAndReturnArgs>(args: SelectSubset<T, ResumeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Resume.
     * @param {ResumeUpsertArgs} args - Arguments to update or create a Resume.
     * @example
     * // Update or create a Resume
     * const resume = await prisma.resume.upsert({
     *   create: {
     *     // ... data to create a Resume
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Resume we want to update
     *   }
     * })
     */
    upsert<T extends ResumeUpsertArgs>(args: SelectSubset<T, ResumeUpsertArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Resumes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeCountArgs} args - Arguments to filter Resumes to count.
     * @example
     * // Count the number of Resumes
     * const count = await prisma.resume.count({
     *   where: {
     *     // ... the filter for the Resumes we want to count
     *   }
     * })
    **/
    count<T extends ResumeCountArgs>(
      args?: Subset<T, ResumeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResumeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Resume.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResumeAggregateArgs>(args: Subset<T, ResumeAggregateArgs>): Prisma.PrismaPromise<GetResumeAggregateType<T>>

    /**
     * Group by Resume.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResumeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResumeGroupByArgs['orderBy'] }
        : { orderBy?: ResumeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResumeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResumeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Resume model
   */
  readonly fields: ResumeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Resume.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResumeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    candidate<T extends CandidateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CandidateDefaultArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    applications<T extends Resume$applicationsArgs<ExtArgs> = {}>(args?: Subset<T, Resume$applicationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Resume model
   */
  interface ResumeFieldRefs {
    readonly id: FieldRef<"Resume", 'String'>
    readonly companyId: FieldRef<"Resume", 'String'>
    readonly candidateId: FieldRef<"Resume", 'String'>
    readonly originalFileName: FieldRef<"Resume", 'String'>
    readonly mimeType: FieldRef<"Resume", 'String'>
    readonly fileSizeBytes: FieldRef<"Resume", 'Int'>
    readonly storageProvider: FieldRef<"Resume", 'StorageProvider'>
    readonly storageKey: FieldRef<"Resume", 'String'>
    readonly fileUrl: FieldRef<"Resume", 'String'>
    readonly checksumSha256: FieldRef<"Resume", 'String'>
    readonly parsingStatus: FieldRef<"Resume", 'ParsingStatus'>
    readonly createdAt: FieldRef<"Resume", 'DateTime'>
    readonly updatedAt: FieldRef<"Resume", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Resume findUnique
   */
  export type ResumeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resume to fetch.
     */
    where: ResumeWhereUniqueInput
  }

  /**
   * Resume findUniqueOrThrow
   */
  export type ResumeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resume to fetch.
     */
    where: ResumeWhereUniqueInput
  }

  /**
   * Resume findFirst
   */
  export type ResumeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resume to fetch.
     */
    where?: ResumeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Resumes to fetch.
     */
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Resumes.
     */
    cursor?: ResumeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Resumes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Resumes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Resumes.
     */
    distinct?: ResumeScalarFieldEnum | ResumeScalarFieldEnum[]
  }

  /**
   * Resume findFirstOrThrow
   */
  export type ResumeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resume to fetch.
     */
    where?: ResumeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Resumes to fetch.
     */
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Resumes.
     */
    cursor?: ResumeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Resumes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Resumes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Resumes.
     */
    distinct?: ResumeScalarFieldEnum | ResumeScalarFieldEnum[]
  }

  /**
   * Resume findMany
   */
  export type ResumeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter, which Resumes to fetch.
     */
    where?: ResumeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Resumes to fetch.
     */
    orderBy?: ResumeOrderByWithRelationInput | ResumeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Resumes.
     */
    cursor?: ResumeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Resumes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Resumes.
     */
    skip?: number
    distinct?: ResumeScalarFieldEnum | ResumeScalarFieldEnum[]
  }

  /**
   * Resume create
   */
  export type ResumeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * The data needed to create a Resume.
     */
    data: XOR<ResumeCreateInput, ResumeUncheckedCreateInput>
  }

  /**
   * Resume createMany
   */
  export type ResumeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Resumes.
     */
    data: ResumeCreateManyInput | ResumeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Resume createManyAndReturn
   */
  export type ResumeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * The data used to create many Resumes.
     */
    data: ResumeCreateManyInput | ResumeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Resume update
   */
  export type ResumeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * The data needed to update a Resume.
     */
    data: XOR<ResumeUpdateInput, ResumeUncheckedUpdateInput>
    /**
     * Choose, which Resume to update.
     */
    where: ResumeWhereUniqueInput
  }

  /**
   * Resume updateMany
   */
  export type ResumeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Resumes.
     */
    data: XOR<ResumeUpdateManyMutationInput, ResumeUncheckedUpdateManyInput>
    /**
     * Filter which Resumes to update
     */
    where?: ResumeWhereInput
    /**
     * Limit how many Resumes to update.
     */
    limit?: number
  }

  /**
   * Resume updateManyAndReturn
   */
  export type ResumeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * The data used to update Resumes.
     */
    data: XOR<ResumeUpdateManyMutationInput, ResumeUncheckedUpdateManyInput>
    /**
     * Filter which Resumes to update
     */
    where?: ResumeWhereInput
    /**
     * Limit how many Resumes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Resume upsert
   */
  export type ResumeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * The filter to search for the Resume to update in case it exists.
     */
    where: ResumeWhereUniqueInput
    /**
     * In case the Resume found by the `where` argument doesn't exist, create a new Resume with this data.
     */
    create: XOR<ResumeCreateInput, ResumeUncheckedCreateInput>
    /**
     * In case the Resume was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResumeUpdateInput, ResumeUncheckedUpdateInput>
  }

  /**
   * Resume delete
   */
  export type ResumeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    /**
     * Filter which Resume to delete.
     */
    where: ResumeWhereUniqueInput
  }

  /**
   * Resume deleteMany
   */
  export type ResumeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Resumes to delete
     */
    where?: ResumeWhereInput
    /**
     * Limit how many Resumes to delete.
     */
    limit?: number
  }

  /**
   * Resume.applications
   */
  export type Resume$applicationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    where?: ApplicationWhereInput
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    cursor?: ApplicationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Resume without action
   */
  export type ResumeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
  }


  /**
   * Model Application
   */

  export type AggregateApplication = {
    _count: ApplicationCountAggregateOutputType | null
    _avg: ApplicationAvgAggregateOutputType | null
    _sum: ApplicationSumAggregateOutputType | null
    _min: ApplicationMinAggregateOutputType | null
    _max: ApplicationMaxAggregateOutputType | null
  }

  export type ApplicationAvgAggregateOutputType = {
    aiMatchScore: number | null
  }

  export type ApplicationSumAggregateOutputType = {
    aiMatchScore: number | null
  }

  export type ApplicationMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    candidateId: string | null
    resumeId: string | null
    status: $Enums.ApplicationStatus | null
    aiMatchScore: number | null
    recruiterNotes: string | null
    reviewedByUserId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ApplicationMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    candidateId: string | null
    resumeId: string | null
    status: $Enums.ApplicationStatus | null
    aiMatchScore: number | null
    recruiterNotes: string | null
    reviewedByUserId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ApplicationCountAggregateOutputType = {
    id: number
    companyId: number
    jobId: number
    candidateId: number
    resumeId: number
    status: number
    aiMatchScore: number
    recruiterNotes: number
    reviewedByUserId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ApplicationAvgAggregateInputType = {
    aiMatchScore?: true
  }

  export type ApplicationSumAggregateInputType = {
    aiMatchScore?: true
  }

  export type ApplicationMinAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    resumeId?: true
    status?: true
    aiMatchScore?: true
    recruiterNotes?: true
    reviewedByUserId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ApplicationMaxAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    resumeId?: true
    status?: true
    aiMatchScore?: true
    recruiterNotes?: true
    reviewedByUserId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ApplicationCountAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    resumeId?: true
    status?: true
    aiMatchScore?: true
    recruiterNotes?: true
    reviewedByUserId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ApplicationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Application to aggregate.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Applications
    **/
    _count?: true | ApplicationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ApplicationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ApplicationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApplicationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApplicationMaxAggregateInputType
  }

  export type GetApplicationAggregateType<T extends ApplicationAggregateArgs> = {
        [P in keyof T & keyof AggregateApplication]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApplication[P]>
      : GetScalarType<T[P], AggregateApplication[P]>
  }




  export type ApplicationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicationWhereInput
    orderBy?: ApplicationOrderByWithAggregationInput | ApplicationOrderByWithAggregationInput[]
    by: ApplicationScalarFieldEnum[] | ApplicationScalarFieldEnum
    having?: ApplicationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApplicationCountAggregateInputType | true
    _avg?: ApplicationAvgAggregateInputType
    _sum?: ApplicationSumAggregateInputType
    _min?: ApplicationMinAggregateInputType
    _max?: ApplicationMaxAggregateInputType
  }

  export type ApplicationGroupByOutputType = {
    id: string
    companyId: string
    jobId: string
    candidateId: string
    resumeId: string | null
    status: $Enums.ApplicationStatus
    aiMatchScore: number | null
    recruiterNotes: string | null
    reviewedByUserId: string | null
    createdAt: Date
    updatedAt: Date
    _count: ApplicationCountAggregateOutputType | null
    _avg: ApplicationAvgAggregateOutputType | null
    _sum: ApplicationSumAggregateOutputType | null
    _min: ApplicationMinAggregateOutputType | null
    _max: ApplicationMaxAggregateOutputType | null
  }

  type GetApplicationGroupByPayload<T extends ApplicationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApplicationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApplicationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApplicationGroupByOutputType[P]>
            : GetScalarType<T[P], ApplicationGroupByOutputType[P]>
        }
      >
    >


  export type ApplicationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    resumeId?: boolean
    status?: boolean
    aiMatchScore?: boolean
    recruiterNotes?: boolean
    reviewedByUserId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
    resume?: boolean | Application$resumeArgs<ExtArgs>
    statusHistory?: boolean | Application$statusHistoryArgs<ExtArgs>
    _count?: boolean | ApplicationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["application"]>

  export type ApplicationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    resumeId?: boolean
    status?: boolean
    aiMatchScore?: boolean
    recruiterNotes?: boolean
    reviewedByUserId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
    resume?: boolean | Application$resumeArgs<ExtArgs>
  }, ExtArgs["result"]["application"]>

  export type ApplicationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    resumeId?: boolean
    status?: boolean
    aiMatchScore?: boolean
    recruiterNotes?: boolean
    reviewedByUserId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
    resume?: boolean | Application$resumeArgs<ExtArgs>
  }, ExtArgs["result"]["application"]>

  export type ApplicationSelectScalar = {
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    resumeId?: boolean
    status?: boolean
    aiMatchScore?: boolean
    recruiterNotes?: boolean
    reviewedByUserId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ApplicationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "jobId" | "candidateId" | "resumeId" | "status" | "aiMatchScore" | "recruiterNotes" | "reviewedByUserId" | "createdAt" | "updatedAt", ExtArgs["result"]["application"]>
  export type ApplicationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
    resume?: boolean | Application$resumeArgs<ExtArgs>
    statusHistory?: boolean | Application$statusHistoryArgs<ExtArgs>
    _count?: boolean | ApplicationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ApplicationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
    resume?: boolean | Application$resumeArgs<ExtArgs>
  }
  export type ApplicationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
    resume?: boolean | Application$resumeArgs<ExtArgs>
  }

  export type $ApplicationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Application"
    objects: {
      candidate: Prisma.$CandidatePayload<ExtArgs>
      resume: Prisma.$ResumePayload<ExtArgs> | null
      statusHistory: Prisma.$ApplicationStatusHistoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      jobId: string
      candidateId: string
      resumeId: string | null
      status: $Enums.ApplicationStatus
      aiMatchScore: number | null
      recruiterNotes: string | null
      reviewedByUserId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["application"]>
    composites: {}
  }

  type ApplicationGetPayload<S extends boolean | null | undefined | ApplicationDefaultArgs> = $Result.GetResult<Prisma.$ApplicationPayload, S>

  type ApplicationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ApplicationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ApplicationCountAggregateInputType | true
    }

  export interface ApplicationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Application'], meta: { name: 'Application' } }
    /**
     * Find zero or one Application that matches the filter.
     * @param {ApplicationFindUniqueArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApplicationFindUniqueArgs>(args: SelectSubset<T, ApplicationFindUniqueArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Application that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ApplicationFindUniqueOrThrowArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApplicationFindUniqueOrThrowArgs>(args: SelectSubset<T, ApplicationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Application that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindFirstArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApplicationFindFirstArgs>(args?: SelectSubset<T, ApplicationFindFirstArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Application that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindFirstOrThrowArgs} args - Arguments to find a Application
     * @example
     * // Get one Application
     * const application = await prisma.application.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApplicationFindFirstOrThrowArgs>(args?: SelectSubset<T, ApplicationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Applications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Applications
     * const applications = await prisma.application.findMany()
     * 
     * // Get first 10 Applications
     * const applications = await prisma.application.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const applicationWithIdOnly = await prisma.application.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApplicationFindManyArgs>(args?: SelectSubset<T, ApplicationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Application.
     * @param {ApplicationCreateArgs} args - Arguments to create a Application.
     * @example
     * // Create one Application
     * const Application = await prisma.application.create({
     *   data: {
     *     // ... data to create a Application
     *   }
     * })
     * 
     */
    create<T extends ApplicationCreateArgs>(args: SelectSubset<T, ApplicationCreateArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Applications.
     * @param {ApplicationCreateManyArgs} args - Arguments to create many Applications.
     * @example
     * // Create many Applications
     * const application = await prisma.application.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApplicationCreateManyArgs>(args?: SelectSubset<T, ApplicationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Applications and returns the data saved in the database.
     * @param {ApplicationCreateManyAndReturnArgs} args - Arguments to create many Applications.
     * @example
     * // Create many Applications
     * const application = await prisma.application.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Applications and only return the `id`
     * const applicationWithIdOnly = await prisma.application.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApplicationCreateManyAndReturnArgs>(args?: SelectSubset<T, ApplicationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Application.
     * @param {ApplicationDeleteArgs} args - Arguments to delete one Application.
     * @example
     * // Delete one Application
     * const Application = await prisma.application.delete({
     *   where: {
     *     // ... filter to delete one Application
     *   }
     * })
     * 
     */
    delete<T extends ApplicationDeleteArgs>(args: SelectSubset<T, ApplicationDeleteArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Application.
     * @param {ApplicationUpdateArgs} args - Arguments to update one Application.
     * @example
     * // Update one Application
     * const application = await prisma.application.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApplicationUpdateArgs>(args: SelectSubset<T, ApplicationUpdateArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Applications.
     * @param {ApplicationDeleteManyArgs} args - Arguments to filter Applications to delete.
     * @example
     * // Delete a few Applications
     * const { count } = await prisma.application.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApplicationDeleteManyArgs>(args?: SelectSubset<T, ApplicationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Applications
     * const application = await prisma.application.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApplicationUpdateManyArgs>(args: SelectSubset<T, ApplicationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applications and returns the data updated in the database.
     * @param {ApplicationUpdateManyAndReturnArgs} args - Arguments to update many Applications.
     * @example
     * // Update many Applications
     * const application = await prisma.application.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Applications and only return the `id`
     * const applicationWithIdOnly = await prisma.application.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ApplicationUpdateManyAndReturnArgs>(args: SelectSubset<T, ApplicationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Application.
     * @param {ApplicationUpsertArgs} args - Arguments to update or create a Application.
     * @example
     * // Update or create a Application
     * const application = await prisma.application.upsert({
     *   create: {
     *     // ... data to create a Application
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Application we want to update
     *   }
     * })
     */
    upsert<T extends ApplicationUpsertArgs>(args: SelectSubset<T, ApplicationUpsertArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Applications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationCountArgs} args - Arguments to filter Applications to count.
     * @example
     * // Count the number of Applications
     * const count = await prisma.application.count({
     *   where: {
     *     // ... the filter for the Applications we want to count
     *   }
     * })
    **/
    count<T extends ApplicationCountArgs>(
      args?: Subset<T, ApplicationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApplicationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Application.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApplicationAggregateArgs>(args: Subset<T, ApplicationAggregateArgs>): Prisma.PrismaPromise<GetApplicationAggregateType<T>>

    /**
     * Group by Application.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApplicationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApplicationGroupByArgs['orderBy'] }
        : { orderBy?: ApplicationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApplicationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApplicationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Application model
   */
  readonly fields: ApplicationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Application.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApplicationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    candidate<T extends CandidateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CandidateDefaultArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    resume<T extends Application$resumeArgs<ExtArgs> = {}>(args?: Subset<T, Application$resumeArgs<ExtArgs>>): Prisma__ResumeClient<$Result.GetResult<Prisma.$ResumePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    statusHistory<T extends Application$statusHistoryArgs<ExtArgs> = {}>(args?: Subset<T, Application$statusHistoryArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Application model
   */
  interface ApplicationFieldRefs {
    readonly id: FieldRef<"Application", 'String'>
    readonly companyId: FieldRef<"Application", 'String'>
    readonly jobId: FieldRef<"Application", 'String'>
    readonly candidateId: FieldRef<"Application", 'String'>
    readonly resumeId: FieldRef<"Application", 'String'>
    readonly status: FieldRef<"Application", 'ApplicationStatus'>
    readonly aiMatchScore: FieldRef<"Application", 'Float'>
    readonly recruiterNotes: FieldRef<"Application", 'String'>
    readonly reviewedByUserId: FieldRef<"Application", 'String'>
    readonly createdAt: FieldRef<"Application", 'DateTime'>
    readonly updatedAt: FieldRef<"Application", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Application findUnique
   */
  export type ApplicationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application findUniqueOrThrow
   */
  export type ApplicationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application findFirst
   */
  export type ApplicationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Applications.
     */
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application findFirstOrThrow
   */
  export type ApplicationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Application to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Applications.
     */
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application findMany
   */
  export type ApplicationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter, which Applications to fetch.
     */
    where?: ApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Applications to fetch.
     */
    orderBy?: ApplicationOrderByWithRelationInput | ApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Applications.
     */
    cursor?: ApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Applications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Applications.
     */
    skip?: number
    distinct?: ApplicationScalarFieldEnum | ApplicationScalarFieldEnum[]
  }

  /**
   * Application create
   */
  export type ApplicationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The data needed to create a Application.
     */
    data: XOR<ApplicationCreateInput, ApplicationUncheckedCreateInput>
  }

  /**
   * Application createMany
   */
  export type ApplicationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Applications.
     */
    data: ApplicationCreateManyInput | ApplicationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Application createManyAndReturn
   */
  export type ApplicationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * The data used to create many Applications.
     */
    data: ApplicationCreateManyInput | ApplicationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Application update
   */
  export type ApplicationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The data needed to update a Application.
     */
    data: XOR<ApplicationUpdateInput, ApplicationUncheckedUpdateInput>
    /**
     * Choose, which Application to update.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application updateMany
   */
  export type ApplicationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Applications.
     */
    data: XOR<ApplicationUpdateManyMutationInput, ApplicationUncheckedUpdateManyInput>
    /**
     * Filter which Applications to update
     */
    where?: ApplicationWhereInput
    /**
     * Limit how many Applications to update.
     */
    limit?: number
  }

  /**
   * Application updateManyAndReturn
   */
  export type ApplicationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * The data used to update Applications.
     */
    data: XOR<ApplicationUpdateManyMutationInput, ApplicationUncheckedUpdateManyInput>
    /**
     * Filter which Applications to update
     */
    where?: ApplicationWhereInput
    /**
     * Limit how many Applications to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Application upsert
   */
  export type ApplicationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * The filter to search for the Application to update in case it exists.
     */
    where: ApplicationWhereUniqueInput
    /**
     * In case the Application found by the `where` argument doesn't exist, create a new Application with this data.
     */
    create: XOR<ApplicationCreateInput, ApplicationUncheckedCreateInput>
    /**
     * In case the Application was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApplicationUpdateInput, ApplicationUncheckedUpdateInput>
  }

  /**
   * Application delete
   */
  export type ApplicationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
    /**
     * Filter which Application to delete.
     */
    where: ApplicationWhereUniqueInput
  }

  /**
   * Application deleteMany
   */
  export type ApplicationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Applications to delete
     */
    where?: ApplicationWhereInput
    /**
     * Limit how many Applications to delete.
     */
    limit?: number
  }

  /**
   * Application.resume
   */
  export type Application$resumeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Resume
     */
    select?: ResumeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Resume
     */
    omit?: ResumeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeInclude<ExtArgs> | null
    where?: ResumeWhereInput
  }

  /**
   * Application.statusHistory
   */
  export type Application$statusHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    where?: ApplicationStatusHistoryWhereInput
    orderBy?: ApplicationStatusHistoryOrderByWithRelationInput | ApplicationStatusHistoryOrderByWithRelationInput[]
    cursor?: ApplicationStatusHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ApplicationStatusHistoryScalarFieldEnum | ApplicationStatusHistoryScalarFieldEnum[]
  }

  /**
   * Application without action
   */
  export type ApplicationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Application
     */
    select?: ApplicationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Application
     */
    omit?: ApplicationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationInclude<ExtArgs> | null
  }


  /**
   * Model ApplicationStatusHistory
   */

  export type AggregateApplicationStatusHistory = {
    _count: ApplicationStatusHistoryCountAggregateOutputType | null
    _min: ApplicationStatusHistoryMinAggregateOutputType | null
    _max: ApplicationStatusHistoryMaxAggregateOutputType | null
  }

  export type ApplicationStatusHistoryMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    applicationId: string | null
    fromStatus: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus | null
    changedByUserId: string | null
    reason: string | null
    createdAt: Date | null
  }

  export type ApplicationStatusHistoryMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    applicationId: string | null
    fromStatus: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus | null
    changedByUserId: string | null
    reason: string | null
    createdAt: Date | null
  }

  export type ApplicationStatusHistoryCountAggregateOutputType = {
    id: number
    companyId: number
    applicationId: number
    fromStatus: number
    toStatus: number
    changedByUserId: number
    reason: number
    createdAt: number
    _all: number
  }


  export type ApplicationStatusHistoryMinAggregateInputType = {
    id?: true
    companyId?: true
    applicationId?: true
    fromStatus?: true
    toStatus?: true
    changedByUserId?: true
    reason?: true
    createdAt?: true
  }

  export type ApplicationStatusHistoryMaxAggregateInputType = {
    id?: true
    companyId?: true
    applicationId?: true
    fromStatus?: true
    toStatus?: true
    changedByUserId?: true
    reason?: true
    createdAt?: true
  }

  export type ApplicationStatusHistoryCountAggregateInputType = {
    id?: true
    companyId?: true
    applicationId?: true
    fromStatus?: true
    toStatus?: true
    changedByUserId?: true
    reason?: true
    createdAt?: true
    _all?: true
  }

  export type ApplicationStatusHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ApplicationStatusHistory to aggregate.
     */
    where?: ApplicationStatusHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApplicationStatusHistories to fetch.
     */
    orderBy?: ApplicationStatusHistoryOrderByWithRelationInput | ApplicationStatusHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApplicationStatusHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApplicationStatusHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApplicationStatusHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ApplicationStatusHistories
    **/
    _count?: true | ApplicationStatusHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApplicationStatusHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApplicationStatusHistoryMaxAggregateInputType
  }

  export type GetApplicationStatusHistoryAggregateType<T extends ApplicationStatusHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateApplicationStatusHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApplicationStatusHistory[P]>
      : GetScalarType<T[P], AggregateApplicationStatusHistory[P]>
  }




  export type ApplicationStatusHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplicationStatusHistoryWhereInput
    orderBy?: ApplicationStatusHistoryOrderByWithAggregationInput | ApplicationStatusHistoryOrderByWithAggregationInput[]
    by: ApplicationStatusHistoryScalarFieldEnum[] | ApplicationStatusHistoryScalarFieldEnum
    having?: ApplicationStatusHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApplicationStatusHistoryCountAggregateInputType | true
    _min?: ApplicationStatusHistoryMinAggregateInputType
    _max?: ApplicationStatusHistoryMaxAggregateInputType
  }

  export type ApplicationStatusHistoryGroupByOutputType = {
    id: string
    companyId: string
    applicationId: string
    fromStatus: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus
    changedByUserId: string
    reason: string | null
    createdAt: Date
    _count: ApplicationStatusHistoryCountAggregateOutputType | null
    _min: ApplicationStatusHistoryMinAggregateOutputType | null
    _max: ApplicationStatusHistoryMaxAggregateOutputType | null
  }

  type GetApplicationStatusHistoryGroupByPayload<T extends ApplicationStatusHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApplicationStatusHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApplicationStatusHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApplicationStatusHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], ApplicationStatusHistoryGroupByOutputType[P]>
        }
      >
    >


  export type ApplicationStatusHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    applicationId?: boolean
    fromStatus?: boolean
    toStatus?: boolean
    changedByUserId?: boolean
    reason?: boolean
    createdAt?: boolean
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["applicationStatusHistory"]>

  export type ApplicationStatusHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    applicationId?: boolean
    fromStatus?: boolean
    toStatus?: boolean
    changedByUserId?: boolean
    reason?: boolean
    createdAt?: boolean
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["applicationStatusHistory"]>

  export type ApplicationStatusHistorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    applicationId?: boolean
    fromStatus?: boolean
    toStatus?: boolean
    changedByUserId?: boolean
    reason?: boolean
    createdAt?: boolean
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["applicationStatusHistory"]>

  export type ApplicationStatusHistorySelectScalar = {
    id?: boolean
    companyId?: boolean
    applicationId?: boolean
    fromStatus?: boolean
    toStatus?: boolean
    changedByUserId?: boolean
    reason?: boolean
    createdAt?: boolean
  }

  export type ApplicationStatusHistoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "applicationId" | "fromStatus" | "toStatus" | "changedByUserId" | "reason" | "createdAt", ExtArgs["result"]["applicationStatusHistory"]>
  export type ApplicationStatusHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }
  export type ApplicationStatusHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }
  export type ApplicationStatusHistoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    application?: boolean | ApplicationDefaultArgs<ExtArgs>
  }

  export type $ApplicationStatusHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ApplicationStatusHistory"
    objects: {
      application: Prisma.$ApplicationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      applicationId: string
      fromStatus: $Enums.ApplicationStatus | null
      toStatus: $Enums.ApplicationStatus
      changedByUserId: string
      reason: string | null
      createdAt: Date
    }, ExtArgs["result"]["applicationStatusHistory"]>
    composites: {}
  }

  type ApplicationStatusHistoryGetPayload<S extends boolean | null | undefined | ApplicationStatusHistoryDefaultArgs> = $Result.GetResult<Prisma.$ApplicationStatusHistoryPayload, S>

  type ApplicationStatusHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ApplicationStatusHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ApplicationStatusHistoryCountAggregateInputType | true
    }

  export interface ApplicationStatusHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ApplicationStatusHistory'], meta: { name: 'ApplicationStatusHistory' } }
    /**
     * Find zero or one ApplicationStatusHistory that matches the filter.
     * @param {ApplicationStatusHistoryFindUniqueArgs} args - Arguments to find a ApplicationStatusHistory
     * @example
     * // Get one ApplicationStatusHistory
     * const applicationStatusHistory = await prisma.applicationStatusHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApplicationStatusHistoryFindUniqueArgs>(args: SelectSubset<T, ApplicationStatusHistoryFindUniqueArgs<ExtArgs>>): Prisma__ApplicationStatusHistoryClient<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ApplicationStatusHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ApplicationStatusHistoryFindUniqueOrThrowArgs} args - Arguments to find a ApplicationStatusHistory
     * @example
     * // Get one ApplicationStatusHistory
     * const applicationStatusHistory = await prisma.applicationStatusHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApplicationStatusHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, ApplicationStatusHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApplicationStatusHistoryClient<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ApplicationStatusHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationStatusHistoryFindFirstArgs} args - Arguments to find a ApplicationStatusHistory
     * @example
     * // Get one ApplicationStatusHistory
     * const applicationStatusHistory = await prisma.applicationStatusHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApplicationStatusHistoryFindFirstArgs>(args?: SelectSubset<T, ApplicationStatusHistoryFindFirstArgs<ExtArgs>>): Prisma__ApplicationStatusHistoryClient<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ApplicationStatusHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationStatusHistoryFindFirstOrThrowArgs} args - Arguments to find a ApplicationStatusHistory
     * @example
     * // Get one ApplicationStatusHistory
     * const applicationStatusHistory = await prisma.applicationStatusHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApplicationStatusHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, ApplicationStatusHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApplicationStatusHistoryClient<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ApplicationStatusHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationStatusHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ApplicationStatusHistories
     * const applicationStatusHistories = await prisma.applicationStatusHistory.findMany()
     * 
     * // Get first 10 ApplicationStatusHistories
     * const applicationStatusHistories = await prisma.applicationStatusHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const applicationStatusHistoryWithIdOnly = await prisma.applicationStatusHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApplicationStatusHistoryFindManyArgs>(args?: SelectSubset<T, ApplicationStatusHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ApplicationStatusHistory.
     * @param {ApplicationStatusHistoryCreateArgs} args - Arguments to create a ApplicationStatusHistory.
     * @example
     * // Create one ApplicationStatusHistory
     * const ApplicationStatusHistory = await prisma.applicationStatusHistory.create({
     *   data: {
     *     // ... data to create a ApplicationStatusHistory
     *   }
     * })
     * 
     */
    create<T extends ApplicationStatusHistoryCreateArgs>(args: SelectSubset<T, ApplicationStatusHistoryCreateArgs<ExtArgs>>): Prisma__ApplicationStatusHistoryClient<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ApplicationStatusHistories.
     * @param {ApplicationStatusHistoryCreateManyArgs} args - Arguments to create many ApplicationStatusHistories.
     * @example
     * // Create many ApplicationStatusHistories
     * const applicationStatusHistory = await prisma.applicationStatusHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApplicationStatusHistoryCreateManyArgs>(args?: SelectSubset<T, ApplicationStatusHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ApplicationStatusHistories and returns the data saved in the database.
     * @param {ApplicationStatusHistoryCreateManyAndReturnArgs} args - Arguments to create many ApplicationStatusHistories.
     * @example
     * // Create many ApplicationStatusHistories
     * const applicationStatusHistory = await prisma.applicationStatusHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ApplicationStatusHistories and only return the `id`
     * const applicationStatusHistoryWithIdOnly = await prisma.applicationStatusHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApplicationStatusHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, ApplicationStatusHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ApplicationStatusHistory.
     * @param {ApplicationStatusHistoryDeleteArgs} args - Arguments to delete one ApplicationStatusHistory.
     * @example
     * // Delete one ApplicationStatusHistory
     * const ApplicationStatusHistory = await prisma.applicationStatusHistory.delete({
     *   where: {
     *     // ... filter to delete one ApplicationStatusHistory
     *   }
     * })
     * 
     */
    delete<T extends ApplicationStatusHistoryDeleteArgs>(args: SelectSubset<T, ApplicationStatusHistoryDeleteArgs<ExtArgs>>): Prisma__ApplicationStatusHistoryClient<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ApplicationStatusHistory.
     * @param {ApplicationStatusHistoryUpdateArgs} args - Arguments to update one ApplicationStatusHistory.
     * @example
     * // Update one ApplicationStatusHistory
     * const applicationStatusHistory = await prisma.applicationStatusHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApplicationStatusHistoryUpdateArgs>(args: SelectSubset<T, ApplicationStatusHistoryUpdateArgs<ExtArgs>>): Prisma__ApplicationStatusHistoryClient<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ApplicationStatusHistories.
     * @param {ApplicationStatusHistoryDeleteManyArgs} args - Arguments to filter ApplicationStatusHistories to delete.
     * @example
     * // Delete a few ApplicationStatusHistories
     * const { count } = await prisma.applicationStatusHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApplicationStatusHistoryDeleteManyArgs>(args?: SelectSubset<T, ApplicationStatusHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ApplicationStatusHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationStatusHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ApplicationStatusHistories
     * const applicationStatusHistory = await prisma.applicationStatusHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApplicationStatusHistoryUpdateManyArgs>(args: SelectSubset<T, ApplicationStatusHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ApplicationStatusHistories and returns the data updated in the database.
     * @param {ApplicationStatusHistoryUpdateManyAndReturnArgs} args - Arguments to update many ApplicationStatusHistories.
     * @example
     * // Update many ApplicationStatusHistories
     * const applicationStatusHistory = await prisma.applicationStatusHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ApplicationStatusHistories and only return the `id`
     * const applicationStatusHistoryWithIdOnly = await prisma.applicationStatusHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ApplicationStatusHistoryUpdateManyAndReturnArgs>(args: SelectSubset<T, ApplicationStatusHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ApplicationStatusHistory.
     * @param {ApplicationStatusHistoryUpsertArgs} args - Arguments to update or create a ApplicationStatusHistory.
     * @example
     * // Update or create a ApplicationStatusHistory
     * const applicationStatusHistory = await prisma.applicationStatusHistory.upsert({
     *   create: {
     *     // ... data to create a ApplicationStatusHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ApplicationStatusHistory we want to update
     *   }
     * })
     */
    upsert<T extends ApplicationStatusHistoryUpsertArgs>(args: SelectSubset<T, ApplicationStatusHistoryUpsertArgs<ExtArgs>>): Prisma__ApplicationStatusHistoryClient<$Result.GetResult<Prisma.$ApplicationStatusHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ApplicationStatusHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationStatusHistoryCountArgs} args - Arguments to filter ApplicationStatusHistories to count.
     * @example
     * // Count the number of ApplicationStatusHistories
     * const count = await prisma.applicationStatusHistory.count({
     *   where: {
     *     // ... the filter for the ApplicationStatusHistories we want to count
     *   }
     * })
    **/
    count<T extends ApplicationStatusHistoryCountArgs>(
      args?: Subset<T, ApplicationStatusHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApplicationStatusHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ApplicationStatusHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationStatusHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApplicationStatusHistoryAggregateArgs>(args: Subset<T, ApplicationStatusHistoryAggregateArgs>): Prisma.PrismaPromise<GetApplicationStatusHistoryAggregateType<T>>

    /**
     * Group by ApplicationStatusHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplicationStatusHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApplicationStatusHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApplicationStatusHistoryGroupByArgs['orderBy'] }
        : { orderBy?: ApplicationStatusHistoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApplicationStatusHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApplicationStatusHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ApplicationStatusHistory model
   */
  readonly fields: ApplicationStatusHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ApplicationStatusHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApplicationStatusHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    application<T extends ApplicationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ApplicationDefaultArgs<ExtArgs>>): Prisma__ApplicationClient<$Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ApplicationStatusHistory model
   */
  interface ApplicationStatusHistoryFieldRefs {
    readonly id: FieldRef<"ApplicationStatusHistory", 'String'>
    readonly companyId: FieldRef<"ApplicationStatusHistory", 'String'>
    readonly applicationId: FieldRef<"ApplicationStatusHistory", 'String'>
    readonly fromStatus: FieldRef<"ApplicationStatusHistory", 'ApplicationStatus'>
    readonly toStatus: FieldRef<"ApplicationStatusHistory", 'ApplicationStatus'>
    readonly changedByUserId: FieldRef<"ApplicationStatusHistory", 'String'>
    readonly reason: FieldRef<"ApplicationStatusHistory", 'String'>
    readonly createdAt: FieldRef<"ApplicationStatusHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ApplicationStatusHistory findUnique
   */
  export type ApplicationStatusHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ApplicationStatusHistory to fetch.
     */
    where: ApplicationStatusHistoryWhereUniqueInput
  }

  /**
   * ApplicationStatusHistory findUniqueOrThrow
   */
  export type ApplicationStatusHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ApplicationStatusHistory to fetch.
     */
    where: ApplicationStatusHistoryWhereUniqueInput
  }

  /**
   * ApplicationStatusHistory findFirst
   */
  export type ApplicationStatusHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ApplicationStatusHistory to fetch.
     */
    where?: ApplicationStatusHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApplicationStatusHistories to fetch.
     */
    orderBy?: ApplicationStatusHistoryOrderByWithRelationInput | ApplicationStatusHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ApplicationStatusHistories.
     */
    cursor?: ApplicationStatusHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApplicationStatusHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApplicationStatusHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ApplicationStatusHistories.
     */
    distinct?: ApplicationStatusHistoryScalarFieldEnum | ApplicationStatusHistoryScalarFieldEnum[]
  }

  /**
   * ApplicationStatusHistory findFirstOrThrow
   */
  export type ApplicationStatusHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ApplicationStatusHistory to fetch.
     */
    where?: ApplicationStatusHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApplicationStatusHistories to fetch.
     */
    orderBy?: ApplicationStatusHistoryOrderByWithRelationInput | ApplicationStatusHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ApplicationStatusHistories.
     */
    cursor?: ApplicationStatusHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApplicationStatusHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApplicationStatusHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ApplicationStatusHistories.
     */
    distinct?: ApplicationStatusHistoryScalarFieldEnum | ApplicationStatusHistoryScalarFieldEnum[]
  }

  /**
   * ApplicationStatusHistory findMany
   */
  export type ApplicationStatusHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ApplicationStatusHistories to fetch.
     */
    where?: ApplicationStatusHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApplicationStatusHistories to fetch.
     */
    orderBy?: ApplicationStatusHistoryOrderByWithRelationInput | ApplicationStatusHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ApplicationStatusHistories.
     */
    cursor?: ApplicationStatusHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApplicationStatusHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApplicationStatusHistories.
     */
    skip?: number
    distinct?: ApplicationStatusHistoryScalarFieldEnum | ApplicationStatusHistoryScalarFieldEnum[]
  }

  /**
   * ApplicationStatusHistory create
   */
  export type ApplicationStatusHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a ApplicationStatusHistory.
     */
    data: XOR<ApplicationStatusHistoryCreateInput, ApplicationStatusHistoryUncheckedCreateInput>
  }

  /**
   * ApplicationStatusHistory createMany
   */
  export type ApplicationStatusHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ApplicationStatusHistories.
     */
    data: ApplicationStatusHistoryCreateManyInput | ApplicationStatusHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ApplicationStatusHistory createManyAndReturn
   */
  export type ApplicationStatusHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * The data used to create many ApplicationStatusHistories.
     */
    data: ApplicationStatusHistoryCreateManyInput | ApplicationStatusHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ApplicationStatusHistory update
   */
  export type ApplicationStatusHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a ApplicationStatusHistory.
     */
    data: XOR<ApplicationStatusHistoryUpdateInput, ApplicationStatusHistoryUncheckedUpdateInput>
    /**
     * Choose, which ApplicationStatusHistory to update.
     */
    where: ApplicationStatusHistoryWhereUniqueInput
  }

  /**
   * ApplicationStatusHistory updateMany
   */
  export type ApplicationStatusHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ApplicationStatusHistories.
     */
    data: XOR<ApplicationStatusHistoryUpdateManyMutationInput, ApplicationStatusHistoryUncheckedUpdateManyInput>
    /**
     * Filter which ApplicationStatusHistories to update
     */
    where?: ApplicationStatusHistoryWhereInput
    /**
     * Limit how many ApplicationStatusHistories to update.
     */
    limit?: number
  }

  /**
   * ApplicationStatusHistory updateManyAndReturn
   */
  export type ApplicationStatusHistoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * The data used to update ApplicationStatusHistories.
     */
    data: XOR<ApplicationStatusHistoryUpdateManyMutationInput, ApplicationStatusHistoryUncheckedUpdateManyInput>
    /**
     * Filter which ApplicationStatusHistories to update
     */
    where?: ApplicationStatusHistoryWhereInput
    /**
     * Limit how many ApplicationStatusHistories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ApplicationStatusHistory upsert
   */
  export type ApplicationStatusHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the ApplicationStatusHistory to update in case it exists.
     */
    where: ApplicationStatusHistoryWhereUniqueInput
    /**
     * In case the ApplicationStatusHistory found by the `where` argument doesn't exist, create a new ApplicationStatusHistory with this data.
     */
    create: XOR<ApplicationStatusHistoryCreateInput, ApplicationStatusHistoryUncheckedCreateInput>
    /**
     * In case the ApplicationStatusHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApplicationStatusHistoryUpdateInput, ApplicationStatusHistoryUncheckedUpdateInput>
  }

  /**
   * ApplicationStatusHistory delete
   */
  export type ApplicationStatusHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
    /**
     * Filter which ApplicationStatusHistory to delete.
     */
    where: ApplicationStatusHistoryWhereUniqueInput
  }

  /**
   * ApplicationStatusHistory deleteMany
   */
  export type ApplicationStatusHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ApplicationStatusHistories to delete
     */
    where?: ApplicationStatusHistoryWhereInput
    /**
     * Limit how many ApplicationStatusHistories to delete.
     */
    limit?: number
  }

  /**
   * ApplicationStatusHistory without action
   */
  export type ApplicationStatusHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApplicationStatusHistory
     */
    select?: ApplicationStatusHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ApplicationStatusHistory
     */
    omit?: ApplicationStatusHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplicationStatusHistoryInclude<ExtArgs> | null
  }


  /**
   * Model CandidateActivity
   */

  export type AggregateCandidateActivity = {
    _count: CandidateActivityCountAggregateOutputType | null
    _min: CandidateActivityMinAggregateOutputType | null
    _max: CandidateActivityMaxAggregateOutputType | null
  }

  export type CandidateActivityMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    candidateId: string | null
    actorUserId: string | null
    actionType: string | null
    createdAt: Date | null
  }

  export type CandidateActivityMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    candidateId: string | null
    actorUserId: string | null
    actionType: string | null
    createdAt: Date | null
  }

  export type CandidateActivityCountAggregateOutputType = {
    id: number
    companyId: number
    candidateId: number
    actorUserId: number
    actionType: number
    metadata: number
    createdAt: number
    _all: number
  }


  export type CandidateActivityMinAggregateInputType = {
    id?: true
    companyId?: true
    candidateId?: true
    actorUserId?: true
    actionType?: true
    createdAt?: true
  }

  export type CandidateActivityMaxAggregateInputType = {
    id?: true
    companyId?: true
    candidateId?: true
    actorUserId?: true
    actionType?: true
    createdAt?: true
  }

  export type CandidateActivityCountAggregateInputType = {
    id?: true
    companyId?: true
    candidateId?: true
    actorUserId?: true
    actionType?: true
    metadata?: true
    createdAt?: true
    _all?: true
  }

  export type CandidateActivityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidateActivity to aggregate.
     */
    where?: CandidateActivityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateActivities to fetch.
     */
    orderBy?: CandidateActivityOrderByWithRelationInput | CandidateActivityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidateActivityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateActivities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateActivities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CandidateActivities
    **/
    _count?: true | CandidateActivityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidateActivityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidateActivityMaxAggregateInputType
  }

  export type GetCandidateActivityAggregateType<T extends CandidateActivityAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidateActivity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidateActivity[P]>
      : GetScalarType<T[P], AggregateCandidateActivity[P]>
  }




  export type CandidateActivityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateActivityWhereInput
    orderBy?: CandidateActivityOrderByWithAggregationInput | CandidateActivityOrderByWithAggregationInput[]
    by: CandidateActivityScalarFieldEnum[] | CandidateActivityScalarFieldEnum
    having?: CandidateActivityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidateActivityCountAggregateInputType | true
    _min?: CandidateActivityMinAggregateInputType
    _max?: CandidateActivityMaxAggregateInputType
  }

  export type CandidateActivityGroupByOutputType = {
    id: string
    companyId: string
    candidateId: string
    actorUserId: string | null
    actionType: string
    metadata: JsonValue | null
    createdAt: Date
    _count: CandidateActivityCountAggregateOutputType | null
    _min: CandidateActivityMinAggregateOutputType | null
    _max: CandidateActivityMaxAggregateOutputType | null
  }

  type GetCandidateActivityGroupByPayload<T extends CandidateActivityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidateActivityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidateActivityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidateActivityGroupByOutputType[P]>
            : GetScalarType<T[P], CandidateActivityGroupByOutputType[P]>
        }
      >
    >


  export type CandidateActivitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    candidateId?: boolean
    actorUserId?: boolean
    actionType?: boolean
    metadata?: boolean
    createdAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidateActivity"]>

  export type CandidateActivitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    candidateId?: boolean
    actorUserId?: boolean
    actionType?: boolean
    metadata?: boolean
    createdAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidateActivity"]>

  export type CandidateActivitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    candidateId?: boolean
    actorUserId?: boolean
    actionType?: boolean
    metadata?: boolean
    createdAt?: boolean
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidateActivity"]>

  export type CandidateActivitySelectScalar = {
    id?: boolean
    companyId?: boolean
    candidateId?: boolean
    actorUserId?: boolean
    actionType?: boolean
    metadata?: boolean
    createdAt?: boolean
  }

  export type CandidateActivityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "candidateId" | "actorUserId" | "actionType" | "metadata" | "createdAt", ExtArgs["result"]["candidateActivity"]>
  export type CandidateActivityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }
  export type CandidateActivityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }
  export type CandidateActivityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }

  export type $CandidateActivityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CandidateActivity"
    objects: {
      candidate: Prisma.$CandidatePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      candidateId: string
      actorUserId: string | null
      actionType: string
      metadata: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["candidateActivity"]>
    composites: {}
  }

  type CandidateActivityGetPayload<S extends boolean | null | undefined | CandidateActivityDefaultArgs> = $Result.GetResult<Prisma.$CandidateActivityPayload, S>

  type CandidateActivityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CandidateActivityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CandidateActivityCountAggregateInputType | true
    }

  export interface CandidateActivityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CandidateActivity'], meta: { name: 'CandidateActivity' } }
    /**
     * Find zero or one CandidateActivity that matches the filter.
     * @param {CandidateActivityFindUniqueArgs} args - Arguments to find a CandidateActivity
     * @example
     * // Get one CandidateActivity
     * const candidateActivity = await prisma.candidateActivity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidateActivityFindUniqueArgs>(args: SelectSubset<T, CandidateActivityFindUniqueArgs<ExtArgs>>): Prisma__CandidateActivityClient<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CandidateActivity that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CandidateActivityFindUniqueOrThrowArgs} args - Arguments to find a CandidateActivity
     * @example
     * // Get one CandidateActivity
     * const candidateActivity = await prisma.candidateActivity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidateActivityFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidateActivityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidateActivityClient<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CandidateActivity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateActivityFindFirstArgs} args - Arguments to find a CandidateActivity
     * @example
     * // Get one CandidateActivity
     * const candidateActivity = await prisma.candidateActivity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidateActivityFindFirstArgs>(args?: SelectSubset<T, CandidateActivityFindFirstArgs<ExtArgs>>): Prisma__CandidateActivityClient<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CandidateActivity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateActivityFindFirstOrThrowArgs} args - Arguments to find a CandidateActivity
     * @example
     * // Get one CandidateActivity
     * const candidateActivity = await prisma.candidateActivity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidateActivityFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidateActivityFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidateActivityClient<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CandidateActivities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateActivityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CandidateActivities
     * const candidateActivities = await prisma.candidateActivity.findMany()
     * 
     * // Get first 10 CandidateActivities
     * const candidateActivities = await prisma.candidateActivity.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const candidateActivityWithIdOnly = await prisma.candidateActivity.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CandidateActivityFindManyArgs>(args?: SelectSubset<T, CandidateActivityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CandidateActivity.
     * @param {CandidateActivityCreateArgs} args - Arguments to create a CandidateActivity.
     * @example
     * // Create one CandidateActivity
     * const CandidateActivity = await prisma.candidateActivity.create({
     *   data: {
     *     // ... data to create a CandidateActivity
     *   }
     * })
     * 
     */
    create<T extends CandidateActivityCreateArgs>(args: SelectSubset<T, CandidateActivityCreateArgs<ExtArgs>>): Prisma__CandidateActivityClient<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CandidateActivities.
     * @param {CandidateActivityCreateManyArgs} args - Arguments to create many CandidateActivities.
     * @example
     * // Create many CandidateActivities
     * const candidateActivity = await prisma.candidateActivity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidateActivityCreateManyArgs>(args?: SelectSubset<T, CandidateActivityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CandidateActivities and returns the data saved in the database.
     * @param {CandidateActivityCreateManyAndReturnArgs} args - Arguments to create many CandidateActivities.
     * @example
     * // Create many CandidateActivities
     * const candidateActivity = await prisma.candidateActivity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CandidateActivities and only return the `id`
     * const candidateActivityWithIdOnly = await prisma.candidateActivity.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidateActivityCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidateActivityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CandidateActivity.
     * @param {CandidateActivityDeleteArgs} args - Arguments to delete one CandidateActivity.
     * @example
     * // Delete one CandidateActivity
     * const CandidateActivity = await prisma.candidateActivity.delete({
     *   where: {
     *     // ... filter to delete one CandidateActivity
     *   }
     * })
     * 
     */
    delete<T extends CandidateActivityDeleteArgs>(args: SelectSubset<T, CandidateActivityDeleteArgs<ExtArgs>>): Prisma__CandidateActivityClient<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CandidateActivity.
     * @param {CandidateActivityUpdateArgs} args - Arguments to update one CandidateActivity.
     * @example
     * // Update one CandidateActivity
     * const candidateActivity = await prisma.candidateActivity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidateActivityUpdateArgs>(args: SelectSubset<T, CandidateActivityUpdateArgs<ExtArgs>>): Prisma__CandidateActivityClient<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CandidateActivities.
     * @param {CandidateActivityDeleteManyArgs} args - Arguments to filter CandidateActivities to delete.
     * @example
     * // Delete a few CandidateActivities
     * const { count } = await prisma.candidateActivity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidateActivityDeleteManyArgs>(args?: SelectSubset<T, CandidateActivityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidateActivities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateActivityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CandidateActivities
     * const candidateActivity = await prisma.candidateActivity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidateActivityUpdateManyArgs>(args: SelectSubset<T, CandidateActivityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidateActivities and returns the data updated in the database.
     * @param {CandidateActivityUpdateManyAndReturnArgs} args - Arguments to update many CandidateActivities.
     * @example
     * // Update many CandidateActivities
     * const candidateActivity = await prisma.candidateActivity.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CandidateActivities and only return the `id`
     * const candidateActivityWithIdOnly = await prisma.candidateActivity.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CandidateActivityUpdateManyAndReturnArgs>(args: SelectSubset<T, CandidateActivityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CandidateActivity.
     * @param {CandidateActivityUpsertArgs} args - Arguments to update or create a CandidateActivity.
     * @example
     * // Update or create a CandidateActivity
     * const candidateActivity = await prisma.candidateActivity.upsert({
     *   create: {
     *     // ... data to create a CandidateActivity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CandidateActivity we want to update
     *   }
     * })
     */
    upsert<T extends CandidateActivityUpsertArgs>(args: SelectSubset<T, CandidateActivityUpsertArgs<ExtArgs>>): Prisma__CandidateActivityClient<$Result.GetResult<Prisma.$CandidateActivityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CandidateActivities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateActivityCountArgs} args - Arguments to filter CandidateActivities to count.
     * @example
     * // Count the number of CandidateActivities
     * const count = await prisma.candidateActivity.count({
     *   where: {
     *     // ... the filter for the CandidateActivities we want to count
     *   }
     * })
    **/
    count<T extends CandidateActivityCountArgs>(
      args?: Subset<T, CandidateActivityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidateActivityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CandidateActivity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateActivityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CandidateActivityAggregateArgs>(args: Subset<T, CandidateActivityAggregateArgs>): Prisma.PrismaPromise<GetCandidateActivityAggregateType<T>>

    /**
     * Group by CandidateActivity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateActivityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CandidateActivityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidateActivityGroupByArgs['orderBy'] }
        : { orderBy?: CandidateActivityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CandidateActivityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidateActivityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CandidateActivity model
   */
  readonly fields: CandidateActivityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CandidateActivity.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidateActivityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    candidate<T extends CandidateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CandidateDefaultArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CandidateActivity model
   */
  interface CandidateActivityFieldRefs {
    readonly id: FieldRef<"CandidateActivity", 'String'>
    readonly companyId: FieldRef<"CandidateActivity", 'String'>
    readonly candidateId: FieldRef<"CandidateActivity", 'String'>
    readonly actorUserId: FieldRef<"CandidateActivity", 'String'>
    readonly actionType: FieldRef<"CandidateActivity", 'String'>
    readonly metadata: FieldRef<"CandidateActivity", 'Json'>
    readonly createdAt: FieldRef<"CandidateActivity", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CandidateActivity findUnique
   */
  export type CandidateActivityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * Filter, which CandidateActivity to fetch.
     */
    where: CandidateActivityWhereUniqueInput
  }

  /**
   * CandidateActivity findUniqueOrThrow
   */
  export type CandidateActivityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * Filter, which CandidateActivity to fetch.
     */
    where: CandidateActivityWhereUniqueInput
  }

  /**
   * CandidateActivity findFirst
   */
  export type CandidateActivityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * Filter, which CandidateActivity to fetch.
     */
    where?: CandidateActivityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateActivities to fetch.
     */
    orderBy?: CandidateActivityOrderByWithRelationInput | CandidateActivityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidateActivities.
     */
    cursor?: CandidateActivityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateActivities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateActivities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidateActivities.
     */
    distinct?: CandidateActivityScalarFieldEnum | CandidateActivityScalarFieldEnum[]
  }

  /**
   * CandidateActivity findFirstOrThrow
   */
  export type CandidateActivityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * Filter, which CandidateActivity to fetch.
     */
    where?: CandidateActivityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateActivities to fetch.
     */
    orderBy?: CandidateActivityOrderByWithRelationInput | CandidateActivityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidateActivities.
     */
    cursor?: CandidateActivityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateActivities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateActivities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidateActivities.
     */
    distinct?: CandidateActivityScalarFieldEnum | CandidateActivityScalarFieldEnum[]
  }

  /**
   * CandidateActivity findMany
   */
  export type CandidateActivityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * Filter, which CandidateActivities to fetch.
     */
    where?: CandidateActivityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateActivities to fetch.
     */
    orderBy?: CandidateActivityOrderByWithRelationInput | CandidateActivityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CandidateActivities.
     */
    cursor?: CandidateActivityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateActivities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateActivities.
     */
    skip?: number
    distinct?: CandidateActivityScalarFieldEnum | CandidateActivityScalarFieldEnum[]
  }

  /**
   * CandidateActivity create
   */
  export type CandidateActivityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * The data needed to create a CandidateActivity.
     */
    data: XOR<CandidateActivityCreateInput, CandidateActivityUncheckedCreateInput>
  }

  /**
   * CandidateActivity createMany
   */
  export type CandidateActivityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CandidateActivities.
     */
    data: CandidateActivityCreateManyInput | CandidateActivityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CandidateActivity createManyAndReturn
   */
  export type CandidateActivityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * The data used to create many CandidateActivities.
     */
    data: CandidateActivityCreateManyInput | CandidateActivityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CandidateActivity update
   */
  export type CandidateActivityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * The data needed to update a CandidateActivity.
     */
    data: XOR<CandidateActivityUpdateInput, CandidateActivityUncheckedUpdateInput>
    /**
     * Choose, which CandidateActivity to update.
     */
    where: CandidateActivityWhereUniqueInput
  }

  /**
   * CandidateActivity updateMany
   */
  export type CandidateActivityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CandidateActivities.
     */
    data: XOR<CandidateActivityUpdateManyMutationInput, CandidateActivityUncheckedUpdateManyInput>
    /**
     * Filter which CandidateActivities to update
     */
    where?: CandidateActivityWhereInput
    /**
     * Limit how many CandidateActivities to update.
     */
    limit?: number
  }

  /**
   * CandidateActivity updateManyAndReturn
   */
  export type CandidateActivityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * The data used to update CandidateActivities.
     */
    data: XOR<CandidateActivityUpdateManyMutationInput, CandidateActivityUncheckedUpdateManyInput>
    /**
     * Filter which CandidateActivities to update
     */
    where?: CandidateActivityWhereInput
    /**
     * Limit how many CandidateActivities to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CandidateActivity upsert
   */
  export type CandidateActivityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * The filter to search for the CandidateActivity to update in case it exists.
     */
    where: CandidateActivityWhereUniqueInput
    /**
     * In case the CandidateActivity found by the `where` argument doesn't exist, create a new CandidateActivity with this data.
     */
    create: XOR<CandidateActivityCreateInput, CandidateActivityUncheckedCreateInput>
    /**
     * In case the CandidateActivity was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidateActivityUpdateInput, CandidateActivityUncheckedUpdateInput>
  }

  /**
   * CandidateActivity delete
   */
  export type CandidateActivityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
    /**
     * Filter which CandidateActivity to delete.
     */
    where: CandidateActivityWhereUniqueInput
  }

  /**
   * CandidateActivity deleteMany
   */
  export type CandidateActivityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidateActivities to delete
     */
    where?: CandidateActivityWhereInput
    /**
     * Limit how many CandidateActivities to delete.
     */
    limit?: number
  }

  /**
   * CandidateActivity without action
   */
  export type CandidateActivityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateActivity
     */
    select?: CandidateActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CandidateActivity
     */
    omit?: CandidateActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateActivityInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const CandidateScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    userId: 'userId',
    fullName: 'fullName',
    email: 'email',
    phone: 'phone',
    location: 'location',
    linkedinUrl: 'linkedinUrl',
    githubUrl: 'githubUrl',
    portfolioUrl: 'portfolioUrl',
    totalExperienceYears: 'totalExperienceYears',
    currentTitle: 'currentTitle',
    source: 'source',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CandidateScalarFieldEnum = (typeof CandidateScalarFieldEnum)[keyof typeof CandidateScalarFieldEnum]


  export const CandidatePortalProfileScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    email: 'email',
    fullName: 'fullName',
    phone: 'phone',
    location: 'location',
    currentTitle: 'currentTitle',
    totalExperienceYears: 'totalExperienceYears',
    linkedinUrl: 'linkedinUrl',
    githubUrl: 'githubUrl',
    portfolioUrl: 'portfolioUrl',
    latestResumeId: 'latestResumeId',
    originalFileName: 'originalFileName',
    mimeType: 'mimeType',
    fileSizeBytes: 'fileSizeBytes',
    storageProvider: 'storageProvider',
    storageKey: 'storageKey',
    fileUrl: 'fileUrl',
    checksumSha256: 'checksumSha256',
    parsingStatus: 'parsingStatus',
    extractionMethod: 'extractionMethod',
    rawOcrText: 'rawOcrText',
    aiSummary: 'aiSummary',
    extractedProfile: 'extractedProfile',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CandidatePortalProfileScalarFieldEnum = (typeof CandidatePortalProfileScalarFieldEnum)[keyof typeof CandidatePortalProfileScalarFieldEnum]


  export const ResumeScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    candidateId: 'candidateId',
    originalFileName: 'originalFileName',
    mimeType: 'mimeType',
    fileSizeBytes: 'fileSizeBytes',
    storageProvider: 'storageProvider',
    storageKey: 'storageKey',
    fileUrl: 'fileUrl',
    checksumSha256: 'checksumSha256',
    parsingStatus: 'parsingStatus',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ResumeScalarFieldEnum = (typeof ResumeScalarFieldEnum)[keyof typeof ResumeScalarFieldEnum]


  export const ApplicationScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    jobId: 'jobId',
    candidateId: 'candidateId',
    resumeId: 'resumeId',
    status: 'status',
    aiMatchScore: 'aiMatchScore',
    recruiterNotes: 'recruiterNotes',
    reviewedByUserId: 'reviewedByUserId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ApplicationScalarFieldEnum = (typeof ApplicationScalarFieldEnum)[keyof typeof ApplicationScalarFieldEnum]


  export const ApplicationStatusHistoryScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    applicationId: 'applicationId',
    fromStatus: 'fromStatus',
    toStatus: 'toStatus',
    changedByUserId: 'changedByUserId',
    reason: 'reason',
    createdAt: 'createdAt'
  };

  export type ApplicationStatusHistoryScalarFieldEnum = (typeof ApplicationStatusHistoryScalarFieldEnum)[keyof typeof ApplicationStatusHistoryScalarFieldEnum]


  export const CandidateActivityScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    candidateId: 'candidateId',
    actorUserId: 'actorUserId',
    actionType: 'actionType',
    metadata: 'metadata',
    createdAt: 'createdAt'
  };

  export type CandidateActivityScalarFieldEnum = (typeof CandidateActivityScalarFieldEnum)[keyof typeof CandidateActivityScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'CandidateSource'
   */
  export type EnumCandidateSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CandidateSource'>
    


  /**
   * Reference to a field of type 'CandidateSource[]'
   */
  export type ListEnumCandidateSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CandidateSource[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'StorageProvider'
   */
  export type EnumStorageProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StorageProvider'>
    


  /**
   * Reference to a field of type 'StorageProvider[]'
   */
  export type ListEnumStorageProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StorageProvider[]'>
    


  /**
   * Reference to a field of type 'ParsingStatus'
   */
  export type EnumParsingStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ParsingStatus'>
    


  /**
   * Reference to a field of type 'ParsingStatus[]'
   */
  export type ListEnumParsingStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ParsingStatus[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'ApplicationStatus'
   */
  export type EnumApplicationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ApplicationStatus'>
    


  /**
   * Reference to a field of type 'ApplicationStatus[]'
   */
  export type ListEnumApplicationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ApplicationStatus[]'>
    
  /**
   * Deep Input Types
   */


  export type CandidateWhereInput = {
    AND?: CandidateWhereInput | CandidateWhereInput[]
    OR?: CandidateWhereInput[]
    NOT?: CandidateWhereInput | CandidateWhereInput[]
    id?: UuidFilter<"Candidate"> | string
    companyId?: UuidFilter<"Candidate"> | string
    userId?: UuidNullableFilter<"Candidate"> | string | null
    fullName?: StringFilter<"Candidate"> | string
    email?: StringFilter<"Candidate"> | string
    phone?: StringNullableFilter<"Candidate"> | string | null
    location?: StringNullableFilter<"Candidate"> | string | null
    linkedinUrl?: StringNullableFilter<"Candidate"> | string | null
    githubUrl?: StringNullableFilter<"Candidate"> | string | null
    portfolioUrl?: StringNullableFilter<"Candidate"> | string | null
    totalExperienceYears?: FloatNullableFilter<"Candidate"> | number | null
    currentTitle?: StringNullableFilter<"Candidate"> | string | null
    source?: EnumCandidateSourceFilter<"Candidate"> | $Enums.CandidateSource
    deletedAt?: DateTimeNullableFilter<"Candidate"> | Date | string | null
    createdAt?: DateTimeFilter<"Candidate"> | Date | string
    updatedAt?: DateTimeFilter<"Candidate"> | Date | string
    resumes?: ResumeListRelationFilter
    applications?: ApplicationListRelationFilter
    activities?: CandidateActivityListRelationFilter
  }

  export type CandidateOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    userId?: SortOrderInput | SortOrder
    fullName?: SortOrder
    email?: SortOrder
    phone?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    linkedinUrl?: SortOrderInput | SortOrder
    githubUrl?: SortOrderInput | SortOrder
    portfolioUrl?: SortOrderInput | SortOrder
    totalExperienceYears?: SortOrderInput | SortOrder
    currentTitle?: SortOrderInput | SortOrder
    source?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    resumes?: ResumeOrderByRelationAggregateInput
    applications?: ApplicationOrderByRelationAggregateInput
    activities?: CandidateActivityOrderByRelationAggregateInput
  }

  export type CandidateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    companyId_email?: CandidateCompanyIdEmailCompoundUniqueInput
    AND?: CandidateWhereInput | CandidateWhereInput[]
    OR?: CandidateWhereInput[]
    NOT?: CandidateWhereInput | CandidateWhereInput[]
    companyId?: UuidFilter<"Candidate"> | string
    userId?: UuidNullableFilter<"Candidate"> | string | null
    fullName?: StringFilter<"Candidate"> | string
    email?: StringFilter<"Candidate"> | string
    phone?: StringNullableFilter<"Candidate"> | string | null
    location?: StringNullableFilter<"Candidate"> | string | null
    linkedinUrl?: StringNullableFilter<"Candidate"> | string | null
    githubUrl?: StringNullableFilter<"Candidate"> | string | null
    portfolioUrl?: StringNullableFilter<"Candidate"> | string | null
    totalExperienceYears?: FloatNullableFilter<"Candidate"> | number | null
    currentTitle?: StringNullableFilter<"Candidate"> | string | null
    source?: EnumCandidateSourceFilter<"Candidate"> | $Enums.CandidateSource
    deletedAt?: DateTimeNullableFilter<"Candidate"> | Date | string | null
    createdAt?: DateTimeFilter<"Candidate"> | Date | string
    updatedAt?: DateTimeFilter<"Candidate"> | Date | string
    resumes?: ResumeListRelationFilter
    applications?: ApplicationListRelationFilter
    activities?: CandidateActivityListRelationFilter
  }, "id" | "companyId_email">

  export type CandidateOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    userId?: SortOrderInput | SortOrder
    fullName?: SortOrder
    email?: SortOrder
    phone?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    linkedinUrl?: SortOrderInput | SortOrder
    githubUrl?: SortOrderInput | SortOrder
    portfolioUrl?: SortOrderInput | SortOrder
    totalExperienceYears?: SortOrderInput | SortOrder
    currentTitle?: SortOrderInput | SortOrder
    source?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CandidateCountOrderByAggregateInput
    _avg?: CandidateAvgOrderByAggregateInput
    _max?: CandidateMaxOrderByAggregateInput
    _min?: CandidateMinOrderByAggregateInput
    _sum?: CandidateSumOrderByAggregateInput
  }

  export type CandidateScalarWhereWithAggregatesInput = {
    AND?: CandidateScalarWhereWithAggregatesInput | CandidateScalarWhereWithAggregatesInput[]
    OR?: CandidateScalarWhereWithAggregatesInput[]
    NOT?: CandidateScalarWhereWithAggregatesInput | CandidateScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Candidate"> | string
    companyId?: UuidWithAggregatesFilter<"Candidate"> | string
    userId?: UuidNullableWithAggregatesFilter<"Candidate"> | string | null
    fullName?: StringWithAggregatesFilter<"Candidate"> | string
    email?: StringWithAggregatesFilter<"Candidate"> | string
    phone?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    location?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    linkedinUrl?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    githubUrl?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    portfolioUrl?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    totalExperienceYears?: FloatNullableWithAggregatesFilter<"Candidate"> | number | null
    currentTitle?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    source?: EnumCandidateSourceWithAggregatesFilter<"Candidate"> | $Enums.CandidateSource
    deletedAt?: DateTimeNullableWithAggregatesFilter<"Candidate"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Candidate"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Candidate"> | Date | string
  }

  export type CandidatePortalProfileWhereInput = {
    AND?: CandidatePortalProfileWhereInput | CandidatePortalProfileWhereInput[]
    OR?: CandidatePortalProfileWhereInput[]
    NOT?: CandidatePortalProfileWhereInput | CandidatePortalProfileWhereInput[]
    id?: UuidFilter<"CandidatePortalProfile"> | string
    userId?: UuidFilter<"CandidatePortalProfile"> | string
    email?: StringFilter<"CandidatePortalProfile"> | string
    fullName?: StringFilter<"CandidatePortalProfile"> | string
    phone?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    location?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    currentTitle?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    totalExperienceYears?: FloatNullableFilter<"CandidatePortalProfile"> | number | null
    linkedinUrl?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    githubUrl?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    portfolioUrl?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    latestResumeId?: UuidNullableFilter<"CandidatePortalProfile"> | string | null
    originalFileName?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    mimeType?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    fileSizeBytes?: IntNullableFilter<"CandidatePortalProfile"> | number | null
    storageProvider?: EnumStorageProviderNullableFilter<"CandidatePortalProfile"> | $Enums.StorageProvider | null
    storageKey?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    fileUrl?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    checksumSha256?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    parsingStatus?: EnumParsingStatusFilter<"CandidatePortalProfile"> | $Enums.ParsingStatus
    extractionMethod?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    rawOcrText?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    aiSummary?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    extractedProfile?: JsonNullableFilter<"CandidatePortalProfile">
    createdAt?: DateTimeFilter<"CandidatePortalProfile"> | Date | string
    updatedAt?: DateTimeFilter<"CandidatePortalProfile"> | Date | string
  }

  export type CandidatePortalProfileOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    currentTitle?: SortOrderInput | SortOrder
    totalExperienceYears?: SortOrderInput | SortOrder
    linkedinUrl?: SortOrderInput | SortOrder
    githubUrl?: SortOrderInput | SortOrder
    portfolioUrl?: SortOrderInput | SortOrder
    latestResumeId?: SortOrderInput | SortOrder
    originalFileName?: SortOrderInput | SortOrder
    mimeType?: SortOrderInput | SortOrder
    fileSizeBytes?: SortOrderInput | SortOrder
    storageProvider?: SortOrderInput | SortOrder
    storageKey?: SortOrderInput | SortOrder
    fileUrl?: SortOrderInput | SortOrder
    checksumSha256?: SortOrderInput | SortOrder
    parsingStatus?: SortOrder
    extractionMethod?: SortOrderInput | SortOrder
    rawOcrText?: SortOrderInput | SortOrder
    aiSummary?: SortOrderInput | SortOrder
    extractedProfile?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidatePortalProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId?: string
    AND?: CandidatePortalProfileWhereInput | CandidatePortalProfileWhereInput[]
    OR?: CandidatePortalProfileWhereInput[]
    NOT?: CandidatePortalProfileWhereInput | CandidatePortalProfileWhereInput[]
    email?: StringFilter<"CandidatePortalProfile"> | string
    fullName?: StringFilter<"CandidatePortalProfile"> | string
    phone?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    location?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    currentTitle?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    totalExperienceYears?: FloatNullableFilter<"CandidatePortalProfile"> | number | null
    linkedinUrl?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    githubUrl?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    portfolioUrl?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    latestResumeId?: UuidNullableFilter<"CandidatePortalProfile"> | string | null
    originalFileName?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    mimeType?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    fileSizeBytes?: IntNullableFilter<"CandidatePortalProfile"> | number | null
    storageProvider?: EnumStorageProviderNullableFilter<"CandidatePortalProfile"> | $Enums.StorageProvider | null
    storageKey?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    fileUrl?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    checksumSha256?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    parsingStatus?: EnumParsingStatusFilter<"CandidatePortalProfile"> | $Enums.ParsingStatus
    extractionMethod?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    rawOcrText?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    aiSummary?: StringNullableFilter<"CandidatePortalProfile"> | string | null
    extractedProfile?: JsonNullableFilter<"CandidatePortalProfile">
    createdAt?: DateTimeFilter<"CandidatePortalProfile"> | Date | string
    updatedAt?: DateTimeFilter<"CandidatePortalProfile"> | Date | string
  }, "id" | "userId">

  export type CandidatePortalProfileOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    currentTitle?: SortOrderInput | SortOrder
    totalExperienceYears?: SortOrderInput | SortOrder
    linkedinUrl?: SortOrderInput | SortOrder
    githubUrl?: SortOrderInput | SortOrder
    portfolioUrl?: SortOrderInput | SortOrder
    latestResumeId?: SortOrderInput | SortOrder
    originalFileName?: SortOrderInput | SortOrder
    mimeType?: SortOrderInput | SortOrder
    fileSizeBytes?: SortOrderInput | SortOrder
    storageProvider?: SortOrderInput | SortOrder
    storageKey?: SortOrderInput | SortOrder
    fileUrl?: SortOrderInput | SortOrder
    checksumSha256?: SortOrderInput | SortOrder
    parsingStatus?: SortOrder
    extractionMethod?: SortOrderInput | SortOrder
    rawOcrText?: SortOrderInput | SortOrder
    aiSummary?: SortOrderInput | SortOrder
    extractedProfile?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CandidatePortalProfileCountOrderByAggregateInput
    _avg?: CandidatePortalProfileAvgOrderByAggregateInput
    _max?: CandidatePortalProfileMaxOrderByAggregateInput
    _min?: CandidatePortalProfileMinOrderByAggregateInput
    _sum?: CandidatePortalProfileSumOrderByAggregateInput
  }

  export type CandidatePortalProfileScalarWhereWithAggregatesInput = {
    AND?: CandidatePortalProfileScalarWhereWithAggregatesInput | CandidatePortalProfileScalarWhereWithAggregatesInput[]
    OR?: CandidatePortalProfileScalarWhereWithAggregatesInput[]
    NOT?: CandidatePortalProfileScalarWhereWithAggregatesInput | CandidatePortalProfileScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"CandidatePortalProfile"> | string
    userId?: UuidWithAggregatesFilter<"CandidatePortalProfile"> | string
    email?: StringWithAggregatesFilter<"CandidatePortalProfile"> | string
    fullName?: StringWithAggregatesFilter<"CandidatePortalProfile"> | string
    phone?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    location?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    currentTitle?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    totalExperienceYears?: FloatNullableWithAggregatesFilter<"CandidatePortalProfile"> | number | null
    linkedinUrl?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    githubUrl?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    portfolioUrl?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    latestResumeId?: UuidNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    originalFileName?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    mimeType?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    fileSizeBytes?: IntNullableWithAggregatesFilter<"CandidatePortalProfile"> | number | null
    storageProvider?: EnumStorageProviderNullableWithAggregatesFilter<"CandidatePortalProfile"> | $Enums.StorageProvider | null
    storageKey?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    fileUrl?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    checksumSha256?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    parsingStatus?: EnumParsingStatusWithAggregatesFilter<"CandidatePortalProfile"> | $Enums.ParsingStatus
    extractionMethod?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    rawOcrText?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    aiSummary?: StringNullableWithAggregatesFilter<"CandidatePortalProfile"> | string | null
    extractedProfile?: JsonNullableWithAggregatesFilter<"CandidatePortalProfile">
    createdAt?: DateTimeWithAggregatesFilter<"CandidatePortalProfile"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CandidatePortalProfile"> | Date | string
  }

  export type ResumeWhereInput = {
    AND?: ResumeWhereInput | ResumeWhereInput[]
    OR?: ResumeWhereInput[]
    NOT?: ResumeWhereInput | ResumeWhereInput[]
    id?: UuidFilter<"Resume"> | string
    companyId?: UuidFilter<"Resume"> | string
    candidateId?: UuidFilter<"Resume"> | string
    originalFileName?: StringFilter<"Resume"> | string
    mimeType?: StringFilter<"Resume"> | string
    fileSizeBytes?: IntFilter<"Resume"> | number
    storageProvider?: EnumStorageProviderFilter<"Resume"> | $Enums.StorageProvider
    storageKey?: StringFilter<"Resume"> | string
    fileUrl?: StringFilter<"Resume"> | string
    checksumSha256?: StringFilter<"Resume"> | string
    parsingStatus?: EnumParsingStatusFilter<"Resume"> | $Enums.ParsingStatus
    createdAt?: DateTimeFilter<"Resume"> | Date | string
    updatedAt?: DateTimeFilter<"Resume"> | Date | string
    candidate?: XOR<CandidateScalarRelationFilter, CandidateWhereInput>
    applications?: ApplicationListRelationFilter
  }

  export type ResumeOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    originalFileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storageProvider?: SortOrder
    storageKey?: SortOrder
    fileUrl?: SortOrder
    checksumSha256?: SortOrder
    parsingStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    candidate?: CandidateOrderByWithRelationInput
    applications?: ApplicationOrderByRelationAggregateInput
  }

  export type ResumeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ResumeWhereInput | ResumeWhereInput[]
    OR?: ResumeWhereInput[]
    NOT?: ResumeWhereInput | ResumeWhereInput[]
    companyId?: UuidFilter<"Resume"> | string
    candidateId?: UuidFilter<"Resume"> | string
    originalFileName?: StringFilter<"Resume"> | string
    mimeType?: StringFilter<"Resume"> | string
    fileSizeBytes?: IntFilter<"Resume"> | number
    storageProvider?: EnumStorageProviderFilter<"Resume"> | $Enums.StorageProvider
    storageKey?: StringFilter<"Resume"> | string
    fileUrl?: StringFilter<"Resume"> | string
    checksumSha256?: StringFilter<"Resume"> | string
    parsingStatus?: EnumParsingStatusFilter<"Resume"> | $Enums.ParsingStatus
    createdAt?: DateTimeFilter<"Resume"> | Date | string
    updatedAt?: DateTimeFilter<"Resume"> | Date | string
    candidate?: XOR<CandidateScalarRelationFilter, CandidateWhereInput>
    applications?: ApplicationListRelationFilter
  }, "id">

  export type ResumeOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    originalFileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storageProvider?: SortOrder
    storageKey?: SortOrder
    fileUrl?: SortOrder
    checksumSha256?: SortOrder
    parsingStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ResumeCountOrderByAggregateInput
    _avg?: ResumeAvgOrderByAggregateInput
    _max?: ResumeMaxOrderByAggregateInput
    _min?: ResumeMinOrderByAggregateInput
    _sum?: ResumeSumOrderByAggregateInput
  }

  export type ResumeScalarWhereWithAggregatesInput = {
    AND?: ResumeScalarWhereWithAggregatesInput | ResumeScalarWhereWithAggregatesInput[]
    OR?: ResumeScalarWhereWithAggregatesInput[]
    NOT?: ResumeScalarWhereWithAggregatesInput | ResumeScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Resume"> | string
    companyId?: UuidWithAggregatesFilter<"Resume"> | string
    candidateId?: UuidWithAggregatesFilter<"Resume"> | string
    originalFileName?: StringWithAggregatesFilter<"Resume"> | string
    mimeType?: StringWithAggregatesFilter<"Resume"> | string
    fileSizeBytes?: IntWithAggregatesFilter<"Resume"> | number
    storageProvider?: EnumStorageProviderWithAggregatesFilter<"Resume"> | $Enums.StorageProvider
    storageKey?: StringWithAggregatesFilter<"Resume"> | string
    fileUrl?: StringWithAggregatesFilter<"Resume"> | string
    checksumSha256?: StringWithAggregatesFilter<"Resume"> | string
    parsingStatus?: EnumParsingStatusWithAggregatesFilter<"Resume"> | $Enums.ParsingStatus
    createdAt?: DateTimeWithAggregatesFilter<"Resume"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Resume"> | Date | string
  }

  export type ApplicationWhereInput = {
    AND?: ApplicationWhereInput | ApplicationWhereInput[]
    OR?: ApplicationWhereInput[]
    NOT?: ApplicationWhereInput | ApplicationWhereInput[]
    id?: UuidFilter<"Application"> | string
    companyId?: UuidFilter<"Application"> | string
    jobId?: UuidFilter<"Application"> | string
    candidateId?: UuidFilter<"Application"> | string
    resumeId?: UuidNullableFilter<"Application"> | string | null
    status?: EnumApplicationStatusFilter<"Application"> | $Enums.ApplicationStatus
    aiMatchScore?: FloatNullableFilter<"Application"> | number | null
    recruiterNotes?: StringNullableFilter<"Application"> | string | null
    reviewedByUserId?: UuidNullableFilter<"Application"> | string | null
    createdAt?: DateTimeFilter<"Application"> | Date | string
    updatedAt?: DateTimeFilter<"Application"> | Date | string
    candidate?: XOR<CandidateScalarRelationFilter, CandidateWhereInput>
    resume?: XOR<ResumeNullableScalarRelationFilter, ResumeWhereInput> | null
    statusHistory?: ApplicationStatusHistoryListRelationFilter
  }

  export type ApplicationOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrderInput | SortOrder
    status?: SortOrder
    aiMatchScore?: SortOrderInput | SortOrder
    recruiterNotes?: SortOrderInput | SortOrder
    reviewedByUserId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    candidate?: CandidateOrderByWithRelationInput
    resume?: ResumeOrderByWithRelationInput
    statusHistory?: ApplicationStatusHistoryOrderByRelationAggregateInput
  }

  export type ApplicationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    jobId_candidateId?: ApplicationJobIdCandidateIdCompoundUniqueInput
    AND?: ApplicationWhereInput | ApplicationWhereInput[]
    OR?: ApplicationWhereInput[]
    NOT?: ApplicationWhereInput | ApplicationWhereInput[]
    companyId?: UuidFilter<"Application"> | string
    jobId?: UuidFilter<"Application"> | string
    candidateId?: UuidFilter<"Application"> | string
    resumeId?: UuidNullableFilter<"Application"> | string | null
    status?: EnumApplicationStatusFilter<"Application"> | $Enums.ApplicationStatus
    aiMatchScore?: FloatNullableFilter<"Application"> | number | null
    recruiterNotes?: StringNullableFilter<"Application"> | string | null
    reviewedByUserId?: UuidNullableFilter<"Application"> | string | null
    createdAt?: DateTimeFilter<"Application"> | Date | string
    updatedAt?: DateTimeFilter<"Application"> | Date | string
    candidate?: XOR<CandidateScalarRelationFilter, CandidateWhereInput>
    resume?: XOR<ResumeNullableScalarRelationFilter, ResumeWhereInput> | null
    statusHistory?: ApplicationStatusHistoryListRelationFilter
  }, "id" | "jobId_candidateId">

  export type ApplicationOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrderInput | SortOrder
    status?: SortOrder
    aiMatchScore?: SortOrderInput | SortOrder
    recruiterNotes?: SortOrderInput | SortOrder
    reviewedByUserId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ApplicationCountOrderByAggregateInput
    _avg?: ApplicationAvgOrderByAggregateInput
    _max?: ApplicationMaxOrderByAggregateInput
    _min?: ApplicationMinOrderByAggregateInput
    _sum?: ApplicationSumOrderByAggregateInput
  }

  export type ApplicationScalarWhereWithAggregatesInput = {
    AND?: ApplicationScalarWhereWithAggregatesInput | ApplicationScalarWhereWithAggregatesInput[]
    OR?: ApplicationScalarWhereWithAggregatesInput[]
    NOT?: ApplicationScalarWhereWithAggregatesInput | ApplicationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Application"> | string
    companyId?: UuidWithAggregatesFilter<"Application"> | string
    jobId?: UuidWithAggregatesFilter<"Application"> | string
    candidateId?: UuidWithAggregatesFilter<"Application"> | string
    resumeId?: UuidNullableWithAggregatesFilter<"Application"> | string | null
    status?: EnumApplicationStatusWithAggregatesFilter<"Application"> | $Enums.ApplicationStatus
    aiMatchScore?: FloatNullableWithAggregatesFilter<"Application"> | number | null
    recruiterNotes?: StringNullableWithAggregatesFilter<"Application"> | string | null
    reviewedByUserId?: UuidNullableWithAggregatesFilter<"Application"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Application"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Application"> | Date | string
  }

  export type ApplicationStatusHistoryWhereInput = {
    AND?: ApplicationStatusHistoryWhereInput | ApplicationStatusHistoryWhereInput[]
    OR?: ApplicationStatusHistoryWhereInput[]
    NOT?: ApplicationStatusHistoryWhereInput | ApplicationStatusHistoryWhereInput[]
    id?: UuidFilter<"ApplicationStatusHistory"> | string
    companyId?: UuidFilter<"ApplicationStatusHistory"> | string
    applicationId?: UuidFilter<"ApplicationStatusHistory"> | string
    fromStatus?: EnumApplicationStatusNullableFilter<"ApplicationStatusHistory"> | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFilter<"ApplicationStatusHistory"> | $Enums.ApplicationStatus
    changedByUserId?: UuidFilter<"ApplicationStatusHistory"> | string
    reason?: StringNullableFilter<"ApplicationStatusHistory"> | string | null
    createdAt?: DateTimeFilter<"ApplicationStatusHistory"> | Date | string
    application?: XOR<ApplicationScalarRelationFilter, ApplicationWhereInput>
  }

  export type ApplicationStatusHistoryOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    applicationId?: SortOrder
    fromStatus?: SortOrderInput | SortOrder
    toStatus?: SortOrder
    changedByUserId?: SortOrder
    reason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    application?: ApplicationOrderByWithRelationInput
  }

  export type ApplicationStatusHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ApplicationStatusHistoryWhereInput | ApplicationStatusHistoryWhereInput[]
    OR?: ApplicationStatusHistoryWhereInput[]
    NOT?: ApplicationStatusHistoryWhereInput | ApplicationStatusHistoryWhereInput[]
    companyId?: UuidFilter<"ApplicationStatusHistory"> | string
    applicationId?: UuidFilter<"ApplicationStatusHistory"> | string
    fromStatus?: EnumApplicationStatusNullableFilter<"ApplicationStatusHistory"> | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFilter<"ApplicationStatusHistory"> | $Enums.ApplicationStatus
    changedByUserId?: UuidFilter<"ApplicationStatusHistory"> | string
    reason?: StringNullableFilter<"ApplicationStatusHistory"> | string | null
    createdAt?: DateTimeFilter<"ApplicationStatusHistory"> | Date | string
    application?: XOR<ApplicationScalarRelationFilter, ApplicationWhereInput>
  }, "id">

  export type ApplicationStatusHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    applicationId?: SortOrder
    fromStatus?: SortOrderInput | SortOrder
    toStatus?: SortOrder
    changedByUserId?: SortOrder
    reason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ApplicationStatusHistoryCountOrderByAggregateInput
    _max?: ApplicationStatusHistoryMaxOrderByAggregateInput
    _min?: ApplicationStatusHistoryMinOrderByAggregateInput
  }

  export type ApplicationStatusHistoryScalarWhereWithAggregatesInput = {
    AND?: ApplicationStatusHistoryScalarWhereWithAggregatesInput | ApplicationStatusHistoryScalarWhereWithAggregatesInput[]
    OR?: ApplicationStatusHistoryScalarWhereWithAggregatesInput[]
    NOT?: ApplicationStatusHistoryScalarWhereWithAggregatesInput | ApplicationStatusHistoryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ApplicationStatusHistory"> | string
    companyId?: UuidWithAggregatesFilter<"ApplicationStatusHistory"> | string
    applicationId?: UuidWithAggregatesFilter<"ApplicationStatusHistory"> | string
    fromStatus?: EnumApplicationStatusNullableWithAggregatesFilter<"ApplicationStatusHistory"> | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusWithAggregatesFilter<"ApplicationStatusHistory"> | $Enums.ApplicationStatus
    changedByUserId?: UuidWithAggregatesFilter<"ApplicationStatusHistory"> | string
    reason?: StringNullableWithAggregatesFilter<"ApplicationStatusHistory"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ApplicationStatusHistory"> | Date | string
  }

  export type CandidateActivityWhereInput = {
    AND?: CandidateActivityWhereInput | CandidateActivityWhereInput[]
    OR?: CandidateActivityWhereInput[]
    NOT?: CandidateActivityWhereInput | CandidateActivityWhereInput[]
    id?: UuidFilter<"CandidateActivity"> | string
    companyId?: UuidFilter<"CandidateActivity"> | string
    candidateId?: UuidFilter<"CandidateActivity"> | string
    actorUserId?: UuidNullableFilter<"CandidateActivity"> | string | null
    actionType?: StringFilter<"CandidateActivity"> | string
    metadata?: JsonNullableFilter<"CandidateActivity">
    createdAt?: DateTimeFilter<"CandidateActivity"> | Date | string
    candidate?: XOR<CandidateScalarRelationFilter, CandidateWhereInput>
  }

  export type CandidateActivityOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    actorUserId?: SortOrderInput | SortOrder
    actionType?: SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    candidate?: CandidateOrderByWithRelationInput
  }

  export type CandidateActivityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CandidateActivityWhereInput | CandidateActivityWhereInput[]
    OR?: CandidateActivityWhereInput[]
    NOT?: CandidateActivityWhereInput | CandidateActivityWhereInput[]
    companyId?: UuidFilter<"CandidateActivity"> | string
    candidateId?: UuidFilter<"CandidateActivity"> | string
    actorUserId?: UuidNullableFilter<"CandidateActivity"> | string | null
    actionType?: StringFilter<"CandidateActivity"> | string
    metadata?: JsonNullableFilter<"CandidateActivity">
    createdAt?: DateTimeFilter<"CandidateActivity"> | Date | string
    candidate?: XOR<CandidateScalarRelationFilter, CandidateWhereInput>
  }, "id">

  export type CandidateActivityOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    actorUserId?: SortOrderInput | SortOrder
    actionType?: SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: CandidateActivityCountOrderByAggregateInput
    _max?: CandidateActivityMaxOrderByAggregateInput
    _min?: CandidateActivityMinOrderByAggregateInput
  }

  export type CandidateActivityScalarWhereWithAggregatesInput = {
    AND?: CandidateActivityScalarWhereWithAggregatesInput | CandidateActivityScalarWhereWithAggregatesInput[]
    OR?: CandidateActivityScalarWhereWithAggregatesInput[]
    NOT?: CandidateActivityScalarWhereWithAggregatesInput | CandidateActivityScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"CandidateActivity"> | string
    companyId?: UuidWithAggregatesFilter<"CandidateActivity"> | string
    candidateId?: UuidWithAggregatesFilter<"CandidateActivity"> | string
    actorUserId?: UuidNullableWithAggregatesFilter<"CandidateActivity"> | string | null
    actionType?: StringWithAggregatesFilter<"CandidateActivity"> | string
    metadata?: JsonNullableWithAggregatesFilter<"CandidateActivity">
    createdAt?: DateTimeWithAggregatesFilter<"CandidateActivity"> | Date | string
  }

  export type CandidateCreateInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeCreateNestedManyWithoutCandidateInput
    applications?: ApplicationCreateNestedManyWithoutCandidateInput
    activities?: CandidateActivityCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUncheckedCreateInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeUncheckedCreateNestedManyWithoutCandidateInput
    applications?: ApplicationUncheckedCreateNestedManyWithoutCandidateInput
    activities?: CandidateActivityUncheckedCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUpdateManyWithoutCandidateNestedInput
    applications?: ApplicationUpdateManyWithoutCandidateNestedInput
    activities?: CandidateActivityUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUncheckedUpdateManyWithoutCandidateNestedInput
    applications?: ApplicationUncheckedUpdateManyWithoutCandidateNestedInput
    activities?: CandidateActivityUncheckedUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateCreateManyInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CandidateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidatePortalProfileCreateInput = {
    id?: string
    userId: string
    email: string
    fullName: string
    phone?: string | null
    location?: string | null
    currentTitle?: string | null
    totalExperienceYears?: number | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    latestResumeId?: string | null
    originalFileName?: string | null
    mimeType?: string | null
    fileSizeBytes?: number | null
    storageProvider?: $Enums.StorageProvider | null
    storageKey?: string | null
    fileUrl?: string | null
    checksumSha256?: string | null
    parsingStatus?: $Enums.ParsingStatus
    extractionMethod?: string | null
    rawOcrText?: string | null
    aiSummary?: string | null
    extractedProfile?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CandidatePortalProfileUncheckedCreateInput = {
    id?: string
    userId: string
    email: string
    fullName: string
    phone?: string | null
    location?: string | null
    currentTitle?: string | null
    totalExperienceYears?: number | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    latestResumeId?: string | null
    originalFileName?: string | null
    mimeType?: string | null
    fileSizeBytes?: number | null
    storageProvider?: $Enums.StorageProvider | null
    storageKey?: string | null
    fileUrl?: string | null
    checksumSha256?: string | null
    parsingStatus?: $Enums.ParsingStatus
    extractionMethod?: string | null
    rawOcrText?: string | null
    aiSummary?: string | null
    extractedProfile?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CandidatePortalProfileUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    latestResumeId?: NullableStringFieldUpdateOperationsInput | string | null
    originalFileName?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    storageProvider?: NullableEnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider | null
    storageKey?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    checksumSha256?: NullableStringFieldUpdateOperationsInput | string | null
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    rawOcrText?: NullableStringFieldUpdateOperationsInput | string | null
    aiSummary?: NullableStringFieldUpdateOperationsInput | string | null
    extractedProfile?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidatePortalProfileUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    latestResumeId?: NullableStringFieldUpdateOperationsInput | string | null
    originalFileName?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    storageProvider?: NullableEnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider | null
    storageKey?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    checksumSha256?: NullableStringFieldUpdateOperationsInput | string | null
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    rawOcrText?: NullableStringFieldUpdateOperationsInput | string | null
    aiSummary?: NullableStringFieldUpdateOperationsInput | string | null
    extractedProfile?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidatePortalProfileCreateManyInput = {
    id?: string
    userId: string
    email: string
    fullName: string
    phone?: string | null
    location?: string | null
    currentTitle?: string | null
    totalExperienceYears?: number | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    latestResumeId?: string | null
    originalFileName?: string | null
    mimeType?: string | null
    fileSizeBytes?: number | null
    storageProvider?: $Enums.StorageProvider | null
    storageKey?: string | null
    fileUrl?: string | null
    checksumSha256?: string | null
    parsingStatus?: $Enums.ParsingStatus
    extractionMethod?: string | null
    rawOcrText?: string | null
    aiSummary?: string | null
    extractedProfile?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CandidatePortalProfileUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    latestResumeId?: NullableStringFieldUpdateOperationsInput | string | null
    originalFileName?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    storageProvider?: NullableEnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider | null
    storageKey?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    checksumSha256?: NullableStringFieldUpdateOperationsInput | string | null
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    rawOcrText?: NullableStringFieldUpdateOperationsInput | string | null
    aiSummary?: NullableStringFieldUpdateOperationsInput | string | null
    extractedProfile?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidatePortalProfileUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    latestResumeId?: NullableStringFieldUpdateOperationsInput | string | null
    originalFileName?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    storageProvider?: NullableEnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider | null
    storageKey?: NullableStringFieldUpdateOperationsInput | string | null
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    checksumSha256?: NullableStringFieldUpdateOperationsInput | string | null
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    rawOcrText?: NullableStringFieldUpdateOperationsInput | string | null
    aiSummary?: NullableStringFieldUpdateOperationsInput | string | null
    extractedProfile?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeCreateInput = {
    id?: string
    companyId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider?: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus?: $Enums.ParsingStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    candidate: CandidateCreateNestedOneWithoutResumesInput
    applications?: ApplicationCreateNestedManyWithoutResumeInput
  }

  export type ResumeUncheckedCreateInput = {
    id?: string
    companyId: string
    candidateId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider?: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus?: $Enums.ParsingStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    applications?: ApplicationUncheckedCreateNestedManyWithoutResumeInput
  }

  export type ResumeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidate?: CandidateUpdateOneRequiredWithoutResumesNestedInput
    applications?: ApplicationUpdateManyWithoutResumeNestedInput
  }

  export type ResumeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    applications?: ApplicationUncheckedUpdateManyWithoutResumeNestedInput
  }

  export type ResumeCreateManyInput = {
    id?: string
    companyId: string
    candidateId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider?: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus?: $Enums.ParsingStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResumeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationCreateInput = {
    id?: string
    companyId: string
    jobId: string
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    candidate: CandidateCreateNestedOneWithoutApplicationsInput
    resume?: ResumeCreateNestedOneWithoutApplicationsInput
    statusHistory?: ApplicationStatusHistoryCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUncheckedCreateInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    resumeId?: string | null
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    statusHistory?: ApplicationStatusHistoryUncheckedCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidate?: CandidateUpdateOneRequiredWithoutApplicationsNestedInput
    resume?: ResumeUpdateOneWithoutApplicationsNestedInput
    statusHistory?: ApplicationStatusHistoryUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    resumeId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    statusHistory?: ApplicationStatusHistoryUncheckedUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationCreateManyInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    resumeId?: string | null
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplicationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    resumeId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationStatusHistoryCreateInput = {
    id?: string
    companyId: string
    fromStatus?: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus
    changedByUserId: string
    reason?: string | null
    createdAt?: Date | string
    application: ApplicationCreateNestedOneWithoutStatusHistoryInput
  }

  export type ApplicationStatusHistoryUncheckedCreateInput = {
    id?: string
    companyId: string
    applicationId: string
    fromStatus?: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus
    changedByUserId: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type ApplicationStatusHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    fromStatus?: NullableEnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    changedByUserId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    application?: ApplicationUpdateOneRequiredWithoutStatusHistoryNestedInput
  }

  export type ApplicationStatusHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    fromStatus?: NullableEnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    changedByUserId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationStatusHistoryCreateManyInput = {
    id?: string
    companyId: string
    applicationId: string
    fromStatus?: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus
    changedByUserId: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type ApplicationStatusHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    fromStatus?: NullableEnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    changedByUserId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationStatusHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    applicationId?: StringFieldUpdateOperationsInput | string
    fromStatus?: NullableEnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    changedByUserId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateActivityCreateInput = {
    id?: string
    companyId: string
    actorUserId?: string | null
    actionType: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    candidate: CandidateCreateNestedOneWithoutActivitiesInput
  }

  export type CandidateActivityUncheckedCreateInput = {
    id?: string
    companyId: string
    candidateId: string
    actorUserId?: string | null
    actionType: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type CandidateActivityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    actionType?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidate?: CandidateUpdateOneRequiredWithoutActivitiesNestedInput
  }

  export type CandidateActivityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    actionType?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateActivityCreateManyInput = {
    id?: string
    companyId: string
    candidateId: string
    actorUserId?: string | null
    actionType: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type CandidateActivityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    actionType?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateActivityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    actionType?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type EnumCandidateSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.CandidateSource | EnumCandidateSourceFieldRefInput<$PrismaModel>
    in?: $Enums.CandidateSource[] | ListEnumCandidateSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.CandidateSource[] | ListEnumCandidateSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumCandidateSourceFilter<$PrismaModel> | $Enums.CandidateSource
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ResumeListRelationFilter = {
    every?: ResumeWhereInput
    some?: ResumeWhereInput
    none?: ResumeWhereInput
  }

  export type ApplicationListRelationFilter = {
    every?: ApplicationWhereInput
    some?: ApplicationWhereInput
    none?: ApplicationWhereInput
  }

  export type CandidateActivityListRelationFilter = {
    every?: CandidateActivityWhereInput
    some?: CandidateActivityWhereInput
    none?: CandidateActivityWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ResumeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ApplicationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CandidateActivityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CandidateCompanyIdEmailCompoundUniqueInput = {
    companyId: string
    email: string
  }

  export type CandidateCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    userId?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    location?: SortOrder
    linkedinUrl?: SortOrder
    githubUrl?: SortOrder
    portfolioUrl?: SortOrder
    totalExperienceYears?: SortOrder
    currentTitle?: SortOrder
    source?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateAvgOrderByAggregateInput = {
    totalExperienceYears?: SortOrder
  }

  export type CandidateMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    userId?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    location?: SortOrder
    linkedinUrl?: SortOrder
    githubUrl?: SortOrder
    portfolioUrl?: SortOrder
    totalExperienceYears?: SortOrder
    currentTitle?: SortOrder
    source?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    userId?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    location?: SortOrder
    linkedinUrl?: SortOrder
    githubUrl?: SortOrder
    portfolioUrl?: SortOrder
    totalExperienceYears?: SortOrder
    currentTitle?: SortOrder
    source?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidateSumOrderByAggregateInput = {
    totalExperienceYears?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type EnumCandidateSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CandidateSource | EnumCandidateSourceFieldRefInput<$PrismaModel>
    in?: $Enums.CandidateSource[] | ListEnumCandidateSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.CandidateSource[] | ListEnumCandidateSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumCandidateSourceWithAggregatesFilter<$PrismaModel> | $Enums.CandidateSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCandidateSourceFilter<$PrismaModel>
    _max?: NestedEnumCandidateSourceFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type EnumStorageProviderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.StorageProvider | EnumStorageProviderFieldRefInput<$PrismaModel> | null
    in?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumStorageProviderNullableFilter<$PrismaModel> | $Enums.StorageProvider | null
  }

  export type EnumParsingStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ParsingStatus | EnumParsingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ParsingStatus[] | ListEnumParsingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ParsingStatus[] | ListEnumParsingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumParsingStatusFilter<$PrismaModel> | $Enums.ParsingStatus
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type CandidatePortalProfileCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    location?: SortOrder
    currentTitle?: SortOrder
    totalExperienceYears?: SortOrder
    linkedinUrl?: SortOrder
    githubUrl?: SortOrder
    portfolioUrl?: SortOrder
    latestResumeId?: SortOrder
    originalFileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storageProvider?: SortOrder
    storageKey?: SortOrder
    fileUrl?: SortOrder
    checksumSha256?: SortOrder
    parsingStatus?: SortOrder
    extractionMethod?: SortOrder
    rawOcrText?: SortOrder
    aiSummary?: SortOrder
    extractedProfile?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidatePortalProfileAvgOrderByAggregateInput = {
    totalExperienceYears?: SortOrder
    fileSizeBytes?: SortOrder
  }

  export type CandidatePortalProfileMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    location?: SortOrder
    currentTitle?: SortOrder
    totalExperienceYears?: SortOrder
    linkedinUrl?: SortOrder
    githubUrl?: SortOrder
    portfolioUrl?: SortOrder
    latestResumeId?: SortOrder
    originalFileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storageProvider?: SortOrder
    storageKey?: SortOrder
    fileUrl?: SortOrder
    checksumSha256?: SortOrder
    parsingStatus?: SortOrder
    extractionMethod?: SortOrder
    rawOcrText?: SortOrder
    aiSummary?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidatePortalProfileMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    location?: SortOrder
    currentTitle?: SortOrder
    totalExperienceYears?: SortOrder
    linkedinUrl?: SortOrder
    githubUrl?: SortOrder
    portfolioUrl?: SortOrder
    latestResumeId?: SortOrder
    originalFileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storageProvider?: SortOrder
    storageKey?: SortOrder
    fileUrl?: SortOrder
    checksumSha256?: SortOrder
    parsingStatus?: SortOrder
    extractionMethod?: SortOrder
    rawOcrText?: SortOrder
    aiSummary?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CandidatePortalProfileSumOrderByAggregateInput = {
    totalExperienceYears?: SortOrder
    fileSizeBytes?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumStorageProviderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StorageProvider | EnumStorageProviderFieldRefInput<$PrismaModel> | null
    in?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumStorageProviderNullableWithAggregatesFilter<$PrismaModel> | $Enums.StorageProvider | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumStorageProviderNullableFilter<$PrismaModel>
    _max?: NestedEnumStorageProviderNullableFilter<$PrismaModel>
  }

  export type EnumParsingStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ParsingStatus | EnumParsingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ParsingStatus[] | ListEnumParsingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ParsingStatus[] | ListEnumParsingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumParsingStatusWithAggregatesFilter<$PrismaModel> | $Enums.ParsingStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumParsingStatusFilter<$PrismaModel>
    _max?: NestedEnumParsingStatusFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumStorageProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.StorageProvider | EnumStorageProviderFieldRefInput<$PrismaModel>
    in?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumStorageProviderFilter<$PrismaModel> | $Enums.StorageProvider
  }

  export type CandidateScalarRelationFilter = {
    is?: CandidateWhereInput
    isNot?: CandidateWhereInput
  }

  export type ResumeCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    originalFileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storageProvider?: SortOrder
    storageKey?: SortOrder
    fileUrl?: SortOrder
    checksumSha256?: SortOrder
    parsingStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResumeAvgOrderByAggregateInput = {
    fileSizeBytes?: SortOrder
  }

  export type ResumeMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    originalFileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storageProvider?: SortOrder
    storageKey?: SortOrder
    fileUrl?: SortOrder
    checksumSha256?: SortOrder
    parsingStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResumeMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    originalFileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storageProvider?: SortOrder
    storageKey?: SortOrder
    fileUrl?: SortOrder
    checksumSha256?: SortOrder
    parsingStatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResumeSumOrderByAggregateInput = {
    fileSizeBytes?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumStorageProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StorageProvider | EnumStorageProviderFieldRefInput<$PrismaModel>
    in?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumStorageProviderWithAggregatesFilter<$PrismaModel> | $Enums.StorageProvider
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStorageProviderFilter<$PrismaModel>
    _max?: NestedEnumStorageProviderFilter<$PrismaModel>
  }

  export type EnumApplicationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumApplicationStatusFilter<$PrismaModel> | $Enums.ApplicationStatus
  }

  export type ResumeNullableScalarRelationFilter = {
    is?: ResumeWhereInput | null
    isNot?: ResumeWhereInput | null
  }

  export type ApplicationStatusHistoryListRelationFilter = {
    every?: ApplicationStatusHistoryWhereInput
    some?: ApplicationStatusHistoryWhereInput
    none?: ApplicationStatusHistoryWhereInput
  }

  export type ApplicationStatusHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ApplicationJobIdCandidateIdCompoundUniqueInput = {
    jobId: string
    candidateId: string
  }

  export type ApplicationCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrder
    status?: SortOrder
    aiMatchScore?: SortOrder
    recruiterNotes?: SortOrder
    reviewedByUserId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicationAvgOrderByAggregateInput = {
    aiMatchScore?: SortOrder
  }

  export type ApplicationMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrder
    status?: SortOrder
    aiMatchScore?: SortOrder
    recruiterNotes?: SortOrder
    reviewedByUserId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicationMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrder
    status?: SortOrder
    aiMatchScore?: SortOrder
    recruiterNotes?: SortOrder
    reviewedByUserId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplicationSumOrderByAggregateInput = {
    aiMatchScore?: SortOrder
  }

  export type EnumApplicationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumApplicationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ApplicationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumApplicationStatusFilter<$PrismaModel>
    _max?: NestedEnumApplicationStatusFilter<$PrismaModel>
  }

  export type EnumApplicationStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumApplicationStatusNullableFilter<$PrismaModel> | $Enums.ApplicationStatus | null
  }

  export type ApplicationScalarRelationFilter = {
    is?: ApplicationWhereInput
    isNot?: ApplicationWhereInput
  }

  export type ApplicationStatusHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    applicationId?: SortOrder
    fromStatus?: SortOrder
    toStatus?: SortOrder
    changedByUserId?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type ApplicationStatusHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    applicationId?: SortOrder
    fromStatus?: SortOrder
    toStatus?: SortOrder
    changedByUserId?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type ApplicationStatusHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    applicationId?: SortOrder
    fromStatus?: SortOrder
    toStatus?: SortOrder
    changedByUserId?: SortOrder
    reason?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumApplicationStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumApplicationStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.ApplicationStatus | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumApplicationStatusNullableFilter<$PrismaModel>
    _max?: NestedEnumApplicationStatusNullableFilter<$PrismaModel>
  }

  export type CandidateActivityCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    actorUserId?: SortOrder
    actionType?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type CandidateActivityMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    actorUserId?: SortOrder
    actionType?: SortOrder
    createdAt?: SortOrder
  }

  export type CandidateActivityMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    candidateId?: SortOrder
    actorUserId?: SortOrder
    actionType?: SortOrder
    createdAt?: SortOrder
  }

  export type ResumeCreateNestedManyWithoutCandidateInput = {
    create?: XOR<ResumeCreateWithoutCandidateInput, ResumeUncheckedCreateWithoutCandidateInput> | ResumeCreateWithoutCandidateInput[] | ResumeUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: ResumeCreateOrConnectWithoutCandidateInput | ResumeCreateOrConnectWithoutCandidateInput[]
    createMany?: ResumeCreateManyCandidateInputEnvelope
    connect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
  }

  export type ApplicationCreateNestedManyWithoutCandidateInput = {
    create?: XOR<ApplicationCreateWithoutCandidateInput, ApplicationUncheckedCreateWithoutCandidateInput> | ApplicationCreateWithoutCandidateInput[] | ApplicationUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: ApplicationCreateOrConnectWithoutCandidateInput | ApplicationCreateOrConnectWithoutCandidateInput[]
    createMany?: ApplicationCreateManyCandidateInputEnvelope
    connect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
  }

  export type CandidateActivityCreateNestedManyWithoutCandidateInput = {
    create?: XOR<CandidateActivityCreateWithoutCandidateInput, CandidateActivityUncheckedCreateWithoutCandidateInput> | CandidateActivityCreateWithoutCandidateInput[] | CandidateActivityUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: CandidateActivityCreateOrConnectWithoutCandidateInput | CandidateActivityCreateOrConnectWithoutCandidateInput[]
    createMany?: CandidateActivityCreateManyCandidateInputEnvelope
    connect?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
  }

  export type ResumeUncheckedCreateNestedManyWithoutCandidateInput = {
    create?: XOR<ResumeCreateWithoutCandidateInput, ResumeUncheckedCreateWithoutCandidateInput> | ResumeCreateWithoutCandidateInput[] | ResumeUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: ResumeCreateOrConnectWithoutCandidateInput | ResumeCreateOrConnectWithoutCandidateInput[]
    createMany?: ResumeCreateManyCandidateInputEnvelope
    connect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
  }

  export type ApplicationUncheckedCreateNestedManyWithoutCandidateInput = {
    create?: XOR<ApplicationCreateWithoutCandidateInput, ApplicationUncheckedCreateWithoutCandidateInput> | ApplicationCreateWithoutCandidateInput[] | ApplicationUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: ApplicationCreateOrConnectWithoutCandidateInput | ApplicationCreateOrConnectWithoutCandidateInput[]
    createMany?: ApplicationCreateManyCandidateInputEnvelope
    connect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
  }

  export type CandidateActivityUncheckedCreateNestedManyWithoutCandidateInput = {
    create?: XOR<CandidateActivityCreateWithoutCandidateInput, CandidateActivityUncheckedCreateWithoutCandidateInput> | CandidateActivityCreateWithoutCandidateInput[] | CandidateActivityUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: CandidateActivityCreateOrConnectWithoutCandidateInput | CandidateActivityCreateOrConnectWithoutCandidateInput[]
    createMany?: CandidateActivityCreateManyCandidateInputEnvelope
    connect?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumCandidateSourceFieldUpdateOperationsInput = {
    set?: $Enums.CandidateSource
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ResumeUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<ResumeCreateWithoutCandidateInput, ResumeUncheckedCreateWithoutCandidateInput> | ResumeCreateWithoutCandidateInput[] | ResumeUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: ResumeCreateOrConnectWithoutCandidateInput | ResumeCreateOrConnectWithoutCandidateInput[]
    upsert?: ResumeUpsertWithWhereUniqueWithoutCandidateInput | ResumeUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: ResumeCreateManyCandidateInputEnvelope
    set?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    disconnect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    delete?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    connect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    update?: ResumeUpdateWithWhereUniqueWithoutCandidateInput | ResumeUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: ResumeUpdateManyWithWhereWithoutCandidateInput | ResumeUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: ResumeScalarWhereInput | ResumeScalarWhereInput[]
  }

  export type ApplicationUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<ApplicationCreateWithoutCandidateInput, ApplicationUncheckedCreateWithoutCandidateInput> | ApplicationCreateWithoutCandidateInput[] | ApplicationUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: ApplicationCreateOrConnectWithoutCandidateInput | ApplicationCreateOrConnectWithoutCandidateInput[]
    upsert?: ApplicationUpsertWithWhereUniqueWithoutCandidateInput | ApplicationUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: ApplicationCreateManyCandidateInputEnvelope
    set?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    disconnect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    delete?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    connect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    update?: ApplicationUpdateWithWhereUniqueWithoutCandidateInput | ApplicationUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: ApplicationUpdateManyWithWhereWithoutCandidateInput | ApplicationUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: ApplicationScalarWhereInput | ApplicationScalarWhereInput[]
  }

  export type CandidateActivityUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<CandidateActivityCreateWithoutCandidateInput, CandidateActivityUncheckedCreateWithoutCandidateInput> | CandidateActivityCreateWithoutCandidateInput[] | CandidateActivityUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: CandidateActivityCreateOrConnectWithoutCandidateInput | CandidateActivityCreateOrConnectWithoutCandidateInput[]
    upsert?: CandidateActivityUpsertWithWhereUniqueWithoutCandidateInput | CandidateActivityUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: CandidateActivityCreateManyCandidateInputEnvelope
    set?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
    disconnect?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
    delete?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
    connect?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
    update?: CandidateActivityUpdateWithWhereUniqueWithoutCandidateInput | CandidateActivityUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: CandidateActivityUpdateManyWithWhereWithoutCandidateInput | CandidateActivityUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: CandidateActivityScalarWhereInput | CandidateActivityScalarWhereInput[]
  }

  export type ResumeUncheckedUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<ResumeCreateWithoutCandidateInput, ResumeUncheckedCreateWithoutCandidateInput> | ResumeCreateWithoutCandidateInput[] | ResumeUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: ResumeCreateOrConnectWithoutCandidateInput | ResumeCreateOrConnectWithoutCandidateInput[]
    upsert?: ResumeUpsertWithWhereUniqueWithoutCandidateInput | ResumeUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: ResumeCreateManyCandidateInputEnvelope
    set?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    disconnect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    delete?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    connect?: ResumeWhereUniqueInput | ResumeWhereUniqueInput[]
    update?: ResumeUpdateWithWhereUniqueWithoutCandidateInput | ResumeUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: ResumeUpdateManyWithWhereWithoutCandidateInput | ResumeUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: ResumeScalarWhereInput | ResumeScalarWhereInput[]
  }

  export type ApplicationUncheckedUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<ApplicationCreateWithoutCandidateInput, ApplicationUncheckedCreateWithoutCandidateInput> | ApplicationCreateWithoutCandidateInput[] | ApplicationUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: ApplicationCreateOrConnectWithoutCandidateInput | ApplicationCreateOrConnectWithoutCandidateInput[]
    upsert?: ApplicationUpsertWithWhereUniqueWithoutCandidateInput | ApplicationUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: ApplicationCreateManyCandidateInputEnvelope
    set?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    disconnect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    delete?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    connect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    update?: ApplicationUpdateWithWhereUniqueWithoutCandidateInput | ApplicationUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: ApplicationUpdateManyWithWhereWithoutCandidateInput | ApplicationUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: ApplicationScalarWhereInput | ApplicationScalarWhereInput[]
  }

  export type CandidateActivityUncheckedUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<CandidateActivityCreateWithoutCandidateInput, CandidateActivityUncheckedCreateWithoutCandidateInput> | CandidateActivityCreateWithoutCandidateInput[] | CandidateActivityUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: CandidateActivityCreateOrConnectWithoutCandidateInput | CandidateActivityCreateOrConnectWithoutCandidateInput[]
    upsert?: CandidateActivityUpsertWithWhereUniqueWithoutCandidateInput | CandidateActivityUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: CandidateActivityCreateManyCandidateInputEnvelope
    set?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
    disconnect?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
    delete?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
    connect?: CandidateActivityWhereUniqueInput | CandidateActivityWhereUniqueInput[]
    update?: CandidateActivityUpdateWithWhereUniqueWithoutCandidateInput | CandidateActivityUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: CandidateActivityUpdateManyWithWhereWithoutCandidateInput | CandidateActivityUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: CandidateActivityScalarWhereInput | CandidateActivityScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableEnumStorageProviderFieldUpdateOperationsInput = {
    set?: $Enums.StorageProvider | null
  }

  export type EnumParsingStatusFieldUpdateOperationsInput = {
    set?: $Enums.ParsingStatus
  }

  export type CandidateCreateNestedOneWithoutResumesInput = {
    create?: XOR<CandidateCreateWithoutResumesInput, CandidateUncheckedCreateWithoutResumesInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutResumesInput
    connect?: CandidateWhereUniqueInput
  }

  export type ApplicationCreateNestedManyWithoutResumeInput = {
    create?: XOR<ApplicationCreateWithoutResumeInput, ApplicationUncheckedCreateWithoutResumeInput> | ApplicationCreateWithoutResumeInput[] | ApplicationUncheckedCreateWithoutResumeInput[]
    connectOrCreate?: ApplicationCreateOrConnectWithoutResumeInput | ApplicationCreateOrConnectWithoutResumeInput[]
    createMany?: ApplicationCreateManyResumeInputEnvelope
    connect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
  }

  export type ApplicationUncheckedCreateNestedManyWithoutResumeInput = {
    create?: XOR<ApplicationCreateWithoutResumeInput, ApplicationUncheckedCreateWithoutResumeInput> | ApplicationCreateWithoutResumeInput[] | ApplicationUncheckedCreateWithoutResumeInput[]
    connectOrCreate?: ApplicationCreateOrConnectWithoutResumeInput | ApplicationCreateOrConnectWithoutResumeInput[]
    createMany?: ApplicationCreateManyResumeInputEnvelope
    connect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumStorageProviderFieldUpdateOperationsInput = {
    set?: $Enums.StorageProvider
  }

  export type CandidateUpdateOneRequiredWithoutResumesNestedInput = {
    create?: XOR<CandidateCreateWithoutResumesInput, CandidateUncheckedCreateWithoutResumesInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutResumesInput
    upsert?: CandidateUpsertWithoutResumesInput
    connect?: CandidateWhereUniqueInput
    update?: XOR<XOR<CandidateUpdateToOneWithWhereWithoutResumesInput, CandidateUpdateWithoutResumesInput>, CandidateUncheckedUpdateWithoutResumesInput>
  }

  export type ApplicationUpdateManyWithoutResumeNestedInput = {
    create?: XOR<ApplicationCreateWithoutResumeInput, ApplicationUncheckedCreateWithoutResumeInput> | ApplicationCreateWithoutResumeInput[] | ApplicationUncheckedCreateWithoutResumeInput[]
    connectOrCreate?: ApplicationCreateOrConnectWithoutResumeInput | ApplicationCreateOrConnectWithoutResumeInput[]
    upsert?: ApplicationUpsertWithWhereUniqueWithoutResumeInput | ApplicationUpsertWithWhereUniqueWithoutResumeInput[]
    createMany?: ApplicationCreateManyResumeInputEnvelope
    set?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    disconnect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    delete?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    connect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    update?: ApplicationUpdateWithWhereUniqueWithoutResumeInput | ApplicationUpdateWithWhereUniqueWithoutResumeInput[]
    updateMany?: ApplicationUpdateManyWithWhereWithoutResumeInput | ApplicationUpdateManyWithWhereWithoutResumeInput[]
    deleteMany?: ApplicationScalarWhereInput | ApplicationScalarWhereInput[]
  }

  export type ApplicationUncheckedUpdateManyWithoutResumeNestedInput = {
    create?: XOR<ApplicationCreateWithoutResumeInput, ApplicationUncheckedCreateWithoutResumeInput> | ApplicationCreateWithoutResumeInput[] | ApplicationUncheckedCreateWithoutResumeInput[]
    connectOrCreate?: ApplicationCreateOrConnectWithoutResumeInput | ApplicationCreateOrConnectWithoutResumeInput[]
    upsert?: ApplicationUpsertWithWhereUniqueWithoutResumeInput | ApplicationUpsertWithWhereUniqueWithoutResumeInput[]
    createMany?: ApplicationCreateManyResumeInputEnvelope
    set?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    disconnect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    delete?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    connect?: ApplicationWhereUniqueInput | ApplicationWhereUniqueInput[]
    update?: ApplicationUpdateWithWhereUniqueWithoutResumeInput | ApplicationUpdateWithWhereUniqueWithoutResumeInput[]
    updateMany?: ApplicationUpdateManyWithWhereWithoutResumeInput | ApplicationUpdateManyWithWhereWithoutResumeInput[]
    deleteMany?: ApplicationScalarWhereInput | ApplicationScalarWhereInput[]
  }

  export type CandidateCreateNestedOneWithoutApplicationsInput = {
    create?: XOR<CandidateCreateWithoutApplicationsInput, CandidateUncheckedCreateWithoutApplicationsInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutApplicationsInput
    connect?: CandidateWhereUniqueInput
  }

  export type ResumeCreateNestedOneWithoutApplicationsInput = {
    create?: XOR<ResumeCreateWithoutApplicationsInput, ResumeUncheckedCreateWithoutApplicationsInput>
    connectOrCreate?: ResumeCreateOrConnectWithoutApplicationsInput
    connect?: ResumeWhereUniqueInput
  }

  export type ApplicationStatusHistoryCreateNestedManyWithoutApplicationInput = {
    create?: XOR<ApplicationStatusHistoryCreateWithoutApplicationInput, ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput> | ApplicationStatusHistoryCreateWithoutApplicationInput[] | ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput | ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput[]
    createMany?: ApplicationStatusHistoryCreateManyApplicationInputEnvelope
    connect?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
  }

  export type ApplicationStatusHistoryUncheckedCreateNestedManyWithoutApplicationInput = {
    create?: XOR<ApplicationStatusHistoryCreateWithoutApplicationInput, ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput> | ApplicationStatusHistoryCreateWithoutApplicationInput[] | ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput | ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput[]
    createMany?: ApplicationStatusHistoryCreateManyApplicationInputEnvelope
    connect?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
  }

  export type EnumApplicationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ApplicationStatus
  }

  export type CandidateUpdateOneRequiredWithoutApplicationsNestedInput = {
    create?: XOR<CandidateCreateWithoutApplicationsInput, CandidateUncheckedCreateWithoutApplicationsInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutApplicationsInput
    upsert?: CandidateUpsertWithoutApplicationsInput
    connect?: CandidateWhereUniqueInput
    update?: XOR<XOR<CandidateUpdateToOneWithWhereWithoutApplicationsInput, CandidateUpdateWithoutApplicationsInput>, CandidateUncheckedUpdateWithoutApplicationsInput>
  }

  export type ResumeUpdateOneWithoutApplicationsNestedInput = {
    create?: XOR<ResumeCreateWithoutApplicationsInput, ResumeUncheckedCreateWithoutApplicationsInput>
    connectOrCreate?: ResumeCreateOrConnectWithoutApplicationsInput
    upsert?: ResumeUpsertWithoutApplicationsInput
    disconnect?: ResumeWhereInput | boolean
    delete?: ResumeWhereInput | boolean
    connect?: ResumeWhereUniqueInput
    update?: XOR<XOR<ResumeUpdateToOneWithWhereWithoutApplicationsInput, ResumeUpdateWithoutApplicationsInput>, ResumeUncheckedUpdateWithoutApplicationsInput>
  }

  export type ApplicationStatusHistoryUpdateManyWithoutApplicationNestedInput = {
    create?: XOR<ApplicationStatusHistoryCreateWithoutApplicationInput, ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput> | ApplicationStatusHistoryCreateWithoutApplicationInput[] | ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput | ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput[]
    upsert?: ApplicationStatusHistoryUpsertWithWhereUniqueWithoutApplicationInput | ApplicationStatusHistoryUpsertWithWhereUniqueWithoutApplicationInput[]
    createMany?: ApplicationStatusHistoryCreateManyApplicationInputEnvelope
    set?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
    disconnect?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
    delete?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
    connect?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
    update?: ApplicationStatusHistoryUpdateWithWhereUniqueWithoutApplicationInput | ApplicationStatusHistoryUpdateWithWhereUniqueWithoutApplicationInput[]
    updateMany?: ApplicationStatusHistoryUpdateManyWithWhereWithoutApplicationInput | ApplicationStatusHistoryUpdateManyWithWhereWithoutApplicationInput[]
    deleteMany?: ApplicationStatusHistoryScalarWhereInput | ApplicationStatusHistoryScalarWhereInput[]
  }

  export type ApplicationStatusHistoryUncheckedUpdateManyWithoutApplicationNestedInput = {
    create?: XOR<ApplicationStatusHistoryCreateWithoutApplicationInput, ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput> | ApplicationStatusHistoryCreateWithoutApplicationInput[] | ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput[]
    connectOrCreate?: ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput | ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput[]
    upsert?: ApplicationStatusHistoryUpsertWithWhereUniqueWithoutApplicationInput | ApplicationStatusHistoryUpsertWithWhereUniqueWithoutApplicationInput[]
    createMany?: ApplicationStatusHistoryCreateManyApplicationInputEnvelope
    set?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
    disconnect?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
    delete?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
    connect?: ApplicationStatusHistoryWhereUniqueInput | ApplicationStatusHistoryWhereUniqueInput[]
    update?: ApplicationStatusHistoryUpdateWithWhereUniqueWithoutApplicationInput | ApplicationStatusHistoryUpdateWithWhereUniqueWithoutApplicationInput[]
    updateMany?: ApplicationStatusHistoryUpdateManyWithWhereWithoutApplicationInput | ApplicationStatusHistoryUpdateManyWithWhereWithoutApplicationInput[]
    deleteMany?: ApplicationStatusHistoryScalarWhereInput | ApplicationStatusHistoryScalarWhereInput[]
  }

  export type ApplicationCreateNestedOneWithoutStatusHistoryInput = {
    create?: XOR<ApplicationCreateWithoutStatusHistoryInput, ApplicationUncheckedCreateWithoutStatusHistoryInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutStatusHistoryInput
    connect?: ApplicationWhereUniqueInput
  }

  export type NullableEnumApplicationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ApplicationStatus | null
  }

  export type ApplicationUpdateOneRequiredWithoutStatusHistoryNestedInput = {
    create?: XOR<ApplicationCreateWithoutStatusHistoryInput, ApplicationUncheckedCreateWithoutStatusHistoryInput>
    connectOrCreate?: ApplicationCreateOrConnectWithoutStatusHistoryInput
    upsert?: ApplicationUpsertWithoutStatusHistoryInput
    connect?: ApplicationWhereUniqueInput
    update?: XOR<XOR<ApplicationUpdateToOneWithWhereWithoutStatusHistoryInput, ApplicationUpdateWithoutStatusHistoryInput>, ApplicationUncheckedUpdateWithoutStatusHistoryInput>
  }

  export type CandidateCreateNestedOneWithoutActivitiesInput = {
    create?: XOR<CandidateCreateWithoutActivitiesInput, CandidateUncheckedCreateWithoutActivitiesInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutActivitiesInput
    connect?: CandidateWhereUniqueInput
  }

  export type CandidateUpdateOneRequiredWithoutActivitiesNestedInput = {
    create?: XOR<CandidateCreateWithoutActivitiesInput, CandidateUncheckedCreateWithoutActivitiesInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutActivitiesInput
    upsert?: CandidateUpsertWithoutActivitiesInput
    connect?: CandidateWhereUniqueInput
    update?: XOR<XOR<CandidateUpdateToOneWithWhereWithoutActivitiesInput, CandidateUpdateWithoutActivitiesInput>, CandidateUncheckedUpdateWithoutActivitiesInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumCandidateSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.CandidateSource | EnumCandidateSourceFieldRefInput<$PrismaModel>
    in?: $Enums.CandidateSource[] | ListEnumCandidateSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.CandidateSource[] | ListEnumCandidateSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumCandidateSourceFilter<$PrismaModel> | $Enums.CandidateSource
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedEnumCandidateSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CandidateSource | EnumCandidateSourceFieldRefInput<$PrismaModel>
    in?: $Enums.CandidateSource[] | ListEnumCandidateSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.CandidateSource[] | ListEnumCandidateSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumCandidateSourceWithAggregatesFilter<$PrismaModel> | $Enums.CandidateSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCandidateSourceFilter<$PrismaModel>
    _max?: NestedEnumCandidateSourceFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumStorageProviderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.StorageProvider | EnumStorageProviderFieldRefInput<$PrismaModel> | null
    in?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumStorageProviderNullableFilter<$PrismaModel> | $Enums.StorageProvider | null
  }

  export type NestedEnumParsingStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ParsingStatus | EnumParsingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ParsingStatus[] | ListEnumParsingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ParsingStatus[] | ListEnumParsingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumParsingStatusFilter<$PrismaModel> | $Enums.ParsingStatus
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedEnumStorageProviderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StorageProvider | EnumStorageProviderFieldRefInput<$PrismaModel> | null
    in?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumStorageProviderNullableWithAggregatesFilter<$PrismaModel> | $Enums.StorageProvider | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumStorageProviderNullableFilter<$PrismaModel>
    _max?: NestedEnumStorageProviderNullableFilter<$PrismaModel>
  }

  export type NestedEnumParsingStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ParsingStatus | EnumParsingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ParsingStatus[] | ListEnumParsingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ParsingStatus[] | ListEnumParsingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumParsingStatusWithAggregatesFilter<$PrismaModel> | $Enums.ParsingStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumParsingStatusFilter<$PrismaModel>
    _max?: NestedEnumParsingStatusFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumStorageProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.StorageProvider | EnumStorageProviderFieldRefInput<$PrismaModel>
    in?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumStorageProviderFilter<$PrismaModel> | $Enums.StorageProvider
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumStorageProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StorageProvider | EnumStorageProviderFieldRefInput<$PrismaModel>
    in?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.StorageProvider[] | ListEnumStorageProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumStorageProviderWithAggregatesFilter<$PrismaModel> | $Enums.StorageProvider
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStorageProviderFilter<$PrismaModel>
    _max?: NestedEnumStorageProviderFilter<$PrismaModel>
  }

  export type NestedEnumApplicationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumApplicationStatusFilter<$PrismaModel> | $Enums.ApplicationStatus
  }

  export type NestedEnumApplicationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumApplicationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ApplicationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumApplicationStatusFilter<$PrismaModel>
    _max?: NestedEnumApplicationStatusFilter<$PrismaModel>
  }

  export type NestedEnumApplicationStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumApplicationStatusNullableFilter<$PrismaModel> | $Enums.ApplicationStatus | null
  }

  export type NestedEnumApplicationStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ApplicationStatus | EnumApplicationStatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.ApplicationStatus[] | ListEnumApplicationStatusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumApplicationStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.ApplicationStatus | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumApplicationStatusNullableFilter<$PrismaModel>
    _max?: NestedEnumApplicationStatusNullableFilter<$PrismaModel>
  }

  export type ResumeCreateWithoutCandidateInput = {
    id?: string
    companyId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider?: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus?: $Enums.ParsingStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    applications?: ApplicationCreateNestedManyWithoutResumeInput
  }

  export type ResumeUncheckedCreateWithoutCandidateInput = {
    id?: string
    companyId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider?: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus?: $Enums.ParsingStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    applications?: ApplicationUncheckedCreateNestedManyWithoutResumeInput
  }

  export type ResumeCreateOrConnectWithoutCandidateInput = {
    where: ResumeWhereUniqueInput
    create: XOR<ResumeCreateWithoutCandidateInput, ResumeUncheckedCreateWithoutCandidateInput>
  }

  export type ResumeCreateManyCandidateInputEnvelope = {
    data: ResumeCreateManyCandidateInput | ResumeCreateManyCandidateInput[]
    skipDuplicates?: boolean
  }

  export type ApplicationCreateWithoutCandidateInput = {
    id?: string
    companyId: string
    jobId: string
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resume?: ResumeCreateNestedOneWithoutApplicationsInput
    statusHistory?: ApplicationStatusHistoryCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUncheckedCreateWithoutCandidateInput = {
    id?: string
    companyId: string
    jobId: string
    resumeId?: string | null
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    statusHistory?: ApplicationStatusHistoryUncheckedCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationCreateOrConnectWithoutCandidateInput = {
    where: ApplicationWhereUniqueInput
    create: XOR<ApplicationCreateWithoutCandidateInput, ApplicationUncheckedCreateWithoutCandidateInput>
  }

  export type ApplicationCreateManyCandidateInputEnvelope = {
    data: ApplicationCreateManyCandidateInput | ApplicationCreateManyCandidateInput[]
    skipDuplicates?: boolean
  }

  export type CandidateActivityCreateWithoutCandidateInput = {
    id?: string
    companyId: string
    actorUserId?: string | null
    actionType: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type CandidateActivityUncheckedCreateWithoutCandidateInput = {
    id?: string
    companyId: string
    actorUserId?: string | null
    actionType: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type CandidateActivityCreateOrConnectWithoutCandidateInput = {
    where: CandidateActivityWhereUniqueInput
    create: XOR<CandidateActivityCreateWithoutCandidateInput, CandidateActivityUncheckedCreateWithoutCandidateInput>
  }

  export type CandidateActivityCreateManyCandidateInputEnvelope = {
    data: CandidateActivityCreateManyCandidateInput | CandidateActivityCreateManyCandidateInput[]
    skipDuplicates?: boolean
  }

  export type ResumeUpsertWithWhereUniqueWithoutCandidateInput = {
    where: ResumeWhereUniqueInput
    update: XOR<ResumeUpdateWithoutCandidateInput, ResumeUncheckedUpdateWithoutCandidateInput>
    create: XOR<ResumeCreateWithoutCandidateInput, ResumeUncheckedCreateWithoutCandidateInput>
  }

  export type ResumeUpdateWithWhereUniqueWithoutCandidateInput = {
    where: ResumeWhereUniqueInput
    data: XOR<ResumeUpdateWithoutCandidateInput, ResumeUncheckedUpdateWithoutCandidateInput>
  }

  export type ResumeUpdateManyWithWhereWithoutCandidateInput = {
    where: ResumeScalarWhereInput
    data: XOR<ResumeUpdateManyMutationInput, ResumeUncheckedUpdateManyWithoutCandidateInput>
  }

  export type ResumeScalarWhereInput = {
    AND?: ResumeScalarWhereInput | ResumeScalarWhereInput[]
    OR?: ResumeScalarWhereInput[]
    NOT?: ResumeScalarWhereInput | ResumeScalarWhereInput[]
    id?: UuidFilter<"Resume"> | string
    companyId?: UuidFilter<"Resume"> | string
    candidateId?: UuidFilter<"Resume"> | string
    originalFileName?: StringFilter<"Resume"> | string
    mimeType?: StringFilter<"Resume"> | string
    fileSizeBytes?: IntFilter<"Resume"> | number
    storageProvider?: EnumStorageProviderFilter<"Resume"> | $Enums.StorageProvider
    storageKey?: StringFilter<"Resume"> | string
    fileUrl?: StringFilter<"Resume"> | string
    checksumSha256?: StringFilter<"Resume"> | string
    parsingStatus?: EnumParsingStatusFilter<"Resume"> | $Enums.ParsingStatus
    createdAt?: DateTimeFilter<"Resume"> | Date | string
    updatedAt?: DateTimeFilter<"Resume"> | Date | string
  }

  export type ApplicationUpsertWithWhereUniqueWithoutCandidateInput = {
    where: ApplicationWhereUniqueInput
    update: XOR<ApplicationUpdateWithoutCandidateInput, ApplicationUncheckedUpdateWithoutCandidateInput>
    create: XOR<ApplicationCreateWithoutCandidateInput, ApplicationUncheckedCreateWithoutCandidateInput>
  }

  export type ApplicationUpdateWithWhereUniqueWithoutCandidateInput = {
    where: ApplicationWhereUniqueInput
    data: XOR<ApplicationUpdateWithoutCandidateInput, ApplicationUncheckedUpdateWithoutCandidateInput>
  }

  export type ApplicationUpdateManyWithWhereWithoutCandidateInput = {
    where: ApplicationScalarWhereInput
    data: XOR<ApplicationUpdateManyMutationInput, ApplicationUncheckedUpdateManyWithoutCandidateInput>
  }

  export type ApplicationScalarWhereInput = {
    AND?: ApplicationScalarWhereInput | ApplicationScalarWhereInput[]
    OR?: ApplicationScalarWhereInput[]
    NOT?: ApplicationScalarWhereInput | ApplicationScalarWhereInput[]
    id?: UuidFilter<"Application"> | string
    companyId?: UuidFilter<"Application"> | string
    jobId?: UuidFilter<"Application"> | string
    candidateId?: UuidFilter<"Application"> | string
    resumeId?: UuidNullableFilter<"Application"> | string | null
    status?: EnumApplicationStatusFilter<"Application"> | $Enums.ApplicationStatus
    aiMatchScore?: FloatNullableFilter<"Application"> | number | null
    recruiterNotes?: StringNullableFilter<"Application"> | string | null
    reviewedByUserId?: UuidNullableFilter<"Application"> | string | null
    createdAt?: DateTimeFilter<"Application"> | Date | string
    updatedAt?: DateTimeFilter<"Application"> | Date | string
  }

  export type CandidateActivityUpsertWithWhereUniqueWithoutCandidateInput = {
    where: CandidateActivityWhereUniqueInput
    update: XOR<CandidateActivityUpdateWithoutCandidateInput, CandidateActivityUncheckedUpdateWithoutCandidateInput>
    create: XOR<CandidateActivityCreateWithoutCandidateInput, CandidateActivityUncheckedCreateWithoutCandidateInput>
  }

  export type CandidateActivityUpdateWithWhereUniqueWithoutCandidateInput = {
    where: CandidateActivityWhereUniqueInput
    data: XOR<CandidateActivityUpdateWithoutCandidateInput, CandidateActivityUncheckedUpdateWithoutCandidateInput>
  }

  export type CandidateActivityUpdateManyWithWhereWithoutCandidateInput = {
    where: CandidateActivityScalarWhereInput
    data: XOR<CandidateActivityUpdateManyMutationInput, CandidateActivityUncheckedUpdateManyWithoutCandidateInput>
  }

  export type CandidateActivityScalarWhereInput = {
    AND?: CandidateActivityScalarWhereInput | CandidateActivityScalarWhereInput[]
    OR?: CandidateActivityScalarWhereInput[]
    NOT?: CandidateActivityScalarWhereInput | CandidateActivityScalarWhereInput[]
    id?: UuidFilter<"CandidateActivity"> | string
    companyId?: UuidFilter<"CandidateActivity"> | string
    candidateId?: UuidFilter<"CandidateActivity"> | string
    actorUserId?: UuidNullableFilter<"CandidateActivity"> | string | null
    actionType?: StringFilter<"CandidateActivity"> | string
    metadata?: JsonNullableFilter<"CandidateActivity">
    createdAt?: DateTimeFilter<"CandidateActivity"> | Date | string
  }

  export type CandidateCreateWithoutResumesInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    applications?: ApplicationCreateNestedManyWithoutCandidateInput
    activities?: CandidateActivityCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUncheckedCreateWithoutResumesInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    applications?: ApplicationUncheckedCreateNestedManyWithoutCandidateInput
    activities?: CandidateActivityUncheckedCreateNestedManyWithoutCandidateInput
  }

  export type CandidateCreateOrConnectWithoutResumesInput = {
    where: CandidateWhereUniqueInput
    create: XOR<CandidateCreateWithoutResumesInput, CandidateUncheckedCreateWithoutResumesInput>
  }

  export type ApplicationCreateWithoutResumeInput = {
    id?: string
    companyId: string
    jobId: string
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    candidate: CandidateCreateNestedOneWithoutApplicationsInput
    statusHistory?: ApplicationStatusHistoryCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationUncheckedCreateWithoutResumeInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    statusHistory?: ApplicationStatusHistoryUncheckedCreateNestedManyWithoutApplicationInput
  }

  export type ApplicationCreateOrConnectWithoutResumeInput = {
    where: ApplicationWhereUniqueInput
    create: XOR<ApplicationCreateWithoutResumeInput, ApplicationUncheckedCreateWithoutResumeInput>
  }

  export type ApplicationCreateManyResumeInputEnvelope = {
    data: ApplicationCreateManyResumeInput | ApplicationCreateManyResumeInput[]
    skipDuplicates?: boolean
  }

  export type CandidateUpsertWithoutResumesInput = {
    update: XOR<CandidateUpdateWithoutResumesInput, CandidateUncheckedUpdateWithoutResumesInput>
    create: XOR<CandidateCreateWithoutResumesInput, CandidateUncheckedCreateWithoutResumesInput>
    where?: CandidateWhereInput
  }

  export type CandidateUpdateToOneWithWhereWithoutResumesInput = {
    where?: CandidateWhereInput
    data: XOR<CandidateUpdateWithoutResumesInput, CandidateUncheckedUpdateWithoutResumesInput>
  }

  export type CandidateUpdateWithoutResumesInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    applications?: ApplicationUpdateManyWithoutCandidateNestedInput
    activities?: CandidateActivityUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateWithoutResumesInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    applications?: ApplicationUncheckedUpdateManyWithoutCandidateNestedInput
    activities?: CandidateActivityUncheckedUpdateManyWithoutCandidateNestedInput
  }

  export type ApplicationUpsertWithWhereUniqueWithoutResumeInput = {
    where: ApplicationWhereUniqueInput
    update: XOR<ApplicationUpdateWithoutResumeInput, ApplicationUncheckedUpdateWithoutResumeInput>
    create: XOR<ApplicationCreateWithoutResumeInput, ApplicationUncheckedCreateWithoutResumeInput>
  }

  export type ApplicationUpdateWithWhereUniqueWithoutResumeInput = {
    where: ApplicationWhereUniqueInput
    data: XOR<ApplicationUpdateWithoutResumeInput, ApplicationUncheckedUpdateWithoutResumeInput>
  }

  export type ApplicationUpdateManyWithWhereWithoutResumeInput = {
    where: ApplicationScalarWhereInput
    data: XOR<ApplicationUpdateManyMutationInput, ApplicationUncheckedUpdateManyWithoutResumeInput>
  }

  export type CandidateCreateWithoutApplicationsInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeCreateNestedManyWithoutCandidateInput
    activities?: CandidateActivityCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUncheckedCreateWithoutApplicationsInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeUncheckedCreateNestedManyWithoutCandidateInput
    activities?: CandidateActivityUncheckedCreateNestedManyWithoutCandidateInput
  }

  export type CandidateCreateOrConnectWithoutApplicationsInput = {
    where: CandidateWhereUniqueInput
    create: XOR<CandidateCreateWithoutApplicationsInput, CandidateUncheckedCreateWithoutApplicationsInput>
  }

  export type ResumeCreateWithoutApplicationsInput = {
    id?: string
    companyId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider?: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus?: $Enums.ParsingStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    candidate: CandidateCreateNestedOneWithoutResumesInput
  }

  export type ResumeUncheckedCreateWithoutApplicationsInput = {
    id?: string
    companyId: string
    candidateId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider?: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus?: $Enums.ParsingStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResumeCreateOrConnectWithoutApplicationsInput = {
    where: ResumeWhereUniqueInput
    create: XOR<ResumeCreateWithoutApplicationsInput, ResumeUncheckedCreateWithoutApplicationsInput>
  }

  export type ApplicationStatusHistoryCreateWithoutApplicationInput = {
    id?: string
    companyId: string
    fromStatus?: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus
    changedByUserId: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput = {
    id?: string
    companyId: string
    fromStatus?: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus
    changedByUserId: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type ApplicationStatusHistoryCreateOrConnectWithoutApplicationInput = {
    where: ApplicationStatusHistoryWhereUniqueInput
    create: XOR<ApplicationStatusHistoryCreateWithoutApplicationInput, ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput>
  }

  export type ApplicationStatusHistoryCreateManyApplicationInputEnvelope = {
    data: ApplicationStatusHistoryCreateManyApplicationInput | ApplicationStatusHistoryCreateManyApplicationInput[]
    skipDuplicates?: boolean
  }

  export type CandidateUpsertWithoutApplicationsInput = {
    update: XOR<CandidateUpdateWithoutApplicationsInput, CandidateUncheckedUpdateWithoutApplicationsInput>
    create: XOR<CandidateCreateWithoutApplicationsInput, CandidateUncheckedCreateWithoutApplicationsInput>
    where?: CandidateWhereInput
  }

  export type CandidateUpdateToOneWithWhereWithoutApplicationsInput = {
    where?: CandidateWhereInput
    data: XOR<CandidateUpdateWithoutApplicationsInput, CandidateUncheckedUpdateWithoutApplicationsInput>
  }

  export type CandidateUpdateWithoutApplicationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUpdateManyWithoutCandidateNestedInput
    activities?: CandidateActivityUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateWithoutApplicationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUncheckedUpdateManyWithoutCandidateNestedInput
    activities?: CandidateActivityUncheckedUpdateManyWithoutCandidateNestedInput
  }

  export type ResumeUpsertWithoutApplicationsInput = {
    update: XOR<ResumeUpdateWithoutApplicationsInput, ResumeUncheckedUpdateWithoutApplicationsInput>
    create: XOR<ResumeCreateWithoutApplicationsInput, ResumeUncheckedCreateWithoutApplicationsInput>
    where?: ResumeWhereInput
  }

  export type ResumeUpdateToOneWithWhereWithoutApplicationsInput = {
    where?: ResumeWhereInput
    data: XOR<ResumeUpdateWithoutApplicationsInput, ResumeUncheckedUpdateWithoutApplicationsInput>
  }

  export type ResumeUpdateWithoutApplicationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidate?: CandidateUpdateOneRequiredWithoutResumesNestedInput
  }

  export type ResumeUncheckedUpdateWithoutApplicationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationStatusHistoryUpsertWithWhereUniqueWithoutApplicationInput = {
    where: ApplicationStatusHistoryWhereUniqueInput
    update: XOR<ApplicationStatusHistoryUpdateWithoutApplicationInput, ApplicationStatusHistoryUncheckedUpdateWithoutApplicationInput>
    create: XOR<ApplicationStatusHistoryCreateWithoutApplicationInput, ApplicationStatusHistoryUncheckedCreateWithoutApplicationInput>
  }

  export type ApplicationStatusHistoryUpdateWithWhereUniqueWithoutApplicationInput = {
    where: ApplicationStatusHistoryWhereUniqueInput
    data: XOR<ApplicationStatusHistoryUpdateWithoutApplicationInput, ApplicationStatusHistoryUncheckedUpdateWithoutApplicationInput>
  }

  export type ApplicationStatusHistoryUpdateManyWithWhereWithoutApplicationInput = {
    where: ApplicationStatusHistoryScalarWhereInput
    data: XOR<ApplicationStatusHistoryUpdateManyMutationInput, ApplicationStatusHistoryUncheckedUpdateManyWithoutApplicationInput>
  }

  export type ApplicationStatusHistoryScalarWhereInput = {
    AND?: ApplicationStatusHistoryScalarWhereInput | ApplicationStatusHistoryScalarWhereInput[]
    OR?: ApplicationStatusHistoryScalarWhereInput[]
    NOT?: ApplicationStatusHistoryScalarWhereInput | ApplicationStatusHistoryScalarWhereInput[]
    id?: UuidFilter<"ApplicationStatusHistory"> | string
    companyId?: UuidFilter<"ApplicationStatusHistory"> | string
    applicationId?: UuidFilter<"ApplicationStatusHistory"> | string
    fromStatus?: EnumApplicationStatusNullableFilter<"ApplicationStatusHistory"> | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFilter<"ApplicationStatusHistory"> | $Enums.ApplicationStatus
    changedByUserId?: UuidFilter<"ApplicationStatusHistory"> | string
    reason?: StringNullableFilter<"ApplicationStatusHistory"> | string | null
    createdAt?: DateTimeFilter<"ApplicationStatusHistory"> | Date | string
  }

  export type ApplicationCreateWithoutStatusHistoryInput = {
    id?: string
    companyId: string
    jobId: string
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    candidate: CandidateCreateNestedOneWithoutApplicationsInput
    resume?: ResumeCreateNestedOneWithoutApplicationsInput
  }

  export type ApplicationUncheckedCreateWithoutStatusHistoryInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    resumeId?: string | null
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplicationCreateOrConnectWithoutStatusHistoryInput = {
    where: ApplicationWhereUniqueInput
    create: XOR<ApplicationCreateWithoutStatusHistoryInput, ApplicationUncheckedCreateWithoutStatusHistoryInput>
  }

  export type ApplicationUpsertWithoutStatusHistoryInput = {
    update: XOR<ApplicationUpdateWithoutStatusHistoryInput, ApplicationUncheckedUpdateWithoutStatusHistoryInput>
    create: XOR<ApplicationCreateWithoutStatusHistoryInput, ApplicationUncheckedCreateWithoutStatusHistoryInput>
    where?: ApplicationWhereInput
  }

  export type ApplicationUpdateToOneWithWhereWithoutStatusHistoryInput = {
    where?: ApplicationWhereInput
    data: XOR<ApplicationUpdateWithoutStatusHistoryInput, ApplicationUncheckedUpdateWithoutStatusHistoryInput>
  }

  export type ApplicationUpdateWithoutStatusHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidate?: CandidateUpdateOneRequiredWithoutApplicationsNestedInput
    resume?: ResumeUpdateOneWithoutApplicationsNestedInput
  }

  export type ApplicationUncheckedUpdateWithoutStatusHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    resumeId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateCreateWithoutActivitiesInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeCreateNestedManyWithoutCandidateInput
    applications?: ApplicationCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUncheckedCreateWithoutActivitiesInput = {
    id?: string
    companyId: string
    userId?: string | null
    fullName: string
    email: string
    phone?: string | null
    location?: string | null
    linkedinUrl?: string | null
    githubUrl?: string | null
    portfolioUrl?: string | null
    totalExperienceYears?: number | null
    currentTitle?: string | null
    source?: $Enums.CandidateSource
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    resumes?: ResumeUncheckedCreateNestedManyWithoutCandidateInput
    applications?: ApplicationUncheckedCreateNestedManyWithoutCandidateInput
  }

  export type CandidateCreateOrConnectWithoutActivitiesInput = {
    where: CandidateWhereUniqueInput
    create: XOR<CandidateCreateWithoutActivitiesInput, CandidateUncheckedCreateWithoutActivitiesInput>
  }

  export type CandidateUpsertWithoutActivitiesInput = {
    update: XOR<CandidateUpdateWithoutActivitiesInput, CandidateUncheckedUpdateWithoutActivitiesInput>
    create: XOR<CandidateCreateWithoutActivitiesInput, CandidateUncheckedCreateWithoutActivitiesInput>
    where?: CandidateWhereInput
  }

  export type CandidateUpdateToOneWithWhereWithoutActivitiesInput = {
    where?: CandidateWhereInput
    data: XOR<CandidateUpdateWithoutActivitiesInput, CandidateUncheckedUpdateWithoutActivitiesInput>
  }

  export type CandidateUpdateWithoutActivitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUpdateManyWithoutCandidateNestedInput
    applications?: ApplicationUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateWithoutActivitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    linkedinUrl?: NullableStringFieldUpdateOperationsInput | string | null
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    portfolioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalExperienceYears?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTitle?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumCandidateSourceFieldUpdateOperationsInput | $Enums.CandidateSource
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resumes?: ResumeUncheckedUpdateManyWithoutCandidateNestedInput
    applications?: ApplicationUncheckedUpdateManyWithoutCandidateNestedInput
  }

  export type ResumeCreateManyCandidateInput = {
    id?: string
    companyId: string
    originalFileName: string
    mimeType: string
    fileSizeBytes: number
    storageProvider?: $Enums.StorageProvider
    storageKey: string
    fileUrl: string
    checksumSha256: string
    parsingStatus?: $Enums.ParsingStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplicationCreateManyCandidateInput = {
    id?: string
    companyId: string
    jobId: string
    resumeId?: string | null
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CandidateActivityCreateManyCandidateInput = {
    id?: string
    companyId: string
    actorUserId?: string | null
    actionType: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ResumeUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    applications?: ApplicationUpdateManyWithoutResumeNestedInput
  }

  export type ResumeUncheckedUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    applications?: ApplicationUncheckedUpdateManyWithoutResumeNestedInput
  }

  export type ResumeUncheckedUpdateManyWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    originalFileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storageProvider?: EnumStorageProviderFieldUpdateOperationsInput | $Enums.StorageProvider
    storageKey?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    checksumSha256?: StringFieldUpdateOperationsInput | string
    parsingStatus?: EnumParsingStatusFieldUpdateOperationsInput | $Enums.ParsingStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resume?: ResumeUpdateOneWithoutApplicationsNestedInput
    statusHistory?: ApplicationStatusHistoryUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    resumeId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    statusHistory?: ApplicationStatusHistoryUncheckedUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateManyWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    resumeId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateActivityUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    actionType?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateActivityUncheckedUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    actionType?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateActivityUncheckedUpdateManyWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    actorUserId?: NullableStringFieldUpdateOperationsInput | string | null
    actionType?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationCreateManyResumeInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    status?: $Enums.ApplicationStatus
    aiMatchScore?: number | null
    recruiterNotes?: string | null
    reviewedByUserId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplicationUpdateWithoutResumeInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidate?: CandidateUpdateOneRequiredWithoutApplicationsNestedInput
    statusHistory?: ApplicationStatusHistoryUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateWithoutResumeInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    statusHistory?: ApplicationStatusHistoryUncheckedUpdateManyWithoutApplicationNestedInput
  }

  export type ApplicationUncheckedUpdateManyWithoutResumeInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    status?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    aiMatchScore?: NullableFloatFieldUpdateOperationsInput | number | null
    recruiterNotes?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedByUserId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationStatusHistoryCreateManyApplicationInput = {
    id?: string
    companyId: string
    fromStatus?: $Enums.ApplicationStatus | null
    toStatus: $Enums.ApplicationStatus
    changedByUserId: string
    reason?: string | null
    createdAt?: Date | string
  }

  export type ApplicationStatusHistoryUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    fromStatus?: NullableEnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    changedByUserId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationStatusHistoryUncheckedUpdateWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    fromStatus?: NullableEnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    changedByUserId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplicationStatusHistoryUncheckedUpdateManyWithoutApplicationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    fromStatus?: NullableEnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus | null
    toStatus?: EnumApplicationStatusFieldUpdateOperationsInput | $Enums.ApplicationStatus
    changedByUserId?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}