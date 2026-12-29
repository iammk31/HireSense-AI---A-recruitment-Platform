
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
 * Model AiProcessingJob
 * 
 */
export type AiProcessingJob = $Result.DefaultSelection<Prisma.$AiProcessingJobPayload>
/**
 * Model ResumeAnalysis
 * 
 */
export type ResumeAnalysis = $Result.DefaultSelection<Prisma.$ResumeAnalysisPayload>
/**
 * Model ExtractedSkill
 * 
 */
export type ExtractedSkill = $Result.DefaultSelection<Prisma.$ExtractedSkillPayload>
/**
 * Model ResumeEmbedding
 * 
 */
export type ResumeEmbedding = $Result.DefaultSelection<Prisma.$ResumeEmbeddingPayload>
/**
 * Model JobEmbedding
 * 
 */
export type JobEmbedding = $Result.DefaultSelection<Prisma.$JobEmbeddingPayload>
/**
 * Model JobMatchResult
 * 
 */
export type JobMatchResult = $Result.DefaultSelection<Prisma.$JobMatchResultPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const AiJobStatus: {
  QUEUED: 'QUEUED',
  EXTRACTING: 'EXTRACTING',
  EMBEDDING: 'EMBEDDING',
  MATCHING: 'MATCHING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type AiJobStatus = (typeof AiJobStatus)[keyof typeof AiJobStatus]


export const SkillCategory: {
  TECHNICAL: 'TECHNICAL',
  SOFT: 'SOFT',
  TOOL: 'TOOL',
  DOMAIN: 'DOMAIN'
};

export type SkillCategory = (typeof SkillCategory)[keyof typeof SkillCategory]


export const EmbeddingSection: {
  SUMMARY: 'SUMMARY',
  EXPERIENCE: 'EXPERIENCE',
  SKILLS: 'SKILLS',
  PROJECTS: 'PROJECTS',
  EDUCATION: 'EDUCATION',
  FULL: 'FULL'
};

export type EmbeddingSection = (typeof EmbeddingSection)[keyof typeof EmbeddingSection]

}

export type AiJobStatus = $Enums.AiJobStatus

export const AiJobStatus: typeof $Enums.AiJobStatus

export type SkillCategory = $Enums.SkillCategory

export const SkillCategory: typeof $Enums.SkillCategory

export type EmbeddingSection = $Enums.EmbeddingSection

export const EmbeddingSection: typeof $Enums.EmbeddingSection

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more AiProcessingJobs
 * const aiProcessingJobs = await prisma.aiProcessingJob.findMany()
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
   * // Fetch zero or more AiProcessingJobs
   * const aiProcessingJobs = await prisma.aiProcessingJob.findMany()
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
   * `prisma.aiProcessingJob`: Exposes CRUD operations for the **AiProcessingJob** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AiProcessingJobs
    * const aiProcessingJobs = await prisma.aiProcessingJob.findMany()
    * ```
    */
  get aiProcessingJob(): Prisma.AiProcessingJobDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.resumeAnalysis`: Exposes CRUD operations for the **ResumeAnalysis** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResumeAnalyses
    * const resumeAnalyses = await prisma.resumeAnalysis.findMany()
    * ```
    */
  get resumeAnalysis(): Prisma.ResumeAnalysisDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.extractedSkill`: Exposes CRUD operations for the **ExtractedSkill** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExtractedSkills
    * const extractedSkills = await prisma.extractedSkill.findMany()
    * ```
    */
  get extractedSkill(): Prisma.ExtractedSkillDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.resumeEmbedding`: Exposes CRUD operations for the **ResumeEmbedding** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResumeEmbeddings
    * const resumeEmbeddings = await prisma.resumeEmbedding.findMany()
    * ```
    */
  get resumeEmbedding(): Prisma.ResumeEmbeddingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.jobEmbedding`: Exposes CRUD operations for the **JobEmbedding** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more JobEmbeddings
    * const jobEmbeddings = await prisma.jobEmbedding.findMany()
    * ```
    */
  get jobEmbedding(): Prisma.JobEmbeddingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.jobMatchResult`: Exposes CRUD operations for the **JobMatchResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more JobMatchResults
    * const jobMatchResults = await prisma.jobMatchResult.findMany()
    * ```
    */
  get jobMatchResult(): Prisma.JobMatchResultDelegate<ExtArgs, ClientOptions>;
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
    AiProcessingJob: 'AiProcessingJob',
    ResumeAnalysis: 'ResumeAnalysis',
    ExtractedSkill: 'ExtractedSkill',
    ResumeEmbedding: 'ResumeEmbedding',
    JobEmbedding: 'JobEmbedding',
    JobMatchResult: 'JobMatchResult'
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
      modelProps: "aiProcessingJob" | "resumeAnalysis" | "extractedSkill" | "resumeEmbedding" | "jobEmbedding" | "jobMatchResult"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      AiProcessingJob: {
        payload: Prisma.$AiProcessingJobPayload<ExtArgs>
        fields: Prisma.AiProcessingJobFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AiProcessingJobFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AiProcessingJobFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>
          }
          findFirst: {
            args: Prisma.AiProcessingJobFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AiProcessingJobFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>
          }
          findMany: {
            args: Prisma.AiProcessingJobFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>[]
          }
          create: {
            args: Prisma.AiProcessingJobCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>
          }
          createMany: {
            args: Prisma.AiProcessingJobCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AiProcessingJobCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>[]
          }
          delete: {
            args: Prisma.AiProcessingJobDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>
          }
          update: {
            args: Prisma.AiProcessingJobUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>
          }
          deleteMany: {
            args: Prisma.AiProcessingJobDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AiProcessingJobUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AiProcessingJobUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>[]
          }
          upsert: {
            args: Prisma.AiProcessingJobUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AiProcessingJobPayload>
          }
          aggregate: {
            args: Prisma.AiProcessingJobAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAiProcessingJob>
          }
          groupBy: {
            args: Prisma.AiProcessingJobGroupByArgs<ExtArgs>
            result: $Utils.Optional<AiProcessingJobGroupByOutputType>[]
          }
          count: {
            args: Prisma.AiProcessingJobCountArgs<ExtArgs>
            result: $Utils.Optional<AiProcessingJobCountAggregateOutputType> | number
          }
        }
      }
      ResumeAnalysis: {
        payload: Prisma.$ResumeAnalysisPayload<ExtArgs>
        fields: Prisma.ResumeAnalysisFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResumeAnalysisFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResumeAnalysisFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>
          }
          findFirst: {
            args: Prisma.ResumeAnalysisFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResumeAnalysisFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>
          }
          findMany: {
            args: Prisma.ResumeAnalysisFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>[]
          }
          create: {
            args: Prisma.ResumeAnalysisCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>
          }
          createMany: {
            args: Prisma.ResumeAnalysisCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResumeAnalysisCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>[]
          }
          delete: {
            args: Prisma.ResumeAnalysisDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>
          }
          update: {
            args: Prisma.ResumeAnalysisUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>
          }
          deleteMany: {
            args: Prisma.ResumeAnalysisDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResumeAnalysisUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResumeAnalysisUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>[]
          }
          upsert: {
            args: Prisma.ResumeAnalysisUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeAnalysisPayload>
          }
          aggregate: {
            args: Prisma.ResumeAnalysisAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResumeAnalysis>
          }
          groupBy: {
            args: Prisma.ResumeAnalysisGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResumeAnalysisGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResumeAnalysisCountArgs<ExtArgs>
            result: $Utils.Optional<ResumeAnalysisCountAggregateOutputType> | number
          }
        }
      }
      ExtractedSkill: {
        payload: Prisma.$ExtractedSkillPayload<ExtArgs>
        fields: Prisma.ExtractedSkillFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExtractedSkillFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExtractedSkillFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>
          }
          findFirst: {
            args: Prisma.ExtractedSkillFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExtractedSkillFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>
          }
          findMany: {
            args: Prisma.ExtractedSkillFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>[]
          }
          create: {
            args: Prisma.ExtractedSkillCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>
          }
          createMany: {
            args: Prisma.ExtractedSkillCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExtractedSkillCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>[]
          }
          delete: {
            args: Prisma.ExtractedSkillDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>
          }
          update: {
            args: Prisma.ExtractedSkillUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>
          }
          deleteMany: {
            args: Prisma.ExtractedSkillDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExtractedSkillUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExtractedSkillUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>[]
          }
          upsert: {
            args: Prisma.ExtractedSkillUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExtractedSkillPayload>
          }
          aggregate: {
            args: Prisma.ExtractedSkillAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExtractedSkill>
          }
          groupBy: {
            args: Prisma.ExtractedSkillGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExtractedSkillGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExtractedSkillCountArgs<ExtArgs>
            result: $Utils.Optional<ExtractedSkillCountAggregateOutputType> | number
          }
        }
      }
      ResumeEmbedding: {
        payload: Prisma.$ResumeEmbeddingPayload<ExtArgs>
        fields: Prisma.ResumeEmbeddingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResumeEmbeddingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResumeEmbeddingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>
          }
          findFirst: {
            args: Prisma.ResumeEmbeddingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResumeEmbeddingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>
          }
          findMany: {
            args: Prisma.ResumeEmbeddingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>[]
          }
          create: {
            args: Prisma.ResumeEmbeddingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>
          }
          createMany: {
            args: Prisma.ResumeEmbeddingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResumeEmbeddingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>[]
          }
          delete: {
            args: Prisma.ResumeEmbeddingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>
          }
          update: {
            args: Prisma.ResumeEmbeddingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>
          }
          deleteMany: {
            args: Prisma.ResumeEmbeddingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResumeEmbeddingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResumeEmbeddingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>[]
          }
          upsert: {
            args: Prisma.ResumeEmbeddingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResumeEmbeddingPayload>
          }
          aggregate: {
            args: Prisma.ResumeEmbeddingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResumeEmbedding>
          }
          groupBy: {
            args: Prisma.ResumeEmbeddingGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResumeEmbeddingGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResumeEmbeddingCountArgs<ExtArgs>
            result: $Utils.Optional<ResumeEmbeddingCountAggregateOutputType> | number
          }
        }
      }
      JobEmbedding: {
        payload: Prisma.$JobEmbeddingPayload<ExtArgs>
        fields: Prisma.JobEmbeddingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JobEmbeddingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JobEmbeddingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>
          }
          findFirst: {
            args: Prisma.JobEmbeddingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JobEmbeddingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>
          }
          findMany: {
            args: Prisma.JobEmbeddingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>[]
          }
          create: {
            args: Prisma.JobEmbeddingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>
          }
          createMany: {
            args: Prisma.JobEmbeddingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.JobEmbeddingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>[]
          }
          delete: {
            args: Prisma.JobEmbeddingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>
          }
          update: {
            args: Prisma.JobEmbeddingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>
          }
          deleteMany: {
            args: Prisma.JobEmbeddingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JobEmbeddingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.JobEmbeddingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>[]
          }
          upsert: {
            args: Prisma.JobEmbeddingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobEmbeddingPayload>
          }
          aggregate: {
            args: Prisma.JobEmbeddingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJobEmbedding>
          }
          groupBy: {
            args: Prisma.JobEmbeddingGroupByArgs<ExtArgs>
            result: $Utils.Optional<JobEmbeddingGroupByOutputType>[]
          }
          count: {
            args: Prisma.JobEmbeddingCountArgs<ExtArgs>
            result: $Utils.Optional<JobEmbeddingCountAggregateOutputType> | number
          }
        }
      }
      JobMatchResult: {
        payload: Prisma.$JobMatchResultPayload<ExtArgs>
        fields: Prisma.JobMatchResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JobMatchResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JobMatchResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>
          }
          findFirst: {
            args: Prisma.JobMatchResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JobMatchResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>
          }
          findMany: {
            args: Prisma.JobMatchResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>[]
          }
          create: {
            args: Prisma.JobMatchResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>
          }
          createMany: {
            args: Prisma.JobMatchResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.JobMatchResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>[]
          }
          delete: {
            args: Prisma.JobMatchResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>
          }
          update: {
            args: Prisma.JobMatchResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>
          }
          deleteMany: {
            args: Prisma.JobMatchResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JobMatchResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.JobMatchResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>[]
          }
          upsert: {
            args: Prisma.JobMatchResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobMatchResultPayload>
          }
          aggregate: {
            args: Prisma.JobMatchResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJobMatchResult>
          }
          groupBy: {
            args: Prisma.JobMatchResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<JobMatchResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.JobMatchResultCountArgs<ExtArgs>
            result: $Utils.Optional<JobMatchResultCountAggregateOutputType> | number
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
    aiProcessingJob?: AiProcessingJobOmit
    resumeAnalysis?: ResumeAnalysisOmit
    extractedSkill?: ExtractedSkillOmit
    resumeEmbedding?: ResumeEmbeddingOmit
    jobEmbedding?: JobEmbeddingOmit
    jobMatchResult?: JobMatchResultOmit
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
   * Count Type ResumeAnalysisCountOutputType
   */

  export type ResumeAnalysisCountOutputType = {
    skills: number
  }

  export type ResumeAnalysisCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    skills?: boolean | ResumeAnalysisCountOutputTypeCountSkillsArgs
  }

  // Custom InputTypes
  /**
   * ResumeAnalysisCountOutputType without action
   */
  export type ResumeAnalysisCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysisCountOutputType
     */
    select?: ResumeAnalysisCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ResumeAnalysisCountOutputType without action
   */
  export type ResumeAnalysisCountOutputTypeCountSkillsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExtractedSkillWhereInput
  }


  /**
   * Models
   */

  /**
   * Model AiProcessingJob
   */

  export type AggregateAiProcessingJob = {
    _count: AiProcessingJobCountAggregateOutputType | null
    _avg: AiProcessingJobAvgAggregateOutputType | null
    _sum: AiProcessingJobSumAggregateOutputType | null
    _min: AiProcessingJobMinAggregateOutputType | null
    _max: AiProcessingJobMaxAggregateOutputType | null
  }

  export type AiProcessingJobAvgAggregateOutputType = {
    attempts: number | null
    processingTimeMs: number | null
  }

  export type AiProcessingJobSumAggregateOutputType = {
    attempts: number | null
    processingTimeMs: number | null
  }

  export type AiProcessingJobMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    resumeId: string | null
    jobId: string | null
    bullJobId: string | null
    idempotencyKey: string | null
    status: $Enums.AiJobStatus | null
    attempts: number | null
    errorMessage: string | null
    processingTimeMs: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AiProcessingJobMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    resumeId: string | null
    jobId: string | null
    bullJobId: string | null
    idempotencyKey: string | null
    status: $Enums.AiJobStatus | null
    attempts: number | null
    errorMessage: string | null
    processingTimeMs: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AiProcessingJobCountAggregateOutputType = {
    id: number
    companyId: number
    resumeId: number
    jobId: number
    bullJobId: number
    idempotencyKey: number
    status: number
    attempts: number
    errorMessage: number
    processingTimeMs: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AiProcessingJobAvgAggregateInputType = {
    attempts?: true
    processingTimeMs?: true
  }

  export type AiProcessingJobSumAggregateInputType = {
    attempts?: true
    processingTimeMs?: true
  }

  export type AiProcessingJobMinAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    jobId?: true
    bullJobId?: true
    idempotencyKey?: true
    status?: true
    attempts?: true
    errorMessage?: true
    processingTimeMs?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AiProcessingJobMaxAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    jobId?: true
    bullJobId?: true
    idempotencyKey?: true
    status?: true
    attempts?: true
    errorMessage?: true
    processingTimeMs?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AiProcessingJobCountAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    jobId?: true
    bullJobId?: true
    idempotencyKey?: true
    status?: true
    attempts?: true
    errorMessage?: true
    processingTimeMs?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AiProcessingJobAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AiProcessingJob to aggregate.
     */
    where?: AiProcessingJobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AiProcessingJobs to fetch.
     */
    orderBy?: AiProcessingJobOrderByWithRelationInput | AiProcessingJobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AiProcessingJobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AiProcessingJobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AiProcessingJobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AiProcessingJobs
    **/
    _count?: true | AiProcessingJobCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AiProcessingJobAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AiProcessingJobSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AiProcessingJobMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AiProcessingJobMaxAggregateInputType
  }

  export type GetAiProcessingJobAggregateType<T extends AiProcessingJobAggregateArgs> = {
        [P in keyof T & keyof AggregateAiProcessingJob]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAiProcessingJob[P]>
      : GetScalarType<T[P], AggregateAiProcessingJob[P]>
  }




  export type AiProcessingJobGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AiProcessingJobWhereInput
    orderBy?: AiProcessingJobOrderByWithAggregationInput | AiProcessingJobOrderByWithAggregationInput[]
    by: AiProcessingJobScalarFieldEnum[] | AiProcessingJobScalarFieldEnum
    having?: AiProcessingJobScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AiProcessingJobCountAggregateInputType | true
    _avg?: AiProcessingJobAvgAggregateInputType
    _sum?: AiProcessingJobSumAggregateInputType
    _min?: AiProcessingJobMinAggregateInputType
    _max?: AiProcessingJobMaxAggregateInputType
  }

  export type AiProcessingJobGroupByOutputType = {
    id: string
    companyId: string
    resumeId: string
    jobId: string | null
    bullJobId: string | null
    idempotencyKey: string
    status: $Enums.AiJobStatus
    attempts: number
    errorMessage: string | null
    processingTimeMs: number | null
    createdAt: Date
    updatedAt: Date
    _count: AiProcessingJobCountAggregateOutputType | null
    _avg: AiProcessingJobAvgAggregateOutputType | null
    _sum: AiProcessingJobSumAggregateOutputType | null
    _min: AiProcessingJobMinAggregateOutputType | null
    _max: AiProcessingJobMaxAggregateOutputType | null
  }

  type GetAiProcessingJobGroupByPayload<T extends AiProcessingJobGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AiProcessingJobGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AiProcessingJobGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AiProcessingJobGroupByOutputType[P]>
            : GetScalarType<T[P], AiProcessingJobGroupByOutputType[P]>
        }
      >
    >


  export type AiProcessingJobSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    jobId?: boolean
    bullJobId?: boolean
    idempotencyKey?: boolean
    status?: boolean
    attempts?: boolean
    errorMessage?: boolean
    processingTimeMs?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["aiProcessingJob"]>

  export type AiProcessingJobSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    jobId?: boolean
    bullJobId?: boolean
    idempotencyKey?: boolean
    status?: boolean
    attempts?: boolean
    errorMessage?: boolean
    processingTimeMs?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["aiProcessingJob"]>

  export type AiProcessingJobSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    jobId?: boolean
    bullJobId?: boolean
    idempotencyKey?: boolean
    status?: boolean
    attempts?: boolean
    errorMessage?: boolean
    processingTimeMs?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["aiProcessingJob"]>

  export type AiProcessingJobSelectScalar = {
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    jobId?: boolean
    bullJobId?: boolean
    idempotencyKey?: boolean
    status?: boolean
    attempts?: boolean
    errorMessage?: boolean
    processingTimeMs?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AiProcessingJobOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "resumeId" | "jobId" | "bullJobId" | "idempotencyKey" | "status" | "attempts" | "errorMessage" | "processingTimeMs" | "createdAt" | "updatedAt", ExtArgs["result"]["aiProcessingJob"]>

  export type $AiProcessingJobPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AiProcessingJob"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      resumeId: string
      jobId: string | null
      bullJobId: string | null
      idempotencyKey: string
      status: $Enums.AiJobStatus
      attempts: number
      errorMessage: string | null
      processingTimeMs: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["aiProcessingJob"]>
    composites: {}
  }

  type AiProcessingJobGetPayload<S extends boolean | null | undefined | AiProcessingJobDefaultArgs> = $Result.GetResult<Prisma.$AiProcessingJobPayload, S>

  type AiProcessingJobCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AiProcessingJobFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AiProcessingJobCountAggregateInputType | true
    }

  export interface AiProcessingJobDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AiProcessingJob'], meta: { name: 'AiProcessingJob' } }
    /**
     * Find zero or one AiProcessingJob that matches the filter.
     * @param {AiProcessingJobFindUniqueArgs} args - Arguments to find a AiProcessingJob
     * @example
     * // Get one AiProcessingJob
     * const aiProcessingJob = await prisma.aiProcessingJob.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AiProcessingJobFindUniqueArgs>(args: SelectSubset<T, AiProcessingJobFindUniqueArgs<ExtArgs>>): Prisma__AiProcessingJobClient<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AiProcessingJob that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AiProcessingJobFindUniqueOrThrowArgs} args - Arguments to find a AiProcessingJob
     * @example
     * // Get one AiProcessingJob
     * const aiProcessingJob = await prisma.aiProcessingJob.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AiProcessingJobFindUniqueOrThrowArgs>(args: SelectSubset<T, AiProcessingJobFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AiProcessingJobClient<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AiProcessingJob that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AiProcessingJobFindFirstArgs} args - Arguments to find a AiProcessingJob
     * @example
     * // Get one AiProcessingJob
     * const aiProcessingJob = await prisma.aiProcessingJob.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AiProcessingJobFindFirstArgs>(args?: SelectSubset<T, AiProcessingJobFindFirstArgs<ExtArgs>>): Prisma__AiProcessingJobClient<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AiProcessingJob that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AiProcessingJobFindFirstOrThrowArgs} args - Arguments to find a AiProcessingJob
     * @example
     * // Get one AiProcessingJob
     * const aiProcessingJob = await prisma.aiProcessingJob.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AiProcessingJobFindFirstOrThrowArgs>(args?: SelectSubset<T, AiProcessingJobFindFirstOrThrowArgs<ExtArgs>>): Prisma__AiProcessingJobClient<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AiProcessingJobs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AiProcessingJobFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AiProcessingJobs
     * const aiProcessingJobs = await prisma.aiProcessingJob.findMany()
     * 
     * // Get first 10 AiProcessingJobs
     * const aiProcessingJobs = await prisma.aiProcessingJob.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const aiProcessingJobWithIdOnly = await prisma.aiProcessingJob.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AiProcessingJobFindManyArgs>(args?: SelectSubset<T, AiProcessingJobFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AiProcessingJob.
     * @param {AiProcessingJobCreateArgs} args - Arguments to create a AiProcessingJob.
     * @example
     * // Create one AiProcessingJob
     * const AiProcessingJob = await prisma.aiProcessingJob.create({
     *   data: {
     *     // ... data to create a AiProcessingJob
     *   }
     * })
     * 
     */
    create<T extends AiProcessingJobCreateArgs>(args: SelectSubset<T, AiProcessingJobCreateArgs<ExtArgs>>): Prisma__AiProcessingJobClient<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AiProcessingJobs.
     * @param {AiProcessingJobCreateManyArgs} args - Arguments to create many AiProcessingJobs.
     * @example
     * // Create many AiProcessingJobs
     * const aiProcessingJob = await prisma.aiProcessingJob.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AiProcessingJobCreateManyArgs>(args?: SelectSubset<T, AiProcessingJobCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AiProcessingJobs and returns the data saved in the database.
     * @param {AiProcessingJobCreateManyAndReturnArgs} args - Arguments to create many AiProcessingJobs.
     * @example
     * // Create many AiProcessingJobs
     * const aiProcessingJob = await prisma.aiProcessingJob.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AiProcessingJobs and only return the `id`
     * const aiProcessingJobWithIdOnly = await prisma.aiProcessingJob.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AiProcessingJobCreateManyAndReturnArgs>(args?: SelectSubset<T, AiProcessingJobCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AiProcessingJob.
     * @param {AiProcessingJobDeleteArgs} args - Arguments to delete one AiProcessingJob.
     * @example
     * // Delete one AiProcessingJob
     * const AiProcessingJob = await prisma.aiProcessingJob.delete({
     *   where: {
     *     // ... filter to delete one AiProcessingJob
     *   }
     * })
     * 
     */
    delete<T extends AiProcessingJobDeleteArgs>(args: SelectSubset<T, AiProcessingJobDeleteArgs<ExtArgs>>): Prisma__AiProcessingJobClient<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AiProcessingJob.
     * @param {AiProcessingJobUpdateArgs} args - Arguments to update one AiProcessingJob.
     * @example
     * // Update one AiProcessingJob
     * const aiProcessingJob = await prisma.aiProcessingJob.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AiProcessingJobUpdateArgs>(args: SelectSubset<T, AiProcessingJobUpdateArgs<ExtArgs>>): Prisma__AiProcessingJobClient<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AiProcessingJobs.
     * @param {AiProcessingJobDeleteManyArgs} args - Arguments to filter AiProcessingJobs to delete.
     * @example
     * // Delete a few AiProcessingJobs
     * const { count } = await prisma.aiProcessingJob.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AiProcessingJobDeleteManyArgs>(args?: SelectSubset<T, AiProcessingJobDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AiProcessingJobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AiProcessingJobUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AiProcessingJobs
     * const aiProcessingJob = await prisma.aiProcessingJob.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AiProcessingJobUpdateManyArgs>(args: SelectSubset<T, AiProcessingJobUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AiProcessingJobs and returns the data updated in the database.
     * @param {AiProcessingJobUpdateManyAndReturnArgs} args - Arguments to update many AiProcessingJobs.
     * @example
     * // Update many AiProcessingJobs
     * const aiProcessingJob = await prisma.aiProcessingJob.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AiProcessingJobs and only return the `id`
     * const aiProcessingJobWithIdOnly = await prisma.aiProcessingJob.updateManyAndReturn({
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
    updateManyAndReturn<T extends AiProcessingJobUpdateManyAndReturnArgs>(args: SelectSubset<T, AiProcessingJobUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AiProcessingJob.
     * @param {AiProcessingJobUpsertArgs} args - Arguments to update or create a AiProcessingJob.
     * @example
     * // Update or create a AiProcessingJob
     * const aiProcessingJob = await prisma.aiProcessingJob.upsert({
     *   create: {
     *     // ... data to create a AiProcessingJob
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AiProcessingJob we want to update
     *   }
     * })
     */
    upsert<T extends AiProcessingJobUpsertArgs>(args: SelectSubset<T, AiProcessingJobUpsertArgs<ExtArgs>>): Prisma__AiProcessingJobClient<$Result.GetResult<Prisma.$AiProcessingJobPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AiProcessingJobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AiProcessingJobCountArgs} args - Arguments to filter AiProcessingJobs to count.
     * @example
     * // Count the number of AiProcessingJobs
     * const count = await prisma.aiProcessingJob.count({
     *   where: {
     *     // ... the filter for the AiProcessingJobs we want to count
     *   }
     * })
    **/
    count<T extends AiProcessingJobCountArgs>(
      args?: Subset<T, AiProcessingJobCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AiProcessingJobCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AiProcessingJob.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AiProcessingJobAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AiProcessingJobAggregateArgs>(args: Subset<T, AiProcessingJobAggregateArgs>): Prisma.PrismaPromise<GetAiProcessingJobAggregateType<T>>

    /**
     * Group by AiProcessingJob.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AiProcessingJobGroupByArgs} args - Group by arguments.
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
      T extends AiProcessingJobGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AiProcessingJobGroupByArgs['orderBy'] }
        : { orderBy?: AiProcessingJobGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AiProcessingJobGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAiProcessingJobGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AiProcessingJob model
   */
  readonly fields: AiProcessingJobFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AiProcessingJob.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AiProcessingJobClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the AiProcessingJob model
   */
  interface AiProcessingJobFieldRefs {
    readonly id: FieldRef<"AiProcessingJob", 'String'>
    readonly companyId: FieldRef<"AiProcessingJob", 'String'>
    readonly resumeId: FieldRef<"AiProcessingJob", 'String'>
    readonly jobId: FieldRef<"AiProcessingJob", 'String'>
    readonly bullJobId: FieldRef<"AiProcessingJob", 'String'>
    readonly idempotencyKey: FieldRef<"AiProcessingJob", 'String'>
    readonly status: FieldRef<"AiProcessingJob", 'AiJobStatus'>
    readonly attempts: FieldRef<"AiProcessingJob", 'Int'>
    readonly errorMessage: FieldRef<"AiProcessingJob", 'String'>
    readonly processingTimeMs: FieldRef<"AiProcessingJob", 'Int'>
    readonly createdAt: FieldRef<"AiProcessingJob", 'DateTime'>
    readonly updatedAt: FieldRef<"AiProcessingJob", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AiProcessingJob findUnique
   */
  export type AiProcessingJobFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * Filter, which AiProcessingJob to fetch.
     */
    where: AiProcessingJobWhereUniqueInput
  }

  /**
   * AiProcessingJob findUniqueOrThrow
   */
  export type AiProcessingJobFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * Filter, which AiProcessingJob to fetch.
     */
    where: AiProcessingJobWhereUniqueInput
  }

  /**
   * AiProcessingJob findFirst
   */
  export type AiProcessingJobFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * Filter, which AiProcessingJob to fetch.
     */
    where?: AiProcessingJobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AiProcessingJobs to fetch.
     */
    orderBy?: AiProcessingJobOrderByWithRelationInput | AiProcessingJobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AiProcessingJobs.
     */
    cursor?: AiProcessingJobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AiProcessingJobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AiProcessingJobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AiProcessingJobs.
     */
    distinct?: AiProcessingJobScalarFieldEnum | AiProcessingJobScalarFieldEnum[]
  }

  /**
   * AiProcessingJob findFirstOrThrow
   */
  export type AiProcessingJobFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * Filter, which AiProcessingJob to fetch.
     */
    where?: AiProcessingJobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AiProcessingJobs to fetch.
     */
    orderBy?: AiProcessingJobOrderByWithRelationInput | AiProcessingJobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AiProcessingJobs.
     */
    cursor?: AiProcessingJobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AiProcessingJobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AiProcessingJobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AiProcessingJobs.
     */
    distinct?: AiProcessingJobScalarFieldEnum | AiProcessingJobScalarFieldEnum[]
  }

  /**
   * AiProcessingJob findMany
   */
  export type AiProcessingJobFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * Filter, which AiProcessingJobs to fetch.
     */
    where?: AiProcessingJobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AiProcessingJobs to fetch.
     */
    orderBy?: AiProcessingJobOrderByWithRelationInput | AiProcessingJobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AiProcessingJobs.
     */
    cursor?: AiProcessingJobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AiProcessingJobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AiProcessingJobs.
     */
    skip?: number
    distinct?: AiProcessingJobScalarFieldEnum | AiProcessingJobScalarFieldEnum[]
  }

  /**
   * AiProcessingJob create
   */
  export type AiProcessingJobCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * The data needed to create a AiProcessingJob.
     */
    data: XOR<AiProcessingJobCreateInput, AiProcessingJobUncheckedCreateInput>
  }

  /**
   * AiProcessingJob createMany
   */
  export type AiProcessingJobCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AiProcessingJobs.
     */
    data: AiProcessingJobCreateManyInput | AiProcessingJobCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AiProcessingJob createManyAndReturn
   */
  export type AiProcessingJobCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * The data used to create many AiProcessingJobs.
     */
    data: AiProcessingJobCreateManyInput | AiProcessingJobCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AiProcessingJob update
   */
  export type AiProcessingJobUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * The data needed to update a AiProcessingJob.
     */
    data: XOR<AiProcessingJobUpdateInput, AiProcessingJobUncheckedUpdateInput>
    /**
     * Choose, which AiProcessingJob to update.
     */
    where: AiProcessingJobWhereUniqueInput
  }

  /**
   * AiProcessingJob updateMany
   */
  export type AiProcessingJobUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AiProcessingJobs.
     */
    data: XOR<AiProcessingJobUpdateManyMutationInput, AiProcessingJobUncheckedUpdateManyInput>
    /**
     * Filter which AiProcessingJobs to update
     */
    where?: AiProcessingJobWhereInput
    /**
     * Limit how many AiProcessingJobs to update.
     */
    limit?: number
  }

  /**
   * AiProcessingJob updateManyAndReturn
   */
  export type AiProcessingJobUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * The data used to update AiProcessingJobs.
     */
    data: XOR<AiProcessingJobUpdateManyMutationInput, AiProcessingJobUncheckedUpdateManyInput>
    /**
     * Filter which AiProcessingJobs to update
     */
    where?: AiProcessingJobWhereInput
    /**
     * Limit how many AiProcessingJobs to update.
     */
    limit?: number
  }

  /**
   * AiProcessingJob upsert
   */
  export type AiProcessingJobUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * The filter to search for the AiProcessingJob to update in case it exists.
     */
    where: AiProcessingJobWhereUniqueInput
    /**
     * In case the AiProcessingJob found by the `where` argument doesn't exist, create a new AiProcessingJob with this data.
     */
    create: XOR<AiProcessingJobCreateInput, AiProcessingJobUncheckedCreateInput>
    /**
     * In case the AiProcessingJob was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AiProcessingJobUpdateInput, AiProcessingJobUncheckedUpdateInput>
  }

  /**
   * AiProcessingJob delete
   */
  export type AiProcessingJobDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
    /**
     * Filter which AiProcessingJob to delete.
     */
    where: AiProcessingJobWhereUniqueInput
  }

  /**
   * AiProcessingJob deleteMany
   */
  export type AiProcessingJobDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AiProcessingJobs to delete
     */
    where?: AiProcessingJobWhereInput
    /**
     * Limit how many AiProcessingJobs to delete.
     */
    limit?: number
  }

  /**
   * AiProcessingJob without action
   */
  export type AiProcessingJobDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AiProcessingJob
     */
    select?: AiProcessingJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AiProcessingJob
     */
    omit?: AiProcessingJobOmit<ExtArgs> | null
  }


  /**
   * Model ResumeAnalysis
   */

  export type AggregateResumeAnalysis = {
    _count: ResumeAnalysisCountAggregateOutputType | null
    _min: ResumeAnalysisMinAggregateOutputType | null
    _max: ResumeAnalysisMaxAggregateOutputType | null
  }

  export type ResumeAnalysisMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    resumeId: string | null
    candidateId: string | null
    rawTextHash: string | null
    rawText: string | null
    extractionMethod: string | null
    aiSummary: string | null
    modelUsed: string | null
    promptVersion: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ResumeAnalysisMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    resumeId: string | null
    candidateId: string | null
    rawTextHash: string | null
    rawText: string | null
    extractionMethod: string | null
    aiSummary: string | null
    modelUsed: string | null
    promptVersion: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ResumeAnalysisCountAggregateOutputType = {
    id: number
    companyId: number
    resumeId: number
    candidateId: number
    rawTextHash: number
    rawText: number
    extractionMethod: number
    structuredProfile: number
    aiSummary: number
    modelUsed: number
    promptVersion: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ResumeAnalysisMinAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    candidateId?: true
    rawTextHash?: true
    rawText?: true
    extractionMethod?: true
    aiSummary?: true
    modelUsed?: true
    promptVersion?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ResumeAnalysisMaxAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    candidateId?: true
    rawTextHash?: true
    rawText?: true
    extractionMethod?: true
    aiSummary?: true
    modelUsed?: true
    promptVersion?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ResumeAnalysisCountAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    candidateId?: true
    rawTextHash?: true
    rawText?: true
    extractionMethod?: true
    structuredProfile?: true
    aiSummary?: true
    modelUsed?: true
    promptVersion?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ResumeAnalysisAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResumeAnalysis to aggregate.
     */
    where?: ResumeAnalysisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeAnalyses to fetch.
     */
    orderBy?: ResumeAnalysisOrderByWithRelationInput | ResumeAnalysisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResumeAnalysisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeAnalyses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeAnalyses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResumeAnalyses
    **/
    _count?: true | ResumeAnalysisCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResumeAnalysisMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResumeAnalysisMaxAggregateInputType
  }

  export type GetResumeAnalysisAggregateType<T extends ResumeAnalysisAggregateArgs> = {
        [P in keyof T & keyof AggregateResumeAnalysis]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResumeAnalysis[P]>
      : GetScalarType<T[P], AggregateResumeAnalysis[P]>
  }




  export type ResumeAnalysisGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResumeAnalysisWhereInput
    orderBy?: ResumeAnalysisOrderByWithAggregationInput | ResumeAnalysisOrderByWithAggregationInput[]
    by: ResumeAnalysisScalarFieldEnum[] | ResumeAnalysisScalarFieldEnum
    having?: ResumeAnalysisScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResumeAnalysisCountAggregateInputType | true
    _min?: ResumeAnalysisMinAggregateInputType
    _max?: ResumeAnalysisMaxAggregateInputType
  }

  export type ResumeAnalysisGroupByOutputType = {
    id: string
    companyId: string
    resumeId: string
    candidateId: string
    rawTextHash: string
    rawText: string | null
    extractionMethod: string | null
    structuredProfile: JsonValue
    aiSummary: string
    modelUsed: string
    promptVersion: string
    createdAt: Date
    updatedAt: Date
    _count: ResumeAnalysisCountAggregateOutputType | null
    _min: ResumeAnalysisMinAggregateOutputType | null
    _max: ResumeAnalysisMaxAggregateOutputType | null
  }

  type GetResumeAnalysisGroupByPayload<T extends ResumeAnalysisGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResumeAnalysisGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResumeAnalysisGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResumeAnalysisGroupByOutputType[P]>
            : GetScalarType<T[P], ResumeAnalysisGroupByOutputType[P]>
        }
      >
    >


  export type ResumeAnalysisSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    candidateId?: boolean
    rawTextHash?: boolean
    rawText?: boolean
    extractionMethod?: boolean
    structuredProfile?: boolean
    aiSummary?: boolean
    modelUsed?: boolean
    promptVersion?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    skills?: boolean | ResumeAnalysis$skillsArgs<ExtArgs>
    _count?: boolean | ResumeAnalysisCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["resumeAnalysis"]>

  export type ResumeAnalysisSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    candidateId?: boolean
    rawTextHash?: boolean
    rawText?: boolean
    extractionMethod?: boolean
    structuredProfile?: boolean
    aiSummary?: boolean
    modelUsed?: boolean
    promptVersion?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["resumeAnalysis"]>

  export type ResumeAnalysisSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    candidateId?: boolean
    rawTextHash?: boolean
    rawText?: boolean
    extractionMethod?: boolean
    structuredProfile?: boolean
    aiSummary?: boolean
    modelUsed?: boolean
    promptVersion?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["resumeAnalysis"]>

  export type ResumeAnalysisSelectScalar = {
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    candidateId?: boolean
    rawTextHash?: boolean
    rawText?: boolean
    extractionMethod?: boolean
    structuredProfile?: boolean
    aiSummary?: boolean
    modelUsed?: boolean
    promptVersion?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ResumeAnalysisOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "resumeId" | "candidateId" | "rawTextHash" | "rawText" | "extractionMethod" | "structuredProfile" | "aiSummary" | "modelUsed" | "promptVersion" | "createdAt" | "updatedAt", ExtArgs["result"]["resumeAnalysis"]>
  export type ResumeAnalysisInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    skills?: boolean | ResumeAnalysis$skillsArgs<ExtArgs>
    _count?: boolean | ResumeAnalysisCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ResumeAnalysisIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ResumeAnalysisIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ResumeAnalysisPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResumeAnalysis"
    objects: {
      skills: Prisma.$ExtractedSkillPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      resumeId: string
      candidateId: string
      rawTextHash: string
      rawText: string | null
      extractionMethod: string | null
      structuredProfile: Prisma.JsonValue
      aiSummary: string
      modelUsed: string
      promptVersion: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["resumeAnalysis"]>
    composites: {}
  }

  type ResumeAnalysisGetPayload<S extends boolean | null | undefined | ResumeAnalysisDefaultArgs> = $Result.GetResult<Prisma.$ResumeAnalysisPayload, S>

  type ResumeAnalysisCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResumeAnalysisFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResumeAnalysisCountAggregateInputType | true
    }

  export interface ResumeAnalysisDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResumeAnalysis'], meta: { name: 'ResumeAnalysis' } }
    /**
     * Find zero or one ResumeAnalysis that matches the filter.
     * @param {ResumeAnalysisFindUniqueArgs} args - Arguments to find a ResumeAnalysis
     * @example
     * // Get one ResumeAnalysis
     * const resumeAnalysis = await prisma.resumeAnalysis.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResumeAnalysisFindUniqueArgs>(args: SelectSubset<T, ResumeAnalysisFindUniqueArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResumeAnalysis that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResumeAnalysisFindUniqueOrThrowArgs} args - Arguments to find a ResumeAnalysis
     * @example
     * // Get one ResumeAnalysis
     * const resumeAnalysis = await prisma.resumeAnalysis.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResumeAnalysisFindUniqueOrThrowArgs>(args: SelectSubset<T, ResumeAnalysisFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResumeAnalysis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAnalysisFindFirstArgs} args - Arguments to find a ResumeAnalysis
     * @example
     * // Get one ResumeAnalysis
     * const resumeAnalysis = await prisma.resumeAnalysis.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResumeAnalysisFindFirstArgs>(args?: SelectSubset<T, ResumeAnalysisFindFirstArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResumeAnalysis that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAnalysisFindFirstOrThrowArgs} args - Arguments to find a ResumeAnalysis
     * @example
     * // Get one ResumeAnalysis
     * const resumeAnalysis = await prisma.resumeAnalysis.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResumeAnalysisFindFirstOrThrowArgs>(args?: SelectSubset<T, ResumeAnalysisFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResumeAnalyses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAnalysisFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResumeAnalyses
     * const resumeAnalyses = await prisma.resumeAnalysis.findMany()
     * 
     * // Get first 10 ResumeAnalyses
     * const resumeAnalyses = await prisma.resumeAnalysis.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const resumeAnalysisWithIdOnly = await prisma.resumeAnalysis.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResumeAnalysisFindManyArgs>(args?: SelectSubset<T, ResumeAnalysisFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResumeAnalysis.
     * @param {ResumeAnalysisCreateArgs} args - Arguments to create a ResumeAnalysis.
     * @example
     * // Create one ResumeAnalysis
     * const ResumeAnalysis = await prisma.resumeAnalysis.create({
     *   data: {
     *     // ... data to create a ResumeAnalysis
     *   }
     * })
     * 
     */
    create<T extends ResumeAnalysisCreateArgs>(args: SelectSubset<T, ResumeAnalysisCreateArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResumeAnalyses.
     * @param {ResumeAnalysisCreateManyArgs} args - Arguments to create many ResumeAnalyses.
     * @example
     * // Create many ResumeAnalyses
     * const resumeAnalysis = await prisma.resumeAnalysis.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResumeAnalysisCreateManyArgs>(args?: SelectSubset<T, ResumeAnalysisCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResumeAnalyses and returns the data saved in the database.
     * @param {ResumeAnalysisCreateManyAndReturnArgs} args - Arguments to create many ResumeAnalyses.
     * @example
     * // Create many ResumeAnalyses
     * const resumeAnalysis = await prisma.resumeAnalysis.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResumeAnalyses and only return the `id`
     * const resumeAnalysisWithIdOnly = await prisma.resumeAnalysis.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResumeAnalysisCreateManyAndReturnArgs>(args?: SelectSubset<T, ResumeAnalysisCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResumeAnalysis.
     * @param {ResumeAnalysisDeleteArgs} args - Arguments to delete one ResumeAnalysis.
     * @example
     * // Delete one ResumeAnalysis
     * const ResumeAnalysis = await prisma.resumeAnalysis.delete({
     *   where: {
     *     // ... filter to delete one ResumeAnalysis
     *   }
     * })
     * 
     */
    delete<T extends ResumeAnalysisDeleteArgs>(args: SelectSubset<T, ResumeAnalysisDeleteArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResumeAnalysis.
     * @param {ResumeAnalysisUpdateArgs} args - Arguments to update one ResumeAnalysis.
     * @example
     * // Update one ResumeAnalysis
     * const resumeAnalysis = await prisma.resumeAnalysis.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResumeAnalysisUpdateArgs>(args: SelectSubset<T, ResumeAnalysisUpdateArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResumeAnalyses.
     * @param {ResumeAnalysisDeleteManyArgs} args - Arguments to filter ResumeAnalyses to delete.
     * @example
     * // Delete a few ResumeAnalyses
     * const { count } = await prisma.resumeAnalysis.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResumeAnalysisDeleteManyArgs>(args?: SelectSubset<T, ResumeAnalysisDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResumeAnalyses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAnalysisUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResumeAnalyses
     * const resumeAnalysis = await prisma.resumeAnalysis.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResumeAnalysisUpdateManyArgs>(args: SelectSubset<T, ResumeAnalysisUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResumeAnalyses and returns the data updated in the database.
     * @param {ResumeAnalysisUpdateManyAndReturnArgs} args - Arguments to update many ResumeAnalyses.
     * @example
     * // Update many ResumeAnalyses
     * const resumeAnalysis = await prisma.resumeAnalysis.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResumeAnalyses and only return the `id`
     * const resumeAnalysisWithIdOnly = await prisma.resumeAnalysis.updateManyAndReturn({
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
    updateManyAndReturn<T extends ResumeAnalysisUpdateManyAndReturnArgs>(args: SelectSubset<T, ResumeAnalysisUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResumeAnalysis.
     * @param {ResumeAnalysisUpsertArgs} args - Arguments to update or create a ResumeAnalysis.
     * @example
     * // Update or create a ResumeAnalysis
     * const resumeAnalysis = await prisma.resumeAnalysis.upsert({
     *   create: {
     *     // ... data to create a ResumeAnalysis
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResumeAnalysis we want to update
     *   }
     * })
     */
    upsert<T extends ResumeAnalysisUpsertArgs>(args: SelectSubset<T, ResumeAnalysisUpsertArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResumeAnalyses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAnalysisCountArgs} args - Arguments to filter ResumeAnalyses to count.
     * @example
     * // Count the number of ResumeAnalyses
     * const count = await prisma.resumeAnalysis.count({
     *   where: {
     *     // ... the filter for the ResumeAnalyses we want to count
     *   }
     * })
    **/
    count<T extends ResumeAnalysisCountArgs>(
      args?: Subset<T, ResumeAnalysisCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResumeAnalysisCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResumeAnalysis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAnalysisAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ResumeAnalysisAggregateArgs>(args: Subset<T, ResumeAnalysisAggregateArgs>): Prisma.PrismaPromise<GetResumeAnalysisAggregateType<T>>

    /**
     * Group by ResumeAnalysis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeAnalysisGroupByArgs} args - Group by arguments.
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
      T extends ResumeAnalysisGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResumeAnalysisGroupByArgs['orderBy'] }
        : { orderBy?: ResumeAnalysisGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ResumeAnalysisGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResumeAnalysisGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResumeAnalysis model
   */
  readonly fields: ResumeAnalysisFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResumeAnalysis.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResumeAnalysisClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    skills<T extends ResumeAnalysis$skillsArgs<ExtArgs> = {}>(args?: Subset<T, ResumeAnalysis$skillsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the ResumeAnalysis model
   */
  interface ResumeAnalysisFieldRefs {
    readonly id: FieldRef<"ResumeAnalysis", 'String'>
    readonly companyId: FieldRef<"ResumeAnalysis", 'String'>
    readonly resumeId: FieldRef<"ResumeAnalysis", 'String'>
    readonly candidateId: FieldRef<"ResumeAnalysis", 'String'>
    readonly rawTextHash: FieldRef<"ResumeAnalysis", 'String'>
    readonly rawText: FieldRef<"ResumeAnalysis", 'String'>
    readonly extractionMethod: FieldRef<"ResumeAnalysis", 'String'>
    readonly structuredProfile: FieldRef<"ResumeAnalysis", 'Json'>
    readonly aiSummary: FieldRef<"ResumeAnalysis", 'String'>
    readonly modelUsed: FieldRef<"ResumeAnalysis", 'String'>
    readonly promptVersion: FieldRef<"ResumeAnalysis", 'String'>
    readonly createdAt: FieldRef<"ResumeAnalysis", 'DateTime'>
    readonly updatedAt: FieldRef<"ResumeAnalysis", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResumeAnalysis findUnique
   */
  export type ResumeAnalysisFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * Filter, which ResumeAnalysis to fetch.
     */
    where: ResumeAnalysisWhereUniqueInput
  }

  /**
   * ResumeAnalysis findUniqueOrThrow
   */
  export type ResumeAnalysisFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * Filter, which ResumeAnalysis to fetch.
     */
    where: ResumeAnalysisWhereUniqueInput
  }

  /**
   * ResumeAnalysis findFirst
   */
  export type ResumeAnalysisFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * Filter, which ResumeAnalysis to fetch.
     */
    where?: ResumeAnalysisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeAnalyses to fetch.
     */
    orderBy?: ResumeAnalysisOrderByWithRelationInput | ResumeAnalysisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResumeAnalyses.
     */
    cursor?: ResumeAnalysisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeAnalyses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeAnalyses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResumeAnalyses.
     */
    distinct?: ResumeAnalysisScalarFieldEnum | ResumeAnalysisScalarFieldEnum[]
  }

  /**
   * ResumeAnalysis findFirstOrThrow
   */
  export type ResumeAnalysisFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * Filter, which ResumeAnalysis to fetch.
     */
    where?: ResumeAnalysisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeAnalyses to fetch.
     */
    orderBy?: ResumeAnalysisOrderByWithRelationInput | ResumeAnalysisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResumeAnalyses.
     */
    cursor?: ResumeAnalysisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeAnalyses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeAnalyses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResumeAnalyses.
     */
    distinct?: ResumeAnalysisScalarFieldEnum | ResumeAnalysisScalarFieldEnum[]
  }

  /**
   * ResumeAnalysis findMany
   */
  export type ResumeAnalysisFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * Filter, which ResumeAnalyses to fetch.
     */
    where?: ResumeAnalysisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeAnalyses to fetch.
     */
    orderBy?: ResumeAnalysisOrderByWithRelationInput | ResumeAnalysisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResumeAnalyses.
     */
    cursor?: ResumeAnalysisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeAnalyses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeAnalyses.
     */
    skip?: number
    distinct?: ResumeAnalysisScalarFieldEnum | ResumeAnalysisScalarFieldEnum[]
  }

  /**
   * ResumeAnalysis create
   */
  export type ResumeAnalysisCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * The data needed to create a ResumeAnalysis.
     */
    data: XOR<ResumeAnalysisCreateInput, ResumeAnalysisUncheckedCreateInput>
  }

  /**
   * ResumeAnalysis createMany
   */
  export type ResumeAnalysisCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResumeAnalyses.
     */
    data: ResumeAnalysisCreateManyInput | ResumeAnalysisCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResumeAnalysis createManyAndReturn
   */
  export type ResumeAnalysisCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * The data used to create many ResumeAnalyses.
     */
    data: ResumeAnalysisCreateManyInput | ResumeAnalysisCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResumeAnalysis update
   */
  export type ResumeAnalysisUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * The data needed to update a ResumeAnalysis.
     */
    data: XOR<ResumeAnalysisUpdateInput, ResumeAnalysisUncheckedUpdateInput>
    /**
     * Choose, which ResumeAnalysis to update.
     */
    where: ResumeAnalysisWhereUniqueInput
  }

  /**
   * ResumeAnalysis updateMany
   */
  export type ResumeAnalysisUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResumeAnalyses.
     */
    data: XOR<ResumeAnalysisUpdateManyMutationInput, ResumeAnalysisUncheckedUpdateManyInput>
    /**
     * Filter which ResumeAnalyses to update
     */
    where?: ResumeAnalysisWhereInput
    /**
     * Limit how many ResumeAnalyses to update.
     */
    limit?: number
  }

  /**
   * ResumeAnalysis updateManyAndReturn
   */
  export type ResumeAnalysisUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * The data used to update ResumeAnalyses.
     */
    data: XOR<ResumeAnalysisUpdateManyMutationInput, ResumeAnalysisUncheckedUpdateManyInput>
    /**
     * Filter which ResumeAnalyses to update
     */
    where?: ResumeAnalysisWhereInput
    /**
     * Limit how many ResumeAnalyses to update.
     */
    limit?: number
  }

  /**
   * ResumeAnalysis upsert
   */
  export type ResumeAnalysisUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * The filter to search for the ResumeAnalysis to update in case it exists.
     */
    where: ResumeAnalysisWhereUniqueInput
    /**
     * In case the ResumeAnalysis found by the `where` argument doesn't exist, create a new ResumeAnalysis with this data.
     */
    create: XOR<ResumeAnalysisCreateInput, ResumeAnalysisUncheckedCreateInput>
    /**
     * In case the ResumeAnalysis was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResumeAnalysisUpdateInput, ResumeAnalysisUncheckedUpdateInput>
  }

  /**
   * ResumeAnalysis delete
   */
  export type ResumeAnalysisDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
    /**
     * Filter which ResumeAnalysis to delete.
     */
    where: ResumeAnalysisWhereUniqueInput
  }

  /**
   * ResumeAnalysis deleteMany
   */
  export type ResumeAnalysisDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResumeAnalyses to delete
     */
    where?: ResumeAnalysisWhereInput
    /**
     * Limit how many ResumeAnalyses to delete.
     */
    limit?: number
  }

  /**
   * ResumeAnalysis.skills
   */
  export type ResumeAnalysis$skillsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    where?: ExtractedSkillWhereInput
    orderBy?: ExtractedSkillOrderByWithRelationInput | ExtractedSkillOrderByWithRelationInput[]
    cursor?: ExtractedSkillWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExtractedSkillScalarFieldEnum | ExtractedSkillScalarFieldEnum[]
  }

  /**
   * ResumeAnalysis without action
   */
  export type ResumeAnalysisDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeAnalysis
     */
    select?: ResumeAnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeAnalysis
     */
    omit?: ResumeAnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResumeAnalysisInclude<ExtArgs> | null
  }


  /**
   * Model ExtractedSkill
   */

  export type AggregateExtractedSkill = {
    _count: ExtractedSkillCountAggregateOutputType | null
    _avg: ExtractedSkillAvgAggregateOutputType | null
    _sum: ExtractedSkillSumAggregateOutputType | null
    _min: ExtractedSkillMinAggregateOutputType | null
    _max: ExtractedSkillMaxAggregateOutputType | null
  }

  export type ExtractedSkillAvgAggregateOutputType = {
    yearsUsed: number | null
  }

  export type ExtractedSkillSumAggregateOutputType = {
    yearsUsed: number | null
  }

  export type ExtractedSkillMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    analysisId: string | null
    skillName: string | null
    normalizedName: string | null
    category: $Enums.SkillCategory | null
    proficiencyHint: string | null
    yearsUsed: number | null
    createdAt: Date | null
  }

  export type ExtractedSkillMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    analysisId: string | null
    skillName: string | null
    normalizedName: string | null
    category: $Enums.SkillCategory | null
    proficiencyHint: string | null
    yearsUsed: number | null
    createdAt: Date | null
  }

  export type ExtractedSkillCountAggregateOutputType = {
    id: number
    companyId: number
    analysisId: number
    skillName: number
    normalizedName: number
    category: number
    proficiencyHint: number
    yearsUsed: number
    createdAt: number
    _all: number
  }


  export type ExtractedSkillAvgAggregateInputType = {
    yearsUsed?: true
  }

  export type ExtractedSkillSumAggregateInputType = {
    yearsUsed?: true
  }

  export type ExtractedSkillMinAggregateInputType = {
    id?: true
    companyId?: true
    analysisId?: true
    skillName?: true
    normalizedName?: true
    category?: true
    proficiencyHint?: true
    yearsUsed?: true
    createdAt?: true
  }

  export type ExtractedSkillMaxAggregateInputType = {
    id?: true
    companyId?: true
    analysisId?: true
    skillName?: true
    normalizedName?: true
    category?: true
    proficiencyHint?: true
    yearsUsed?: true
    createdAt?: true
  }

  export type ExtractedSkillCountAggregateInputType = {
    id?: true
    companyId?: true
    analysisId?: true
    skillName?: true
    normalizedName?: true
    category?: true
    proficiencyHint?: true
    yearsUsed?: true
    createdAt?: true
    _all?: true
  }

  export type ExtractedSkillAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExtractedSkill to aggregate.
     */
    where?: ExtractedSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractedSkills to fetch.
     */
    orderBy?: ExtractedSkillOrderByWithRelationInput | ExtractedSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExtractedSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractedSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractedSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExtractedSkills
    **/
    _count?: true | ExtractedSkillCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExtractedSkillAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExtractedSkillSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExtractedSkillMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExtractedSkillMaxAggregateInputType
  }

  export type GetExtractedSkillAggregateType<T extends ExtractedSkillAggregateArgs> = {
        [P in keyof T & keyof AggregateExtractedSkill]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExtractedSkill[P]>
      : GetScalarType<T[P], AggregateExtractedSkill[P]>
  }




  export type ExtractedSkillGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExtractedSkillWhereInput
    orderBy?: ExtractedSkillOrderByWithAggregationInput | ExtractedSkillOrderByWithAggregationInput[]
    by: ExtractedSkillScalarFieldEnum[] | ExtractedSkillScalarFieldEnum
    having?: ExtractedSkillScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExtractedSkillCountAggregateInputType | true
    _avg?: ExtractedSkillAvgAggregateInputType
    _sum?: ExtractedSkillSumAggregateInputType
    _min?: ExtractedSkillMinAggregateInputType
    _max?: ExtractedSkillMaxAggregateInputType
  }

  export type ExtractedSkillGroupByOutputType = {
    id: string
    companyId: string
    analysisId: string
    skillName: string
    normalizedName: string
    category: $Enums.SkillCategory
    proficiencyHint: string | null
    yearsUsed: number | null
    createdAt: Date
    _count: ExtractedSkillCountAggregateOutputType | null
    _avg: ExtractedSkillAvgAggregateOutputType | null
    _sum: ExtractedSkillSumAggregateOutputType | null
    _min: ExtractedSkillMinAggregateOutputType | null
    _max: ExtractedSkillMaxAggregateOutputType | null
  }

  type GetExtractedSkillGroupByPayload<T extends ExtractedSkillGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExtractedSkillGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExtractedSkillGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExtractedSkillGroupByOutputType[P]>
            : GetScalarType<T[P], ExtractedSkillGroupByOutputType[P]>
        }
      >
    >


  export type ExtractedSkillSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    analysisId?: boolean
    skillName?: boolean
    normalizedName?: boolean
    category?: boolean
    proficiencyHint?: boolean
    yearsUsed?: boolean
    createdAt?: boolean
    analysis?: boolean | ResumeAnalysisDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractedSkill"]>

  export type ExtractedSkillSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    analysisId?: boolean
    skillName?: boolean
    normalizedName?: boolean
    category?: boolean
    proficiencyHint?: boolean
    yearsUsed?: boolean
    createdAt?: boolean
    analysis?: boolean | ResumeAnalysisDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractedSkill"]>

  export type ExtractedSkillSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    analysisId?: boolean
    skillName?: boolean
    normalizedName?: boolean
    category?: boolean
    proficiencyHint?: boolean
    yearsUsed?: boolean
    createdAt?: boolean
    analysis?: boolean | ResumeAnalysisDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["extractedSkill"]>

  export type ExtractedSkillSelectScalar = {
    id?: boolean
    companyId?: boolean
    analysisId?: boolean
    skillName?: boolean
    normalizedName?: boolean
    category?: boolean
    proficiencyHint?: boolean
    yearsUsed?: boolean
    createdAt?: boolean
  }

  export type ExtractedSkillOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "analysisId" | "skillName" | "normalizedName" | "category" | "proficiencyHint" | "yearsUsed" | "createdAt", ExtArgs["result"]["extractedSkill"]>
  export type ExtractedSkillInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    analysis?: boolean | ResumeAnalysisDefaultArgs<ExtArgs>
  }
  export type ExtractedSkillIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    analysis?: boolean | ResumeAnalysisDefaultArgs<ExtArgs>
  }
  export type ExtractedSkillIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    analysis?: boolean | ResumeAnalysisDefaultArgs<ExtArgs>
  }

  export type $ExtractedSkillPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExtractedSkill"
    objects: {
      analysis: Prisma.$ResumeAnalysisPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      analysisId: string
      skillName: string
      normalizedName: string
      category: $Enums.SkillCategory
      proficiencyHint: string | null
      yearsUsed: number | null
      createdAt: Date
    }, ExtArgs["result"]["extractedSkill"]>
    composites: {}
  }

  type ExtractedSkillGetPayload<S extends boolean | null | undefined | ExtractedSkillDefaultArgs> = $Result.GetResult<Prisma.$ExtractedSkillPayload, S>

  type ExtractedSkillCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExtractedSkillFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExtractedSkillCountAggregateInputType | true
    }

  export interface ExtractedSkillDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExtractedSkill'], meta: { name: 'ExtractedSkill' } }
    /**
     * Find zero or one ExtractedSkill that matches the filter.
     * @param {ExtractedSkillFindUniqueArgs} args - Arguments to find a ExtractedSkill
     * @example
     * // Get one ExtractedSkill
     * const extractedSkill = await prisma.extractedSkill.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExtractedSkillFindUniqueArgs>(args: SelectSubset<T, ExtractedSkillFindUniqueArgs<ExtArgs>>): Prisma__ExtractedSkillClient<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExtractedSkill that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExtractedSkillFindUniqueOrThrowArgs} args - Arguments to find a ExtractedSkill
     * @example
     * // Get one ExtractedSkill
     * const extractedSkill = await prisma.extractedSkill.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExtractedSkillFindUniqueOrThrowArgs>(args: SelectSubset<T, ExtractedSkillFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExtractedSkillClient<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExtractedSkill that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedSkillFindFirstArgs} args - Arguments to find a ExtractedSkill
     * @example
     * // Get one ExtractedSkill
     * const extractedSkill = await prisma.extractedSkill.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExtractedSkillFindFirstArgs>(args?: SelectSubset<T, ExtractedSkillFindFirstArgs<ExtArgs>>): Prisma__ExtractedSkillClient<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExtractedSkill that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedSkillFindFirstOrThrowArgs} args - Arguments to find a ExtractedSkill
     * @example
     * // Get one ExtractedSkill
     * const extractedSkill = await prisma.extractedSkill.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExtractedSkillFindFirstOrThrowArgs>(args?: SelectSubset<T, ExtractedSkillFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExtractedSkillClient<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExtractedSkills that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedSkillFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExtractedSkills
     * const extractedSkills = await prisma.extractedSkill.findMany()
     * 
     * // Get first 10 ExtractedSkills
     * const extractedSkills = await prisma.extractedSkill.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const extractedSkillWithIdOnly = await prisma.extractedSkill.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExtractedSkillFindManyArgs>(args?: SelectSubset<T, ExtractedSkillFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExtractedSkill.
     * @param {ExtractedSkillCreateArgs} args - Arguments to create a ExtractedSkill.
     * @example
     * // Create one ExtractedSkill
     * const ExtractedSkill = await prisma.extractedSkill.create({
     *   data: {
     *     // ... data to create a ExtractedSkill
     *   }
     * })
     * 
     */
    create<T extends ExtractedSkillCreateArgs>(args: SelectSubset<T, ExtractedSkillCreateArgs<ExtArgs>>): Prisma__ExtractedSkillClient<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExtractedSkills.
     * @param {ExtractedSkillCreateManyArgs} args - Arguments to create many ExtractedSkills.
     * @example
     * // Create many ExtractedSkills
     * const extractedSkill = await prisma.extractedSkill.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExtractedSkillCreateManyArgs>(args?: SelectSubset<T, ExtractedSkillCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExtractedSkills and returns the data saved in the database.
     * @param {ExtractedSkillCreateManyAndReturnArgs} args - Arguments to create many ExtractedSkills.
     * @example
     * // Create many ExtractedSkills
     * const extractedSkill = await prisma.extractedSkill.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExtractedSkills and only return the `id`
     * const extractedSkillWithIdOnly = await prisma.extractedSkill.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExtractedSkillCreateManyAndReturnArgs>(args?: SelectSubset<T, ExtractedSkillCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExtractedSkill.
     * @param {ExtractedSkillDeleteArgs} args - Arguments to delete one ExtractedSkill.
     * @example
     * // Delete one ExtractedSkill
     * const ExtractedSkill = await prisma.extractedSkill.delete({
     *   where: {
     *     // ... filter to delete one ExtractedSkill
     *   }
     * })
     * 
     */
    delete<T extends ExtractedSkillDeleteArgs>(args: SelectSubset<T, ExtractedSkillDeleteArgs<ExtArgs>>): Prisma__ExtractedSkillClient<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExtractedSkill.
     * @param {ExtractedSkillUpdateArgs} args - Arguments to update one ExtractedSkill.
     * @example
     * // Update one ExtractedSkill
     * const extractedSkill = await prisma.extractedSkill.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExtractedSkillUpdateArgs>(args: SelectSubset<T, ExtractedSkillUpdateArgs<ExtArgs>>): Prisma__ExtractedSkillClient<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExtractedSkills.
     * @param {ExtractedSkillDeleteManyArgs} args - Arguments to filter ExtractedSkills to delete.
     * @example
     * // Delete a few ExtractedSkills
     * const { count } = await prisma.extractedSkill.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExtractedSkillDeleteManyArgs>(args?: SelectSubset<T, ExtractedSkillDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExtractedSkills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedSkillUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExtractedSkills
     * const extractedSkill = await prisma.extractedSkill.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExtractedSkillUpdateManyArgs>(args: SelectSubset<T, ExtractedSkillUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExtractedSkills and returns the data updated in the database.
     * @param {ExtractedSkillUpdateManyAndReturnArgs} args - Arguments to update many ExtractedSkills.
     * @example
     * // Update many ExtractedSkills
     * const extractedSkill = await prisma.extractedSkill.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExtractedSkills and only return the `id`
     * const extractedSkillWithIdOnly = await prisma.extractedSkill.updateManyAndReturn({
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
    updateManyAndReturn<T extends ExtractedSkillUpdateManyAndReturnArgs>(args: SelectSubset<T, ExtractedSkillUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExtractedSkill.
     * @param {ExtractedSkillUpsertArgs} args - Arguments to update or create a ExtractedSkill.
     * @example
     * // Update or create a ExtractedSkill
     * const extractedSkill = await prisma.extractedSkill.upsert({
     *   create: {
     *     // ... data to create a ExtractedSkill
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExtractedSkill we want to update
     *   }
     * })
     */
    upsert<T extends ExtractedSkillUpsertArgs>(args: SelectSubset<T, ExtractedSkillUpsertArgs<ExtArgs>>): Prisma__ExtractedSkillClient<$Result.GetResult<Prisma.$ExtractedSkillPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExtractedSkills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedSkillCountArgs} args - Arguments to filter ExtractedSkills to count.
     * @example
     * // Count the number of ExtractedSkills
     * const count = await prisma.extractedSkill.count({
     *   where: {
     *     // ... the filter for the ExtractedSkills we want to count
     *   }
     * })
    **/
    count<T extends ExtractedSkillCountArgs>(
      args?: Subset<T, ExtractedSkillCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExtractedSkillCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExtractedSkill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedSkillAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ExtractedSkillAggregateArgs>(args: Subset<T, ExtractedSkillAggregateArgs>): Prisma.PrismaPromise<GetExtractedSkillAggregateType<T>>

    /**
     * Group by ExtractedSkill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExtractedSkillGroupByArgs} args - Group by arguments.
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
      T extends ExtractedSkillGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExtractedSkillGroupByArgs['orderBy'] }
        : { orderBy?: ExtractedSkillGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ExtractedSkillGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExtractedSkillGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExtractedSkill model
   */
  readonly fields: ExtractedSkillFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExtractedSkill.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExtractedSkillClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    analysis<T extends ResumeAnalysisDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResumeAnalysisDefaultArgs<ExtArgs>>): Prisma__ResumeAnalysisClient<$Result.GetResult<Prisma.$ResumeAnalysisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ExtractedSkill model
   */
  interface ExtractedSkillFieldRefs {
    readonly id: FieldRef<"ExtractedSkill", 'String'>
    readonly companyId: FieldRef<"ExtractedSkill", 'String'>
    readonly analysisId: FieldRef<"ExtractedSkill", 'String'>
    readonly skillName: FieldRef<"ExtractedSkill", 'String'>
    readonly normalizedName: FieldRef<"ExtractedSkill", 'String'>
    readonly category: FieldRef<"ExtractedSkill", 'SkillCategory'>
    readonly proficiencyHint: FieldRef<"ExtractedSkill", 'String'>
    readonly yearsUsed: FieldRef<"ExtractedSkill", 'Float'>
    readonly createdAt: FieldRef<"ExtractedSkill", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ExtractedSkill findUnique
   */
  export type ExtractedSkillFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedSkill to fetch.
     */
    where: ExtractedSkillWhereUniqueInput
  }

  /**
   * ExtractedSkill findUniqueOrThrow
   */
  export type ExtractedSkillFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedSkill to fetch.
     */
    where: ExtractedSkillWhereUniqueInput
  }

  /**
   * ExtractedSkill findFirst
   */
  export type ExtractedSkillFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedSkill to fetch.
     */
    where?: ExtractedSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractedSkills to fetch.
     */
    orderBy?: ExtractedSkillOrderByWithRelationInput | ExtractedSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExtractedSkills.
     */
    cursor?: ExtractedSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractedSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractedSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExtractedSkills.
     */
    distinct?: ExtractedSkillScalarFieldEnum | ExtractedSkillScalarFieldEnum[]
  }

  /**
   * ExtractedSkill findFirstOrThrow
   */
  export type ExtractedSkillFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedSkill to fetch.
     */
    where?: ExtractedSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractedSkills to fetch.
     */
    orderBy?: ExtractedSkillOrderByWithRelationInput | ExtractedSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExtractedSkills.
     */
    cursor?: ExtractedSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractedSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractedSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExtractedSkills.
     */
    distinct?: ExtractedSkillScalarFieldEnum | ExtractedSkillScalarFieldEnum[]
  }

  /**
   * ExtractedSkill findMany
   */
  export type ExtractedSkillFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * Filter, which ExtractedSkills to fetch.
     */
    where?: ExtractedSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExtractedSkills to fetch.
     */
    orderBy?: ExtractedSkillOrderByWithRelationInput | ExtractedSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExtractedSkills.
     */
    cursor?: ExtractedSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExtractedSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExtractedSkills.
     */
    skip?: number
    distinct?: ExtractedSkillScalarFieldEnum | ExtractedSkillScalarFieldEnum[]
  }

  /**
   * ExtractedSkill create
   */
  export type ExtractedSkillCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * The data needed to create a ExtractedSkill.
     */
    data: XOR<ExtractedSkillCreateInput, ExtractedSkillUncheckedCreateInput>
  }

  /**
   * ExtractedSkill createMany
   */
  export type ExtractedSkillCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExtractedSkills.
     */
    data: ExtractedSkillCreateManyInput | ExtractedSkillCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExtractedSkill createManyAndReturn
   */
  export type ExtractedSkillCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * The data used to create many ExtractedSkills.
     */
    data: ExtractedSkillCreateManyInput | ExtractedSkillCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExtractedSkill update
   */
  export type ExtractedSkillUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * The data needed to update a ExtractedSkill.
     */
    data: XOR<ExtractedSkillUpdateInput, ExtractedSkillUncheckedUpdateInput>
    /**
     * Choose, which ExtractedSkill to update.
     */
    where: ExtractedSkillWhereUniqueInput
  }

  /**
   * ExtractedSkill updateMany
   */
  export type ExtractedSkillUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExtractedSkills.
     */
    data: XOR<ExtractedSkillUpdateManyMutationInput, ExtractedSkillUncheckedUpdateManyInput>
    /**
     * Filter which ExtractedSkills to update
     */
    where?: ExtractedSkillWhereInput
    /**
     * Limit how many ExtractedSkills to update.
     */
    limit?: number
  }

  /**
   * ExtractedSkill updateManyAndReturn
   */
  export type ExtractedSkillUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * The data used to update ExtractedSkills.
     */
    data: XOR<ExtractedSkillUpdateManyMutationInput, ExtractedSkillUncheckedUpdateManyInput>
    /**
     * Filter which ExtractedSkills to update
     */
    where?: ExtractedSkillWhereInput
    /**
     * Limit how many ExtractedSkills to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExtractedSkill upsert
   */
  export type ExtractedSkillUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * The filter to search for the ExtractedSkill to update in case it exists.
     */
    where: ExtractedSkillWhereUniqueInput
    /**
     * In case the ExtractedSkill found by the `where` argument doesn't exist, create a new ExtractedSkill with this data.
     */
    create: XOR<ExtractedSkillCreateInput, ExtractedSkillUncheckedCreateInput>
    /**
     * In case the ExtractedSkill was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExtractedSkillUpdateInput, ExtractedSkillUncheckedUpdateInput>
  }

  /**
   * ExtractedSkill delete
   */
  export type ExtractedSkillDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
    /**
     * Filter which ExtractedSkill to delete.
     */
    where: ExtractedSkillWhereUniqueInput
  }

  /**
   * ExtractedSkill deleteMany
   */
  export type ExtractedSkillDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExtractedSkills to delete
     */
    where?: ExtractedSkillWhereInput
    /**
     * Limit how many ExtractedSkills to delete.
     */
    limit?: number
  }

  /**
   * ExtractedSkill without action
   */
  export type ExtractedSkillDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExtractedSkill
     */
    select?: ExtractedSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExtractedSkill
     */
    omit?: ExtractedSkillOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExtractedSkillInclude<ExtArgs> | null
  }


  /**
   * Model ResumeEmbedding
   */

  export type AggregateResumeEmbedding = {
    _count: ResumeEmbeddingCountAggregateOutputType | null
    _avg: ResumeEmbeddingAvgAggregateOutputType | null
    _sum: ResumeEmbeddingSumAggregateOutputType | null
    _min: ResumeEmbeddingMinAggregateOutputType | null
    _max: ResumeEmbeddingMaxAggregateOutputType | null
  }

  export type ResumeEmbeddingAvgAggregateOutputType = {
    chunkIndex: number | null
  }

  export type ResumeEmbeddingSumAggregateOutputType = {
    chunkIndex: number | null
  }

  export type ResumeEmbeddingMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    resumeId: string | null
    candidateId: string | null
    chunkIndex: number | null
    sectionType: $Enums.EmbeddingSection | null
    chunkText: string | null
    createdAt: Date | null
  }

  export type ResumeEmbeddingMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    resumeId: string | null
    candidateId: string | null
    chunkIndex: number | null
    sectionType: $Enums.EmbeddingSection | null
    chunkText: string | null
    createdAt: Date | null
  }

  export type ResumeEmbeddingCountAggregateOutputType = {
    id: number
    companyId: number
    resumeId: number
    candidateId: number
    chunkIndex: number
    sectionType: number
    chunkText: number
    createdAt: number
    _all: number
  }


  export type ResumeEmbeddingAvgAggregateInputType = {
    chunkIndex?: true
  }

  export type ResumeEmbeddingSumAggregateInputType = {
    chunkIndex?: true
  }

  export type ResumeEmbeddingMinAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    candidateId?: true
    chunkIndex?: true
    sectionType?: true
    chunkText?: true
    createdAt?: true
  }

  export type ResumeEmbeddingMaxAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    candidateId?: true
    chunkIndex?: true
    sectionType?: true
    chunkText?: true
    createdAt?: true
  }

  export type ResumeEmbeddingCountAggregateInputType = {
    id?: true
    companyId?: true
    resumeId?: true
    candidateId?: true
    chunkIndex?: true
    sectionType?: true
    chunkText?: true
    createdAt?: true
    _all?: true
  }

  export type ResumeEmbeddingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResumeEmbedding to aggregate.
     */
    where?: ResumeEmbeddingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeEmbeddings to fetch.
     */
    orderBy?: ResumeEmbeddingOrderByWithRelationInput | ResumeEmbeddingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResumeEmbeddingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeEmbeddings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeEmbeddings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResumeEmbeddings
    **/
    _count?: true | ResumeEmbeddingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResumeEmbeddingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResumeEmbeddingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResumeEmbeddingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResumeEmbeddingMaxAggregateInputType
  }

  export type GetResumeEmbeddingAggregateType<T extends ResumeEmbeddingAggregateArgs> = {
        [P in keyof T & keyof AggregateResumeEmbedding]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResumeEmbedding[P]>
      : GetScalarType<T[P], AggregateResumeEmbedding[P]>
  }




  export type ResumeEmbeddingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResumeEmbeddingWhereInput
    orderBy?: ResumeEmbeddingOrderByWithAggregationInput | ResumeEmbeddingOrderByWithAggregationInput[]
    by: ResumeEmbeddingScalarFieldEnum[] | ResumeEmbeddingScalarFieldEnum
    having?: ResumeEmbeddingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResumeEmbeddingCountAggregateInputType | true
    _avg?: ResumeEmbeddingAvgAggregateInputType
    _sum?: ResumeEmbeddingSumAggregateInputType
    _min?: ResumeEmbeddingMinAggregateInputType
    _max?: ResumeEmbeddingMaxAggregateInputType
  }

  export type ResumeEmbeddingGroupByOutputType = {
    id: string
    companyId: string
    resumeId: string
    candidateId: string
    chunkIndex: number
    sectionType: $Enums.EmbeddingSection
    chunkText: string
    createdAt: Date
    _count: ResumeEmbeddingCountAggregateOutputType | null
    _avg: ResumeEmbeddingAvgAggregateOutputType | null
    _sum: ResumeEmbeddingSumAggregateOutputType | null
    _min: ResumeEmbeddingMinAggregateOutputType | null
    _max: ResumeEmbeddingMaxAggregateOutputType | null
  }

  type GetResumeEmbeddingGroupByPayload<T extends ResumeEmbeddingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResumeEmbeddingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResumeEmbeddingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResumeEmbeddingGroupByOutputType[P]>
            : GetScalarType<T[P], ResumeEmbeddingGroupByOutputType[P]>
        }
      >
    >


  export type ResumeEmbeddingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    candidateId?: boolean
    chunkIndex?: boolean
    sectionType?: boolean
    chunkText?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["resumeEmbedding"]>

  export type ResumeEmbeddingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    candidateId?: boolean
    chunkIndex?: boolean
    sectionType?: boolean
    chunkText?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["resumeEmbedding"]>

  export type ResumeEmbeddingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    candidateId?: boolean
    chunkIndex?: boolean
    sectionType?: boolean
    chunkText?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["resumeEmbedding"]>

  export type ResumeEmbeddingSelectScalar = {
    id?: boolean
    companyId?: boolean
    resumeId?: boolean
    candidateId?: boolean
    chunkIndex?: boolean
    sectionType?: boolean
    chunkText?: boolean
    createdAt?: boolean
  }

  export type ResumeEmbeddingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "resumeId" | "candidateId" | "chunkIndex" | "sectionType" | "chunkText" | "createdAt", ExtArgs["result"]["resumeEmbedding"]>

  export type $ResumeEmbeddingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResumeEmbedding"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      resumeId: string
      candidateId: string
      chunkIndex: number
      sectionType: $Enums.EmbeddingSection
      chunkText: string
      createdAt: Date
    }, ExtArgs["result"]["resumeEmbedding"]>
    composites: {}
  }

  type ResumeEmbeddingGetPayload<S extends boolean | null | undefined | ResumeEmbeddingDefaultArgs> = $Result.GetResult<Prisma.$ResumeEmbeddingPayload, S>

  type ResumeEmbeddingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResumeEmbeddingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResumeEmbeddingCountAggregateInputType | true
    }

  export interface ResumeEmbeddingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResumeEmbedding'], meta: { name: 'ResumeEmbedding' } }
    /**
     * Find zero or one ResumeEmbedding that matches the filter.
     * @param {ResumeEmbeddingFindUniqueArgs} args - Arguments to find a ResumeEmbedding
     * @example
     * // Get one ResumeEmbedding
     * const resumeEmbedding = await prisma.resumeEmbedding.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResumeEmbeddingFindUniqueArgs>(args: SelectSubset<T, ResumeEmbeddingFindUniqueArgs<ExtArgs>>): Prisma__ResumeEmbeddingClient<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResumeEmbedding that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResumeEmbeddingFindUniqueOrThrowArgs} args - Arguments to find a ResumeEmbedding
     * @example
     * // Get one ResumeEmbedding
     * const resumeEmbedding = await prisma.resumeEmbedding.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResumeEmbeddingFindUniqueOrThrowArgs>(args: SelectSubset<T, ResumeEmbeddingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResumeEmbeddingClient<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResumeEmbedding that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeEmbeddingFindFirstArgs} args - Arguments to find a ResumeEmbedding
     * @example
     * // Get one ResumeEmbedding
     * const resumeEmbedding = await prisma.resumeEmbedding.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResumeEmbeddingFindFirstArgs>(args?: SelectSubset<T, ResumeEmbeddingFindFirstArgs<ExtArgs>>): Prisma__ResumeEmbeddingClient<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResumeEmbedding that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeEmbeddingFindFirstOrThrowArgs} args - Arguments to find a ResumeEmbedding
     * @example
     * // Get one ResumeEmbedding
     * const resumeEmbedding = await prisma.resumeEmbedding.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResumeEmbeddingFindFirstOrThrowArgs>(args?: SelectSubset<T, ResumeEmbeddingFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResumeEmbeddingClient<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResumeEmbeddings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeEmbeddingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResumeEmbeddings
     * const resumeEmbeddings = await prisma.resumeEmbedding.findMany()
     * 
     * // Get first 10 ResumeEmbeddings
     * const resumeEmbeddings = await prisma.resumeEmbedding.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const resumeEmbeddingWithIdOnly = await prisma.resumeEmbedding.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResumeEmbeddingFindManyArgs>(args?: SelectSubset<T, ResumeEmbeddingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResumeEmbedding.
     * @param {ResumeEmbeddingCreateArgs} args - Arguments to create a ResumeEmbedding.
     * @example
     * // Create one ResumeEmbedding
     * const ResumeEmbedding = await prisma.resumeEmbedding.create({
     *   data: {
     *     // ... data to create a ResumeEmbedding
     *   }
     * })
     * 
     */
    create<T extends ResumeEmbeddingCreateArgs>(args: SelectSubset<T, ResumeEmbeddingCreateArgs<ExtArgs>>): Prisma__ResumeEmbeddingClient<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResumeEmbeddings.
     * @param {ResumeEmbeddingCreateManyArgs} args - Arguments to create many ResumeEmbeddings.
     * @example
     * // Create many ResumeEmbeddings
     * const resumeEmbedding = await prisma.resumeEmbedding.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResumeEmbeddingCreateManyArgs>(args?: SelectSubset<T, ResumeEmbeddingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResumeEmbeddings and returns the data saved in the database.
     * @param {ResumeEmbeddingCreateManyAndReturnArgs} args - Arguments to create many ResumeEmbeddings.
     * @example
     * // Create many ResumeEmbeddings
     * const resumeEmbedding = await prisma.resumeEmbedding.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResumeEmbeddings and only return the `id`
     * const resumeEmbeddingWithIdOnly = await prisma.resumeEmbedding.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResumeEmbeddingCreateManyAndReturnArgs>(args?: SelectSubset<T, ResumeEmbeddingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResumeEmbedding.
     * @param {ResumeEmbeddingDeleteArgs} args - Arguments to delete one ResumeEmbedding.
     * @example
     * // Delete one ResumeEmbedding
     * const ResumeEmbedding = await prisma.resumeEmbedding.delete({
     *   where: {
     *     // ... filter to delete one ResumeEmbedding
     *   }
     * })
     * 
     */
    delete<T extends ResumeEmbeddingDeleteArgs>(args: SelectSubset<T, ResumeEmbeddingDeleteArgs<ExtArgs>>): Prisma__ResumeEmbeddingClient<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResumeEmbedding.
     * @param {ResumeEmbeddingUpdateArgs} args - Arguments to update one ResumeEmbedding.
     * @example
     * // Update one ResumeEmbedding
     * const resumeEmbedding = await prisma.resumeEmbedding.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResumeEmbeddingUpdateArgs>(args: SelectSubset<T, ResumeEmbeddingUpdateArgs<ExtArgs>>): Prisma__ResumeEmbeddingClient<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResumeEmbeddings.
     * @param {ResumeEmbeddingDeleteManyArgs} args - Arguments to filter ResumeEmbeddings to delete.
     * @example
     * // Delete a few ResumeEmbeddings
     * const { count } = await prisma.resumeEmbedding.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResumeEmbeddingDeleteManyArgs>(args?: SelectSubset<T, ResumeEmbeddingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResumeEmbeddings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeEmbeddingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResumeEmbeddings
     * const resumeEmbedding = await prisma.resumeEmbedding.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResumeEmbeddingUpdateManyArgs>(args: SelectSubset<T, ResumeEmbeddingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResumeEmbeddings and returns the data updated in the database.
     * @param {ResumeEmbeddingUpdateManyAndReturnArgs} args - Arguments to update many ResumeEmbeddings.
     * @example
     * // Update many ResumeEmbeddings
     * const resumeEmbedding = await prisma.resumeEmbedding.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResumeEmbeddings and only return the `id`
     * const resumeEmbeddingWithIdOnly = await prisma.resumeEmbedding.updateManyAndReturn({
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
    updateManyAndReturn<T extends ResumeEmbeddingUpdateManyAndReturnArgs>(args: SelectSubset<T, ResumeEmbeddingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResumeEmbedding.
     * @param {ResumeEmbeddingUpsertArgs} args - Arguments to update or create a ResumeEmbedding.
     * @example
     * // Update or create a ResumeEmbedding
     * const resumeEmbedding = await prisma.resumeEmbedding.upsert({
     *   create: {
     *     // ... data to create a ResumeEmbedding
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResumeEmbedding we want to update
     *   }
     * })
     */
    upsert<T extends ResumeEmbeddingUpsertArgs>(args: SelectSubset<T, ResumeEmbeddingUpsertArgs<ExtArgs>>): Prisma__ResumeEmbeddingClient<$Result.GetResult<Prisma.$ResumeEmbeddingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResumeEmbeddings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeEmbeddingCountArgs} args - Arguments to filter ResumeEmbeddings to count.
     * @example
     * // Count the number of ResumeEmbeddings
     * const count = await prisma.resumeEmbedding.count({
     *   where: {
     *     // ... the filter for the ResumeEmbeddings we want to count
     *   }
     * })
    **/
    count<T extends ResumeEmbeddingCountArgs>(
      args?: Subset<T, ResumeEmbeddingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResumeEmbeddingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResumeEmbedding.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeEmbeddingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ResumeEmbeddingAggregateArgs>(args: Subset<T, ResumeEmbeddingAggregateArgs>): Prisma.PrismaPromise<GetResumeEmbeddingAggregateType<T>>

    /**
     * Group by ResumeEmbedding.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResumeEmbeddingGroupByArgs} args - Group by arguments.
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
      T extends ResumeEmbeddingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResumeEmbeddingGroupByArgs['orderBy'] }
        : { orderBy?: ResumeEmbeddingGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ResumeEmbeddingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResumeEmbeddingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResumeEmbedding model
   */
  readonly fields: ResumeEmbeddingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResumeEmbedding.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResumeEmbeddingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the ResumeEmbedding model
   */
  interface ResumeEmbeddingFieldRefs {
    readonly id: FieldRef<"ResumeEmbedding", 'String'>
    readonly companyId: FieldRef<"ResumeEmbedding", 'String'>
    readonly resumeId: FieldRef<"ResumeEmbedding", 'String'>
    readonly candidateId: FieldRef<"ResumeEmbedding", 'String'>
    readonly chunkIndex: FieldRef<"ResumeEmbedding", 'Int'>
    readonly sectionType: FieldRef<"ResumeEmbedding", 'EmbeddingSection'>
    readonly chunkText: FieldRef<"ResumeEmbedding", 'String'>
    readonly createdAt: FieldRef<"ResumeEmbedding", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResumeEmbedding findUnique
   */
  export type ResumeEmbeddingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which ResumeEmbedding to fetch.
     */
    where: ResumeEmbeddingWhereUniqueInput
  }

  /**
   * ResumeEmbedding findUniqueOrThrow
   */
  export type ResumeEmbeddingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which ResumeEmbedding to fetch.
     */
    where: ResumeEmbeddingWhereUniqueInput
  }

  /**
   * ResumeEmbedding findFirst
   */
  export type ResumeEmbeddingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which ResumeEmbedding to fetch.
     */
    where?: ResumeEmbeddingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeEmbeddings to fetch.
     */
    orderBy?: ResumeEmbeddingOrderByWithRelationInput | ResumeEmbeddingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResumeEmbeddings.
     */
    cursor?: ResumeEmbeddingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeEmbeddings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeEmbeddings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResumeEmbeddings.
     */
    distinct?: ResumeEmbeddingScalarFieldEnum | ResumeEmbeddingScalarFieldEnum[]
  }

  /**
   * ResumeEmbedding findFirstOrThrow
   */
  export type ResumeEmbeddingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which ResumeEmbedding to fetch.
     */
    where?: ResumeEmbeddingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeEmbeddings to fetch.
     */
    orderBy?: ResumeEmbeddingOrderByWithRelationInput | ResumeEmbeddingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResumeEmbeddings.
     */
    cursor?: ResumeEmbeddingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeEmbeddings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeEmbeddings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResumeEmbeddings.
     */
    distinct?: ResumeEmbeddingScalarFieldEnum | ResumeEmbeddingScalarFieldEnum[]
  }

  /**
   * ResumeEmbedding findMany
   */
  export type ResumeEmbeddingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which ResumeEmbeddings to fetch.
     */
    where?: ResumeEmbeddingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResumeEmbeddings to fetch.
     */
    orderBy?: ResumeEmbeddingOrderByWithRelationInput | ResumeEmbeddingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResumeEmbeddings.
     */
    cursor?: ResumeEmbeddingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResumeEmbeddings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResumeEmbeddings.
     */
    skip?: number
    distinct?: ResumeEmbeddingScalarFieldEnum | ResumeEmbeddingScalarFieldEnum[]
  }

  /**
   * ResumeEmbedding create
   */
  export type ResumeEmbeddingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * The data needed to create a ResumeEmbedding.
     */
    data: XOR<ResumeEmbeddingCreateInput, ResumeEmbeddingUncheckedCreateInput>
  }

  /**
   * ResumeEmbedding createMany
   */
  export type ResumeEmbeddingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResumeEmbeddings.
     */
    data: ResumeEmbeddingCreateManyInput | ResumeEmbeddingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResumeEmbedding createManyAndReturn
   */
  export type ResumeEmbeddingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * The data used to create many ResumeEmbeddings.
     */
    data: ResumeEmbeddingCreateManyInput | ResumeEmbeddingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResumeEmbedding update
   */
  export type ResumeEmbeddingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * The data needed to update a ResumeEmbedding.
     */
    data: XOR<ResumeEmbeddingUpdateInput, ResumeEmbeddingUncheckedUpdateInput>
    /**
     * Choose, which ResumeEmbedding to update.
     */
    where: ResumeEmbeddingWhereUniqueInput
  }

  /**
   * ResumeEmbedding updateMany
   */
  export type ResumeEmbeddingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResumeEmbeddings.
     */
    data: XOR<ResumeEmbeddingUpdateManyMutationInput, ResumeEmbeddingUncheckedUpdateManyInput>
    /**
     * Filter which ResumeEmbeddings to update
     */
    where?: ResumeEmbeddingWhereInput
    /**
     * Limit how many ResumeEmbeddings to update.
     */
    limit?: number
  }

  /**
   * ResumeEmbedding updateManyAndReturn
   */
  export type ResumeEmbeddingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * The data used to update ResumeEmbeddings.
     */
    data: XOR<ResumeEmbeddingUpdateManyMutationInput, ResumeEmbeddingUncheckedUpdateManyInput>
    /**
     * Filter which ResumeEmbeddings to update
     */
    where?: ResumeEmbeddingWhereInput
    /**
     * Limit how many ResumeEmbeddings to update.
     */
    limit?: number
  }

  /**
   * ResumeEmbedding upsert
   */
  export type ResumeEmbeddingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * The filter to search for the ResumeEmbedding to update in case it exists.
     */
    where: ResumeEmbeddingWhereUniqueInput
    /**
     * In case the ResumeEmbedding found by the `where` argument doesn't exist, create a new ResumeEmbedding with this data.
     */
    create: XOR<ResumeEmbeddingCreateInput, ResumeEmbeddingUncheckedCreateInput>
    /**
     * In case the ResumeEmbedding was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResumeEmbeddingUpdateInput, ResumeEmbeddingUncheckedUpdateInput>
  }

  /**
   * ResumeEmbedding delete
   */
  export type ResumeEmbeddingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
    /**
     * Filter which ResumeEmbedding to delete.
     */
    where: ResumeEmbeddingWhereUniqueInput
  }

  /**
   * ResumeEmbedding deleteMany
   */
  export type ResumeEmbeddingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResumeEmbeddings to delete
     */
    where?: ResumeEmbeddingWhereInput
    /**
     * Limit how many ResumeEmbeddings to delete.
     */
    limit?: number
  }

  /**
   * ResumeEmbedding without action
   */
  export type ResumeEmbeddingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResumeEmbedding
     */
    select?: ResumeEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResumeEmbedding
     */
    omit?: ResumeEmbeddingOmit<ExtArgs> | null
  }


  /**
   * Model JobEmbedding
   */

  export type AggregateJobEmbedding = {
    _count: JobEmbeddingCountAggregateOutputType | null
    _min: JobEmbeddingMinAggregateOutputType | null
    _max: JobEmbeddingMaxAggregateOutputType | null
  }

  export type JobEmbeddingMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    contentText: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type JobEmbeddingMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    contentText: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type JobEmbeddingCountAggregateOutputType = {
    id: number
    companyId: number
    jobId: number
    contentText: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type JobEmbeddingMinAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    contentText?: true
    createdAt?: true
    updatedAt?: true
  }

  export type JobEmbeddingMaxAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    contentText?: true
    createdAt?: true
    updatedAt?: true
  }

  export type JobEmbeddingCountAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    contentText?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type JobEmbeddingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobEmbedding to aggregate.
     */
    where?: JobEmbeddingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobEmbeddings to fetch.
     */
    orderBy?: JobEmbeddingOrderByWithRelationInput | JobEmbeddingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JobEmbeddingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobEmbeddings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobEmbeddings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned JobEmbeddings
    **/
    _count?: true | JobEmbeddingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JobEmbeddingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JobEmbeddingMaxAggregateInputType
  }

  export type GetJobEmbeddingAggregateType<T extends JobEmbeddingAggregateArgs> = {
        [P in keyof T & keyof AggregateJobEmbedding]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJobEmbedding[P]>
      : GetScalarType<T[P], AggregateJobEmbedding[P]>
  }




  export type JobEmbeddingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JobEmbeddingWhereInput
    orderBy?: JobEmbeddingOrderByWithAggregationInput | JobEmbeddingOrderByWithAggregationInput[]
    by: JobEmbeddingScalarFieldEnum[] | JobEmbeddingScalarFieldEnum
    having?: JobEmbeddingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JobEmbeddingCountAggregateInputType | true
    _min?: JobEmbeddingMinAggregateInputType
    _max?: JobEmbeddingMaxAggregateInputType
  }

  export type JobEmbeddingGroupByOutputType = {
    id: string
    companyId: string
    jobId: string
    contentText: string
    createdAt: Date
    updatedAt: Date
    _count: JobEmbeddingCountAggregateOutputType | null
    _min: JobEmbeddingMinAggregateOutputType | null
    _max: JobEmbeddingMaxAggregateOutputType | null
  }

  type GetJobEmbeddingGroupByPayload<T extends JobEmbeddingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JobEmbeddingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JobEmbeddingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JobEmbeddingGroupByOutputType[P]>
            : GetScalarType<T[P], JobEmbeddingGroupByOutputType[P]>
        }
      >
    >


  export type JobEmbeddingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    contentText?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["jobEmbedding"]>

  export type JobEmbeddingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    contentText?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["jobEmbedding"]>

  export type JobEmbeddingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    contentText?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["jobEmbedding"]>

  export type JobEmbeddingSelectScalar = {
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    contentText?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type JobEmbeddingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "jobId" | "contentText" | "createdAt" | "updatedAt", ExtArgs["result"]["jobEmbedding"]>

  export type $JobEmbeddingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "JobEmbedding"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      jobId: string
      contentText: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["jobEmbedding"]>
    composites: {}
  }

  type JobEmbeddingGetPayload<S extends boolean | null | undefined | JobEmbeddingDefaultArgs> = $Result.GetResult<Prisma.$JobEmbeddingPayload, S>

  type JobEmbeddingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JobEmbeddingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JobEmbeddingCountAggregateInputType | true
    }

  export interface JobEmbeddingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['JobEmbedding'], meta: { name: 'JobEmbedding' } }
    /**
     * Find zero or one JobEmbedding that matches the filter.
     * @param {JobEmbeddingFindUniqueArgs} args - Arguments to find a JobEmbedding
     * @example
     * // Get one JobEmbedding
     * const jobEmbedding = await prisma.jobEmbedding.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JobEmbeddingFindUniqueArgs>(args: SelectSubset<T, JobEmbeddingFindUniqueArgs<ExtArgs>>): Prisma__JobEmbeddingClient<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one JobEmbedding that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JobEmbeddingFindUniqueOrThrowArgs} args - Arguments to find a JobEmbedding
     * @example
     * // Get one JobEmbedding
     * const jobEmbedding = await prisma.jobEmbedding.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JobEmbeddingFindUniqueOrThrowArgs>(args: SelectSubset<T, JobEmbeddingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JobEmbeddingClient<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobEmbedding that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobEmbeddingFindFirstArgs} args - Arguments to find a JobEmbedding
     * @example
     * // Get one JobEmbedding
     * const jobEmbedding = await prisma.jobEmbedding.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JobEmbeddingFindFirstArgs>(args?: SelectSubset<T, JobEmbeddingFindFirstArgs<ExtArgs>>): Prisma__JobEmbeddingClient<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobEmbedding that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobEmbeddingFindFirstOrThrowArgs} args - Arguments to find a JobEmbedding
     * @example
     * // Get one JobEmbedding
     * const jobEmbedding = await prisma.jobEmbedding.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JobEmbeddingFindFirstOrThrowArgs>(args?: SelectSubset<T, JobEmbeddingFindFirstOrThrowArgs<ExtArgs>>): Prisma__JobEmbeddingClient<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more JobEmbeddings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobEmbeddingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all JobEmbeddings
     * const jobEmbeddings = await prisma.jobEmbedding.findMany()
     * 
     * // Get first 10 JobEmbeddings
     * const jobEmbeddings = await prisma.jobEmbedding.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const jobEmbeddingWithIdOnly = await prisma.jobEmbedding.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends JobEmbeddingFindManyArgs>(args?: SelectSubset<T, JobEmbeddingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a JobEmbedding.
     * @param {JobEmbeddingCreateArgs} args - Arguments to create a JobEmbedding.
     * @example
     * // Create one JobEmbedding
     * const JobEmbedding = await prisma.jobEmbedding.create({
     *   data: {
     *     // ... data to create a JobEmbedding
     *   }
     * })
     * 
     */
    create<T extends JobEmbeddingCreateArgs>(args: SelectSubset<T, JobEmbeddingCreateArgs<ExtArgs>>): Prisma__JobEmbeddingClient<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many JobEmbeddings.
     * @param {JobEmbeddingCreateManyArgs} args - Arguments to create many JobEmbeddings.
     * @example
     * // Create many JobEmbeddings
     * const jobEmbedding = await prisma.jobEmbedding.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JobEmbeddingCreateManyArgs>(args?: SelectSubset<T, JobEmbeddingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many JobEmbeddings and returns the data saved in the database.
     * @param {JobEmbeddingCreateManyAndReturnArgs} args - Arguments to create many JobEmbeddings.
     * @example
     * // Create many JobEmbeddings
     * const jobEmbedding = await prisma.jobEmbedding.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many JobEmbeddings and only return the `id`
     * const jobEmbeddingWithIdOnly = await prisma.jobEmbedding.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends JobEmbeddingCreateManyAndReturnArgs>(args?: SelectSubset<T, JobEmbeddingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a JobEmbedding.
     * @param {JobEmbeddingDeleteArgs} args - Arguments to delete one JobEmbedding.
     * @example
     * // Delete one JobEmbedding
     * const JobEmbedding = await prisma.jobEmbedding.delete({
     *   where: {
     *     // ... filter to delete one JobEmbedding
     *   }
     * })
     * 
     */
    delete<T extends JobEmbeddingDeleteArgs>(args: SelectSubset<T, JobEmbeddingDeleteArgs<ExtArgs>>): Prisma__JobEmbeddingClient<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one JobEmbedding.
     * @param {JobEmbeddingUpdateArgs} args - Arguments to update one JobEmbedding.
     * @example
     * // Update one JobEmbedding
     * const jobEmbedding = await prisma.jobEmbedding.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JobEmbeddingUpdateArgs>(args: SelectSubset<T, JobEmbeddingUpdateArgs<ExtArgs>>): Prisma__JobEmbeddingClient<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more JobEmbeddings.
     * @param {JobEmbeddingDeleteManyArgs} args - Arguments to filter JobEmbeddings to delete.
     * @example
     * // Delete a few JobEmbeddings
     * const { count } = await prisma.jobEmbedding.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JobEmbeddingDeleteManyArgs>(args?: SelectSubset<T, JobEmbeddingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobEmbeddings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobEmbeddingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many JobEmbeddings
     * const jobEmbedding = await prisma.jobEmbedding.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JobEmbeddingUpdateManyArgs>(args: SelectSubset<T, JobEmbeddingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobEmbeddings and returns the data updated in the database.
     * @param {JobEmbeddingUpdateManyAndReturnArgs} args - Arguments to update many JobEmbeddings.
     * @example
     * // Update many JobEmbeddings
     * const jobEmbedding = await prisma.jobEmbedding.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more JobEmbeddings and only return the `id`
     * const jobEmbeddingWithIdOnly = await prisma.jobEmbedding.updateManyAndReturn({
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
    updateManyAndReturn<T extends JobEmbeddingUpdateManyAndReturnArgs>(args: SelectSubset<T, JobEmbeddingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one JobEmbedding.
     * @param {JobEmbeddingUpsertArgs} args - Arguments to update or create a JobEmbedding.
     * @example
     * // Update or create a JobEmbedding
     * const jobEmbedding = await prisma.jobEmbedding.upsert({
     *   create: {
     *     // ... data to create a JobEmbedding
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the JobEmbedding we want to update
     *   }
     * })
     */
    upsert<T extends JobEmbeddingUpsertArgs>(args: SelectSubset<T, JobEmbeddingUpsertArgs<ExtArgs>>): Prisma__JobEmbeddingClient<$Result.GetResult<Prisma.$JobEmbeddingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of JobEmbeddings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobEmbeddingCountArgs} args - Arguments to filter JobEmbeddings to count.
     * @example
     * // Count the number of JobEmbeddings
     * const count = await prisma.jobEmbedding.count({
     *   where: {
     *     // ... the filter for the JobEmbeddings we want to count
     *   }
     * })
    **/
    count<T extends JobEmbeddingCountArgs>(
      args?: Subset<T, JobEmbeddingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JobEmbeddingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a JobEmbedding.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobEmbeddingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends JobEmbeddingAggregateArgs>(args: Subset<T, JobEmbeddingAggregateArgs>): Prisma.PrismaPromise<GetJobEmbeddingAggregateType<T>>

    /**
     * Group by JobEmbedding.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobEmbeddingGroupByArgs} args - Group by arguments.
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
      T extends JobEmbeddingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JobEmbeddingGroupByArgs['orderBy'] }
        : { orderBy?: JobEmbeddingGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, JobEmbeddingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJobEmbeddingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the JobEmbedding model
   */
  readonly fields: JobEmbeddingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for JobEmbedding.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JobEmbeddingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the JobEmbedding model
   */
  interface JobEmbeddingFieldRefs {
    readonly id: FieldRef<"JobEmbedding", 'String'>
    readonly companyId: FieldRef<"JobEmbedding", 'String'>
    readonly jobId: FieldRef<"JobEmbedding", 'String'>
    readonly contentText: FieldRef<"JobEmbedding", 'String'>
    readonly createdAt: FieldRef<"JobEmbedding", 'DateTime'>
    readonly updatedAt: FieldRef<"JobEmbedding", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * JobEmbedding findUnique
   */
  export type JobEmbeddingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which JobEmbedding to fetch.
     */
    where: JobEmbeddingWhereUniqueInput
  }

  /**
   * JobEmbedding findUniqueOrThrow
   */
  export type JobEmbeddingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which JobEmbedding to fetch.
     */
    where: JobEmbeddingWhereUniqueInput
  }

  /**
   * JobEmbedding findFirst
   */
  export type JobEmbeddingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which JobEmbedding to fetch.
     */
    where?: JobEmbeddingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobEmbeddings to fetch.
     */
    orderBy?: JobEmbeddingOrderByWithRelationInput | JobEmbeddingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobEmbeddings.
     */
    cursor?: JobEmbeddingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobEmbeddings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobEmbeddings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobEmbeddings.
     */
    distinct?: JobEmbeddingScalarFieldEnum | JobEmbeddingScalarFieldEnum[]
  }

  /**
   * JobEmbedding findFirstOrThrow
   */
  export type JobEmbeddingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which JobEmbedding to fetch.
     */
    where?: JobEmbeddingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobEmbeddings to fetch.
     */
    orderBy?: JobEmbeddingOrderByWithRelationInput | JobEmbeddingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobEmbeddings.
     */
    cursor?: JobEmbeddingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobEmbeddings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobEmbeddings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobEmbeddings.
     */
    distinct?: JobEmbeddingScalarFieldEnum | JobEmbeddingScalarFieldEnum[]
  }

  /**
   * JobEmbedding findMany
   */
  export type JobEmbeddingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * Filter, which JobEmbeddings to fetch.
     */
    where?: JobEmbeddingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobEmbeddings to fetch.
     */
    orderBy?: JobEmbeddingOrderByWithRelationInput | JobEmbeddingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing JobEmbeddings.
     */
    cursor?: JobEmbeddingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobEmbeddings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobEmbeddings.
     */
    skip?: number
    distinct?: JobEmbeddingScalarFieldEnum | JobEmbeddingScalarFieldEnum[]
  }

  /**
   * JobEmbedding create
   */
  export type JobEmbeddingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * The data needed to create a JobEmbedding.
     */
    data: XOR<JobEmbeddingCreateInput, JobEmbeddingUncheckedCreateInput>
  }

  /**
   * JobEmbedding createMany
   */
  export type JobEmbeddingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many JobEmbeddings.
     */
    data: JobEmbeddingCreateManyInput | JobEmbeddingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobEmbedding createManyAndReturn
   */
  export type JobEmbeddingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * The data used to create many JobEmbeddings.
     */
    data: JobEmbeddingCreateManyInput | JobEmbeddingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobEmbedding update
   */
  export type JobEmbeddingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * The data needed to update a JobEmbedding.
     */
    data: XOR<JobEmbeddingUpdateInput, JobEmbeddingUncheckedUpdateInput>
    /**
     * Choose, which JobEmbedding to update.
     */
    where: JobEmbeddingWhereUniqueInput
  }

  /**
   * JobEmbedding updateMany
   */
  export type JobEmbeddingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update JobEmbeddings.
     */
    data: XOR<JobEmbeddingUpdateManyMutationInput, JobEmbeddingUncheckedUpdateManyInput>
    /**
     * Filter which JobEmbeddings to update
     */
    where?: JobEmbeddingWhereInput
    /**
     * Limit how many JobEmbeddings to update.
     */
    limit?: number
  }

  /**
   * JobEmbedding updateManyAndReturn
   */
  export type JobEmbeddingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * The data used to update JobEmbeddings.
     */
    data: XOR<JobEmbeddingUpdateManyMutationInput, JobEmbeddingUncheckedUpdateManyInput>
    /**
     * Filter which JobEmbeddings to update
     */
    where?: JobEmbeddingWhereInput
    /**
     * Limit how many JobEmbeddings to update.
     */
    limit?: number
  }

  /**
   * JobEmbedding upsert
   */
  export type JobEmbeddingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * The filter to search for the JobEmbedding to update in case it exists.
     */
    where: JobEmbeddingWhereUniqueInput
    /**
     * In case the JobEmbedding found by the `where` argument doesn't exist, create a new JobEmbedding with this data.
     */
    create: XOR<JobEmbeddingCreateInput, JobEmbeddingUncheckedCreateInput>
    /**
     * In case the JobEmbedding was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JobEmbeddingUpdateInput, JobEmbeddingUncheckedUpdateInput>
  }

  /**
   * JobEmbedding delete
   */
  export type JobEmbeddingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
    /**
     * Filter which JobEmbedding to delete.
     */
    where: JobEmbeddingWhereUniqueInput
  }

  /**
   * JobEmbedding deleteMany
   */
  export type JobEmbeddingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobEmbeddings to delete
     */
    where?: JobEmbeddingWhereInput
    /**
     * Limit how many JobEmbeddings to delete.
     */
    limit?: number
  }

  /**
   * JobEmbedding without action
   */
  export type JobEmbeddingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobEmbedding
     */
    select?: JobEmbeddingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobEmbedding
     */
    omit?: JobEmbeddingOmit<ExtArgs> | null
  }


  /**
   * Model JobMatchResult
   */

  export type AggregateJobMatchResult = {
    _count: JobMatchResultCountAggregateOutputType | null
    _avg: JobMatchResultAvgAggregateOutputType | null
    _sum: JobMatchResultSumAggregateOutputType | null
    _min: JobMatchResultMinAggregateOutputType | null
    _max: JobMatchResultMaxAggregateOutputType | null
  }

  export type JobMatchResultAvgAggregateOutputType = {
    overallScore: number | null
    semanticSimilarity: number | null
    skillMatchScore: number | null
    experienceMatchScore: number | null
  }

  export type JobMatchResultSumAggregateOutputType = {
    overallScore: number | null
    semanticSimilarity: number | null
    skillMatchScore: number | null
    experienceMatchScore: number | null
  }

  export type JobMatchResultMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    candidateId: string | null
    resumeId: string | null
    overallScore: number | null
    semanticSimilarity: number | null
    skillMatchScore: number | null
    experienceMatchScore: number | null
    explanation: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type JobMatchResultMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    candidateId: string | null
    resumeId: string | null
    overallScore: number | null
    semanticSimilarity: number | null
    skillMatchScore: number | null
    experienceMatchScore: number | null
    explanation: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type JobMatchResultCountAggregateOutputType = {
    id: number
    companyId: number
    jobId: number
    candidateId: number
    resumeId: number
    overallScore: number
    semanticSimilarity: number
    skillMatchScore: number
    experienceMatchScore: number
    matchedSkills: number
    missingSkills: number
    explanation: number
    evidenceSnippets: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type JobMatchResultAvgAggregateInputType = {
    overallScore?: true
    semanticSimilarity?: true
    skillMatchScore?: true
    experienceMatchScore?: true
  }

  export type JobMatchResultSumAggregateInputType = {
    overallScore?: true
    semanticSimilarity?: true
    skillMatchScore?: true
    experienceMatchScore?: true
  }

  export type JobMatchResultMinAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    resumeId?: true
    overallScore?: true
    semanticSimilarity?: true
    skillMatchScore?: true
    experienceMatchScore?: true
    explanation?: true
    createdAt?: true
    updatedAt?: true
  }

  export type JobMatchResultMaxAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    resumeId?: true
    overallScore?: true
    semanticSimilarity?: true
    skillMatchScore?: true
    experienceMatchScore?: true
    explanation?: true
    createdAt?: true
    updatedAt?: true
  }

  export type JobMatchResultCountAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    resumeId?: true
    overallScore?: true
    semanticSimilarity?: true
    skillMatchScore?: true
    experienceMatchScore?: true
    matchedSkills?: true
    missingSkills?: true
    explanation?: true
    evidenceSnippets?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type JobMatchResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobMatchResult to aggregate.
     */
    where?: JobMatchResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobMatchResults to fetch.
     */
    orderBy?: JobMatchResultOrderByWithRelationInput | JobMatchResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JobMatchResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobMatchResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobMatchResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned JobMatchResults
    **/
    _count?: true | JobMatchResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: JobMatchResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: JobMatchResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JobMatchResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JobMatchResultMaxAggregateInputType
  }

  export type GetJobMatchResultAggregateType<T extends JobMatchResultAggregateArgs> = {
        [P in keyof T & keyof AggregateJobMatchResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJobMatchResult[P]>
      : GetScalarType<T[P], AggregateJobMatchResult[P]>
  }




  export type JobMatchResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JobMatchResultWhereInput
    orderBy?: JobMatchResultOrderByWithAggregationInput | JobMatchResultOrderByWithAggregationInput[]
    by: JobMatchResultScalarFieldEnum[] | JobMatchResultScalarFieldEnum
    having?: JobMatchResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JobMatchResultCountAggregateInputType | true
    _avg?: JobMatchResultAvgAggregateInputType
    _sum?: JobMatchResultSumAggregateInputType
    _min?: JobMatchResultMinAggregateInputType
    _max?: JobMatchResultMaxAggregateInputType
  }

  export type JobMatchResultGroupByOutputType = {
    id: string
    companyId: string
    jobId: string
    candidateId: string
    resumeId: string
    overallScore: number
    semanticSimilarity: number
    skillMatchScore: number
    experienceMatchScore: number
    matchedSkills: JsonValue
    missingSkills: JsonValue
    explanation: string
    evidenceSnippets: JsonValue
    createdAt: Date
    updatedAt: Date
    _count: JobMatchResultCountAggregateOutputType | null
    _avg: JobMatchResultAvgAggregateOutputType | null
    _sum: JobMatchResultSumAggregateOutputType | null
    _min: JobMatchResultMinAggregateOutputType | null
    _max: JobMatchResultMaxAggregateOutputType | null
  }

  type GetJobMatchResultGroupByPayload<T extends JobMatchResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JobMatchResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JobMatchResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JobMatchResultGroupByOutputType[P]>
            : GetScalarType<T[P], JobMatchResultGroupByOutputType[P]>
        }
      >
    >


  export type JobMatchResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    resumeId?: boolean
    overallScore?: boolean
    semanticSimilarity?: boolean
    skillMatchScore?: boolean
    experienceMatchScore?: boolean
    matchedSkills?: boolean
    missingSkills?: boolean
    explanation?: boolean
    evidenceSnippets?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["jobMatchResult"]>

  export type JobMatchResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    resumeId?: boolean
    overallScore?: boolean
    semanticSimilarity?: boolean
    skillMatchScore?: boolean
    experienceMatchScore?: boolean
    matchedSkills?: boolean
    missingSkills?: boolean
    explanation?: boolean
    evidenceSnippets?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["jobMatchResult"]>

  export type JobMatchResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    resumeId?: boolean
    overallScore?: boolean
    semanticSimilarity?: boolean
    skillMatchScore?: boolean
    experienceMatchScore?: boolean
    matchedSkills?: boolean
    missingSkills?: boolean
    explanation?: boolean
    evidenceSnippets?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["jobMatchResult"]>

  export type JobMatchResultSelectScalar = {
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    resumeId?: boolean
    overallScore?: boolean
    semanticSimilarity?: boolean
    skillMatchScore?: boolean
    experienceMatchScore?: boolean
    matchedSkills?: boolean
    missingSkills?: boolean
    explanation?: boolean
    evidenceSnippets?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type JobMatchResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "jobId" | "candidateId" | "resumeId" | "overallScore" | "semanticSimilarity" | "skillMatchScore" | "experienceMatchScore" | "matchedSkills" | "missingSkills" | "explanation" | "evidenceSnippets" | "createdAt" | "updatedAt", ExtArgs["result"]["jobMatchResult"]>

  export type $JobMatchResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "JobMatchResult"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      jobId: string
      candidateId: string
      resumeId: string
      overallScore: number
      semanticSimilarity: number
      skillMatchScore: number
      experienceMatchScore: number
      matchedSkills: Prisma.JsonValue
      missingSkills: Prisma.JsonValue
      explanation: string
      evidenceSnippets: Prisma.JsonValue
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["jobMatchResult"]>
    composites: {}
  }

  type JobMatchResultGetPayload<S extends boolean | null | undefined | JobMatchResultDefaultArgs> = $Result.GetResult<Prisma.$JobMatchResultPayload, S>

  type JobMatchResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JobMatchResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JobMatchResultCountAggregateInputType | true
    }

  export interface JobMatchResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['JobMatchResult'], meta: { name: 'JobMatchResult' } }
    /**
     * Find zero or one JobMatchResult that matches the filter.
     * @param {JobMatchResultFindUniqueArgs} args - Arguments to find a JobMatchResult
     * @example
     * // Get one JobMatchResult
     * const jobMatchResult = await prisma.jobMatchResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JobMatchResultFindUniqueArgs>(args: SelectSubset<T, JobMatchResultFindUniqueArgs<ExtArgs>>): Prisma__JobMatchResultClient<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one JobMatchResult that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JobMatchResultFindUniqueOrThrowArgs} args - Arguments to find a JobMatchResult
     * @example
     * // Get one JobMatchResult
     * const jobMatchResult = await prisma.jobMatchResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JobMatchResultFindUniqueOrThrowArgs>(args: SelectSubset<T, JobMatchResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JobMatchResultClient<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobMatchResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobMatchResultFindFirstArgs} args - Arguments to find a JobMatchResult
     * @example
     * // Get one JobMatchResult
     * const jobMatchResult = await prisma.jobMatchResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JobMatchResultFindFirstArgs>(args?: SelectSubset<T, JobMatchResultFindFirstArgs<ExtArgs>>): Prisma__JobMatchResultClient<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobMatchResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobMatchResultFindFirstOrThrowArgs} args - Arguments to find a JobMatchResult
     * @example
     * // Get one JobMatchResult
     * const jobMatchResult = await prisma.jobMatchResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JobMatchResultFindFirstOrThrowArgs>(args?: SelectSubset<T, JobMatchResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__JobMatchResultClient<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more JobMatchResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobMatchResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all JobMatchResults
     * const jobMatchResults = await prisma.jobMatchResult.findMany()
     * 
     * // Get first 10 JobMatchResults
     * const jobMatchResults = await prisma.jobMatchResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const jobMatchResultWithIdOnly = await prisma.jobMatchResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends JobMatchResultFindManyArgs>(args?: SelectSubset<T, JobMatchResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a JobMatchResult.
     * @param {JobMatchResultCreateArgs} args - Arguments to create a JobMatchResult.
     * @example
     * // Create one JobMatchResult
     * const JobMatchResult = await prisma.jobMatchResult.create({
     *   data: {
     *     // ... data to create a JobMatchResult
     *   }
     * })
     * 
     */
    create<T extends JobMatchResultCreateArgs>(args: SelectSubset<T, JobMatchResultCreateArgs<ExtArgs>>): Prisma__JobMatchResultClient<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many JobMatchResults.
     * @param {JobMatchResultCreateManyArgs} args - Arguments to create many JobMatchResults.
     * @example
     * // Create many JobMatchResults
     * const jobMatchResult = await prisma.jobMatchResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JobMatchResultCreateManyArgs>(args?: SelectSubset<T, JobMatchResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many JobMatchResults and returns the data saved in the database.
     * @param {JobMatchResultCreateManyAndReturnArgs} args - Arguments to create many JobMatchResults.
     * @example
     * // Create many JobMatchResults
     * const jobMatchResult = await prisma.jobMatchResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many JobMatchResults and only return the `id`
     * const jobMatchResultWithIdOnly = await prisma.jobMatchResult.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends JobMatchResultCreateManyAndReturnArgs>(args?: SelectSubset<T, JobMatchResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a JobMatchResult.
     * @param {JobMatchResultDeleteArgs} args - Arguments to delete one JobMatchResult.
     * @example
     * // Delete one JobMatchResult
     * const JobMatchResult = await prisma.jobMatchResult.delete({
     *   where: {
     *     // ... filter to delete one JobMatchResult
     *   }
     * })
     * 
     */
    delete<T extends JobMatchResultDeleteArgs>(args: SelectSubset<T, JobMatchResultDeleteArgs<ExtArgs>>): Prisma__JobMatchResultClient<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one JobMatchResult.
     * @param {JobMatchResultUpdateArgs} args - Arguments to update one JobMatchResult.
     * @example
     * // Update one JobMatchResult
     * const jobMatchResult = await prisma.jobMatchResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JobMatchResultUpdateArgs>(args: SelectSubset<T, JobMatchResultUpdateArgs<ExtArgs>>): Prisma__JobMatchResultClient<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more JobMatchResults.
     * @param {JobMatchResultDeleteManyArgs} args - Arguments to filter JobMatchResults to delete.
     * @example
     * // Delete a few JobMatchResults
     * const { count } = await prisma.jobMatchResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JobMatchResultDeleteManyArgs>(args?: SelectSubset<T, JobMatchResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobMatchResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobMatchResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many JobMatchResults
     * const jobMatchResult = await prisma.jobMatchResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JobMatchResultUpdateManyArgs>(args: SelectSubset<T, JobMatchResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobMatchResults and returns the data updated in the database.
     * @param {JobMatchResultUpdateManyAndReturnArgs} args - Arguments to update many JobMatchResults.
     * @example
     * // Update many JobMatchResults
     * const jobMatchResult = await prisma.jobMatchResult.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more JobMatchResults and only return the `id`
     * const jobMatchResultWithIdOnly = await prisma.jobMatchResult.updateManyAndReturn({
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
    updateManyAndReturn<T extends JobMatchResultUpdateManyAndReturnArgs>(args: SelectSubset<T, JobMatchResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one JobMatchResult.
     * @param {JobMatchResultUpsertArgs} args - Arguments to update or create a JobMatchResult.
     * @example
     * // Update or create a JobMatchResult
     * const jobMatchResult = await prisma.jobMatchResult.upsert({
     *   create: {
     *     // ... data to create a JobMatchResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the JobMatchResult we want to update
     *   }
     * })
     */
    upsert<T extends JobMatchResultUpsertArgs>(args: SelectSubset<T, JobMatchResultUpsertArgs<ExtArgs>>): Prisma__JobMatchResultClient<$Result.GetResult<Prisma.$JobMatchResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of JobMatchResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobMatchResultCountArgs} args - Arguments to filter JobMatchResults to count.
     * @example
     * // Count the number of JobMatchResults
     * const count = await prisma.jobMatchResult.count({
     *   where: {
     *     // ... the filter for the JobMatchResults we want to count
     *   }
     * })
    **/
    count<T extends JobMatchResultCountArgs>(
      args?: Subset<T, JobMatchResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JobMatchResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a JobMatchResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobMatchResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends JobMatchResultAggregateArgs>(args: Subset<T, JobMatchResultAggregateArgs>): Prisma.PrismaPromise<GetJobMatchResultAggregateType<T>>

    /**
     * Group by JobMatchResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobMatchResultGroupByArgs} args - Group by arguments.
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
      T extends JobMatchResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JobMatchResultGroupByArgs['orderBy'] }
        : { orderBy?: JobMatchResultGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, JobMatchResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJobMatchResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the JobMatchResult model
   */
  readonly fields: JobMatchResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for JobMatchResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JobMatchResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the JobMatchResult model
   */
  interface JobMatchResultFieldRefs {
    readonly id: FieldRef<"JobMatchResult", 'String'>
    readonly companyId: FieldRef<"JobMatchResult", 'String'>
    readonly jobId: FieldRef<"JobMatchResult", 'String'>
    readonly candidateId: FieldRef<"JobMatchResult", 'String'>
    readonly resumeId: FieldRef<"JobMatchResult", 'String'>
    readonly overallScore: FieldRef<"JobMatchResult", 'Float'>
    readonly semanticSimilarity: FieldRef<"JobMatchResult", 'Float'>
    readonly skillMatchScore: FieldRef<"JobMatchResult", 'Float'>
    readonly experienceMatchScore: FieldRef<"JobMatchResult", 'Float'>
    readonly matchedSkills: FieldRef<"JobMatchResult", 'Json'>
    readonly missingSkills: FieldRef<"JobMatchResult", 'Json'>
    readonly explanation: FieldRef<"JobMatchResult", 'String'>
    readonly evidenceSnippets: FieldRef<"JobMatchResult", 'Json'>
    readonly createdAt: FieldRef<"JobMatchResult", 'DateTime'>
    readonly updatedAt: FieldRef<"JobMatchResult", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * JobMatchResult findUnique
   */
  export type JobMatchResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * Filter, which JobMatchResult to fetch.
     */
    where: JobMatchResultWhereUniqueInput
  }

  /**
   * JobMatchResult findUniqueOrThrow
   */
  export type JobMatchResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * Filter, which JobMatchResult to fetch.
     */
    where: JobMatchResultWhereUniqueInput
  }

  /**
   * JobMatchResult findFirst
   */
  export type JobMatchResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * Filter, which JobMatchResult to fetch.
     */
    where?: JobMatchResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobMatchResults to fetch.
     */
    orderBy?: JobMatchResultOrderByWithRelationInput | JobMatchResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobMatchResults.
     */
    cursor?: JobMatchResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobMatchResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobMatchResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobMatchResults.
     */
    distinct?: JobMatchResultScalarFieldEnum | JobMatchResultScalarFieldEnum[]
  }

  /**
   * JobMatchResult findFirstOrThrow
   */
  export type JobMatchResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * Filter, which JobMatchResult to fetch.
     */
    where?: JobMatchResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobMatchResults to fetch.
     */
    orderBy?: JobMatchResultOrderByWithRelationInput | JobMatchResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobMatchResults.
     */
    cursor?: JobMatchResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobMatchResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobMatchResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobMatchResults.
     */
    distinct?: JobMatchResultScalarFieldEnum | JobMatchResultScalarFieldEnum[]
  }

  /**
   * JobMatchResult findMany
   */
  export type JobMatchResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * Filter, which JobMatchResults to fetch.
     */
    where?: JobMatchResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobMatchResults to fetch.
     */
    orderBy?: JobMatchResultOrderByWithRelationInput | JobMatchResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing JobMatchResults.
     */
    cursor?: JobMatchResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobMatchResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobMatchResults.
     */
    skip?: number
    distinct?: JobMatchResultScalarFieldEnum | JobMatchResultScalarFieldEnum[]
  }

  /**
   * JobMatchResult create
   */
  export type JobMatchResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * The data needed to create a JobMatchResult.
     */
    data: XOR<JobMatchResultCreateInput, JobMatchResultUncheckedCreateInput>
  }

  /**
   * JobMatchResult createMany
   */
  export type JobMatchResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many JobMatchResults.
     */
    data: JobMatchResultCreateManyInput | JobMatchResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobMatchResult createManyAndReturn
   */
  export type JobMatchResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * The data used to create many JobMatchResults.
     */
    data: JobMatchResultCreateManyInput | JobMatchResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobMatchResult update
   */
  export type JobMatchResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * The data needed to update a JobMatchResult.
     */
    data: XOR<JobMatchResultUpdateInput, JobMatchResultUncheckedUpdateInput>
    /**
     * Choose, which JobMatchResult to update.
     */
    where: JobMatchResultWhereUniqueInput
  }

  /**
   * JobMatchResult updateMany
   */
  export type JobMatchResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update JobMatchResults.
     */
    data: XOR<JobMatchResultUpdateManyMutationInput, JobMatchResultUncheckedUpdateManyInput>
    /**
     * Filter which JobMatchResults to update
     */
    where?: JobMatchResultWhereInput
    /**
     * Limit how many JobMatchResults to update.
     */
    limit?: number
  }

  /**
   * JobMatchResult updateManyAndReturn
   */
  export type JobMatchResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * The data used to update JobMatchResults.
     */
    data: XOR<JobMatchResultUpdateManyMutationInput, JobMatchResultUncheckedUpdateManyInput>
    /**
     * Filter which JobMatchResults to update
     */
    where?: JobMatchResultWhereInput
    /**
     * Limit how many JobMatchResults to update.
     */
    limit?: number
  }

  /**
   * JobMatchResult upsert
   */
  export type JobMatchResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * The filter to search for the JobMatchResult to update in case it exists.
     */
    where: JobMatchResultWhereUniqueInput
    /**
     * In case the JobMatchResult found by the `where` argument doesn't exist, create a new JobMatchResult with this data.
     */
    create: XOR<JobMatchResultCreateInput, JobMatchResultUncheckedCreateInput>
    /**
     * In case the JobMatchResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JobMatchResultUpdateInput, JobMatchResultUncheckedUpdateInput>
  }

  /**
   * JobMatchResult delete
   */
  export type JobMatchResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
    /**
     * Filter which JobMatchResult to delete.
     */
    where: JobMatchResultWhereUniqueInput
  }

  /**
   * JobMatchResult deleteMany
   */
  export type JobMatchResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobMatchResults to delete
     */
    where?: JobMatchResultWhereInput
    /**
     * Limit how many JobMatchResults to delete.
     */
    limit?: number
  }

  /**
   * JobMatchResult without action
   */
  export type JobMatchResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobMatchResult
     */
    select?: JobMatchResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobMatchResult
     */
    omit?: JobMatchResultOmit<ExtArgs> | null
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


  export const AiProcessingJobScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    resumeId: 'resumeId',
    jobId: 'jobId',
    bullJobId: 'bullJobId',
    idempotencyKey: 'idempotencyKey',
    status: 'status',
    attempts: 'attempts',
    errorMessage: 'errorMessage',
    processingTimeMs: 'processingTimeMs',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AiProcessingJobScalarFieldEnum = (typeof AiProcessingJobScalarFieldEnum)[keyof typeof AiProcessingJobScalarFieldEnum]


  export const ResumeAnalysisScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    resumeId: 'resumeId',
    candidateId: 'candidateId',
    rawTextHash: 'rawTextHash',
    rawText: 'rawText',
    extractionMethod: 'extractionMethod',
    structuredProfile: 'structuredProfile',
    aiSummary: 'aiSummary',
    modelUsed: 'modelUsed',
    promptVersion: 'promptVersion',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ResumeAnalysisScalarFieldEnum = (typeof ResumeAnalysisScalarFieldEnum)[keyof typeof ResumeAnalysisScalarFieldEnum]


  export const ExtractedSkillScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    analysisId: 'analysisId',
    skillName: 'skillName',
    normalizedName: 'normalizedName',
    category: 'category',
    proficiencyHint: 'proficiencyHint',
    yearsUsed: 'yearsUsed',
    createdAt: 'createdAt'
  };

  export type ExtractedSkillScalarFieldEnum = (typeof ExtractedSkillScalarFieldEnum)[keyof typeof ExtractedSkillScalarFieldEnum]


  export const ResumeEmbeddingScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    resumeId: 'resumeId',
    candidateId: 'candidateId',
    chunkIndex: 'chunkIndex',
    sectionType: 'sectionType',
    chunkText: 'chunkText',
    createdAt: 'createdAt'
  };

  export type ResumeEmbeddingScalarFieldEnum = (typeof ResumeEmbeddingScalarFieldEnum)[keyof typeof ResumeEmbeddingScalarFieldEnum]


  export const JobEmbeddingScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    jobId: 'jobId',
    contentText: 'contentText',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type JobEmbeddingScalarFieldEnum = (typeof JobEmbeddingScalarFieldEnum)[keyof typeof JobEmbeddingScalarFieldEnum]


  export const JobMatchResultScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    jobId: 'jobId',
    candidateId: 'candidateId',
    resumeId: 'resumeId',
    overallScore: 'overallScore',
    semanticSimilarity: 'semanticSimilarity',
    skillMatchScore: 'skillMatchScore',
    experienceMatchScore: 'experienceMatchScore',
    matchedSkills: 'matchedSkills',
    missingSkills: 'missingSkills',
    explanation: 'explanation',
    evidenceSnippets: 'evidenceSnippets',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type JobMatchResultScalarFieldEnum = (typeof JobMatchResultScalarFieldEnum)[keyof typeof JobMatchResultScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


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
   * Reference to a field of type 'AiJobStatus'
   */
  export type EnumAiJobStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AiJobStatus'>
    


  /**
   * Reference to a field of type 'AiJobStatus[]'
   */
  export type ListEnumAiJobStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AiJobStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'SkillCategory'
   */
  export type EnumSkillCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SkillCategory'>
    


  /**
   * Reference to a field of type 'SkillCategory[]'
   */
  export type ListEnumSkillCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SkillCategory[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'EmbeddingSection'
   */
  export type EnumEmbeddingSectionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmbeddingSection'>
    


  /**
   * Reference to a field of type 'EmbeddingSection[]'
   */
  export type ListEnumEmbeddingSectionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmbeddingSection[]'>
    
  /**
   * Deep Input Types
   */


  export type AiProcessingJobWhereInput = {
    AND?: AiProcessingJobWhereInput | AiProcessingJobWhereInput[]
    OR?: AiProcessingJobWhereInput[]
    NOT?: AiProcessingJobWhereInput | AiProcessingJobWhereInput[]
    id?: UuidFilter<"AiProcessingJob"> | string
    companyId?: UuidFilter<"AiProcessingJob"> | string
    resumeId?: UuidFilter<"AiProcessingJob"> | string
    jobId?: UuidNullableFilter<"AiProcessingJob"> | string | null
    bullJobId?: StringNullableFilter<"AiProcessingJob"> | string | null
    idempotencyKey?: StringFilter<"AiProcessingJob"> | string
    status?: EnumAiJobStatusFilter<"AiProcessingJob"> | $Enums.AiJobStatus
    attempts?: IntFilter<"AiProcessingJob"> | number
    errorMessage?: StringNullableFilter<"AiProcessingJob"> | string | null
    processingTimeMs?: IntNullableFilter<"AiProcessingJob"> | number | null
    createdAt?: DateTimeFilter<"AiProcessingJob"> | Date | string
    updatedAt?: DateTimeFilter<"AiProcessingJob"> | Date | string
  }

  export type AiProcessingJobOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    jobId?: SortOrderInput | SortOrder
    bullJobId?: SortOrderInput | SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    processingTimeMs?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AiProcessingJobWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    bullJobId?: string
    idempotencyKey?: string
    AND?: AiProcessingJobWhereInput | AiProcessingJobWhereInput[]
    OR?: AiProcessingJobWhereInput[]
    NOT?: AiProcessingJobWhereInput | AiProcessingJobWhereInput[]
    companyId?: UuidFilter<"AiProcessingJob"> | string
    resumeId?: UuidFilter<"AiProcessingJob"> | string
    jobId?: UuidNullableFilter<"AiProcessingJob"> | string | null
    status?: EnumAiJobStatusFilter<"AiProcessingJob"> | $Enums.AiJobStatus
    attempts?: IntFilter<"AiProcessingJob"> | number
    errorMessage?: StringNullableFilter<"AiProcessingJob"> | string | null
    processingTimeMs?: IntNullableFilter<"AiProcessingJob"> | number | null
    createdAt?: DateTimeFilter<"AiProcessingJob"> | Date | string
    updatedAt?: DateTimeFilter<"AiProcessingJob"> | Date | string
  }, "id" | "bullJobId" | "idempotencyKey">

  export type AiProcessingJobOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    jobId?: SortOrderInput | SortOrder
    bullJobId?: SortOrderInput | SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    processingTimeMs?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AiProcessingJobCountOrderByAggregateInput
    _avg?: AiProcessingJobAvgOrderByAggregateInput
    _max?: AiProcessingJobMaxOrderByAggregateInput
    _min?: AiProcessingJobMinOrderByAggregateInput
    _sum?: AiProcessingJobSumOrderByAggregateInput
  }

  export type AiProcessingJobScalarWhereWithAggregatesInput = {
    AND?: AiProcessingJobScalarWhereWithAggregatesInput | AiProcessingJobScalarWhereWithAggregatesInput[]
    OR?: AiProcessingJobScalarWhereWithAggregatesInput[]
    NOT?: AiProcessingJobScalarWhereWithAggregatesInput | AiProcessingJobScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AiProcessingJob"> | string
    companyId?: UuidWithAggregatesFilter<"AiProcessingJob"> | string
    resumeId?: UuidWithAggregatesFilter<"AiProcessingJob"> | string
    jobId?: UuidNullableWithAggregatesFilter<"AiProcessingJob"> | string | null
    bullJobId?: StringNullableWithAggregatesFilter<"AiProcessingJob"> | string | null
    idempotencyKey?: StringWithAggregatesFilter<"AiProcessingJob"> | string
    status?: EnumAiJobStatusWithAggregatesFilter<"AiProcessingJob"> | $Enums.AiJobStatus
    attempts?: IntWithAggregatesFilter<"AiProcessingJob"> | number
    errorMessage?: StringNullableWithAggregatesFilter<"AiProcessingJob"> | string | null
    processingTimeMs?: IntNullableWithAggregatesFilter<"AiProcessingJob"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"AiProcessingJob"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AiProcessingJob"> | Date | string
  }

  export type ResumeAnalysisWhereInput = {
    AND?: ResumeAnalysisWhereInput | ResumeAnalysisWhereInput[]
    OR?: ResumeAnalysisWhereInput[]
    NOT?: ResumeAnalysisWhereInput | ResumeAnalysisWhereInput[]
    id?: UuidFilter<"ResumeAnalysis"> | string
    companyId?: UuidFilter<"ResumeAnalysis"> | string
    resumeId?: UuidFilter<"ResumeAnalysis"> | string
    candidateId?: UuidFilter<"ResumeAnalysis"> | string
    rawTextHash?: StringFilter<"ResumeAnalysis"> | string
    rawText?: StringNullableFilter<"ResumeAnalysis"> | string | null
    extractionMethod?: StringNullableFilter<"ResumeAnalysis"> | string | null
    structuredProfile?: JsonFilter<"ResumeAnalysis">
    aiSummary?: StringFilter<"ResumeAnalysis"> | string
    modelUsed?: StringFilter<"ResumeAnalysis"> | string
    promptVersion?: StringFilter<"ResumeAnalysis"> | string
    createdAt?: DateTimeFilter<"ResumeAnalysis"> | Date | string
    updatedAt?: DateTimeFilter<"ResumeAnalysis"> | Date | string
    skills?: ExtractedSkillListRelationFilter
  }

  export type ResumeAnalysisOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    rawTextHash?: SortOrder
    rawText?: SortOrderInput | SortOrder
    extractionMethod?: SortOrderInput | SortOrder
    structuredProfile?: SortOrder
    aiSummary?: SortOrder
    modelUsed?: SortOrder
    promptVersion?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    skills?: ExtractedSkillOrderByRelationAggregateInput
  }

  export type ResumeAnalysisWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    resumeId?: string
    AND?: ResumeAnalysisWhereInput | ResumeAnalysisWhereInput[]
    OR?: ResumeAnalysisWhereInput[]
    NOT?: ResumeAnalysisWhereInput | ResumeAnalysisWhereInput[]
    companyId?: UuidFilter<"ResumeAnalysis"> | string
    candidateId?: UuidFilter<"ResumeAnalysis"> | string
    rawTextHash?: StringFilter<"ResumeAnalysis"> | string
    rawText?: StringNullableFilter<"ResumeAnalysis"> | string | null
    extractionMethod?: StringNullableFilter<"ResumeAnalysis"> | string | null
    structuredProfile?: JsonFilter<"ResumeAnalysis">
    aiSummary?: StringFilter<"ResumeAnalysis"> | string
    modelUsed?: StringFilter<"ResumeAnalysis"> | string
    promptVersion?: StringFilter<"ResumeAnalysis"> | string
    createdAt?: DateTimeFilter<"ResumeAnalysis"> | Date | string
    updatedAt?: DateTimeFilter<"ResumeAnalysis"> | Date | string
    skills?: ExtractedSkillListRelationFilter
  }, "id" | "resumeId">

  export type ResumeAnalysisOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    rawTextHash?: SortOrder
    rawText?: SortOrderInput | SortOrder
    extractionMethod?: SortOrderInput | SortOrder
    structuredProfile?: SortOrder
    aiSummary?: SortOrder
    modelUsed?: SortOrder
    promptVersion?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ResumeAnalysisCountOrderByAggregateInput
    _max?: ResumeAnalysisMaxOrderByAggregateInput
    _min?: ResumeAnalysisMinOrderByAggregateInput
  }

  export type ResumeAnalysisScalarWhereWithAggregatesInput = {
    AND?: ResumeAnalysisScalarWhereWithAggregatesInput | ResumeAnalysisScalarWhereWithAggregatesInput[]
    OR?: ResumeAnalysisScalarWhereWithAggregatesInput[]
    NOT?: ResumeAnalysisScalarWhereWithAggregatesInput | ResumeAnalysisScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ResumeAnalysis"> | string
    companyId?: UuidWithAggregatesFilter<"ResumeAnalysis"> | string
    resumeId?: UuidWithAggregatesFilter<"ResumeAnalysis"> | string
    candidateId?: UuidWithAggregatesFilter<"ResumeAnalysis"> | string
    rawTextHash?: StringWithAggregatesFilter<"ResumeAnalysis"> | string
    rawText?: StringNullableWithAggregatesFilter<"ResumeAnalysis"> | string | null
    extractionMethod?: StringNullableWithAggregatesFilter<"ResumeAnalysis"> | string | null
    structuredProfile?: JsonWithAggregatesFilter<"ResumeAnalysis">
    aiSummary?: StringWithAggregatesFilter<"ResumeAnalysis"> | string
    modelUsed?: StringWithAggregatesFilter<"ResumeAnalysis"> | string
    promptVersion?: StringWithAggregatesFilter<"ResumeAnalysis"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ResumeAnalysis"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ResumeAnalysis"> | Date | string
  }

  export type ExtractedSkillWhereInput = {
    AND?: ExtractedSkillWhereInput | ExtractedSkillWhereInput[]
    OR?: ExtractedSkillWhereInput[]
    NOT?: ExtractedSkillWhereInput | ExtractedSkillWhereInput[]
    id?: UuidFilter<"ExtractedSkill"> | string
    companyId?: UuidFilter<"ExtractedSkill"> | string
    analysisId?: UuidFilter<"ExtractedSkill"> | string
    skillName?: StringFilter<"ExtractedSkill"> | string
    normalizedName?: StringFilter<"ExtractedSkill"> | string
    category?: EnumSkillCategoryFilter<"ExtractedSkill"> | $Enums.SkillCategory
    proficiencyHint?: StringNullableFilter<"ExtractedSkill"> | string | null
    yearsUsed?: FloatNullableFilter<"ExtractedSkill"> | number | null
    createdAt?: DateTimeFilter<"ExtractedSkill"> | Date | string
    analysis?: XOR<ResumeAnalysisScalarRelationFilter, ResumeAnalysisWhereInput>
  }

  export type ExtractedSkillOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    analysisId?: SortOrder
    skillName?: SortOrder
    normalizedName?: SortOrder
    category?: SortOrder
    proficiencyHint?: SortOrderInput | SortOrder
    yearsUsed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    analysis?: ResumeAnalysisOrderByWithRelationInput
  }

  export type ExtractedSkillWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ExtractedSkillWhereInput | ExtractedSkillWhereInput[]
    OR?: ExtractedSkillWhereInput[]
    NOT?: ExtractedSkillWhereInput | ExtractedSkillWhereInput[]
    companyId?: UuidFilter<"ExtractedSkill"> | string
    analysisId?: UuidFilter<"ExtractedSkill"> | string
    skillName?: StringFilter<"ExtractedSkill"> | string
    normalizedName?: StringFilter<"ExtractedSkill"> | string
    category?: EnumSkillCategoryFilter<"ExtractedSkill"> | $Enums.SkillCategory
    proficiencyHint?: StringNullableFilter<"ExtractedSkill"> | string | null
    yearsUsed?: FloatNullableFilter<"ExtractedSkill"> | number | null
    createdAt?: DateTimeFilter<"ExtractedSkill"> | Date | string
    analysis?: XOR<ResumeAnalysisScalarRelationFilter, ResumeAnalysisWhereInput>
  }, "id">

  export type ExtractedSkillOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    analysisId?: SortOrder
    skillName?: SortOrder
    normalizedName?: SortOrder
    category?: SortOrder
    proficiencyHint?: SortOrderInput | SortOrder
    yearsUsed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ExtractedSkillCountOrderByAggregateInput
    _avg?: ExtractedSkillAvgOrderByAggregateInput
    _max?: ExtractedSkillMaxOrderByAggregateInput
    _min?: ExtractedSkillMinOrderByAggregateInput
    _sum?: ExtractedSkillSumOrderByAggregateInput
  }

  export type ExtractedSkillScalarWhereWithAggregatesInput = {
    AND?: ExtractedSkillScalarWhereWithAggregatesInput | ExtractedSkillScalarWhereWithAggregatesInput[]
    OR?: ExtractedSkillScalarWhereWithAggregatesInput[]
    NOT?: ExtractedSkillScalarWhereWithAggregatesInput | ExtractedSkillScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ExtractedSkill"> | string
    companyId?: UuidWithAggregatesFilter<"ExtractedSkill"> | string
    analysisId?: UuidWithAggregatesFilter<"ExtractedSkill"> | string
    skillName?: StringWithAggregatesFilter<"ExtractedSkill"> | string
    normalizedName?: StringWithAggregatesFilter<"ExtractedSkill"> | string
    category?: EnumSkillCategoryWithAggregatesFilter<"ExtractedSkill"> | $Enums.SkillCategory
    proficiencyHint?: StringNullableWithAggregatesFilter<"ExtractedSkill"> | string | null
    yearsUsed?: FloatNullableWithAggregatesFilter<"ExtractedSkill"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"ExtractedSkill"> | Date | string
  }

  export type ResumeEmbeddingWhereInput = {
    AND?: ResumeEmbeddingWhereInput | ResumeEmbeddingWhereInput[]
    OR?: ResumeEmbeddingWhereInput[]
    NOT?: ResumeEmbeddingWhereInput | ResumeEmbeddingWhereInput[]
    id?: UuidFilter<"ResumeEmbedding"> | string
    companyId?: UuidFilter<"ResumeEmbedding"> | string
    resumeId?: UuidFilter<"ResumeEmbedding"> | string
    candidateId?: UuidFilter<"ResumeEmbedding"> | string
    chunkIndex?: IntFilter<"ResumeEmbedding"> | number
    sectionType?: EnumEmbeddingSectionFilter<"ResumeEmbedding"> | $Enums.EmbeddingSection
    chunkText?: StringFilter<"ResumeEmbedding"> | string
    createdAt?: DateTimeFilter<"ResumeEmbedding"> | Date | string
  }

  export type ResumeEmbeddingOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    chunkIndex?: SortOrder
    sectionType?: SortOrder
    chunkText?: SortOrder
    createdAt?: SortOrder
  }

  export type ResumeEmbeddingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ResumeEmbeddingWhereInput | ResumeEmbeddingWhereInput[]
    OR?: ResumeEmbeddingWhereInput[]
    NOT?: ResumeEmbeddingWhereInput | ResumeEmbeddingWhereInput[]
    companyId?: UuidFilter<"ResumeEmbedding"> | string
    resumeId?: UuidFilter<"ResumeEmbedding"> | string
    candidateId?: UuidFilter<"ResumeEmbedding"> | string
    chunkIndex?: IntFilter<"ResumeEmbedding"> | number
    sectionType?: EnumEmbeddingSectionFilter<"ResumeEmbedding"> | $Enums.EmbeddingSection
    chunkText?: StringFilter<"ResumeEmbedding"> | string
    createdAt?: DateTimeFilter<"ResumeEmbedding"> | Date | string
  }, "id">

  export type ResumeEmbeddingOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    chunkIndex?: SortOrder
    sectionType?: SortOrder
    chunkText?: SortOrder
    createdAt?: SortOrder
    _count?: ResumeEmbeddingCountOrderByAggregateInput
    _avg?: ResumeEmbeddingAvgOrderByAggregateInput
    _max?: ResumeEmbeddingMaxOrderByAggregateInput
    _min?: ResumeEmbeddingMinOrderByAggregateInput
    _sum?: ResumeEmbeddingSumOrderByAggregateInput
  }

  export type ResumeEmbeddingScalarWhereWithAggregatesInput = {
    AND?: ResumeEmbeddingScalarWhereWithAggregatesInput | ResumeEmbeddingScalarWhereWithAggregatesInput[]
    OR?: ResumeEmbeddingScalarWhereWithAggregatesInput[]
    NOT?: ResumeEmbeddingScalarWhereWithAggregatesInput | ResumeEmbeddingScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ResumeEmbedding"> | string
    companyId?: UuidWithAggregatesFilter<"ResumeEmbedding"> | string
    resumeId?: UuidWithAggregatesFilter<"ResumeEmbedding"> | string
    candidateId?: UuidWithAggregatesFilter<"ResumeEmbedding"> | string
    chunkIndex?: IntWithAggregatesFilter<"ResumeEmbedding"> | number
    sectionType?: EnumEmbeddingSectionWithAggregatesFilter<"ResumeEmbedding"> | $Enums.EmbeddingSection
    chunkText?: StringWithAggregatesFilter<"ResumeEmbedding"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ResumeEmbedding"> | Date | string
  }

  export type JobEmbeddingWhereInput = {
    AND?: JobEmbeddingWhereInput | JobEmbeddingWhereInput[]
    OR?: JobEmbeddingWhereInput[]
    NOT?: JobEmbeddingWhereInput | JobEmbeddingWhereInput[]
    id?: UuidFilter<"JobEmbedding"> | string
    companyId?: UuidFilter<"JobEmbedding"> | string
    jobId?: UuidFilter<"JobEmbedding"> | string
    contentText?: StringFilter<"JobEmbedding"> | string
    createdAt?: DateTimeFilter<"JobEmbedding"> | Date | string
    updatedAt?: DateTimeFilter<"JobEmbedding"> | Date | string
  }

  export type JobEmbeddingOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    contentText?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type JobEmbeddingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    jobId?: string
    AND?: JobEmbeddingWhereInput | JobEmbeddingWhereInput[]
    OR?: JobEmbeddingWhereInput[]
    NOT?: JobEmbeddingWhereInput | JobEmbeddingWhereInput[]
    companyId?: UuidFilter<"JobEmbedding"> | string
    contentText?: StringFilter<"JobEmbedding"> | string
    createdAt?: DateTimeFilter<"JobEmbedding"> | Date | string
    updatedAt?: DateTimeFilter<"JobEmbedding"> | Date | string
  }, "id" | "jobId">

  export type JobEmbeddingOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    contentText?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: JobEmbeddingCountOrderByAggregateInput
    _max?: JobEmbeddingMaxOrderByAggregateInput
    _min?: JobEmbeddingMinOrderByAggregateInput
  }

  export type JobEmbeddingScalarWhereWithAggregatesInput = {
    AND?: JobEmbeddingScalarWhereWithAggregatesInput | JobEmbeddingScalarWhereWithAggregatesInput[]
    OR?: JobEmbeddingScalarWhereWithAggregatesInput[]
    NOT?: JobEmbeddingScalarWhereWithAggregatesInput | JobEmbeddingScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"JobEmbedding"> | string
    companyId?: UuidWithAggregatesFilter<"JobEmbedding"> | string
    jobId?: UuidWithAggregatesFilter<"JobEmbedding"> | string
    contentText?: StringWithAggregatesFilter<"JobEmbedding"> | string
    createdAt?: DateTimeWithAggregatesFilter<"JobEmbedding"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"JobEmbedding"> | Date | string
  }

  export type JobMatchResultWhereInput = {
    AND?: JobMatchResultWhereInput | JobMatchResultWhereInput[]
    OR?: JobMatchResultWhereInput[]
    NOT?: JobMatchResultWhereInput | JobMatchResultWhereInput[]
    id?: UuidFilter<"JobMatchResult"> | string
    companyId?: UuidFilter<"JobMatchResult"> | string
    jobId?: UuidFilter<"JobMatchResult"> | string
    candidateId?: UuidFilter<"JobMatchResult"> | string
    resumeId?: UuidFilter<"JobMatchResult"> | string
    overallScore?: FloatFilter<"JobMatchResult"> | number
    semanticSimilarity?: FloatFilter<"JobMatchResult"> | number
    skillMatchScore?: FloatFilter<"JobMatchResult"> | number
    experienceMatchScore?: FloatFilter<"JobMatchResult"> | number
    matchedSkills?: JsonFilter<"JobMatchResult">
    missingSkills?: JsonFilter<"JobMatchResult">
    explanation?: StringFilter<"JobMatchResult"> | string
    evidenceSnippets?: JsonFilter<"JobMatchResult">
    createdAt?: DateTimeFilter<"JobMatchResult"> | Date | string
    updatedAt?: DateTimeFilter<"JobMatchResult"> | Date | string
  }

  export type JobMatchResultOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrder
    overallScore?: SortOrder
    semanticSimilarity?: SortOrder
    skillMatchScore?: SortOrder
    experienceMatchScore?: SortOrder
    matchedSkills?: SortOrder
    missingSkills?: SortOrder
    explanation?: SortOrder
    evidenceSnippets?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type JobMatchResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    jobId_candidateId?: JobMatchResultJobIdCandidateIdCompoundUniqueInput
    AND?: JobMatchResultWhereInput | JobMatchResultWhereInput[]
    OR?: JobMatchResultWhereInput[]
    NOT?: JobMatchResultWhereInput | JobMatchResultWhereInput[]
    companyId?: UuidFilter<"JobMatchResult"> | string
    jobId?: UuidFilter<"JobMatchResult"> | string
    candidateId?: UuidFilter<"JobMatchResult"> | string
    resumeId?: UuidFilter<"JobMatchResult"> | string
    overallScore?: FloatFilter<"JobMatchResult"> | number
    semanticSimilarity?: FloatFilter<"JobMatchResult"> | number
    skillMatchScore?: FloatFilter<"JobMatchResult"> | number
    experienceMatchScore?: FloatFilter<"JobMatchResult"> | number
    matchedSkills?: JsonFilter<"JobMatchResult">
    missingSkills?: JsonFilter<"JobMatchResult">
    explanation?: StringFilter<"JobMatchResult"> | string
    evidenceSnippets?: JsonFilter<"JobMatchResult">
    createdAt?: DateTimeFilter<"JobMatchResult"> | Date | string
    updatedAt?: DateTimeFilter<"JobMatchResult"> | Date | string
  }, "id" | "jobId_candidateId">

  export type JobMatchResultOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrder
    overallScore?: SortOrder
    semanticSimilarity?: SortOrder
    skillMatchScore?: SortOrder
    experienceMatchScore?: SortOrder
    matchedSkills?: SortOrder
    missingSkills?: SortOrder
    explanation?: SortOrder
    evidenceSnippets?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: JobMatchResultCountOrderByAggregateInput
    _avg?: JobMatchResultAvgOrderByAggregateInput
    _max?: JobMatchResultMaxOrderByAggregateInput
    _min?: JobMatchResultMinOrderByAggregateInput
    _sum?: JobMatchResultSumOrderByAggregateInput
  }

  export type JobMatchResultScalarWhereWithAggregatesInput = {
    AND?: JobMatchResultScalarWhereWithAggregatesInput | JobMatchResultScalarWhereWithAggregatesInput[]
    OR?: JobMatchResultScalarWhereWithAggregatesInput[]
    NOT?: JobMatchResultScalarWhereWithAggregatesInput | JobMatchResultScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"JobMatchResult"> | string
    companyId?: UuidWithAggregatesFilter<"JobMatchResult"> | string
    jobId?: UuidWithAggregatesFilter<"JobMatchResult"> | string
    candidateId?: UuidWithAggregatesFilter<"JobMatchResult"> | string
    resumeId?: UuidWithAggregatesFilter<"JobMatchResult"> | string
    overallScore?: FloatWithAggregatesFilter<"JobMatchResult"> | number
    semanticSimilarity?: FloatWithAggregatesFilter<"JobMatchResult"> | number
    skillMatchScore?: FloatWithAggregatesFilter<"JobMatchResult"> | number
    experienceMatchScore?: FloatWithAggregatesFilter<"JobMatchResult"> | number
    matchedSkills?: JsonWithAggregatesFilter<"JobMatchResult">
    missingSkills?: JsonWithAggregatesFilter<"JobMatchResult">
    explanation?: StringWithAggregatesFilter<"JobMatchResult"> | string
    evidenceSnippets?: JsonWithAggregatesFilter<"JobMatchResult">
    createdAt?: DateTimeWithAggregatesFilter<"JobMatchResult"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"JobMatchResult"> | Date | string
  }

  export type AiProcessingJobCreateInput = {
    id?: string
    companyId: string
    resumeId: string
    jobId?: string | null
    bullJobId?: string | null
    idempotencyKey: string
    status?: $Enums.AiJobStatus
    attempts?: number
    errorMessage?: string | null
    processingTimeMs?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AiProcessingJobUncheckedCreateInput = {
    id?: string
    companyId: string
    resumeId: string
    jobId?: string | null
    bullJobId?: string | null
    idempotencyKey: string
    status?: $Enums.AiJobStatus
    attempts?: number
    errorMessage?: string | null
    processingTimeMs?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AiProcessingJobUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    bullJobId?: NullableStringFieldUpdateOperationsInput | string | null
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAiJobStatusFieldUpdateOperationsInput | $Enums.AiJobStatus
    attempts?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    processingTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AiProcessingJobUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    bullJobId?: NullableStringFieldUpdateOperationsInput | string | null
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAiJobStatusFieldUpdateOperationsInput | $Enums.AiJobStatus
    attempts?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    processingTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AiProcessingJobCreateManyInput = {
    id?: string
    companyId: string
    resumeId: string
    jobId?: string | null
    bullJobId?: string | null
    idempotencyKey: string
    status?: $Enums.AiJobStatus
    attempts?: number
    errorMessage?: string | null
    processingTimeMs?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AiProcessingJobUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    bullJobId?: NullableStringFieldUpdateOperationsInput | string | null
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAiJobStatusFieldUpdateOperationsInput | $Enums.AiJobStatus
    attempts?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    processingTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AiProcessingJobUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    bullJobId?: NullableStringFieldUpdateOperationsInput | string | null
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumAiJobStatusFieldUpdateOperationsInput | $Enums.AiJobStatus
    attempts?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    processingTimeMs?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeAnalysisCreateInput = {
    id?: string
    companyId: string
    resumeId: string
    candidateId: string
    rawTextHash: string
    rawText?: string | null
    extractionMethod?: string | null
    structuredProfile: JsonNullValueInput | InputJsonValue
    aiSummary: string
    modelUsed: string
    promptVersion?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    skills?: ExtractedSkillCreateNestedManyWithoutAnalysisInput
  }

  export type ResumeAnalysisUncheckedCreateInput = {
    id?: string
    companyId: string
    resumeId: string
    candidateId: string
    rawTextHash: string
    rawText?: string | null
    extractionMethod?: string | null
    structuredProfile: JsonNullValueInput | InputJsonValue
    aiSummary: string
    modelUsed: string
    promptVersion?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    skills?: ExtractedSkillUncheckedCreateNestedManyWithoutAnalysisInput
  }

  export type ResumeAnalysisUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    rawTextHash?: StringFieldUpdateOperationsInput | string
    rawText?: NullableStringFieldUpdateOperationsInput | string | null
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    structuredProfile?: JsonNullValueInput | InputJsonValue
    aiSummary?: StringFieldUpdateOperationsInput | string
    modelUsed?: StringFieldUpdateOperationsInput | string
    promptVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    skills?: ExtractedSkillUpdateManyWithoutAnalysisNestedInput
  }

  export type ResumeAnalysisUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    rawTextHash?: StringFieldUpdateOperationsInput | string
    rawText?: NullableStringFieldUpdateOperationsInput | string | null
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    structuredProfile?: JsonNullValueInput | InputJsonValue
    aiSummary?: StringFieldUpdateOperationsInput | string
    modelUsed?: StringFieldUpdateOperationsInput | string
    promptVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    skills?: ExtractedSkillUncheckedUpdateManyWithoutAnalysisNestedInput
  }

  export type ResumeAnalysisCreateManyInput = {
    id?: string
    companyId: string
    resumeId: string
    candidateId: string
    rawTextHash: string
    rawText?: string | null
    extractionMethod?: string | null
    structuredProfile: JsonNullValueInput | InputJsonValue
    aiSummary: string
    modelUsed: string
    promptVersion?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResumeAnalysisUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    rawTextHash?: StringFieldUpdateOperationsInput | string
    rawText?: NullableStringFieldUpdateOperationsInput | string | null
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    structuredProfile?: JsonNullValueInput | InputJsonValue
    aiSummary?: StringFieldUpdateOperationsInput | string
    modelUsed?: StringFieldUpdateOperationsInput | string
    promptVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeAnalysisUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    rawTextHash?: StringFieldUpdateOperationsInput | string
    rawText?: NullableStringFieldUpdateOperationsInput | string | null
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    structuredProfile?: JsonNullValueInput | InputJsonValue
    aiSummary?: StringFieldUpdateOperationsInput | string
    modelUsed?: StringFieldUpdateOperationsInput | string
    promptVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedSkillCreateInput = {
    id?: string
    companyId: string
    skillName: string
    normalizedName: string
    category?: $Enums.SkillCategory
    proficiencyHint?: string | null
    yearsUsed?: number | null
    createdAt?: Date | string
    analysis: ResumeAnalysisCreateNestedOneWithoutSkillsInput
  }

  export type ExtractedSkillUncheckedCreateInput = {
    id?: string
    companyId: string
    analysisId: string
    skillName: string
    normalizedName: string
    category?: $Enums.SkillCategory
    proficiencyHint?: string | null
    yearsUsed?: number | null
    createdAt?: Date | string
  }

  export type ExtractedSkillUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    skillName?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    category?: EnumSkillCategoryFieldUpdateOperationsInput | $Enums.SkillCategory
    proficiencyHint?: NullableStringFieldUpdateOperationsInput | string | null
    yearsUsed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysis?: ResumeAnalysisUpdateOneRequiredWithoutSkillsNestedInput
  }

  export type ExtractedSkillUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    analysisId?: StringFieldUpdateOperationsInput | string
    skillName?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    category?: EnumSkillCategoryFieldUpdateOperationsInput | $Enums.SkillCategory
    proficiencyHint?: NullableStringFieldUpdateOperationsInput | string | null
    yearsUsed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedSkillCreateManyInput = {
    id?: string
    companyId: string
    analysisId: string
    skillName: string
    normalizedName: string
    category?: $Enums.SkillCategory
    proficiencyHint?: string | null
    yearsUsed?: number | null
    createdAt?: Date | string
  }

  export type ExtractedSkillUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    skillName?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    category?: EnumSkillCategoryFieldUpdateOperationsInput | $Enums.SkillCategory
    proficiencyHint?: NullableStringFieldUpdateOperationsInput | string | null
    yearsUsed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedSkillUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    analysisId?: StringFieldUpdateOperationsInput | string
    skillName?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    category?: EnumSkillCategoryFieldUpdateOperationsInput | $Enums.SkillCategory
    proficiencyHint?: NullableStringFieldUpdateOperationsInput | string | null
    yearsUsed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeEmbeddingCreateInput = {
    id?: string
    companyId: string
    resumeId: string
    candidateId: string
    chunkIndex: number
    sectionType?: $Enums.EmbeddingSection
    chunkText: string
    createdAt?: Date | string
  }

  export type ResumeEmbeddingUncheckedCreateInput = {
    id?: string
    companyId: string
    resumeId: string
    candidateId: string
    chunkIndex: number
    sectionType?: $Enums.EmbeddingSection
    chunkText: string
    createdAt?: Date | string
  }

  export type ResumeEmbeddingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    chunkIndex?: IntFieldUpdateOperationsInput | number
    sectionType?: EnumEmbeddingSectionFieldUpdateOperationsInput | $Enums.EmbeddingSection
    chunkText?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeEmbeddingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    chunkIndex?: IntFieldUpdateOperationsInput | number
    sectionType?: EnumEmbeddingSectionFieldUpdateOperationsInput | $Enums.EmbeddingSection
    chunkText?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeEmbeddingCreateManyInput = {
    id?: string
    companyId: string
    resumeId: string
    candidateId: string
    chunkIndex: number
    sectionType?: $Enums.EmbeddingSection
    chunkText: string
    createdAt?: Date | string
  }

  export type ResumeEmbeddingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    chunkIndex?: IntFieldUpdateOperationsInput | number
    sectionType?: EnumEmbeddingSectionFieldUpdateOperationsInput | $Enums.EmbeddingSection
    chunkText?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeEmbeddingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    chunkIndex?: IntFieldUpdateOperationsInput | number
    sectionType?: EnumEmbeddingSectionFieldUpdateOperationsInput | $Enums.EmbeddingSection
    chunkText?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobEmbeddingCreateInput = {
    id?: string
    companyId: string
    jobId: string
    contentText: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type JobEmbeddingUncheckedCreateInput = {
    id?: string
    companyId: string
    jobId: string
    contentText: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type JobEmbeddingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    contentText?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobEmbeddingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    contentText?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobEmbeddingCreateManyInput = {
    id?: string
    companyId: string
    jobId: string
    contentText: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type JobEmbeddingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    contentText?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobEmbeddingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    contentText?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobMatchResultCreateInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    resumeId: string
    overallScore: number
    semanticSimilarity: number
    skillMatchScore: number
    experienceMatchScore: number
    matchedSkills: JsonNullValueInput | InputJsonValue
    missingSkills: JsonNullValueInput | InputJsonValue
    explanation: string
    evidenceSnippets: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type JobMatchResultUncheckedCreateInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    resumeId: string
    overallScore: number
    semanticSimilarity: number
    skillMatchScore: number
    experienceMatchScore: number
    matchedSkills: JsonNullValueInput | InputJsonValue
    missingSkills: JsonNullValueInput | InputJsonValue
    explanation: string
    evidenceSnippets: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type JobMatchResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    semanticSimilarity?: FloatFieldUpdateOperationsInput | number
    skillMatchScore?: FloatFieldUpdateOperationsInput | number
    experienceMatchScore?: FloatFieldUpdateOperationsInput | number
    matchedSkills?: JsonNullValueInput | InputJsonValue
    missingSkills?: JsonNullValueInput | InputJsonValue
    explanation?: StringFieldUpdateOperationsInput | string
    evidenceSnippets?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobMatchResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    semanticSimilarity?: FloatFieldUpdateOperationsInput | number
    skillMatchScore?: FloatFieldUpdateOperationsInput | number
    experienceMatchScore?: FloatFieldUpdateOperationsInput | number
    matchedSkills?: JsonNullValueInput | InputJsonValue
    missingSkills?: JsonNullValueInput | InputJsonValue
    explanation?: StringFieldUpdateOperationsInput | string
    evidenceSnippets?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobMatchResultCreateManyInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    resumeId: string
    overallScore: number
    semanticSimilarity: number
    skillMatchScore: number
    experienceMatchScore: number
    matchedSkills: JsonNullValueInput | InputJsonValue
    missingSkills: JsonNullValueInput | InputJsonValue
    explanation: string
    evidenceSnippets: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type JobMatchResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    semanticSimilarity?: FloatFieldUpdateOperationsInput | number
    skillMatchScore?: FloatFieldUpdateOperationsInput | number
    experienceMatchScore?: FloatFieldUpdateOperationsInput | number
    matchedSkills?: JsonNullValueInput | InputJsonValue
    missingSkills?: JsonNullValueInput | InputJsonValue
    explanation?: StringFieldUpdateOperationsInput | string
    evidenceSnippets?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobMatchResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    semanticSimilarity?: FloatFieldUpdateOperationsInput | number
    skillMatchScore?: FloatFieldUpdateOperationsInput | number
    experienceMatchScore?: FloatFieldUpdateOperationsInput | number
    matchedSkills?: JsonNullValueInput | InputJsonValue
    missingSkills?: JsonNullValueInput | InputJsonValue
    explanation?: StringFieldUpdateOperationsInput | string
    evidenceSnippets?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type EnumAiJobStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AiJobStatus | EnumAiJobStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AiJobStatus[] | ListEnumAiJobStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AiJobStatus[] | ListEnumAiJobStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAiJobStatusFilter<$PrismaModel> | $Enums.AiJobStatus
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

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type AiProcessingJobCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    jobId?: SortOrder
    bullJobId?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    errorMessage?: SortOrder
    processingTimeMs?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AiProcessingJobAvgOrderByAggregateInput = {
    attempts?: SortOrder
    processingTimeMs?: SortOrder
  }

  export type AiProcessingJobMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    jobId?: SortOrder
    bullJobId?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    errorMessage?: SortOrder
    processingTimeMs?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AiProcessingJobMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    jobId?: SortOrder
    bullJobId?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    errorMessage?: SortOrder
    processingTimeMs?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AiProcessingJobSumOrderByAggregateInput = {
    attempts?: SortOrder
    processingTimeMs?: SortOrder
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

  export type EnumAiJobStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AiJobStatus | EnumAiJobStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AiJobStatus[] | ListEnumAiJobStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AiJobStatus[] | ListEnumAiJobStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAiJobStatusWithAggregatesFilter<$PrismaModel> | $Enums.AiJobStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAiJobStatusFilter<$PrismaModel>
    _max?: NestedEnumAiJobStatusFilter<$PrismaModel>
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
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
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

  export type ExtractedSkillListRelationFilter = {
    every?: ExtractedSkillWhereInput
    some?: ExtractedSkillWhereInput
    none?: ExtractedSkillWhereInput
  }

  export type ExtractedSkillOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ResumeAnalysisCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    rawTextHash?: SortOrder
    rawText?: SortOrder
    extractionMethod?: SortOrder
    structuredProfile?: SortOrder
    aiSummary?: SortOrder
    modelUsed?: SortOrder
    promptVersion?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResumeAnalysisMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    rawTextHash?: SortOrder
    rawText?: SortOrder
    extractionMethod?: SortOrder
    aiSummary?: SortOrder
    modelUsed?: SortOrder
    promptVersion?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResumeAnalysisMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    rawTextHash?: SortOrder
    rawText?: SortOrder
    extractionMethod?: SortOrder
    aiSummary?: SortOrder
    modelUsed?: SortOrder
    promptVersion?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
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
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumSkillCategoryFilter<$PrismaModel = never> = {
    equals?: $Enums.SkillCategory | EnumSkillCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.SkillCategory[] | ListEnumSkillCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.SkillCategory[] | ListEnumSkillCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumSkillCategoryFilter<$PrismaModel> | $Enums.SkillCategory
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

  export type ResumeAnalysisScalarRelationFilter = {
    is?: ResumeAnalysisWhereInput
    isNot?: ResumeAnalysisWhereInput
  }

  export type ExtractedSkillCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    analysisId?: SortOrder
    skillName?: SortOrder
    normalizedName?: SortOrder
    category?: SortOrder
    proficiencyHint?: SortOrder
    yearsUsed?: SortOrder
    createdAt?: SortOrder
  }

  export type ExtractedSkillAvgOrderByAggregateInput = {
    yearsUsed?: SortOrder
  }

  export type ExtractedSkillMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    analysisId?: SortOrder
    skillName?: SortOrder
    normalizedName?: SortOrder
    category?: SortOrder
    proficiencyHint?: SortOrder
    yearsUsed?: SortOrder
    createdAt?: SortOrder
  }

  export type ExtractedSkillMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    analysisId?: SortOrder
    skillName?: SortOrder
    normalizedName?: SortOrder
    category?: SortOrder
    proficiencyHint?: SortOrder
    yearsUsed?: SortOrder
    createdAt?: SortOrder
  }

  export type ExtractedSkillSumOrderByAggregateInput = {
    yearsUsed?: SortOrder
  }

  export type EnumSkillCategoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SkillCategory | EnumSkillCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.SkillCategory[] | ListEnumSkillCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.SkillCategory[] | ListEnumSkillCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumSkillCategoryWithAggregatesFilter<$PrismaModel> | $Enums.SkillCategory
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSkillCategoryFilter<$PrismaModel>
    _max?: NestedEnumSkillCategoryFilter<$PrismaModel>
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

  export type EnumEmbeddingSectionFilter<$PrismaModel = never> = {
    equals?: $Enums.EmbeddingSection | EnumEmbeddingSectionFieldRefInput<$PrismaModel>
    in?: $Enums.EmbeddingSection[] | ListEnumEmbeddingSectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmbeddingSection[] | ListEnumEmbeddingSectionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmbeddingSectionFilter<$PrismaModel> | $Enums.EmbeddingSection
  }

  export type ResumeEmbeddingCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    chunkIndex?: SortOrder
    sectionType?: SortOrder
    chunkText?: SortOrder
    createdAt?: SortOrder
  }

  export type ResumeEmbeddingAvgOrderByAggregateInput = {
    chunkIndex?: SortOrder
  }

  export type ResumeEmbeddingMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    chunkIndex?: SortOrder
    sectionType?: SortOrder
    chunkText?: SortOrder
    createdAt?: SortOrder
  }

  export type ResumeEmbeddingMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    resumeId?: SortOrder
    candidateId?: SortOrder
    chunkIndex?: SortOrder
    sectionType?: SortOrder
    chunkText?: SortOrder
    createdAt?: SortOrder
  }

  export type ResumeEmbeddingSumOrderByAggregateInput = {
    chunkIndex?: SortOrder
  }

  export type EnumEmbeddingSectionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmbeddingSection | EnumEmbeddingSectionFieldRefInput<$PrismaModel>
    in?: $Enums.EmbeddingSection[] | ListEnumEmbeddingSectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmbeddingSection[] | ListEnumEmbeddingSectionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmbeddingSectionWithAggregatesFilter<$PrismaModel> | $Enums.EmbeddingSection
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmbeddingSectionFilter<$PrismaModel>
    _max?: NestedEnumEmbeddingSectionFilter<$PrismaModel>
  }

  export type JobEmbeddingCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    contentText?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type JobEmbeddingMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    contentText?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type JobEmbeddingMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    contentText?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type JobMatchResultJobIdCandidateIdCompoundUniqueInput = {
    jobId: string
    candidateId: string
  }

  export type JobMatchResultCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrder
    overallScore?: SortOrder
    semanticSimilarity?: SortOrder
    skillMatchScore?: SortOrder
    experienceMatchScore?: SortOrder
    matchedSkills?: SortOrder
    missingSkills?: SortOrder
    explanation?: SortOrder
    evidenceSnippets?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type JobMatchResultAvgOrderByAggregateInput = {
    overallScore?: SortOrder
    semanticSimilarity?: SortOrder
    skillMatchScore?: SortOrder
    experienceMatchScore?: SortOrder
  }

  export type JobMatchResultMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrder
    overallScore?: SortOrder
    semanticSimilarity?: SortOrder
    skillMatchScore?: SortOrder
    experienceMatchScore?: SortOrder
    explanation?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type JobMatchResultMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    resumeId?: SortOrder
    overallScore?: SortOrder
    semanticSimilarity?: SortOrder
    skillMatchScore?: SortOrder
    experienceMatchScore?: SortOrder
    explanation?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type JobMatchResultSumOrderByAggregateInput = {
    overallScore?: SortOrder
    semanticSimilarity?: SortOrder
    skillMatchScore?: SortOrder
    experienceMatchScore?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumAiJobStatusFieldUpdateOperationsInput = {
    set?: $Enums.AiJobStatus
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ExtractedSkillCreateNestedManyWithoutAnalysisInput = {
    create?: XOR<ExtractedSkillCreateWithoutAnalysisInput, ExtractedSkillUncheckedCreateWithoutAnalysisInput> | ExtractedSkillCreateWithoutAnalysisInput[] | ExtractedSkillUncheckedCreateWithoutAnalysisInput[]
    connectOrCreate?: ExtractedSkillCreateOrConnectWithoutAnalysisInput | ExtractedSkillCreateOrConnectWithoutAnalysisInput[]
    createMany?: ExtractedSkillCreateManyAnalysisInputEnvelope
    connect?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
  }

  export type ExtractedSkillUncheckedCreateNestedManyWithoutAnalysisInput = {
    create?: XOR<ExtractedSkillCreateWithoutAnalysisInput, ExtractedSkillUncheckedCreateWithoutAnalysisInput> | ExtractedSkillCreateWithoutAnalysisInput[] | ExtractedSkillUncheckedCreateWithoutAnalysisInput[]
    connectOrCreate?: ExtractedSkillCreateOrConnectWithoutAnalysisInput | ExtractedSkillCreateOrConnectWithoutAnalysisInput[]
    createMany?: ExtractedSkillCreateManyAnalysisInputEnvelope
    connect?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
  }

  export type ExtractedSkillUpdateManyWithoutAnalysisNestedInput = {
    create?: XOR<ExtractedSkillCreateWithoutAnalysisInput, ExtractedSkillUncheckedCreateWithoutAnalysisInput> | ExtractedSkillCreateWithoutAnalysisInput[] | ExtractedSkillUncheckedCreateWithoutAnalysisInput[]
    connectOrCreate?: ExtractedSkillCreateOrConnectWithoutAnalysisInput | ExtractedSkillCreateOrConnectWithoutAnalysisInput[]
    upsert?: ExtractedSkillUpsertWithWhereUniqueWithoutAnalysisInput | ExtractedSkillUpsertWithWhereUniqueWithoutAnalysisInput[]
    createMany?: ExtractedSkillCreateManyAnalysisInputEnvelope
    set?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
    disconnect?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
    delete?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
    connect?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
    update?: ExtractedSkillUpdateWithWhereUniqueWithoutAnalysisInput | ExtractedSkillUpdateWithWhereUniqueWithoutAnalysisInput[]
    updateMany?: ExtractedSkillUpdateManyWithWhereWithoutAnalysisInput | ExtractedSkillUpdateManyWithWhereWithoutAnalysisInput[]
    deleteMany?: ExtractedSkillScalarWhereInput | ExtractedSkillScalarWhereInput[]
  }

  export type ExtractedSkillUncheckedUpdateManyWithoutAnalysisNestedInput = {
    create?: XOR<ExtractedSkillCreateWithoutAnalysisInput, ExtractedSkillUncheckedCreateWithoutAnalysisInput> | ExtractedSkillCreateWithoutAnalysisInput[] | ExtractedSkillUncheckedCreateWithoutAnalysisInput[]
    connectOrCreate?: ExtractedSkillCreateOrConnectWithoutAnalysisInput | ExtractedSkillCreateOrConnectWithoutAnalysisInput[]
    upsert?: ExtractedSkillUpsertWithWhereUniqueWithoutAnalysisInput | ExtractedSkillUpsertWithWhereUniqueWithoutAnalysisInput[]
    createMany?: ExtractedSkillCreateManyAnalysisInputEnvelope
    set?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
    disconnect?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
    delete?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
    connect?: ExtractedSkillWhereUniqueInput | ExtractedSkillWhereUniqueInput[]
    update?: ExtractedSkillUpdateWithWhereUniqueWithoutAnalysisInput | ExtractedSkillUpdateWithWhereUniqueWithoutAnalysisInput[]
    updateMany?: ExtractedSkillUpdateManyWithWhereWithoutAnalysisInput | ExtractedSkillUpdateManyWithWhereWithoutAnalysisInput[]
    deleteMany?: ExtractedSkillScalarWhereInput | ExtractedSkillScalarWhereInput[]
  }

  export type ResumeAnalysisCreateNestedOneWithoutSkillsInput = {
    create?: XOR<ResumeAnalysisCreateWithoutSkillsInput, ResumeAnalysisUncheckedCreateWithoutSkillsInput>
    connectOrCreate?: ResumeAnalysisCreateOrConnectWithoutSkillsInput
    connect?: ResumeAnalysisWhereUniqueInput
  }

  export type EnumSkillCategoryFieldUpdateOperationsInput = {
    set?: $Enums.SkillCategory
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ResumeAnalysisUpdateOneRequiredWithoutSkillsNestedInput = {
    create?: XOR<ResumeAnalysisCreateWithoutSkillsInput, ResumeAnalysisUncheckedCreateWithoutSkillsInput>
    connectOrCreate?: ResumeAnalysisCreateOrConnectWithoutSkillsInput
    upsert?: ResumeAnalysisUpsertWithoutSkillsInput
    connect?: ResumeAnalysisWhereUniqueInput
    update?: XOR<XOR<ResumeAnalysisUpdateToOneWithWhereWithoutSkillsInput, ResumeAnalysisUpdateWithoutSkillsInput>, ResumeAnalysisUncheckedUpdateWithoutSkillsInput>
  }

  export type EnumEmbeddingSectionFieldUpdateOperationsInput = {
    set?: $Enums.EmbeddingSection
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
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

  export type NestedEnumAiJobStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AiJobStatus | EnumAiJobStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AiJobStatus[] | ListEnumAiJobStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AiJobStatus[] | ListEnumAiJobStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAiJobStatusFilter<$PrismaModel> | $Enums.AiJobStatus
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

  export type NestedEnumAiJobStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AiJobStatus | EnumAiJobStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AiJobStatus[] | ListEnumAiJobStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AiJobStatus[] | ListEnumAiJobStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAiJobStatusWithAggregatesFilter<$PrismaModel> | $Enums.AiJobStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAiJobStatusFilter<$PrismaModel>
    _max?: NestedEnumAiJobStatusFilter<$PrismaModel>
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
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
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

  export type NestedEnumSkillCategoryFilter<$PrismaModel = never> = {
    equals?: $Enums.SkillCategory | EnumSkillCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.SkillCategory[] | ListEnumSkillCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.SkillCategory[] | ListEnumSkillCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumSkillCategoryFilter<$PrismaModel> | $Enums.SkillCategory
  }

  export type NestedEnumSkillCategoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SkillCategory | EnumSkillCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.SkillCategory[] | ListEnumSkillCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.SkillCategory[] | ListEnumSkillCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumSkillCategoryWithAggregatesFilter<$PrismaModel> | $Enums.SkillCategory
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSkillCategoryFilter<$PrismaModel>
    _max?: NestedEnumSkillCategoryFilter<$PrismaModel>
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

  export type NestedEnumEmbeddingSectionFilter<$PrismaModel = never> = {
    equals?: $Enums.EmbeddingSection | EnumEmbeddingSectionFieldRefInput<$PrismaModel>
    in?: $Enums.EmbeddingSection[] | ListEnumEmbeddingSectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmbeddingSection[] | ListEnumEmbeddingSectionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmbeddingSectionFilter<$PrismaModel> | $Enums.EmbeddingSection
  }

  export type NestedEnumEmbeddingSectionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmbeddingSection | EnumEmbeddingSectionFieldRefInput<$PrismaModel>
    in?: $Enums.EmbeddingSection[] | ListEnumEmbeddingSectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmbeddingSection[] | ListEnumEmbeddingSectionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmbeddingSectionWithAggregatesFilter<$PrismaModel> | $Enums.EmbeddingSection
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmbeddingSectionFilter<$PrismaModel>
    _max?: NestedEnumEmbeddingSectionFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ExtractedSkillCreateWithoutAnalysisInput = {
    id?: string
    companyId: string
    skillName: string
    normalizedName: string
    category?: $Enums.SkillCategory
    proficiencyHint?: string | null
    yearsUsed?: number | null
    createdAt?: Date | string
  }

  export type ExtractedSkillUncheckedCreateWithoutAnalysisInput = {
    id?: string
    companyId: string
    skillName: string
    normalizedName: string
    category?: $Enums.SkillCategory
    proficiencyHint?: string | null
    yearsUsed?: number | null
    createdAt?: Date | string
  }

  export type ExtractedSkillCreateOrConnectWithoutAnalysisInput = {
    where: ExtractedSkillWhereUniqueInput
    create: XOR<ExtractedSkillCreateWithoutAnalysisInput, ExtractedSkillUncheckedCreateWithoutAnalysisInput>
  }

  export type ExtractedSkillCreateManyAnalysisInputEnvelope = {
    data: ExtractedSkillCreateManyAnalysisInput | ExtractedSkillCreateManyAnalysisInput[]
    skipDuplicates?: boolean
  }

  export type ExtractedSkillUpsertWithWhereUniqueWithoutAnalysisInput = {
    where: ExtractedSkillWhereUniqueInput
    update: XOR<ExtractedSkillUpdateWithoutAnalysisInput, ExtractedSkillUncheckedUpdateWithoutAnalysisInput>
    create: XOR<ExtractedSkillCreateWithoutAnalysisInput, ExtractedSkillUncheckedCreateWithoutAnalysisInput>
  }

  export type ExtractedSkillUpdateWithWhereUniqueWithoutAnalysisInput = {
    where: ExtractedSkillWhereUniqueInput
    data: XOR<ExtractedSkillUpdateWithoutAnalysisInput, ExtractedSkillUncheckedUpdateWithoutAnalysisInput>
  }

  export type ExtractedSkillUpdateManyWithWhereWithoutAnalysisInput = {
    where: ExtractedSkillScalarWhereInput
    data: XOR<ExtractedSkillUpdateManyMutationInput, ExtractedSkillUncheckedUpdateManyWithoutAnalysisInput>
  }

  export type ExtractedSkillScalarWhereInput = {
    AND?: ExtractedSkillScalarWhereInput | ExtractedSkillScalarWhereInput[]
    OR?: ExtractedSkillScalarWhereInput[]
    NOT?: ExtractedSkillScalarWhereInput | ExtractedSkillScalarWhereInput[]
    id?: UuidFilter<"ExtractedSkill"> | string
    companyId?: UuidFilter<"ExtractedSkill"> | string
    analysisId?: UuidFilter<"ExtractedSkill"> | string
    skillName?: StringFilter<"ExtractedSkill"> | string
    normalizedName?: StringFilter<"ExtractedSkill"> | string
    category?: EnumSkillCategoryFilter<"ExtractedSkill"> | $Enums.SkillCategory
    proficiencyHint?: StringNullableFilter<"ExtractedSkill"> | string | null
    yearsUsed?: FloatNullableFilter<"ExtractedSkill"> | number | null
    createdAt?: DateTimeFilter<"ExtractedSkill"> | Date | string
  }

  export type ResumeAnalysisCreateWithoutSkillsInput = {
    id?: string
    companyId: string
    resumeId: string
    candidateId: string
    rawTextHash: string
    rawText?: string | null
    extractionMethod?: string | null
    structuredProfile: JsonNullValueInput | InputJsonValue
    aiSummary: string
    modelUsed: string
    promptVersion?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResumeAnalysisUncheckedCreateWithoutSkillsInput = {
    id?: string
    companyId: string
    resumeId: string
    candidateId: string
    rawTextHash: string
    rawText?: string | null
    extractionMethod?: string | null
    structuredProfile: JsonNullValueInput | InputJsonValue
    aiSummary: string
    modelUsed: string
    promptVersion?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResumeAnalysisCreateOrConnectWithoutSkillsInput = {
    where: ResumeAnalysisWhereUniqueInput
    create: XOR<ResumeAnalysisCreateWithoutSkillsInput, ResumeAnalysisUncheckedCreateWithoutSkillsInput>
  }

  export type ResumeAnalysisUpsertWithoutSkillsInput = {
    update: XOR<ResumeAnalysisUpdateWithoutSkillsInput, ResumeAnalysisUncheckedUpdateWithoutSkillsInput>
    create: XOR<ResumeAnalysisCreateWithoutSkillsInput, ResumeAnalysisUncheckedCreateWithoutSkillsInput>
    where?: ResumeAnalysisWhereInput
  }

  export type ResumeAnalysisUpdateToOneWithWhereWithoutSkillsInput = {
    where?: ResumeAnalysisWhereInput
    data: XOR<ResumeAnalysisUpdateWithoutSkillsInput, ResumeAnalysisUncheckedUpdateWithoutSkillsInput>
  }

  export type ResumeAnalysisUpdateWithoutSkillsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    rawTextHash?: StringFieldUpdateOperationsInput | string
    rawText?: NullableStringFieldUpdateOperationsInput | string | null
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    structuredProfile?: JsonNullValueInput | InputJsonValue
    aiSummary?: StringFieldUpdateOperationsInput | string
    modelUsed?: StringFieldUpdateOperationsInput | string
    promptVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResumeAnalysisUncheckedUpdateWithoutSkillsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    resumeId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    rawTextHash?: StringFieldUpdateOperationsInput | string
    rawText?: NullableStringFieldUpdateOperationsInput | string | null
    extractionMethod?: NullableStringFieldUpdateOperationsInput | string | null
    structuredProfile?: JsonNullValueInput | InputJsonValue
    aiSummary?: StringFieldUpdateOperationsInput | string
    modelUsed?: StringFieldUpdateOperationsInput | string
    promptVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedSkillCreateManyAnalysisInput = {
    id?: string
    companyId: string
    skillName: string
    normalizedName: string
    category?: $Enums.SkillCategory
    proficiencyHint?: string | null
    yearsUsed?: number | null
    createdAt?: Date | string
  }

  export type ExtractedSkillUpdateWithoutAnalysisInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    skillName?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    category?: EnumSkillCategoryFieldUpdateOperationsInput | $Enums.SkillCategory
    proficiencyHint?: NullableStringFieldUpdateOperationsInput | string | null
    yearsUsed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedSkillUncheckedUpdateWithoutAnalysisInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    skillName?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    category?: EnumSkillCategoryFieldUpdateOperationsInput | $Enums.SkillCategory
    proficiencyHint?: NullableStringFieldUpdateOperationsInput | string | null
    yearsUsed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExtractedSkillUncheckedUpdateManyWithoutAnalysisInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    skillName?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    category?: EnumSkillCategoryFieldUpdateOperationsInput | $Enums.SkillCategory
    proficiencyHint?: NullableStringFieldUpdateOperationsInput | string | null
    yearsUsed?: NullableFloatFieldUpdateOperationsInput | number | null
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