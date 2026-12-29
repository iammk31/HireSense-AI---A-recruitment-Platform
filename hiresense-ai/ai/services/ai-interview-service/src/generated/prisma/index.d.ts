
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
 * Model Interview
 * 
 */
export type Interview = $Result.DefaultSelection<Prisma.$InterviewPayload>
/**
 * Model InterviewQuestion
 * 
 */
export type InterviewQuestion = $Result.DefaultSelection<Prisma.$InterviewQuestionPayload>
/**
 * Model InterviewAnswer
 * 
 */
export type InterviewAnswer = $Result.DefaultSelection<Prisma.$InterviewAnswerPayload>
/**
 * Model InterviewEvaluation
 * 
 */
export type InterviewEvaluation = $Result.DefaultSelection<Prisma.$InterviewEvaluationPayload>
/**
 * Model InterviewReport
 * 
 */
export type InterviewReport = $Result.DefaultSelection<Prisma.$InterviewReportPayload>
/**
 * Model Assessment
 * 
 */
export type Assessment = $Result.DefaultSelection<Prisma.$AssessmentPayload>
/**
 * Model AssessmentQuestion
 * 
 */
export type AssessmentQuestion = $Result.DefaultSelection<Prisma.$AssessmentQuestionPayload>
/**
 * Model AssessmentSubmission
 * 
 */
export type AssessmentSubmission = $Result.DefaultSelection<Prisma.$AssessmentSubmissionPayload>
/**
 * Model VideoInterviewRoom
 * 
 */
export type VideoInterviewRoom = $Result.DefaultSelection<Prisma.$VideoInterviewRoomPayload>
/**
 * Model VideoInterviewRecording
 * 
 */
export type VideoInterviewRecording = $Result.DefaultSelection<Prisma.$VideoInterviewRecordingPayload>
/**
 * Model VideoInterviewInviteLog
 * 
 */
export type VideoInterviewInviteLog = $Result.DefaultSelection<Prisma.$VideoInterviewInviteLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const InterviewType: {
  TECHNICAL: 'TECHNICAL',
  BEHAVIORAL: 'BEHAVIORAL',
  HR: 'HR',
  MIXED: 'MIXED'
};

export type InterviewType = (typeof InterviewType)[keyof typeof InterviewType]


export const InterviewStatus: {
  SCHEDULED: 'SCHEDULED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  EVALUATED: 'EVALUATED',
  ABANDONED: 'ABANDONED'
};

export type InterviewStatus = (typeof InterviewStatus)[keyof typeof InterviewStatus]


export const QuestionCategory: {
  TECHNICAL: 'TECHNICAL',
  SCENARIO: 'SCENARIO',
  BEHAVIORAL: 'BEHAVIORAL',
  HR: 'HR'
};

export type QuestionCategory = (typeof QuestionCategory)[keyof typeof QuestionCategory]


export const DifficultyLevel: {
  EASY: 'EASY',
  MEDIUM: 'MEDIUM',
  HARD: 'HARD'
};

export type DifficultyLevel = (typeof DifficultyLevel)[keyof typeof DifficultyLevel]


export const AssessmentStatus: {
  DRAFT: 'DRAFT',
  ASSIGNED: 'ASSIGNED',
  IN_PROGRESS: 'IN_PROGRESS',
  SUBMITTED: 'SUBMITTED',
  EVALUATED: 'EVALUATED'
};

export type AssessmentStatus = (typeof AssessmentStatus)[keyof typeof AssessmentStatus]


export const AssessmentQuestionType: {
  MCQ: 'MCQ',
  CODING: 'CODING'
};

export type AssessmentQuestionType = (typeof AssessmentQuestionType)[keyof typeof AssessmentQuestionType]


export const VideoRoomStatus: {
  SCHEDULED: 'SCHEDULED',
  LIVE: 'LIVE',
  ENDED: 'ENDED'
};

export type VideoRoomStatus = (typeof VideoRoomStatus)[keyof typeof VideoRoomStatus]

}

export type InterviewType = $Enums.InterviewType

export const InterviewType: typeof $Enums.InterviewType

export type InterviewStatus = $Enums.InterviewStatus

export const InterviewStatus: typeof $Enums.InterviewStatus

export type QuestionCategory = $Enums.QuestionCategory

export const QuestionCategory: typeof $Enums.QuestionCategory

export type DifficultyLevel = $Enums.DifficultyLevel

export const DifficultyLevel: typeof $Enums.DifficultyLevel

export type AssessmentStatus = $Enums.AssessmentStatus

export const AssessmentStatus: typeof $Enums.AssessmentStatus

export type AssessmentQuestionType = $Enums.AssessmentQuestionType

export const AssessmentQuestionType: typeof $Enums.AssessmentQuestionType

export type VideoRoomStatus = $Enums.VideoRoomStatus

export const VideoRoomStatus: typeof $Enums.VideoRoomStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Interviews
 * const interviews = await prisma.interview.findMany()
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
   * // Fetch zero or more Interviews
   * const interviews = await prisma.interview.findMany()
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
   * `prisma.interview`: Exposes CRUD operations for the **Interview** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Interviews
    * const interviews = await prisma.interview.findMany()
    * ```
    */
  get interview(): Prisma.InterviewDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.interviewQuestion`: Exposes CRUD operations for the **InterviewQuestion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InterviewQuestions
    * const interviewQuestions = await prisma.interviewQuestion.findMany()
    * ```
    */
  get interviewQuestion(): Prisma.InterviewQuestionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.interviewAnswer`: Exposes CRUD operations for the **InterviewAnswer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InterviewAnswers
    * const interviewAnswers = await prisma.interviewAnswer.findMany()
    * ```
    */
  get interviewAnswer(): Prisma.InterviewAnswerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.interviewEvaluation`: Exposes CRUD operations for the **InterviewEvaluation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InterviewEvaluations
    * const interviewEvaluations = await prisma.interviewEvaluation.findMany()
    * ```
    */
  get interviewEvaluation(): Prisma.InterviewEvaluationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.interviewReport`: Exposes CRUD operations for the **InterviewReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InterviewReports
    * const interviewReports = await prisma.interviewReport.findMany()
    * ```
    */
  get interviewReport(): Prisma.InterviewReportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.assessment`: Exposes CRUD operations for the **Assessment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Assessments
    * const assessments = await prisma.assessment.findMany()
    * ```
    */
  get assessment(): Prisma.AssessmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.assessmentQuestion`: Exposes CRUD operations for the **AssessmentQuestion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AssessmentQuestions
    * const assessmentQuestions = await prisma.assessmentQuestion.findMany()
    * ```
    */
  get assessmentQuestion(): Prisma.AssessmentQuestionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.assessmentSubmission`: Exposes CRUD operations for the **AssessmentSubmission** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AssessmentSubmissions
    * const assessmentSubmissions = await prisma.assessmentSubmission.findMany()
    * ```
    */
  get assessmentSubmission(): Prisma.AssessmentSubmissionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.videoInterviewRoom`: Exposes CRUD operations for the **VideoInterviewRoom** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VideoInterviewRooms
    * const videoInterviewRooms = await prisma.videoInterviewRoom.findMany()
    * ```
    */
  get videoInterviewRoom(): Prisma.VideoInterviewRoomDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.videoInterviewRecording`: Exposes CRUD operations for the **VideoInterviewRecording** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VideoInterviewRecordings
    * const videoInterviewRecordings = await prisma.videoInterviewRecording.findMany()
    * ```
    */
  get videoInterviewRecording(): Prisma.VideoInterviewRecordingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.videoInterviewInviteLog`: Exposes CRUD operations for the **VideoInterviewInviteLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VideoInterviewInviteLogs
    * const videoInterviewInviteLogs = await prisma.videoInterviewInviteLog.findMany()
    * ```
    */
  get videoInterviewInviteLog(): Prisma.VideoInterviewInviteLogDelegate<ExtArgs, ClientOptions>;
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
    Interview: 'Interview',
    InterviewQuestion: 'InterviewQuestion',
    InterviewAnswer: 'InterviewAnswer',
    InterviewEvaluation: 'InterviewEvaluation',
    InterviewReport: 'InterviewReport',
    Assessment: 'Assessment',
    AssessmentQuestion: 'AssessmentQuestion',
    AssessmentSubmission: 'AssessmentSubmission',
    VideoInterviewRoom: 'VideoInterviewRoom',
    VideoInterviewRecording: 'VideoInterviewRecording',
    VideoInterviewInviteLog: 'VideoInterviewInviteLog'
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
      modelProps: "interview" | "interviewQuestion" | "interviewAnswer" | "interviewEvaluation" | "interviewReport" | "assessment" | "assessmentQuestion" | "assessmentSubmission" | "videoInterviewRoom" | "videoInterviewRecording" | "videoInterviewInviteLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Interview: {
        payload: Prisma.$InterviewPayload<ExtArgs>
        fields: Prisma.InterviewFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InterviewFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InterviewFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>
          }
          findFirst: {
            args: Prisma.InterviewFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InterviewFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>
          }
          findMany: {
            args: Prisma.InterviewFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>[]
          }
          create: {
            args: Prisma.InterviewCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>
          }
          createMany: {
            args: Prisma.InterviewCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InterviewCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>[]
          }
          delete: {
            args: Prisma.InterviewDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>
          }
          update: {
            args: Prisma.InterviewUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>
          }
          deleteMany: {
            args: Prisma.InterviewDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InterviewUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InterviewUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>[]
          }
          upsert: {
            args: Prisma.InterviewUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewPayload>
          }
          aggregate: {
            args: Prisma.InterviewAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInterview>
          }
          groupBy: {
            args: Prisma.InterviewGroupByArgs<ExtArgs>
            result: $Utils.Optional<InterviewGroupByOutputType>[]
          }
          count: {
            args: Prisma.InterviewCountArgs<ExtArgs>
            result: $Utils.Optional<InterviewCountAggregateOutputType> | number
          }
        }
      }
      InterviewQuestion: {
        payload: Prisma.$InterviewQuestionPayload<ExtArgs>
        fields: Prisma.InterviewQuestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InterviewQuestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InterviewQuestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          findFirst: {
            args: Prisma.InterviewQuestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InterviewQuestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          findMany: {
            args: Prisma.InterviewQuestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>[]
          }
          create: {
            args: Prisma.InterviewQuestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          createMany: {
            args: Prisma.InterviewQuestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InterviewQuestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>[]
          }
          delete: {
            args: Prisma.InterviewQuestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          update: {
            args: Prisma.InterviewQuestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          deleteMany: {
            args: Prisma.InterviewQuestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InterviewQuestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InterviewQuestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>[]
          }
          upsert: {
            args: Prisma.InterviewQuestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewQuestionPayload>
          }
          aggregate: {
            args: Prisma.InterviewQuestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInterviewQuestion>
          }
          groupBy: {
            args: Prisma.InterviewQuestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<InterviewQuestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.InterviewQuestionCountArgs<ExtArgs>
            result: $Utils.Optional<InterviewQuestionCountAggregateOutputType> | number
          }
        }
      }
      InterviewAnswer: {
        payload: Prisma.$InterviewAnswerPayload<ExtArgs>
        fields: Prisma.InterviewAnswerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InterviewAnswerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InterviewAnswerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>
          }
          findFirst: {
            args: Prisma.InterviewAnswerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InterviewAnswerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>
          }
          findMany: {
            args: Prisma.InterviewAnswerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>[]
          }
          create: {
            args: Prisma.InterviewAnswerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>
          }
          createMany: {
            args: Prisma.InterviewAnswerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InterviewAnswerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>[]
          }
          delete: {
            args: Prisma.InterviewAnswerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>
          }
          update: {
            args: Prisma.InterviewAnswerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>
          }
          deleteMany: {
            args: Prisma.InterviewAnswerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InterviewAnswerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InterviewAnswerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>[]
          }
          upsert: {
            args: Prisma.InterviewAnswerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewAnswerPayload>
          }
          aggregate: {
            args: Prisma.InterviewAnswerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInterviewAnswer>
          }
          groupBy: {
            args: Prisma.InterviewAnswerGroupByArgs<ExtArgs>
            result: $Utils.Optional<InterviewAnswerGroupByOutputType>[]
          }
          count: {
            args: Prisma.InterviewAnswerCountArgs<ExtArgs>
            result: $Utils.Optional<InterviewAnswerCountAggregateOutputType> | number
          }
        }
      }
      InterviewEvaluation: {
        payload: Prisma.$InterviewEvaluationPayload<ExtArgs>
        fields: Prisma.InterviewEvaluationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InterviewEvaluationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InterviewEvaluationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>
          }
          findFirst: {
            args: Prisma.InterviewEvaluationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InterviewEvaluationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>
          }
          findMany: {
            args: Prisma.InterviewEvaluationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>[]
          }
          create: {
            args: Prisma.InterviewEvaluationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>
          }
          createMany: {
            args: Prisma.InterviewEvaluationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InterviewEvaluationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>[]
          }
          delete: {
            args: Prisma.InterviewEvaluationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>
          }
          update: {
            args: Prisma.InterviewEvaluationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>
          }
          deleteMany: {
            args: Prisma.InterviewEvaluationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InterviewEvaluationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InterviewEvaluationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>[]
          }
          upsert: {
            args: Prisma.InterviewEvaluationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewEvaluationPayload>
          }
          aggregate: {
            args: Prisma.InterviewEvaluationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInterviewEvaluation>
          }
          groupBy: {
            args: Prisma.InterviewEvaluationGroupByArgs<ExtArgs>
            result: $Utils.Optional<InterviewEvaluationGroupByOutputType>[]
          }
          count: {
            args: Prisma.InterviewEvaluationCountArgs<ExtArgs>
            result: $Utils.Optional<InterviewEvaluationCountAggregateOutputType> | number
          }
        }
      }
      InterviewReport: {
        payload: Prisma.$InterviewReportPayload<ExtArgs>
        fields: Prisma.InterviewReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InterviewReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InterviewReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>
          }
          findFirst: {
            args: Prisma.InterviewReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InterviewReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>
          }
          findMany: {
            args: Prisma.InterviewReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>[]
          }
          create: {
            args: Prisma.InterviewReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>
          }
          createMany: {
            args: Prisma.InterviewReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InterviewReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>[]
          }
          delete: {
            args: Prisma.InterviewReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>
          }
          update: {
            args: Prisma.InterviewReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>
          }
          deleteMany: {
            args: Prisma.InterviewReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InterviewReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InterviewReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>[]
          }
          upsert: {
            args: Prisma.InterviewReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewReportPayload>
          }
          aggregate: {
            args: Prisma.InterviewReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInterviewReport>
          }
          groupBy: {
            args: Prisma.InterviewReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<InterviewReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.InterviewReportCountArgs<ExtArgs>
            result: $Utils.Optional<InterviewReportCountAggregateOutputType> | number
          }
        }
      }
      Assessment: {
        payload: Prisma.$AssessmentPayload<ExtArgs>
        fields: Prisma.AssessmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AssessmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AssessmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          findFirst: {
            args: Prisma.AssessmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AssessmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          findMany: {
            args: Prisma.AssessmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>[]
          }
          create: {
            args: Prisma.AssessmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          createMany: {
            args: Prisma.AssessmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AssessmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>[]
          }
          delete: {
            args: Prisma.AssessmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          update: {
            args: Prisma.AssessmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          deleteMany: {
            args: Prisma.AssessmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AssessmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AssessmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>[]
          }
          upsert: {
            args: Prisma.AssessmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentPayload>
          }
          aggregate: {
            args: Prisma.AssessmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAssessment>
          }
          groupBy: {
            args: Prisma.AssessmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<AssessmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.AssessmentCountArgs<ExtArgs>
            result: $Utils.Optional<AssessmentCountAggregateOutputType> | number
          }
        }
      }
      AssessmentQuestion: {
        payload: Prisma.$AssessmentQuestionPayload<ExtArgs>
        fields: Prisma.AssessmentQuestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AssessmentQuestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AssessmentQuestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>
          }
          findFirst: {
            args: Prisma.AssessmentQuestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AssessmentQuestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>
          }
          findMany: {
            args: Prisma.AssessmentQuestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>[]
          }
          create: {
            args: Prisma.AssessmentQuestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>
          }
          createMany: {
            args: Prisma.AssessmentQuestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AssessmentQuestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>[]
          }
          delete: {
            args: Prisma.AssessmentQuestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>
          }
          update: {
            args: Prisma.AssessmentQuestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>
          }
          deleteMany: {
            args: Prisma.AssessmentQuestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AssessmentQuestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AssessmentQuestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>[]
          }
          upsert: {
            args: Prisma.AssessmentQuestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentQuestionPayload>
          }
          aggregate: {
            args: Prisma.AssessmentQuestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAssessmentQuestion>
          }
          groupBy: {
            args: Prisma.AssessmentQuestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<AssessmentQuestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.AssessmentQuestionCountArgs<ExtArgs>
            result: $Utils.Optional<AssessmentQuestionCountAggregateOutputType> | number
          }
        }
      }
      AssessmentSubmission: {
        payload: Prisma.$AssessmentSubmissionPayload<ExtArgs>
        fields: Prisma.AssessmentSubmissionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AssessmentSubmissionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AssessmentSubmissionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>
          }
          findFirst: {
            args: Prisma.AssessmentSubmissionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AssessmentSubmissionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>
          }
          findMany: {
            args: Prisma.AssessmentSubmissionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>[]
          }
          create: {
            args: Prisma.AssessmentSubmissionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>
          }
          createMany: {
            args: Prisma.AssessmentSubmissionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AssessmentSubmissionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>[]
          }
          delete: {
            args: Prisma.AssessmentSubmissionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>
          }
          update: {
            args: Prisma.AssessmentSubmissionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>
          }
          deleteMany: {
            args: Prisma.AssessmentSubmissionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AssessmentSubmissionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AssessmentSubmissionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>[]
          }
          upsert: {
            args: Prisma.AssessmentSubmissionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssessmentSubmissionPayload>
          }
          aggregate: {
            args: Prisma.AssessmentSubmissionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAssessmentSubmission>
          }
          groupBy: {
            args: Prisma.AssessmentSubmissionGroupByArgs<ExtArgs>
            result: $Utils.Optional<AssessmentSubmissionGroupByOutputType>[]
          }
          count: {
            args: Prisma.AssessmentSubmissionCountArgs<ExtArgs>
            result: $Utils.Optional<AssessmentSubmissionCountAggregateOutputType> | number
          }
        }
      }
      VideoInterviewRoom: {
        payload: Prisma.$VideoInterviewRoomPayload<ExtArgs>
        fields: Prisma.VideoInterviewRoomFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VideoInterviewRoomFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VideoInterviewRoomFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>
          }
          findFirst: {
            args: Prisma.VideoInterviewRoomFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VideoInterviewRoomFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>
          }
          findMany: {
            args: Prisma.VideoInterviewRoomFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>[]
          }
          create: {
            args: Prisma.VideoInterviewRoomCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>
          }
          createMany: {
            args: Prisma.VideoInterviewRoomCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VideoInterviewRoomCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>[]
          }
          delete: {
            args: Prisma.VideoInterviewRoomDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>
          }
          update: {
            args: Prisma.VideoInterviewRoomUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>
          }
          deleteMany: {
            args: Prisma.VideoInterviewRoomDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VideoInterviewRoomUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VideoInterviewRoomUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>[]
          }
          upsert: {
            args: Prisma.VideoInterviewRoomUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRoomPayload>
          }
          aggregate: {
            args: Prisma.VideoInterviewRoomAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVideoInterviewRoom>
          }
          groupBy: {
            args: Prisma.VideoInterviewRoomGroupByArgs<ExtArgs>
            result: $Utils.Optional<VideoInterviewRoomGroupByOutputType>[]
          }
          count: {
            args: Prisma.VideoInterviewRoomCountArgs<ExtArgs>
            result: $Utils.Optional<VideoInterviewRoomCountAggregateOutputType> | number
          }
        }
      }
      VideoInterviewRecording: {
        payload: Prisma.$VideoInterviewRecordingPayload<ExtArgs>
        fields: Prisma.VideoInterviewRecordingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VideoInterviewRecordingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VideoInterviewRecordingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>
          }
          findFirst: {
            args: Prisma.VideoInterviewRecordingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VideoInterviewRecordingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>
          }
          findMany: {
            args: Prisma.VideoInterviewRecordingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>[]
          }
          create: {
            args: Prisma.VideoInterviewRecordingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>
          }
          createMany: {
            args: Prisma.VideoInterviewRecordingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VideoInterviewRecordingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>[]
          }
          delete: {
            args: Prisma.VideoInterviewRecordingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>
          }
          update: {
            args: Prisma.VideoInterviewRecordingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>
          }
          deleteMany: {
            args: Prisma.VideoInterviewRecordingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VideoInterviewRecordingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VideoInterviewRecordingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>[]
          }
          upsert: {
            args: Prisma.VideoInterviewRecordingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewRecordingPayload>
          }
          aggregate: {
            args: Prisma.VideoInterviewRecordingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVideoInterviewRecording>
          }
          groupBy: {
            args: Prisma.VideoInterviewRecordingGroupByArgs<ExtArgs>
            result: $Utils.Optional<VideoInterviewRecordingGroupByOutputType>[]
          }
          count: {
            args: Prisma.VideoInterviewRecordingCountArgs<ExtArgs>
            result: $Utils.Optional<VideoInterviewRecordingCountAggregateOutputType> | number
          }
        }
      }
      VideoInterviewInviteLog: {
        payload: Prisma.$VideoInterviewInviteLogPayload<ExtArgs>
        fields: Prisma.VideoInterviewInviteLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VideoInterviewInviteLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VideoInterviewInviteLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>
          }
          findFirst: {
            args: Prisma.VideoInterviewInviteLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VideoInterviewInviteLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>
          }
          findMany: {
            args: Prisma.VideoInterviewInviteLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>[]
          }
          create: {
            args: Prisma.VideoInterviewInviteLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>
          }
          createMany: {
            args: Prisma.VideoInterviewInviteLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VideoInterviewInviteLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>[]
          }
          delete: {
            args: Prisma.VideoInterviewInviteLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>
          }
          update: {
            args: Prisma.VideoInterviewInviteLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>
          }
          deleteMany: {
            args: Prisma.VideoInterviewInviteLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VideoInterviewInviteLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VideoInterviewInviteLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>[]
          }
          upsert: {
            args: Prisma.VideoInterviewInviteLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VideoInterviewInviteLogPayload>
          }
          aggregate: {
            args: Prisma.VideoInterviewInviteLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVideoInterviewInviteLog>
          }
          groupBy: {
            args: Prisma.VideoInterviewInviteLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<VideoInterviewInviteLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.VideoInterviewInviteLogCountArgs<ExtArgs>
            result: $Utils.Optional<VideoInterviewInviteLogCountAggregateOutputType> | number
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
    interview?: InterviewOmit
    interviewQuestion?: InterviewQuestionOmit
    interviewAnswer?: InterviewAnswerOmit
    interviewEvaluation?: InterviewEvaluationOmit
    interviewReport?: InterviewReportOmit
    assessment?: AssessmentOmit
    assessmentQuestion?: AssessmentQuestionOmit
    assessmentSubmission?: AssessmentSubmissionOmit
    videoInterviewRoom?: VideoInterviewRoomOmit
    videoInterviewRecording?: VideoInterviewRecordingOmit
    videoInterviewInviteLog?: VideoInterviewInviteLogOmit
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
   * Count Type InterviewCountOutputType
   */

  export type InterviewCountOutputType = {
    questions: number
    answers: number
    evaluations: number
  }

  export type InterviewCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    questions?: boolean | InterviewCountOutputTypeCountQuestionsArgs
    answers?: boolean | InterviewCountOutputTypeCountAnswersArgs
    evaluations?: boolean | InterviewCountOutputTypeCountEvaluationsArgs
  }

  // Custom InputTypes
  /**
   * InterviewCountOutputType without action
   */
  export type InterviewCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewCountOutputType
     */
    select?: InterviewCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InterviewCountOutputType without action
   */
  export type InterviewCountOutputTypeCountQuestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewQuestionWhereInput
  }

  /**
   * InterviewCountOutputType without action
   */
  export type InterviewCountOutputTypeCountAnswersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewAnswerWhereInput
  }

  /**
   * InterviewCountOutputType without action
   */
  export type InterviewCountOutputTypeCountEvaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewEvaluationWhereInput
  }


  /**
   * Count Type AssessmentCountOutputType
   */

  export type AssessmentCountOutputType = {
    questions: number
    submissions: number
  }

  export type AssessmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    questions?: boolean | AssessmentCountOutputTypeCountQuestionsArgs
    submissions?: boolean | AssessmentCountOutputTypeCountSubmissionsArgs
  }

  // Custom InputTypes
  /**
   * AssessmentCountOutputType without action
   */
  export type AssessmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentCountOutputType
     */
    select?: AssessmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AssessmentCountOutputType without action
   */
  export type AssessmentCountOutputTypeCountQuestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssessmentQuestionWhereInput
  }

  /**
   * AssessmentCountOutputType without action
   */
  export type AssessmentCountOutputTypeCountSubmissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssessmentSubmissionWhereInput
  }


  /**
   * Count Type VideoInterviewRoomCountOutputType
   */

  export type VideoInterviewRoomCountOutputType = {
    recordings: number
    invites: number
  }

  export type VideoInterviewRoomCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recordings?: boolean | VideoInterviewRoomCountOutputTypeCountRecordingsArgs
    invites?: boolean | VideoInterviewRoomCountOutputTypeCountInvitesArgs
  }

  // Custom InputTypes
  /**
   * VideoInterviewRoomCountOutputType without action
   */
  export type VideoInterviewRoomCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoomCountOutputType
     */
    select?: VideoInterviewRoomCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VideoInterviewRoomCountOutputType without action
   */
  export type VideoInterviewRoomCountOutputTypeCountRecordingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VideoInterviewRecordingWhereInput
  }

  /**
   * VideoInterviewRoomCountOutputType without action
   */
  export type VideoInterviewRoomCountOutputTypeCountInvitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VideoInterviewInviteLogWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Interview
   */

  export type AggregateInterview = {
    _count: InterviewCountAggregateOutputType | null
    _avg: InterviewAvgAggregateOutputType | null
    _sum: InterviewSumAggregateOutputType | null
    _min: InterviewMinAggregateOutputType | null
    _max: InterviewMaxAggregateOutputType | null
  }

  export type InterviewAvgAggregateOutputType = {
    tabSwitchCount: number | null
    maxTabSwitches: number | null
    recordingSizeBytes: number | null
    recordingDurationSeconds: number | null
  }

  export type InterviewSumAggregateOutputType = {
    tabSwitchCount: number | null
    maxTabSwitches: number | null
    recordingSizeBytes: number | null
    recordingDurationSeconds: number | null
  }

  export type InterviewMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    candidateId: string | null
    candidateUserId: string | null
    candidateEmail: string | null
    applicationId: string | null
    interviewerUserId: string | null
    title: string | null
    mode: string | null
    interviewType: $Enums.InterviewType | null
    status: $Enums.InterviewStatus | null
    tabSwitchCount: number | null
    maxTabSwitches: number | null
    abandonedReason: string | null
    abandonedAt: Date | null
    recordingUrl: string | null
    recordingPublicId: string | null
    recordingProvider: string | null
    recordingMimeType: string | null
    recordingSizeBytes: number | null
    recordingDurationSeconds: number | null
    scheduledAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InterviewMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    candidateId: string | null
    candidateUserId: string | null
    candidateEmail: string | null
    applicationId: string | null
    interviewerUserId: string | null
    title: string | null
    mode: string | null
    interviewType: $Enums.InterviewType | null
    status: $Enums.InterviewStatus | null
    tabSwitchCount: number | null
    maxTabSwitches: number | null
    abandonedReason: string | null
    abandonedAt: Date | null
    recordingUrl: string | null
    recordingPublicId: string | null
    recordingProvider: string | null
    recordingMimeType: string | null
    recordingSizeBytes: number | null
    recordingDurationSeconds: number | null
    scheduledAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InterviewCountAggregateOutputType = {
    id: number
    companyId: number
    jobId: number
    candidateId: number
    candidateUserId: number
    candidateEmail: number
    applicationId: number
    interviewerUserId: number
    title: number
    mode: number
    interviewType: number
    status: number
    conversationTranscript: number
    tabSwitchCount: number
    maxTabSwitches: number
    abandonedReason: number
    abandonedAt: number
    proctoringEvents: number
    proctoringSummary: number
    recordingUrl: number
    recordingPublicId: number
    recordingProvider: number
    recordingMimeType: number
    recordingSizeBytes: number
    recordingDurationSeconds: number
    scheduledAt: number
    completedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InterviewAvgAggregateInputType = {
    tabSwitchCount?: true
    maxTabSwitches?: true
    recordingSizeBytes?: true
    recordingDurationSeconds?: true
  }

  export type InterviewSumAggregateInputType = {
    tabSwitchCount?: true
    maxTabSwitches?: true
    recordingSizeBytes?: true
    recordingDurationSeconds?: true
  }

  export type InterviewMinAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    candidateUserId?: true
    candidateEmail?: true
    applicationId?: true
    interviewerUserId?: true
    title?: true
    mode?: true
    interviewType?: true
    status?: true
    tabSwitchCount?: true
    maxTabSwitches?: true
    abandonedReason?: true
    abandonedAt?: true
    recordingUrl?: true
    recordingPublicId?: true
    recordingProvider?: true
    recordingMimeType?: true
    recordingSizeBytes?: true
    recordingDurationSeconds?: true
    scheduledAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InterviewMaxAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    candidateUserId?: true
    candidateEmail?: true
    applicationId?: true
    interviewerUserId?: true
    title?: true
    mode?: true
    interviewType?: true
    status?: true
    tabSwitchCount?: true
    maxTabSwitches?: true
    abandonedReason?: true
    abandonedAt?: true
    recordingUrl?: true
    recordingPublicId?: true
    recordingProvider?: true
    recordingMimeType?: true
    recordingSizeBytes?: true
    recordingDurationSeconds?: true
    scheduledAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InterviewCountAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    candidateUserId?: true
    candidateEmail?: true
    applicationId?: true
    interviewerUserId?: true
    title?: true
    mode?: true
    interviewType?: true
    status?: true
    conversationTranscript?: true
    tabSwitchCount?: true
    maxTabSwitches?: true
    abandonedReason?: true
    abandonedAt?: true
    proctoringEvents?: true
    proctoringSummary?: true
    recordingUrl?: true
    recordingPublicId?: true
    recordingProvider?: true
    recordingMimeType?: true
    recordingSizeBytes?: true
    recordingDurationSeconds?: true
    scheduledAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InterviewAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Interview to aggregate.
     */
    where?: InterviewWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Interviews to fetch.
     */
    orderBy?: InterviewOrderByWithRelationInput | InterviewOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InterviewWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Interviews from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Interviews.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Interviews
    **/
    _count?: true | InterviewCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InterviewAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InterviewSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InterviewMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InterviewMaxAggregateInputType
  }

  export type GetInterviewAggregateType<T extends InterviewAggregateArgs> = {
        [P in keyof T & keyof AggregateInterview]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInterview[P]>
      : GetScalarType<T[P], AggregateInterview[P]>
  }




  export type InterviewGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewWhereInput
    orderBy?: InterviewOrderByWithAggregationInput | InterviewOrderByWithAggregationInput[]
    by: InterviewScalarFieldEnum[] | InterviewScalarFieldEnum
    having?: InterviewScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InterviewCountAggregateInputType | true
    _avg?: InterviewAvgAggregateInputType
    _sum?: InterviewSumAggregateInputType
    _min?: InterviewMinAggregateInputType
    _max?: InterviewMaxAggregateInputType
  }

  export type InterviewGroupByOutputType = {
    id: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId: string | null
    candidateEmail: string | null
    applicationId: string | null
    interviewerUserId: string
    title: string
    mode: string
    interviewType: $Enums.InterviewType
    status: $Enums.InterviewStatus
    conversationTranscript: JsonValue | null
    tabSwitchCount: number
    maxTabSwitches: number
    abandonedReason: string | null
    abandonedAt: Date | null
    proctoringEvents: JsonValue | null
    proctoringSummary: JsonValue | null
    recordingUrl: string | null
    recordingPublicId: string | null
    recordingProvider: string | null
    recordingMimeType: string | null
    recordingSizeBytes: number | null
    recordingDurationSeconds: number | null
    scheduledAt: Date | null
    completedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: InterviewCountAggregateOutputType | null
    _avg: InterviewAvgAggregateOutputType | null
    _sum: InterviewSumAggregateOutputType | null
    _min: InterviewMinAggregateOutputType | null
    _max: InterviewMaxAggregateOutputType | null
  }

  type GetInterviewGroupByPayload<T extends InterviewGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InterviewGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InterviewGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InterviewGroupByOutputType[P]>
            : GetScalarType<T[P], InterviewGroupByOutputType[P]>
        }
      >
    >


  export type InterviewSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    candidateUserId?: boolean
    candidateEmail?: boolean
    applicationId?: boolean
    interviewerUserId?: boolean
    title?: boolean
    mode?: boolean
    interviewType?: boolean
    status?: boolean
    conversationTranscript?: boolean
    tabSwitchCount?: boolean
    maxTabSwitches?: boolean
    abandonedReason?: boolean
    abandonedAt?: boolean
    proctoringEvents?: boolean
    proctoringSummary?: boolean
    recordingUrl?: boolean
    recordingPublicId?: boolean
    recordingProvider?: boolean
    recordingMimeType?: boolean
    recordingSizeBytes?: boolean
    recordingDurationSeconds?: boolean
    scheduledAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    questions?: boolean | Interview$questionsArgs<ExtArgs>
    answers?: boolean | Interview$answersArgs<ExtArgs>
    evaluations?: boolean | Interview$evaluationsArgs<ExtArgs>
    report?: boolean | Interview$reportArgs<ExtArgs>
    _count?: boolean | InterviewCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interview"]>

  export type InterviewSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    candidateUserId?: boolean
    candidateEmail?: boolean
    applicationId?: boolean
    interviewerUserId?: boolean
    title?: boolean
    mode?: boolean
    interviewType?: boolean
    status?: boolean
    conversationTranscript?: boolean
    tabSwitchCount?: boolean
    maxTabSwitches?: boolean
    abandonedReason?: boolean
    abandonedAt?: boolean
    proctoringEvents?: boolean
    proctoringSummary?: boolean
    recordingUrl?: boolean
    recordingPublicId?: boolean
    recordingProvider?: boolean
    recordingMimeType?: boolean
    recordingSizeBytes?: boolean
    recordingDurationSeconds?: boolean
    scheduledAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["interview"]>

  export type InterviewSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    candidateUserId?: boolean
    candidateEmail?: boolean
    applicationId?: boolean
    interviewerUserId?: boolean
    title?: boolean
    mode?: boolean
    interviewType?: boolean
    status?: boolean
    conversationTranscript?: boolean
    tabSwitchCount?: boolean
    maxTabSwitches?: boolean
    abandonedReason?: boolean
    abandonedAt?: boolean
    proctoringEvents?: boolean
    proctoringSummary?: boolean
    recordingUrl?: boolean
    recordingPublicId?: boolean
    recordingProvider?: boolean
    recordingMimeType?: boolean
    recordingSizeBytes?: boolean
    recordingDurationSeconds?: boolean
    scheduledAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["interview"]>

  export type InterviewSelectScalar = {
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    candidateUserId?: boolean
    candidateEmail?: boolean
    applicationId?: boolean
    interviewerUserId?: boolean
    title?: boolean
    mode?: boolean
    interviewType?: boolean
    status?: boolean
    conversationTranscript?: boolean
    tabSwitchCount?: boolean
    maxTabSwitches?: boolean
    abandonedReason?: boolean
    abandonedAt?: boolean
    proctoringEvents?: boolean
    proctoringSummary?: boolean
    recordingUrl?: boolean
    recordingPublicId?: boolean
    recordingProvider?: boolean
    recordingMimeType?: boolean
    recordingSizeBytes?: boolean
    recordingDurationSeconds?: boolean
    scheduledAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InterviewOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "jobId" | "candidateId" | "candidateUserId" | "candidateEmail" | "applicationId" | "interviewerUserId" | "title" | "mode" | "interviewType" | "status" | "conversationTranscript" | "tabSwitchCount" | "maxTabSwitches" | "abandonedReason" | "abandonedAt" | "proctoringEvents" | "proctoringSummary" | "recordingUrl" | "recordingPublicId" | "recordingProvider" | "recordingMimeType" | "recordingSizeBytes" | "recordingDurationSeconds" | "scheduledAt" | "completedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["interview"]>
  export type InterviewInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    questions?: boolean | Interview$questionsArgs<ExtArgs>
    answers?: boolean | Interview$answersArgs<ExtArgs>
    evaluations?: boolean | Interview$evaluationsArgs<ExtArgs>
    report?: boolean | Interview$reportArgs<ExtArgs>
    _count?: boolean | InterviewCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InterviewIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type InterviewIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $InterviewPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Interview"
    objects: {
      questions: Prisma.$InterviewQuestionPayload<ExtArgs>[]
      answers: Prisma.$InterviewAnswerPayload<ExtArgs>[]
      evaluations: Prisma.$InterviewEvaluationPayload<ExtArgs>[]
      report: Prisma.$InterviewReportPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      jobId: string
      candidateId: string
      candidateUserId: string | null
      candidateEmail: string | null
      applicationId: string | null
      interviewerUserId: string
      title: string
      mode: string
      interviewType: $Enums.InterviewType
      status: $Enums.InterviewStatus
      conversationTranscript: Prisma.JsonValue | null
      tabSwitchCount: number
      maxTabSwitches: number
      abandonedReason: string | null
      abandonedAt: Date | null
      proctoringEvents: Prisma.JsonValue | null
      proctoringSummary: Prisma.JsonValue | null
      recordingUrl: string | null
      recordingPublicId: string | null
      recordingProvider: string | null
      recordingMimeType: string | null
      recordingSizeBytes: number | null
      recordingDurationSeconds: number | null
      scheduledAt: Date | null
      completedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["interview"]>
    composites: {}
  }

  type InterviewGetPayload<S extends boolean | null | undefined | InterviewDefaultArgs> = $Result.GetResult<Prisma.$InterviewPayload, S>

  type InterviewCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InterviewFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InterviewCountAggregateInputType | true
    }

  export interface InterviewDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Interview'], meta: { name: 'Interview' } }
    /**
     * Find zero or one Interview that matches the filter.
     * @param {InterviewFindUniqueArgs} args - Arguments to find a Interview
     * @example
     * // Get one Interview
     * const interview = await prisma.interview.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InterviewFindUniqueArgs>(args: SelectSubset<T, InterviewFindUniqueArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Interview that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InterviewFindUniqueOrThrowArgs} args - Arguments to find a Interview
     * @example
     * // Get one Interview
     * const interview = await prisma.interview.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InterviewFindUniqueOrThrowArgs>(args: SelectSubset<T, InterviewFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Interview that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewFindFirstArgs} args - Arguments to find a Interview
     * @example
     * // Get one Interview
     * const interview = await prisma.interview.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InterviewFindFirstArgs>(args?: SelectSubset<T, InterviewFindFirstArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Interview that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewFindFirstOrThrowArgs} args - Arguments to find a Interview
     * @example
     * // Get one Interview
     * const interview = await prisma.interview.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InterviewFindFirstOrThrowArgs>(args?: SelectSubset<T, InterviewFindFirstOrThrowArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Interviews that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Interviews
     * const interviews = await prisma.interview.findMany()
     * 
     * // Get first 10 Interviews
     * const interviews = await prisma.interview.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const interviewWithIdOnly = await prisma.interview.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InterviewFindManyArgs>(args?: SelectSubset<T, InterviewFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Interview.
     * @param {InterviewCreateArgs} args - Arguments to create a Interview.
     * @example
     * // Create one Interview
     * const Interview = await prisma.interview.create({
     *   data: {
     *     // ... data to create a Interview
     *   }
     * })
     * 
     */
    create<T extends InterviewCreateArgs>(args: SelectSubset<T, InterviewCreateArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Interviews.
     * @param {InterviewCreateManyArgs} args - Arguments to create many Interviews.
     * @example
     * // Create many Interviews
     * const interview = await prisma.interview.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InterviewCreateManyArgs>(args?: SelectSubset<T, InterviewCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Interviews and returns the data saved in the database.
     * @param {InterviewCreateManyAndReturnArgs} args - Arguments to create many Interviews.
     * @example
     * // Create many Interviews
     * const interview = await prisma.interview.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Interviews and only return the `id`
     * const interviewWithIdOnly = await prisma.interview.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InterviewCreateManyAndReturnArgs>(args?: SelectSubset<T, InterviewCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Interview.
     * @param {InterviewDeleteArgs} args - Arguments to delete one Interview.
     * @example
     * // Delete one Interview
     * const Interview = await prisma.interview.delete({
     *   where: {
     *     // ... filter to delete one Interview
     *   }
     * })
     * 
     */
    delete<T extends InterviewDeleteArgs>(args: SelectSubset<T, InterviewDeleteArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Interview.
     * @param {InterviewUpdateArgs} args - Arguments to update one Interview.
     * @example
     * // Update one Interview
     * const interview = await prisma.interview.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InterviewUpdateArgs>(args: SelectSubset<T, InterviewUpdateArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Interviews.
     * @param {InterviewDeleteManyArgs} args - Arguments to filter Interviews to delete.
     * @example
     * // Delete a few Interviews
     * const { count } = await prisma.interview.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InterviewDeleteManyArgs>(args?: SelectSubset<T, InterviewDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Interviews.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Interviews
     * const interview = await prisma.interview.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InterviewUpdateManyArgs>(args: SelectSubset<T, InterviewUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Interviews and returns the data updated in the database.
     * @param {InterviewUpdateManyAndReturnArgs} args - Arguments to update many Interviews.
     * @example
     * // Update many Interviews
     * const interview = await prisma.interview.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Interviews and only return the `id`
     * const interviewWithIdOnly = await prisma.interview.updateManyAndReturn({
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
    updateManyAndReturn<T extends InterviewUpdateManyAndReturnArgs>(args: SelectSubset<T, InterviewUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Interview.
     * @param {InterviewUpsertArgs} args - Arguments to update or create a Interview.
     * @example
     * // Update or create a Interview
     * const interview = await prisma.interview.upsert({
     *   create: {
     *     // ... data to create a Interview
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Interview we want to update
     *   }
     * })
     */
    upsert<T extends InterviewUpsertArgs>(args: SelectSubset<T, InterviewUpsertArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Interviews.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewCountArgs} args - Arguments to filter Interviews to count.
     * @example
     * // Count the number of Interviews
     * const count = await prisma.interview.count({
     *   where: {
     *     // ... the filter for the Interviews we want to count
     *   }
     * })
    **/
    count<T extends InterviewCountArgs>(
      args?: Subset<T, InterviewCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InterviewCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Interview.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InterviewAggregateArgs>(args: Subset<T, InterviewAggregateArgs>): Prisma.PrismaPromise<GetInterviewAggregateType<T>>

    /**
     * Group by Interview.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewGroupByArgs} args - Group by arguments.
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
      T extends InterviewGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InterviewGroupByArgs['orderBy'] }
        : { orderBy?: InterviewGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, InterviewGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInterviewGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Interview model
   */
  readonly fields: InterviewFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Interview.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InterviewClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    questions<T extends Interview$questionsArgs<ExtArgs> = {}>(args?: Subset<T, Interview$questionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    answers<T extends Interview$answersArgs<ExtArgs> = {}>(args?: Subset<T, Interview$answersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    evaluations<T extends Interview$evaluationsArgs<ExtArgs> = {}>(args?: Subset<T, Interview$evaluationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    report<T extends Interview$reportArgs<ExtArgs> = {}>(args?: Subset<T, Interview$reportArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Interview model
   */
  interface InterviewFieldRefs {
    readonly id: FieldRef<"Interview", 'String'>
    readonly companyId: FieldRef<"Interview", 'String'>
    readonly jobId: FieldRef<"Interview", 'String'>
    readonly candidateId: FieldRef<"Interview", 'String'>
    readonly candidateUserId: FieldRef<"Interview", 'String'>
    readonly candidateEmail: FieldRef<"Interview", 'String'>
    readonly applicationId: FieldRef<"Interview", 'String'>
    readonly interviewerUserId: FieldRef<"Interview", 'String'>
    readonly title: FieldRef<"Interview", 'String'>
    readonly mode: FieldRef<"Interview", 'String'>
    readonly interviewType: FieldRef<"Interview", 'InterviewType'>
    readonly status: FieldRef<"Interview", 'InterviewStatus'>
    readonly conversationTranscript: FieldRef<"Interview", 'Json'>
    readonly tabSwitchCount: FieldRef<"Interview", 'Int'>
    readonly maxTabSwitches: FieldRef<"Interview", 'Int'>
    readonly abandonedReason: FieldRef<"Interview", 'String'>
    readonly abandonedAt: FieldRef<"Interview", 'DateTime'>
    readonly proctoringEvents: FieldRef<"Interview", 'Json'>
    readonly proctoringSummary: FieldRef<"Interview", 'Json'>
    readonly recordingUrl: FieldRef<"Interview", 'String'>
    readonly recordingPublicId: FieldRef<"Interview", 'String'>
    readonly recordingProvider: FieldRef<"Interview", 'String'>
    readonly recordingMimeType: FieldRef<"Interview", 'String'>
    readonly recordingSizeBytes: FieldRef<"Interview", 'Int'>
    readonly recordingDurationSeconds: FieldRef<"Interview", 'Int'>
    readonly scheduledAt: FieldRef<"Interview", 'DateTime'>
    readonly completedAt: FieldRef<"Interview", 'DateTime'>
    readonly createdAt: FieldRef<"Interview", 'DateTime'>
    readonly updatedAt: FieldRef<"Interview", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Interview findUnique
   */
  export type InterviewFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * Filter, which Interview to fetch.
     */
    where: InterviewWhereUniqueInput
  }

  /**
   * Interview findUniqueOrThrow
   */
  export type InterviewFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * Filter, which Interview to fetch.
     */
    where: InterviewWhereUniqueInput
  }

  /**
   * Interview findFirst
   */
  export type InterviewFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * Filter, which Interview to fetch.
     */
    where?: InterviewWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Interviews to fetch.
     */
    orderBy?: InterviewOrderByWithRelationInput | InterviewOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Interviews.
     */
    cursor?: InterviewWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Interviews from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Interviews.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Interviews.
     */
    distinct?: InterviewScalarFieldEnum | InterviewScalarFieldEnum[]
  }

  /**
   * Interview findFirstOrThrow
   */
  export type InterviewFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * Filter, which Interview to fetch.
     */
    where?: InterviewWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Interviews to fetch.
     */
    orderBy?: InterviewOrderByWithRelationInput | InterviewOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Interviews.
     */
    cursor?: InterviewWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Interviews from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Interviews.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Interviews.
     */
    distinct?: InterviewScalarFieldEnum | InterviewScalarFieldEnum[]
  }

  /**
   * Interview findMany
   */
  export type InterviewFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * Filter, which Interviews to fetch.
     */
    where?: InterviewWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Interviews to fetch.
     */
    orderBy?: InterviewOrderByWithRelationInput | InterviewOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Interviews.
     */
    cursor?: InterviewWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Interviews from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Interviews.
     */
    skip?: number
    distinct?: InterviewScalarFieldEnum | InterviewScalarFieldEnum[]
  }

  /**
   * Interview create
   */
  export type InterviewCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * The data needed to create a Interview.
     */
    data: XOR<InterviewCreateInput, InterviewUncheckedCreateInput>
  }

  /**
   * Interview createMany
   */
  export type InterviewCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Interviews.
     */
    data: InterviewCreateManyInput | InterviewCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Interview createManyAndReturn
   */
  export type InterviewCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * The data used to create many Interviews.
     */
    data: InterviewCreateManyInput | InterviewCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Interview update
   */
  export type InterviewUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * The data needed to update a Interview.
     */
    data: XOR<InterviewUpdateInput, InterviewUncheckedUpdateInput>
    /**
     * Choose, which Interview to update.
     */
    where: InterviewWhereUniqueInput
  }

  /**
   * Interview updateMany
   */
  export type InterviewUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Interviews.
     */
    data: XOR<InterviewUpdateManyMutationInput, InterviewUncheckedUpdateManyInput>
    /**
     * Filter which Interviews to update
     */
    where?: InterviewWhereInput
    /**
     * Limit how many Interviews to update.
     */
    limit?: number
  }

  /**
   * Interview updateManyAndReturn
   */
  export type InterviewUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * The data used to update Interviews.
     */
    data: XOR<InterviewUpdateManyMutationInput, InterviewUncheckedUpdateManyInput>
    /**
     * Filter which Interviews to update
     */
    where?: InterviewWhereInput
    /**
     * Limit how many Interviews to update.
     */
    limit?: number
  }

  /**
   * Interview upsert
   */
  export type InterviewUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * The filter to search for the Interview to update in case it exists.
     */
    where: InterviewWhereUniqueInput
    /**
     * In case the Interview found by the `where` argument doesn't exist, create a new Interview with this data.
     */
    create: XOR<InterviewCreateInput, InterviewUncheckedCreateInput>
    /**
     * In case the Interview was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InterviewUpdateInput, InterviewUncheckedUpdateInput>
  }

  /**
   * Interview delete
   */
  export type InterviewDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
    /**
     * Filter which Interview to delete.
     */
    where: InterviewWhereUniqueInput
  }

  /**
   * Interview deleteMany
   */
  export type InterviewDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Interviews to delete
     */
    where?: InterviewWhereInput
    /**
     * Limit how many Interviews to delete.
     */
    limit?: number
  }

  /**
   * Interview.questions
   */
  export type Interview$questionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    where?: InterviewQuestionWhereInput
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    cursor?: InterviewQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InterviewQuestionScalarFieldEnum | InterviewQuestionScalarFieldEnum[]
  }

  /**
   * Interview.answers
   */
  export type Interview$answersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    where?: InterviewAnswerWhereInput
    orderBy?: InterviewAnswerOrderByWithRelationInput | InterviewAnswerOrderByWithRelationInput[]
    cursor?: InterviewAnswerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InterviewAnswerScalarFieldEnum | InterviewAnswerScalarFieldEnum[]
  }

  /**
   * Interview.evaluations
   */
  export type Interview$evaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    where?: InterviewEvaluationWhereInput
    orderBy?: InterviewEvaluationOrderByWithRelationInput | InterviewEvaluationOrderByWithRelationInput[]
    cursor?: InterviewEvaluationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InterviewEvaluationScalarFieldEnum | InterviewEvaluationScalarFieldEnum[]
  }

  /**
   * Interview.report
   */
  export type Interview$reportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    where?: InterviewReportWhereInput
  }

  /**
   * Interview without action
   */
  export type InterviewDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Interview
     */
    select?: InterviewSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Interview
     */
    omit?: InterviewOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewInclude<ExtArgs> | null
  }


  /**
   * Model InterviewQuestion
   */

  export type AggregateInterviewQuestion = {
    _count: InterviewQuestionCountAggregateOutputType | null
    _avg: InterviewQuestionAvgAggregateOutputType | null
    _sum: InterviewQuestionSumAggregateOutputType | null
    _min: InterviewQuestionMinAggregateOutputType | null
    _max: InterviewQuestionMaxAggregateOutputType | null
  }

  export type InterviewQuestionAvgAggregateOutputType = {
    orderIndex: number | null
  }

  export type InterviewQuestionSumAggregateOutputType = {
    orderIndex: number | null
  }

  export type InterviewQuestionMinAggregateOutputType = {
    id: string | null
    interviewId: string | null
    orderIndex: number | null
    category: $Enums.QuestionCategory | null
    difficulty: $Enums.DifficultyLevel | null
    questionText: string | null
    rationale: string | null
    followUpQuestion: string | null
    followUpAnswer: string | null
    createdAt: Date | null
  }

  export type InterviewQuestionMaxAggregateOutputType = {
    id: string | null
    interviewId: string | null
    orderIndex: number | null
    category: $Enums.QuestionCategory | null
    difficulty: $Enums.DifficultyLevel | null
    questionText: string | null
    rationale: string | null
    followUpQuestion: string | null
    followUpAnswer: string | null
    createdAt: Date | null
  }

  export type InterviewQuestionCountAggregateOutputType = {
    id: number
    interviewId: number
    orderIndex: number
    category: number
    difficulty: number
    questionText: number
    expectedKeyPoints: number
    rationale: number
    followUpQuestion: number
    followUpAnswer: number
    createdAt: number
    _all: number
  }


  export type InterviewQuestionAvgAggregateInputType = {
    orderIndex?: true
  }

  export type InterviewQuestionSumAggregateInputType = {
    orderIndex?: true
  }

  export type InterviewQuestionMinAggregateInputType = {
    id?: true
    interviewId?: true
    orderIndex?: true
    category?: true
    difficulty?: true
    questionText?: true
    rationale?: true
    followUpQuestion?: true
    followUpAnswer?: true
    createdAt?: true
  }

  export type InterviewQuestionMaxAggregateInputType = {
    id?: true
    interviewId?: true
    orderIndex?: true
    category?: true
    difficulty?: true
    questionText?: true
    rationale?: true
    followUpQuestion?: true
    followUpAnswer?: true
    createdAt?: true
  }

  export type InterviewQuestionCountAggregateInputType = {
    id?: true
    interviewId?: true
    orderIndex?: true
    category?: true
    difficulty?: true
    questionText?: true
    expectedKeyPoints?: true
    rationale?: true
    followUpQuestion?: true
    followUpAnswer?: true
    createdAt?: true
    _all?: true
  }

  export type InterviewQuestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewQuestion to aggregate.
     */
    where?: InterviewQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewQuestions to fetch.
     */
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InterviewQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InterviewQuestions
    **/
    _count?: true | InterviewQuestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InterviewQuestionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InterviewQuestionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InterviewQuestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InterviewQuestionMaxAggregateInputType
  }

  export type GetInterviewQuestionAggregateType<T extends InterviewQuestionAggregateArgs> = {
        [P in keyof T & keyof AggregateInterviewQuestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInterviewQuestion[P]>
      : GetScalarType<T[P], AggregateInterviewQuestion[P]>
  }




  export type InterviewQuestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewQuestionWhereInput
    orderBy?: InterviewQuestionOrderByWithAggregationInput | InterviewQuestionOrderByWithAggregationInput[]
    by: InterviewQuestionScalarFieldEnum[] | InterviewQuestionScalarFieldEnum
    having?: InterviewQuestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InterviewQuestionCountAggregateInputType | true
    _avg?: InterviewQuestionAvgAggregateInputType
    _sum?: InterviewQuestionSumAggregateInputType
    _min?: InterviewQuestionMinAggregateInputType
    _max?: InterviewQuestionMaxAggregateInputType
  }

  export type InterviewQuestionGroupByOutputType = {
    id: string
    interviewId: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonValue
    rationale: string | null
    followUpQuestion: string | null
    followUpAnswer: string | null
    createdAt: Date
    _count: InterviewQuestionCountAggregateOutputType | null
    _avg: InterviewQuestionAvgAggregateOutputType | null
    _sum: InterviewQuestionSumAggregateOutputType | null
    _min: InterviewQuestionMinAggregateOutputType | null
    _max: InterviewQuestionMaxAggregateOutputType | null
  }

  type GetInterviewQuestionGroupByPayload<T extends InterviewQuestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InterviewQuestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InterviewQuestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InterviewQuestionGroupByOutputType[P]>
            : GetScalarType<T[P], InterviewQuestionGroupByOutputType[P]>
        }
      >
    >


  export type InterviewQuestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    orderIndex?: boolean
    category?: boolean
    difficulty?: boolean
    questionText?: boolean
    expectedKeyPoints?: boolean
    rationale?: boolean
    followUpQuestion?: boolean
    followUpAnswer?: boolean
    createdAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    answer?: boolean | InterviewQuestion$answerArgs<ExtArgs>
  }, ExtArgs["result"]["interviewQuestion"]>

  export type InterviewQuestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    orderIndex?: boolean
    category?: boolean
    difficulty?: boolean
    questionText?: boolean
    expectedKeyPoints?: boolean
    rationale?: boolean
    followUpQuestion?: boolean
    followUpAnswer?: boolean
    createdAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewQuestion"]>

  export type InterviewQuestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    orderIndex?: boolean
    category?: boolean
    difficulty?: boolean
    questionText?: boolean
    expectedKeyPoints?: boolean
    rationale?: boolean
    followUpQuestion?: boolean
    followUpAnswer?: boolean
    createdAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewQuestion"]>

  export type InterviewQuestionSelectScalar = {
    id?: boolean
    interviewId?: boolean
    orderIndex?: boolean
    category?: boolean
    difficulty?: boolean
    questionText?: boolean
    expectedKeyPoints?: boolean
    rationale?: boolean
    followUpQuestion?: boolean
    followUpAnswer?: boolean
    createdAt?: boolean
  }

  export type InterviewQuestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "interviewId" | "orderIndex" | "category" | "difficulty" | "questionText" | "expectedKeyPoints" | "rationale" | "followUpQuestion" | "followUpAnswer" | "createdAt", ExtArgs["result"]["interviewQuestion"]>
  export type InterviewQuestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    answer?: boolean | InterviewQuestion$answerArgs<ExtArgs>
  }
  export type InterviewQuestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }
  export type InterviewQuestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }

  export type $InterviewQuestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InterviewQuestion"
    objects: {
      interview: Prisma.$InterviewPayload<ExtArgs>
      answer: Prisma.$InterviewAnswerPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      interviewId: string
      orderIndex: number
      category: $Enums.QuestionCategory
      difficulty: $Enums.DifficultyLevel
      questionText: string
      expectedKeyPoints: Prisma.JsonValue
      rationale: string | null
      followUpQuestion: string | null
      followUpAnswer: string | null
      createdAt: Date
    }, ExtArgs["result"]["interviewQuestion"]>
    composites: {}
  }

  type InterviewQuestionGetPayload<S extends boolean | null | undefined | InterviewQuestionDefaultArgs> = $Result.GetResult<Prisma.$InterviewQuestionPayload, S>

  type InterviewQuestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InterviewQuestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InterviewQuestionCountAggregateInputType | true
    }

  export interface InterviewQuestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InterviewQuestion'], meta: { name: 'InterviewQuestion' } }
    /**
     * Find zero or one InterviewQuestion that matches the filter.
     * @param {InterviewQuestionFindUniqueArgs} args - Arguments to find a InterviewQuestion
     * @example
     * // Get one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InterviewQuestionFindUniqueArgs>(args: SelectSubset<T, InterviewQuestionFindUniqueArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InterviewQuestion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InterviewQuestionFindUniqueOrThrowArgs} args - Arguments to find a InterviewQuestion
     * @example
     * // Get one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InterviewQuestionFindUniqueOrThrowArgs>(args: SelectSubset<T, InterviewQuestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewQuestion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionFindFirstArgs} args - Arguments to find a InterviewQuestion
     * @example
     * // Get one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InterviewQuestionFindFirstArgs>(args?: SelectSubset<T, InterviewQuestionFindFirstArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewQuestion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionFindFirstOrThrowArgs} args - Arguments to find a InterviewQuestion
     * @example
     * // Get one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InterviewQuestionFindFirstOrThrowArgs>(args?: SelectSubset<T, InterviewQuestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InterviewQuestions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InterviewQuestions
     * const interviewQuestions = await prisma.interviewQuestion.findMany()
     * 
     * // Get first 10 InterviewQuestions
     * const interviewQuestions = await prisma.interviewQuestion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const interviewQuestionWithIdOnly = await prisma.interviewQuestion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InterviewQuestionFindManyArgs>(args?: SelectSubset<T, InterviewQuestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InterviewQuestion.
     * @param {InterviewQuestionCreateArgs} args - Arguments to create a InterviewQuestion.
     * @example
     * // Create one InterviewQuestion
     * const InterviewQuestion = await prisma.interviewQuestion.create({
     *   data: {
     *     // ... data to create a InterviewQuestion
     *   }
     * })
     * 
     */
    create<T extends InterviewQuestionCreateArgs>(args: SelectSubset<T, InterviewQuestionCreateArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InterviewQuestions.
     * @param {InterviewQuestionCreateManyArgs} args - Arguments to create many InterviewQuestions.
     * @example
     * // Create many InterviewQuestions
     * const interviewQuestion = await prisma.interviewQuestion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InterviewQuestionCreateManyArgs>(args?: SelectSubset<T, InterviewQuestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InterviewQuestions and returns the data saved in the database.
     * @param {InterviewQuestionCreateManyAndReturnArgs} args - Arguments to create many InterviewQuestions.
     * @example
     * // Create many InterviewQuestions
     * const interviewQuestion = await prisma.interviewQuestion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InterviewQuestions and only return the `id`
     * const interviewQuestionWithIdOnly = await prisma.interviewQuestion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InterviewQuestionCreateManyAndReturnArgs>(args?: SelectSubset<T, InterviewQuestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InterviewQuestion.
     * @param {InterviewQuestionDeleteArgs} args - Arguments to delete one InterviewQuestion.
     * @example
     * // Delete one InterviewQuestion
     * const InterviewQuestion = await prisma.interviewQuestion.delete({
     *   where: {
     *     // ... filter to delete one InterviewQuestion
     *   }
     * })
     * 
     */
    delete<T extends InterviewQuestionDeleteArgs>(args: SelectSubset<T, InterviewQuestionDeleteArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InterviewQuestion.
     * @param {InterviewQuestionUpdateArgs} args - Arguments to update one InterviewQuestion.
     * @example
     * // Update one InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InterviewQuestionUpdateArgs>(args: SelectSubset<T, InterviewQuestionUpdateArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InterviewQuestions.
     * @param {InterviewQuestionDeleteManyArgs} args - Arguments to filter InterviewQuestions to delete.
     * @example
     * // Delete a few InterviewQuestions
     * const { count } = await prisma.interviewQuestion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InterviewQuestionDeleteManyArgs>(args?: SelectSubset<T, InterviewQuestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InterviewQuestions
     * const interviewQuestion = await prisma.interviewQuestion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InterviewQuestionUpdateManyArgs>(args: SelectSubset<T, InterviewQuestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewQuestions and returns the data updated in the database.
     * @param {InterviewQuestionUpdateManyAndReturnArgs} args - Arguments to update many InterviewQuestions.
     * @example
     * // Update many InterviewQuestions
     * const interviewQuestion = await prisma.interviewQuestion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InterviewQuestions and only return the `id`
     * const interviewQuestionWithIdOnly = await prisma.interviewQuestion.updateManyAndReturn({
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
    updateManyAndReturn<T extends InterviewQuestionUpdateManyAndReturnArgs>(args: SelectSubset<T, InterviewQuestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InterviewQuestion.
     * @param {InterviewQuestionUpsertArgs} args - Arguments to update or create a InterviewQuestion.
     * @example
     * // Update or create a InterviewQuestion
     * const interviewQuestion = await prisma.interviewQuestion.upsert({
     *   create: {
     *     // ... data to create a InterviewQuestion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InterviewQuestion we want to update
     *   }
     * })
     */
    upsert<T extends InterviewQuestionUpsertArgs>(args: SelectSubset<T, InterviewQuestionUpsertArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InterviewQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionCountArgs} args - Arguments to filter InterviewQuestions to count.
     * @example
     * // Count the number of InterviewQuestions
     * const count = await prisma.interviewQuestion.count({
     *   where: {
     *     // ... the filter for the InterviewQuestions we want to count
     *   }
     * })
    **/
    count<T extends InterviewQuestionCountArgs>(
      args?: Subset<T, InterviewQuestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InterviewQuestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InterviewQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InterviewQuestionAggregateArgs>(args: Subset<T, InterviewQuestionAggregateArgs>): Prisma.PrismaPromise<GetInterviewQuestionAggregateType<T>>

    /**
     * Group by InterviewQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewQuestionGroupByArgs} args - Group by arguments.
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
      T extends InterviewQuestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InterviewQuestionGroupByArgs['orderBy'] }
        : { orderBy?: InterviewQuestionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, InterviewQuestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInterviewQuestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InterviewQuestion model
   */
  readonly fields: InterviewQuestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InterviewQuestion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InterviewQuestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    interview<T extends InterviewDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewDefaultArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    answer<T extends InterviewQuestion$answerArgs<ExtArgs> = {}>(args?: Subset<T, InterviewQuestion$answerArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the InterviewQuestion model
   */
  interface InterviewQuestionFieldRefs {
    readonly id: FieldRef<"InterviewQuestion", 'String'>
    readonly interviewId: FieldRef<"InterviewQuestion", 'String'>
    readonly orderIndex: FieldRef<"InterviewQuestion", 'Int'>
    readonly category: FieldRef<"InterviewQuestion", 'QuestionCategory'>
    readonly difficulty: FieldRef<"InterviewQuestion", 'DifficultyLevel'>
    readonly questionText: FieldRef<"InterviewQuestion", 'String'>
    readonly expectedKeyPoints: FieldRef<"InterviewQuestion", 'Json'>
    readonly rationale: FieldRef<"InterviewQuestion", 'String'>
    readonly followUpQuestion: FieldRef<"InterviewQuestion", 'String'>
    readonly followUpAnswer: FieldRef<"InterviewQuestion", 'String'>
    readonly createdAt: FieldRef<"InterviewQuestion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InterviewQuestion findUnique
   */
  export type InterviewQuestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestion to fetch.
     */
    where: InterviewQuestionWhereUniqueInput
  }

  /**
   * InterviewQuestion findUniqueOrThrow
   */
  export type InterviewQuestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestion to fetch.
     */
    where: InterviewQuestionWhereUniqueInput
  }

  /**
   * InterviewQuestion findFirst
   */
  export type InterviewQuestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestion to fetch.
     */
    where?: InterviewQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewQuestions to fetch.
     */
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewQuestions.
     */
    cursor?: InterviewQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewQuestions.
     */
    distinct?: InterviewQuestionScalarFieldEnum | InterviewQuestionScalarFieldEnum[]
  }

  /**
   * InterviewQuestion findFirstOrThrow
   */
  export type InterviewQuestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestion to fetch.
     */
    where?: InterviewQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewQuestions to fetch.
     */
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewQuestions.
     */
    cursor?: InterviewQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewQuestions.
     */
    distinct?: InterviewQuestionScalarFieldEnum | InterviewQuestionScalarFieldEnum[]
  }

  /**
   * InterviewQuestion findMany
   */
  export type InterviewQuestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewQuestions to fetch.
     */
    where?: InterviewQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewQuestions to fetch.
     */
    orderBy?: InterviewQuestionOrderByWithRelationInput | InterviewQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InterviewQuestions.
     */
    cursor?: InterviewQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewQuestions.
     */
    skip?: number
    distinct?: InterviewQuestionScalarFieldEnum | InterviewQuestionScalarFieldEnum[]
  }

  /**
   * InterviewQuestion create
   */
  export type InterviewQuestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * The data needed to create a InterviewQuestion.
     */
    data: XOR<InterviewQuestionCreateInput, InterviewQuestionUncheckedCreateInput>
  }

  /**
   * InterviewQuestion createMany
   */
  export type InterviewQuestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InterviewQuestions.
     */
    data: InterviewQuestionCreateManyInput | InterviewQuestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InterviewQuestion createManyAndReturn
   */
  export type InterviewQuestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * The data used to create many InterviewQuestions.
     */
    data: InterviewQuestionCreateManyInput | InterviewQuestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewQuestion update
   */
  export type InterviewQuestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * The data needed to update a InterviewQuestion.
     */
    data: XOR<InterviewQuestionUpdateInput, InterviewQuestionUncheckedUpdateInput>
    /**
     * Choose, which InterviewQuestion to update.
     */
    where: InterviewQuestionWhereUniqueInput
  }

  /**
   * InterviewQuestion updateMany
   */
  export type InterviewQuestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InterviewQuestions.
     */
    data: XOR<InterviewQuestionUpdateManyMutationInput, InterviewQuestionUncheckedUpdateManyInput>
    /**
     * Filter which InterviewQuestions to update
     */
    where?: InterviewQuestionWhereInput
    /**
     * Limit how many InterviewQuestions to update.
     */
    limit?: number
  }

  /**
   * InterviewQuestion updateManyAndReturn
   */
  export type InterviewQuestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * The data used to update InterviewQuestions.
     */
    data: XOR<InterviewQuestionUpdateManyMutationInput, InterviewQuestionUncheckedUpdateManyInput>
    /**
     * Filter which InterviewQuestions to update
     */
    where?: InterviewQuestionWhereInput
    /**
     * Limit how many InterviewQuestions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewQuestion upsert
   */
  export type InterviewQuestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * The filter to search for the InterviewQuestion to update in case it exists.
     */
    where: InterviewQuestionWhereUniqueInput
    /**
     * In case the InterviewQuestion found by the `where` argument doesn't exist, create a new InterviewQuestion with this data.
     */
    create: XOR<InterviewQuestionCreateInput, InterviewQuestionUncheckedCreateInput>
    /**
     * In case the InterviewQuestion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InterviewQuestionUpdateInput, InterviewQuestionUncheckedUpdateInput>
  }

  /**
   * InterviewQuestion delete
   */
  export type InterviewQuestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
    /**
     * Filter which InterviewQuestion to delete.
     */
    where: InterviewQuestionWhereUniqueInput
  }

  /**
   * InterviewQuestion deleteMany
   */
  export type InterviewQuestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewQuestions to delete
     */
    where?: InterviewQuestionWhereInput
    /**
     * Limit how many InterviewQuestions to delete.
     */
    limit?: number
  }

  /**
   * InterviewQuestion.answer
   */
  export type InterviewQuestion$answerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    where?: InterviewAnswerWhereInput
  }

  /**
   * InterviewQuestion without action
   */
  export type InterviewQuestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewQuestion
     */
    select?: InterviewQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewQuestion
     */
    omit?: InterviewQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewQuestionInclude<ExtArgs> | null
  }


  /**
   * Model InterviewAnswer
   */

  export type AggregateInterviewAnswer = {
    _count: InterviewAnswerCountAggregateOutputType | null
    _min: InterviewAnswerMinAggregateOutputType | null
    _max: InterviewAnswerMaxAggregateOutputType | null
  }

  export type InterviewAnswerMinAggregateOutputType = {
    id: string | null
    interviewId: string | null
    questionId: string | null
    answerText: string | null
    recordingNotes: string | null
    submittedByUserId: string | null
    submittedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InterviewAnswerMaxAggregateOutputType = {
    id: string | null
    interviewId: string | null
    questionId: string | null
    answerText: string | null
    recordingNotes: string | null
    submittedByUserId: string | null
    submittedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InterviewAnswerCountAggregateOutputType = {
    id: number
    interviewId: number
    questionId: number
    answerText: number
    recordingNotes: number
    submittedByUserId: number
    submittedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InterviewAnswerMinAggregateInputType = {
    id?: true
    interviewId?: true
    questionId?: true
    answerText?: true
    recordingNotes?: true
    submittedByUserId?: true
    submittedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InterviewAnswerMaxAggregateInputType = {
    id?: true
    interviewId?: true
    questionId?: true
    answerText?: true
    recordingNotes?: true
    submittedByUserId?: true
    submittedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InterviewAnswerCountAggregateInputType = {
    id?: true
    interviewId?: true
    questionId?: true
    answerText?: true
    recordingNotes?: true
    submittedByUserId?: true
    submittedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InterviewAnswerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewAnswer to aggregate.
     */
    where?: InterviewAnswerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewAnswers to fetch.
     */
    orderBy?: InterviewAnswerOrderByWithRelationInput | InterviewAnswerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InterviewAnswerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewAnswers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewAnswers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InterviewAnswers
    **/
    _count?: true | InterviewAnswerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InterviewAnswerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InterviewAnswerMaxAggregateInputType
  }

  export type GetInterviewAnswerAggregateType<T extends InterviewAnswerAggregateArgs> = {
        [P in keyof T & keyof AggregateInterviewAnswer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInterviewAnswer[P]>
      : GetScalarType<T[P], AggregateInterviewAnswer[P]>
  }




  export type InterviewAnswerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewAnswerWhereInput
    orderBy?: InterviewAnswerOrderByWithAggregationInput | InterviewAnswerOrderByWithAggregationInput[]
    by: InterviewAnswerScalarFieldEnum[] | InterviewAnswerScalarFieldEnum
    having?: InterviewAnswerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InterviewAnswerCountAggregateInputType | true
    _min?: InterviewAnswerMinAggregateInputType
    _max?: InterviewAnswerMaxAggregateInputType
  }

  export type InterviewAnswerGroupByOutputType = {
    id: string
    interviewId: string
    questionId: string
    answerText: string
    recordingNotes: string | null
    submittedByUserId: string
    submittedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: InterviewAnswerCountAggregateOutputType | null
    _min: InterviewAnswerMinAggregateOutputType | null
    _max: InterviewAnswerMaxAggregateOutputType | null
  }

  type GetInterviewAnswerGroupByPayload<T extends InterviewAnswerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InterviewAnswerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InterviewAnswerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InterviewAnswerGroupByOutputType[P]>
            : GetScalarType<T[P], InterviewAnswerGroupByOutputType[P]>
        }
      >
    >


  export type InterviewAnswerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    questionId?: boolean
    answerText?: boolean
    recordingNotes?: boolean
    submittedByUserId?: boolean
    submittedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
    evaluation?: boolean | InterviewAnswer$evaluationArgs<ExtArgs>
  }, ExtArgs["result"]["interviewAnswer"]>

  export type InterviewAnswerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    questionId?: boolean
    answerText?: boolean
    recordingNotes?: boolean
    submittedByUserId?: boolean
    submittedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewAnswer"]>

  export type InterviewAnswerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    questionId?: boolean
    answerText?: boolean
    recordingNotes?: boolean
    submittedByUserId?: boolean
    submittedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewAnswer"]>

  export type InterviewAnswerSelectScalar = {
    id?: boolean
    interviewId?: boolean
    questionId?: boolean
    answerText?: boolean
    recordingNotes?: boolean
    submittedByUserId?: boolean
    submittedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InterviewAnswerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "interviewId" | "questionId" | "answerText" | "recordingNotes" | "submittedByUserId" | "submittedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["interviewAnswer"]>
  export type InterviewAnswerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
    evaluation?: boolean | InterviewAnswer$evaluationArgs<ExtArgs>
  }
  export type InterviewAnswerIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }
  export type InterviewAnswerIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    question?: boolean | InterviewQuestionDefaultArgs<ExtArgs>
  }

  export type $InterviewAnswerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InterviewAnswer"
    objects: {
      interview: Prisma.$InterviewPayload<ExtArgs>
      question: Prisma.$InterviewQuestionPayload<ExtArgs>
      evaluation: Prisma.$InterviewEvaluationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      interviewId: string
      questionId: string
      answerText: string
      recordingNotes: string | null
      submittedByUserId: string
      submittedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["interviewAnswer"]>
    composites: {}
  }

  type InterviewAnswerGetPayload<S extends boolean | null | undefined | InterviewAnswerDefaultArgs> = $Result.GetResult<Prisma.$InterviewAnswerPayload, S>

  type InterviewAnswerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InterviewAnswerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InterviewAnswerCountAggregateInputType | true
    }

  export interface InterviewAnswerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InterviewAnswer'], meta: { name: 'InterviewAnswer' } }
    /**
     * Find zero or one InterviewAnswer that matches the filter.
     * @param {InterviewAnswerFindUniqueArgs} args - Arguments to find a InterviewAnswer
     * @example
     * // Get one InterviewAnswer
     * const interviewAnswer = await prisma.interviewAnswer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InterviewAnswerFindUniqueArgs>(args: SelectSubset<T, InterviewAnswerFindUniqueArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InterviewAnswer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InterviewAnswerFindUniqueOrThrowArgs} args - Arguments to find a InterviewAnswer
     * @example
     * // Get one InterviewAnswer
     * const interviewAnswer = await prisma.interviewAnswer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InterviewAnswerFindUniqueOrThrowArgs>(args: SelectSubset<T, InterviewAnswerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewAnswer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewAnswerFindFirstArgs} args - Arguments to find a InterviewAnswer
     * @example
     * // Get one InterviewAnswer
     * const interviewAnswer = await prisma.interviewAnswer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InterviewAnswerFindFirstArgs>(args?: SelectSubset<T, InterviewAnswerFindFirstArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewAnswer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewAnswerFindFirstOrThrowArgs} args - Arguments to find a InterviewAnswer
     * @example
     * // Get one InterviewAnswer
     * const interviewAnswer = await prisma.interviewAnswer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InterviewAnswerFindFirstOrThrowArgs>(args?: SelectSubset<T, InterviewAnswerFindFirstOrThrowArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InterviewAnswers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewAnswerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InterviewAnswers
     * const interviewAnswers = await prisma.interviewAnswer.findMany()
     * 
     * // Get first 10 InterviewAnswers
     * const interviewAnswers = await prisma.interviewAnswer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const interviewAnswerWithIdOnly = await prisma.interviewAnswer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InterviewAnswerFindManyArgs>(args?: SelectSubset<T, InterviewAnswerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InterviewAnswer.
     * @param {InterviewAnswerCreateArgs} args - Arguments to create a InterviewAnswer.
     * @example
     * // Create one InterviewAnswer
     * const InterviewAnswer = await prisma.interviewAnswer.create({
     *   data: {
     *     // ... data to create a InterviewAnswer
     *   }
     * })
     * 
     */
    create<T extends InterviewAnswerCreateArgs>(args: SelectSubset<T, InterviewAnswerCreateArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InterviewAnswers.
     * @param {InterviewAnswerCreateManyArgs} args - Arguments to create many InterviewAnswers.
     * @example
     * // Create many InterviewAnswers
     * const interviewAnswer = await prisma.interviewAnswer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InterviewAnswerCreateManyArgs>(args?: SelectSubset<T, InterviewAnswerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InterviewAnswers and returns the data saved in the database.
     * @param {InterviewAnswerCreateManyAndReturnArgs} args - Arguments to create many InterviewAnswers.
     * @example
     * // Create many InterviewAnswers
     * const interviewAnswer = await prisma.interviewAnswer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InterviewAnswers and only return the `id`
     * const interviewAnswerWithIdOnly = await prisma.interviewAnswer.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InterviewAnswerCreateManyAndReturnArgs>(args?: SelectSubset<T, InterviewAnswerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InterviewAnswer.
     * @param {InterviewAnswerDeleteArgs} args - Arguments to delete one InterviewAnswer.
     * @example
     * // Delete one InterviewAnswer
     * const InterviewAnswer = await prisma.interviewAnswer.delete({
     *   where: {
     *     // ... filter to delete one InterviewAnswer
     *   }
     * })
     * 
     */
    delete<T extends InterviewAnswerDeleteArgs>(args: SelectSubset<T, InterviewAnswerDeleteArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InterviewAnswer.
     * @param {InterviewAnswerUpdateArgs} args - Arguments to update one InterviewAnswer.
     * @example
     * // Update one InterviewAnswer
     * const interviewAnswer = await prisma.interviewAnswer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InterviewAnswerUpdateArgs>(args: SelectSubset<T, InterviewAnswerUpdateArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InterviewAnswers.
     * @param {InterviewAnswerDeleteManyArgs} args - Arguments to filter InterviewAnswers to delete.
     * @example
     * // Delete a few InterviewAnswers
     * const { count } = await prisma.interviewAnswer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InterviewAnswerDeleteManyArgs>(args?: SelectSubset<T, InterviewAnswerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewAnswers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewAnswerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InterviewAnswers
     * const interviewAnswer = await prisma.interviewAnswer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InterviewAnswerUpdateManyArgs>(args: SelectSubset<T, InterviewAnswerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewAnswers and returns the data updated in the database.
     * @param {InterviewAnswerUpdateManyAndReturnArgs} args - Arguments to update many InterviewAnswers.
     * @example
     * // Update many InterviewAnswers
     * const interviewAnswer = await prisma.interviewAnswer.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InterviewAnswers and only return the `id`
     * const interviewAnswerWithIdOnly = await prisma.interviewAnswer.updateManyAndReturn({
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
    updateManyAndReturn<T extends InterviewAnswerUpdateManyAndReturnArgs>(args: SelectSubset<T, InterviewAnswerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InterviewAnswer.
     * @param {InterviewAnswerUpsertArgs} args - Arguments to update or create a InterviewAnswer.
     * @example
     * // Update or create a InterviewAnswer
     * const interviewAnswer = await prisma.interviewAnswer.upsert({
     *   create: {
     *     // ... data to create a InterviewAnswer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InterviewAnswer we want to update
     *   }
     * })
     */
    upsert<T extends InterviewAnswerUpsertArgs>(args: SelectSubset<T, InterviewAnswerUpsertArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InterviewAnswers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewAnswerCountArgs} args - Arguments to filter InterviewAnswers to count.
     * @example
     * // Count the number of InterviewAnswers
     * const count = await prisma.interviewAnswer.count({
     *   where: {
     *     // ... the filter for the InterviewAnswers we want to count
     *   }
     * })
    **/
    count<T extends InterviewAnswerCountArgs>(
      args?: Subset<T, InterviewAnswerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InterviewAnswerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InterviewAnswer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewAnswerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InterviewAnswerAggregateArgs>(args: Subset<T, InterviewAnswerAggregateArgs>): Prisma.PrismaPromise<GetInterviewAnswerAggregateType<T>>

    /**
     * Group by InterviewAnswer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewAnswerGroupByArgs} args - Group by arguments.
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
      T extends InterviewAnswerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InterviewAnswerGroupByArgs['orderBy'] }
        : { orderBy?: InterviewAnswerGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, InterviewAnswerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInterviewAnswerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InterviewAnswer model
   */
  readonly fields: InterviewAnswerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InterviewAnswer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InterviewAnswerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    interview<T extends InterviewDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewDefaultArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    question<T extends InterviewQuestionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewQuestionDefaultArgs<ExtArgs>>): Prisma__InterviewQuestionClient<$Result.GetResult<Prisma.$InterviewQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    evaluation<T extends InterviewAnswer$evaluationArgs<ExtArgs> = {}>(args?: Subset<T, InterviewAnswer$evaluationArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the InterviewAnswer model
   */
  interface InterviewAnswerFieldRefs {
    readonly id: FieldRef<"InterviewAnswer", 'String'>
    readonly interviewId: FieldRef<"InterviewAnswer", 'String'>
    readonly questionId: FieldRef<"InterviewAnswer", 'String'>
    readonly answerText: FieldRef<"InterviewAnswer", 'String'>
    readonly recordingNotes: FieldRef<"InterviewAnswer", 'String'>
    readonly submittedByUserId: FieldRef<"InterviewAnswer", 'String'>
    readonly submittedAt: FieldRef<"InterviewAnswer", 'DateTime'>
    readonly createdAt: FieldRef<"InterviewAnswer", 'DateTime'>
    readonly updatedAt: FieldRef<"InterviewAnswer", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InterviewAnswer findUnique
   */
  export type InterviewAnswerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * Filter, which InterviewAnswer to fetch.
     */
    where: InterviewAnswerWhereUniqueInput
  }

  /**
   * InterviewAnswer findUniqueOrThrow
   */
  export type InterviewAnswerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * Filter, which InterviewAnswer to fetch.
     */
    where: InterviewAnswerWhereUniqueInput
  }

  /**
   * InterviewAnswer findFirst
   */
  export type InterviewAnswerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * Filter, which InterviewAnswer to fetch.
     */
    where?: InterviewAnswerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewAnswers to fetch.
     */
    orderBy?: InterviewAnswerOrderByWithRelationInput | InterviewAnswerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewAnswers.
     */
    cursor?: InterviewAnswerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewAnswers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewAnswers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewAnswers.
     */
    distinct?: InterviewAnswerScalarFieldEnum | InterviewAnswerScalarFieldEnum[]
  }

  /**
   * InterviewAnswer findFirstOrThrow
   */
  export type InterviewAnswerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * Filter, which InterviewAnswer to fetch.
     */
    where?: InterviewAnswerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewAnswers to fetch.
     */
    orderBy?: InterviewAnswerOrderByWithRelationInput | InterviewAnswerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewAnswers.
     */
    cursor?: InterviewAnswerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewAnswers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewAnswers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewAnswers.
     */
    distinct?: InterviewAnswerScalarFieldEnum | InterviewAnswerScalarFieldEnum[]
  }

  /**
   * InterviewAnswer findMany
   */
  export type InterviewAnswerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * Filter, which InterviewAnswers to fetch.
     */
    where?: InterviewAnswerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewAnswers to fetch.
     */
    orderBy?: InterviewAnswerOrderByWithRelationInput | InterviewAnswerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InterviewAnswers.
     */
    cursor?: InterviewAnswerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewAnswers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewAnswers.
     */
    skip?: number
    distinct?: InterviewAnswerScalarFieldEnum | InterviewAnswerScalarFieldEnum[]
  }

  /**
   * InterviewAnswer create
   */
  export type InterviewAnswerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * The data needed to create a InterviewAnswer.
     */
    data: XOR<InterviewAnswerCreateInput, InterviewAnswerUncheckedCreateInput>
  }

  /**
   * InterviewAnswer createMany
   */
  export type InterviewAnswerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InterviewAnswers.
     */
    data: InterviewAnswerCreateManyInput | InterviewAnswerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InterviewAnswer createManyAndReturn
   */
  export type InterviewAnswerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * The data used to create many InterviewAnswers.
     */
    data: InterviewAnswerCreateManyInput | InterviewAnswerCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewAnswer update
   */
  export type InterviewAnswerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * The data needed to update a InterviewAnswer.
     */
    data: XOR<InterviewAnswerUpdateInput, InterviewAnswerUncheckedUpdateInput>
    /**
     * Choose, which InterviewAnswer to update.
     */
    where: InterviewAnswerWhereUniqueInput
  }

  /**
   * InterviewAnswer updateMany
   */
  export type InterviewAnswerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InterviewAnswers.
     */
    data: XOR<InterviewAnswerUpdateManyMutationInput, InterviewAnswerUncheckedUpdateManyInput>
    /**
     * Filter which InterviewAnswers to update
     */
    where?: InterviewAnswerWhereInput
    /**
     * Limit how many InterviewAnswers to update.
     */
    limit?: number
  }

  /**
   * InterviewAnswer updateManyAndReturn
   */
  export type InterviewAnswerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * The data used to update InterviewAnswers.
     */
    data: XOR<InterviewAnswerUpdateManyMutationInput, InterviewAnswerUncheckedUpdateManyInput>
    /**
     * Filter which InterviewAnswers to update
     */
    where?: InterviewAnswerWhereInput
    /**
     * Limit how many InterviewAnswers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewAnswer upsert
   */
  export type InterviewAnswerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * The filter to search for the InterviewAnswer to update in case it exists.
     */
    where: InterviewAnswerWhereUniqueInput
    /**
     * In case the InterviewAnswer found by the `where` argument doesn't exist, create a new InterviewAnswer with this data.
     */
    create: XOR<InterviewAnswerCreateInput, InterviewAnswerUncheckedCreateInput>
    /**
     * In case the InterviewAnswer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InterviewAnswerUpdateInput, InterviewAnswerUncheckedUpdateInput>
  }

  /**
   * InterviewAnswer delete
   */
  export type InterviewAnswerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
    /**
     * Filter which InterviewAnswer to delete.
     */
    where: InterviewAnswerWhereUniqueInput
  }

  /**
   * InterviewAnswer deleteMany
   */
  export type InterviewAnswerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewAnswers to delete
     */
    where?: InterviewAnswerWhereInput
    /**
     * Limit how many InterviewAnswers to delete.
     */
    limit?: number
  }

  /**
   * InterviewAnswer.evaluation
   */
  export type InterviewAnswer$evaluationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    where?: InterviewEvaluationWhereInput
  }

  /**
   * InterviewAnswer without action
   */
  export type InterviewAnswerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewAnswer
     */
    select?: InterviewAnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewAnswer
     */
    omit?: InterviewAnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewAnswerInclude<ExtArgs> | null
  }


  /**
   * Model InterviewEvaluation
   */

  export type AggregateInterviewEvaluation = {
    _count: InterviewEvaluationCountAggregateOutputType | null
    _avg: InterviewEvaluationAvgAggregateOutputType | null
    _sum: InterviewEvaluationSumAggregateOutputType | null
    _min: InterviewEvaluationMinAggregateOutputType | null
    _max: InterviewEvaluationMaxAggregateOutputType | null
  }

  export type InterviewEvaluationAvgAggregateOutputType = {
    overallScore: number | null
    technicalCorrectness: number | null
    problemSolving: number | null
    communication: number | null
    relevance: number | null
    depthOfKnowledge: number | null
  }

  export type InterviewEvaluationSumAggregateOutputType = {
    overallScore: number | null
    technicalCorrectness: number | null
    problemSolving: number | null
    communication: number | null
    relevance: number | null
    depthOfKnowledge: number | null
  }

  export type InterviewEvaluationMinAggregateOutputType = {
    id: string | null
    interviewId: string | null
    answerId: string | null
    overallScore: number | null
    technicalCorrectness: number | null
    problemSolving: number | null
    communication: number | null
    relevance: number | null
    depthOfKnowledge: number | null
    explanation: string | null
    modelUsed: string | null
    createdAt: Date | null
  }

  export type InterviewEvaluationMaxAggregateOutputType = {
    id: string | null
    interviewId: string | null
    answerId: string | null
    overallScore: number | null
    technicalCorrectness: number | null
    problemSolving: number | null
    communication: number | null
    relevance: number | null
    depthOfKnowledge: number | null
    explanation: string | null
    modelUsed: string | null
    createdAt: Date | null
  }

  export type InterviewEvaluationCountAggregateOutputType = {
    id: number
    interviewId: number
    answerId: number
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: number
    strengths: number
    weaknesses: number
    suggestedImprovements: number
    modelUsed: number
    createdAt: number
    _all: number
  }


  export type InterviewEvaluationAvgAggregateInputType = {
    overallScore?: true
    technicalCorrectness?: true
    problemSolving?: true
    communication?: true
    relevance?: true
    depthOfKnowledge?: true
  }

  export type InterviewEvaluationSumAggregateInputType = {
    overallScore?: true
    technicalCorrectness?: true
    problemSolving?: true
    communication?: true
    relevance?: true
    depthOfKnowledge?: true
  }

  export type InterviewEvaluationMinAggregateInputType = {
    id?: true
    interviewId?: true
    answerId?: true
    overallScore?: true
    technicalCorrectness?: true
    problemSolving?: true
    communication?: true
    relevance?: true
    depthOfKnowledge?: true
    explanation?: true
    modelUsed?: true
    createdAt?: true
  }

  export type InterviewEvaluationMaxAggregateInputType = {
    id?: true
    interviewId?: true
    answerId?: true
    overallScore?: true
    technicalCorrectness?: true
    problemSolving?: true
    communication?: true
    relevance?: true
    depthOfKnowledge?: true
    explanation?: true
    modelUsed?: true
    createdAt?: true
  }

  export type InterviewEvaluationCountAggregateInputType = {
    id?: true
    interviewId?: true
    answerId?: true
    overallScore?: true
    technicalCorrectness?: true
    problemSolving?: true
    communication?: true
    relevance?: true
    depthOfKnowledge?: true
    explanation?: true
    strengths?: true
    weaknesses?: true
    suggestedImprovements?: true
    modelUsed?: true
    createdAt?: true
    _all?: true
  }

  export type InterviewEvaluationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewEvaluation to aggregate.
     */
    where?: InterviewEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewEvaluations to fetch.
     */
    orderBy?: InterviewEvaluationOrderByWithRelationInput | InterviewEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InterviewEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InterviewEvaluations
    **/
    _count?: true | InterviewEvaluationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InterviewEvaluationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InterviewEvaluationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InterviewEvaluationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InterviewEvaluationMaxAggregateInputType
  }

  export type GetInterviewEvaluationAggregateType<T extends InterviewEvaluationAggregateArgs> = {
        [P in keyof T & keyof AggregateInterviewEvaluation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInterviewEvaluation[P]>
      : GetScalarType<T[P], AggregateInterviewEvaluation[P]>
  }




  export type InterviewEvaluationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewEvaluationWhereInput
    orderBy?: InterviewEvaluationOrderByWithAggregationInput | InterviewEvaluationOrderByWithAggregationInput[]
    by: InterviewEvaluationScalarFieldEnum[] | InterviewEvaluationScalarFieldEnum
    having?: InterviewEvaluationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InterviewEvaluationCountAggregateInputType | true
    _avg?: InterviewEvaluationAvgAggregateInputType
    _sum?: InterviewEvaluationSumAggregateInputType
    _min?: InterviewEvaluationMinAggregateInputType
    _max?: InterviewEvaluationMaxAggregateInputType
  }

  export type InterviewEvaluationGroupByOutputType = {
    id: string
    interviewId: string
    answerId: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonValue
    weaknesses: JsonValue
    suggestedImprovements: JsonValue
    modelUsed: string
    createdAt: Date
    _count: InterviewEvaluationCountAggregateOutputType | null
    _avg: InterviewEvaluationAvgAggregateOutputType | null
    _sum: InterviewEvaluationSumAggregateOutputType | null
    _min: InterviewEvaluationMinAggregateOutputType | null
    _max: InterviewEvaluationMaxAggregateOutputType | null
  }

  type GetInterviewEvaluationGroupByPayload<T extends InterviewEvaluationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InterviewEvaluationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InterviewEvaluationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InterviewEvaluationGroupByOutputType[P]>
            : GetScalarType<T[P], InterviewEvaluationGroupByOutputType[P]>
        }
      >
    >


  export type InterviewEvaluationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    answerId?: boolean
    overallScore?: boolean
    technicalCorrectness?: boolean
    problemSolving?: boolean
    communication?: boolean
    relevance?: boolean
    depthOfKnowledge?: boolean
    explanation?: boolean
    strengths?: boolean
    weaknesses?: boolean
    suggestedImprovements?: boolean
    modelUsed?: boolean
    createdAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    answer?: boolean | InterviewAnswerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewEvaluation"]>

  export type InterviewEvaluationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    answerId?: boolean
    overallScore?: boolean
    technicalCorrectness?: boolean
    problemSolving?: boolean
    communication?: boolean
    relevance?: boolean
    depthOfKnowledge?: boolean
    explanation?: boolean
    strengths?: boolean
    weaknesses?: boolean
    suggestedImprovements?: boolean
    modelUsed?: boolean
    createdAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    answer?: boolean | InterviewAnswerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewEvaluation"]>

  export type InterviewEvaluationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    interviewId?: boolean
    answerId?: boolean
    overallScore?: boolean
    technicalCorrectness?: boolean
    problemSolving?: boolean
    communication?: boolean
    relevance?: boolean
    depthOfKnowledge?: boolean
    explanation?: boolean
    strengths?: boolean
    weaknesses?: boolean
    suggestedImprovements?: boolean
    modelUsed?: boolean
    createdAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    answer?: boolean | InterviewAnswerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewEvaluation"]>

  export type InterviewEvaluationSelectScalar = {
    id?: boolean
    interviewId?: boolean
    answerId?: boolean
    overallScore?: boolean
    technicalCorrectness?: boolean
    problemSolving?: boolean
    communication?: boolean
    relevance?: boolean
    depthOfKnowledge?: boolean
    explanation?: boolean
    strengths?: boolean
    weaknesses?: boolean
    suggestedImprovements?: boolean
    modelUsed?: boolean
    createdAt?: boolean
  }

  export type InterviewEvaluationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "interviewId" | "answerId" | "overallScore" | "technicalCorrectness" | "problemSolving" | "communication" | "relevance" | "depthOfKnowledge" | "explanation" | "strengths" | "weaknesses" | "suggestedImprovements" | "modelUsed" | "createdAt", ExtArgs["result"]["interviewEvaluation"]>
  export type InterviewEvaluationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    answer?: boolean | InterviewAnswerDefaultArgs<ExtArgs>
  }
  export type InterviewEvaluationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    answer?: boolean | InterviewAnswerDefaultArgs<ExtArgs>
  }
  export type InterviewEvaluationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
    answer?: boolean | InterviewAnswerDefaultArgs<ExtArgs>
  }

  export type $InterviewEvaluationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InterviewEvaluation"
    objects: {
      interview: Prisma.$InterviewPayload<ExtArgs>
      answer: Prisma.$InterviewAnswerPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      interviewId: string
      answerId: string
      overallScore: number
      technicalCorrectness: number
      problemSolving: number
      communication: number
      relevance: number
      depthOfKnowledge: number
      explanation: string
      strengths: Prisma.JsonValue
      weaknesses: Prisma.JsonValue
      suggestedImprovements: Prisma.JsonValue
      modelUsed: string
      createdAt: Date
    }, ExtArgs["result"]["interviewEvaluation"]>
    composites: {}
  }

  type InterviewEvaluationGetPayload<S extends boolean | null | undefined | InterviewEvaluationDefaultArgs> = $Result.GetResult<Prisma.$InterviewEvaluationPayload, S>

  type InterviewEvaluationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InterviewEvaluationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InterviewEvaluationCountAggregateInputType | true
    }

  export interface InterviewEvaluationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InterviewEvaluation'], meta: { name: 'InterviewEvaluation' } }
    /**
     * Find zero or one InterviewEvaluation that matches the filter.
     * @param {InterviewEvaluationFindUniqueArgs} args - Arguments to find a InterviewEvaluation
     * @example
     * // Get one InterviewEvaluation
     * const interviewEvaluation = await prisma.interviewEvaluation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InterviewEvaluationFindUniqueArgs>(args: SelectSubset<T, InterviewEvaluationFindUniqueArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InterviewEvaluation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InterviewEvaluationFindUniqueOrThrowArgs} args - Arguments to find a InterviewEvaluation
     * @example
     * // Get one InterviewEvaluation
     * const interviewEvaluation = await prisma.interviewEvaluation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InterviewEvaluationFindUniqueOrThrowArgs>(args: SelectSubset<T, InterviewEvaluationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewEvaluation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewEvaluationFindFirstArgs} args - Arguments to find a InterviewEvaluation
     * @example
     * // Get one InterviewEvaluation
     * const interviewEvaluation = await prisma.interviewEvaluation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InterviewEvaluationFindFirstArgs>(args?: SelectSubset<T, InterviewEvaluationFindFirstArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewEvaluation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewEvaluationFindFirstOrThrowArgs} args - Arguments to find a InterviewEvaluation
     * @example
     * // Get one InterviewEvaluation
     * const interviewEvaluation = await prisma.interviewEvaluation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InterviewEvaluationFindFirstOrThrowArgs>(args?: SelectSubset<T, InterviewEvaluationFindFirstOrThrowArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InterviewEvaluations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewEvaluationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InterviewEvaluations
     * const interviewEvaluations = await prisma.interviewEvaluation.findMany()
     * 
     * // Get first 10 InterviewEvaluations
     * const interviewEvaluations = await prisma.interviewEvaluation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const interviewEvaluationWithIdOnly = await prisma.interviewEvaluation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InterviewEvaluationFindManyArgs>(args?: SelectSubset<T, InterviewEvaluationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InterviewEvaluation.
     * @param {InterviewEvaluationCreateArgs} args - Arguments to create a InterviewEvaluation.
     * @example
     * // Create one InterviewEvaluation
     * const InterviewEvaluation = await prisma.interviewEvaluation.create({
     *   data: {
     *     // ... data to create a InterviewEvaluation
     *   }
     * })
     * 
     */
    create<T extends InterviewEvaluationCreateArgs>(args: SelectSubset<T, InterviewEvaluationCreateArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InterviewEvaluations.
     * @param {InterviewEvaluationCreateManyArgs} args - Arguments to create many InterviewEvaluations.
     * @example
     * // Create many InterviewEvaluations
     * const interviewEvaluation = await prisma.interviewEvaluation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InterviewEvaluationCreateManyArgs>(args?: SelectSubset<T, InterviewEvaluationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InterviewEvaluations and returns the data saved in the database.
     * @param {InterviewEvaluationCreateManyAndReturnArgs} args - Arguments to create many InterviewEvaluations.
     * @example
     * // Create many InterviewEvaluations
     * const interviewEvaluation = await prisma.interviewEvaluation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InterviewEvaluations and only return the `id`
     * const interviewEvaluationWithIdOnly = await prisma.interviewEvaluation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InterviewEvaluationCreateManyAndReturnArgs>(args?: SelectSubset<T, InterviewEvaluationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InterviewEvaluation.
     * @param {InterviewEvaluationDeleteArgs} args - Arguments to delete one InterviewEvaluation.
     * @example
     * // Delete one InterviewEvaluation
     * const InterviewEvaluation = await prisma.interviewEvaluation.delete({
     *   where: {
     *     // ... filter to delete one InterviewEvaluation
     *   }
     * })
     * 
     */
    delete<T extends InterviewEvaluationDeleteArgs>(args: SelectSubset<T, InterviewEvaluationDeleteArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InterviewEvaluation.
     * @param {InterviewEvaluationUpdateArgs} args - Arguments to update one InterviewEvaluation.
     * @example
     * // Update one InterviewEvaluation
     * const interviewEvaluation = await prisma.interviewEvaluation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InterviewEvaluationUpdateArgs>(args: SelectSubset<T, InterviewEvaluationUpdateArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InterviewEvaluations.
     * @param {InterviewEvaluationDeleteManyArgs} args - Arguments to filter InterviewEvaluations to delete.
     * @example
     * // Delete a few InterviewEvaluations
     * const { count } = await prisma.interviewEvaluation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InterviewEvaluationDeleteManyArgs>(args?: SelectSubset<T, InterviewEvaluationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewEvaluationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InterviewEvaluations
     * const interviewEvaluation = await prisma.interviewEvaluation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InterviewEvaluationUpdateManyArgs>(args: SelectSubset<T, InterviewEvaluationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewEvaluations and returns the data updated in the database.
     * @param {InterviewEvaluationUpdateManyAndReturnArgs} args - Arguments to update many InterviewEvaluations.
     * @example
     * // Update many InterviewEvaluations
     * const interviewEvaluation = await prisma.interviewEvaluation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InterviewEvaluations and only return the `id`
     * const interviewEvaluationWithIdOnly = await prisma.interviewEvaluation.updateManyAndReturn({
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
    updateManyAndReturn<T extends InterviewEvaluationUpdateManyAndReturnArgs>(args: SelectSubset<T, InterviewEvaluationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InterviewEvaluation.
     * @param {InterviewEvaluationUpsertArgs} args - Arguments to update or create a InterviewEvaluation.
     * @example
     * // Update or create a InterviewEvaluation
     * const interviewEvaluation = await prisma.interviewEvaluation.upsert({
     *   create: {
     *     // ... data to create a InterviewEvaluation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InterviewEvaluation we want to update
     *   }
     * })
     */
    upsert<T extends InterviewEvaluationUpsertArgs>(args: SelectSubset<T, InterviewEvaluationUpsertArgs<ExtArgs>>): Prisma__InterviewEvaluationClient<$Result.GetResult<Prisma.$InterviewEvaluationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InterviewEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewEvaluationCountArgs} args - Arguments to filter InterviewEvaluations to count.
     * @example
     * // Count the number of InterviewEvaluations
     * const count = await prisma.interviewEvaluation.count({
     *   where: {
     *     // ... the filter for the InterviewEvaluations we want to count
     *   }
     * })
    **/
    count<T extends InterviewEvaluationCountArgs>(
      args?: Subset<T, InterviewEvaluationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InterviewEvaluationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InterviewEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewEvaluationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InterviewEvaluationAggregateArgs>(args: Subset<T, InterviewEvaluationAggregateArgs>): Prisma.PrismaPromise<GetInterviewEvaluationAggregateType<T>>

    /**
     * Group by InterviewEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewEvaluationGroupByArgs} args - Group by arguments.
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
      T extends InterviewEvaluationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InterviewEvaluationGroupByArgs['orderBy'] }
        : { orderBy?: InterviewEvaluationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, InterviewEvaluationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInterviewEvaluationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InterviewEvaluation model
   */
  readonly fields: InterviewEvaluationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InterviewEvaluation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InterviewEvaluationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    interview<T extends InterviewDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewDefaultArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    answer<T extends InterviewAnswerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewAnswerDefaultArgs<ExtArgs>>): Prisma__InterviewAnswerClient<$Result.GetResult<Prisma.$InterviewAnswerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the InterviewEvaluation model
   */
  interface InterviewEvaluationFieldRefs {
    readonly id: FieldRef<"InterviewEvaluation", 'String'>
    readonly interviewId: FieldRef<"InterviewEvaluation", 'String'>
    readonly answerId: FieldRef<"InterviewEvaluation", 'String'>
    readonly overallScore: FieldRef<"InterviewEvaluation", 'Float'>
    readonly technicalCorrectness: FieldRef<"InterviewEvaluation", 'Float'>
    readonly problemSolving: FieldRef<"InterviewEvaluation", 'Float'>
    readonly communication: FieldRef<"InterviewEvaluation", 'Float'>
    readonly relevance: FieldRef<"InterviewEvaluation", 'Float'>
    readonly depthOfKnowledge: FieldRef<"InterviewEvaluation", 'Float'>
    readonly explanation: FieldRef<"InterviewEvaluation", 'String'>
    readonly strengths: FieldRef<"InterviewEvaluation", 'Json'>
    readonly weaknesses: FieldRef<"InterviewEvaluation", 'Json'>
    readonly suggestedImprovements: FieldRef<"InterviewEvaluation", 'Json'>
    readonly modelUsed: FieldRef<"InterviewEvaluation", 'String'>
    readonly createdAt: FieldRef<"InterviewEvaluation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InterviewEvaluation findUnique
   */
  export type InterviewEvaluationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which InterviewEvaluation to fetch.
     */
    where: InterviewEvaluationWhereUniqueInput
  }

  /**
   * InterviewEvaluation findUniqueOrThrow
   */
  export type InterviewEvaluationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which InterviewEvaluation to fetch.
     */
    where: InterviewEvaluationWhereUniqueInput
  }

  /**
   * InterviewEvaluation findFirst
   */
  export type InterviewEvaluationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which InterviewEvaluation to fetch.
     */
    where?: InterviewEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewEvaluations to fetch.
     */
    orderBy?: InterviewEvaluationOrderByWithRelationInput | InterviewEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewEvaluations.
     */
    cursor?: InterviewEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewEvaluations.
     */
    distinct?: InterviewEvaluationScalarFieldEnum | InterviewEvaluationScalarFieldEnum[]
  }

  /**
   * InterviewEvaluation findFirstOrThrow
   */
  export type InterviewEvaluationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which InterviewEvaluation to fetch.
     */
    where?: InterviewEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewEvaluations to fetch.
     */
    orderBy?: InterviewEvaluationOrderByWithRelationInput | InterviewEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewEvaluations.
     */
    cursor?: InterviewEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewEvaluations.
     */
    distinct?: InterviewEvaluationScalarFieldEnum | InterviewEvaluationScalarFieldEnum[]
  }

  /**
   * InterviewEvaluation findMany
   */
  export type InterviewEvaluationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which InterviewEvaluations to fetch.
     */
    where?: InterviewEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewEvaluations to fetch.
     */
    orderBy?: InterviewEvaluationOrderByWithRelationInput | InterviewEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InterviewEvaluations.
     */
    cursor?: InterviewEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewEvaluations.
     */
    skip?: number
    distinct?: InterviewEvaluationScalarFieldEnum | InterviewEvaluationScalarFieldEnum[]
  }

  /**
   * InterviewEvaluation create
   */
  export type InterviewEvaluationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to create a InterviewEvaluation.
     */
    data: XOR<InterviewEvaluationCreateInput, InterviewEvaluationUncheckedCreateInput>
  }

  /**
   * InterviewEvaluation createMany
   */
  export type InterviewEvaluationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InterviewEvaluations.
     */
    data: InterviewEvaluationCreateManyInput | InterviewEvaluationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InterviewEvaluation createManyAndReturn
   */
  export type InterviewEvaluationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * The data used to create many InterviewEvaluations.
     */
    data: InterviewEvaluationCreateManyInput | InterviewEvaluationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewEvaluation update
   */
  export type InterviewEvaluationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to update a InterviewEvaluation.
     */
    data: XOR<InterviewEvaluationUpdateInput, InterviewEvaluationUncheckedUpdateInput>
    /**
     * Choose, which InterviewEvaluation to update.
     */
    where: InterviewEvaluationWhereUniqueInput
  }

  /**
   * InterviewEvaluation updateMany
   */
  export type InterviewEvaluationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InterviewEvaluations.
     */
    data: XOR<InterviewEvaluationUpdateManyMutationInput, InterviewEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which InterviewEvaluations to update
     */
    where?: InterviewEvaluationWhereInput
    /**
     * Limit how many InterviewEvaluations to update.
     */
    limit?: number
  }

  /**
   * InterviewEvaluation updateManyAndReturn
   */
  export type InterviewEvaluationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * The data used to update InterviewEvaluations.
     */
    data: XOR<InterviewEvaluationUpdateManyMutationInput, InterviewEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which InterviewEvaluations to update
     */
    where?: InterviewEvaluationWhereInput
    /**
     * Limit how many InterviewEvaluations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewEvaluation upsert
   */
  export type InterviewEvaluationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * The filter to search for the InterviewEvaluation to update in case it exists.
     */
    where: InterviewEvaluationWhereUniqueInput
    /**
     * In case the InterviewEvaluation found by the `where` argument doesn't exist, create a new InterviewEvaluation with this data.
     */
    create: XOR<InterviewEvaluationCreateInput, InterviewEvaluationUncheckedCreateInput>
    /**
     * In case the InterviewEvaluation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InterviewEvaluationUpdateInput, InterviewEvaluationUncheckedUpdateInput>
  }

  /**
   * InterviewEvaluation delete
   */
  export type InterviewEvaluationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
    /**
     * Filter which InterviewEvaluation to delete.
     */
    where: InterviewEvaluationWhereUniqueInput
  }

  /**
   * InterviewEvaluation deleteMany
   */
  export type InterviewEvaluationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewEvaluations to delete
     */
    where?: InterviewEvaluationWhereInput
    /**
     * Limit how many InterviewEvaluations to delete.
     */
    limit?: number
  }

  /**
   * InterviewEvaluation without action
   */
  export type InterviewEvaluationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewEvaluation
     */
    select?: InterviewEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewEvaluation
     */
    omit?: InterviewEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewEvaluationInclude<ExtArgs> | null
  }


  /**
   * Model InterviewReport
   */

  export type AggregateInterviewReport = {
    _count: InterviewReportCountAggregateOutputType | null
    _avg: InterviewReportAvgAggregateOutputType | null
    _sum: InterviewReportSumAggregateOutputType | null
    _min: InterviewReportMinAggregateOutputType | null
    _max: InterviewReportMaxAggregateOutputType | null
  }

  export type InterviewReportAvgAggregateOutputType = {
    averageScore: number | null
  }

  export type InterviewReportSumAggregateOutputType = {
    averageScore: number | null
  }

  export type InterviewReportMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    interviewId: string | null
    averageScore: number | null
    executiveSummary: string | null
    recommendationNote: string | null
    generatedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InterviewReportMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    interviewId: string | null
    averageScore: number | null
    executiveSummary: string | null
    recommendationNote: string | null
    generatedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InterviewReportCountAggregateOutputType = {
    id: number
    companyId: number
    interviewId: number
    averageScore: number
    executiveSummary: number
    strengthsSummary: number
    areasOfConcern: number
    recommendationNote: number
    generatedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InterviewReportAvgAggregateInputType = {
    averageScore?: true
  }

  export type InterviewReportSumAggregateInputType = {
    averageScore?: true
  }

  export type InterviewReportMinAggregateInputType = {
    id?: true
    companyId?: true
    interviewId?: true
    averageScore?: true
    executiveSummary?: true
    recommendationNote?: true
    generatedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InterviewReportMaxAggregateInputType = {
    id?: true
    companyId?: true
    interviewId?: true
    averageScore?: true
    executiveSummary?: true
    recommendationNote?: true
    generatedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InterviewReportCountAggregateInputType = {
    id?: true
    companyId?: true
    interviewId?: true
    averageScore?: true
    executiveSummary?: true
    strengthsSummary?: true
    areasOfConcern?: true
    recommendationNote?: true
    generatedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InterviewReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewReport to aggregate.
     */
    where?: InterviewReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewReports to fetch.
     */
    orderBy?: InterviewReportOrderByWithRelationInput | InterviewReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InterviewReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InterviewReports
    **/
    _count?: true | InterviewReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InterviewReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InterviewReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InterviewReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InterviewReportMaxAggregateInputType
  }

  export type GetInterviewReportAggregateType<T extends InterviewReportAggregateArgs> = {
        [P in keyof T & keyof AggregateInterviewReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInterviewReport[P]>
      : GetScalarType<T[P], AggregateInterviewReport[P]>
  }




  export type InterviewReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewReportWhereInput
    orderBy?: InterviewReportOrderByWithAggregationInput | InterviewReportOrderByWithAggregationInput[]
    by: InterviewReportScalarFieldEnum[] | InterviewReportScalarFieldEnum
    having?: InterviewReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InterviewReportCountAggregateInputType | true
    _avg?: InterviewReportAvgAggregateInputType
    _sum?: InterviewReportSumAggregateInputType
    _min?: InterviewReportMinAggregateInputType
    _max?: InterviewReportMaxAggregateInputType
  }

  export type InterviewReportGroupByOutputType = {
    id: string
    companyId: string
    interviewId: string
    averageScore: number
    executiveSummary: string
    strengthsSummary: JsonValue
    areasOfConcern: JsonValue
    recommendationNote: string
    generatedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: InterviewReportCountAggregateOutputType | null
    _avg: InterviewReportAvgAggregateOutputType | null
    _sum: InterviewReportSumAggregateOutputType | null
    _min: InterviewReportMinAggregateOutputType | null
    _max: InterviewReportMaxAggregateOutputType | null
  }

  type GetInterviewReportGroupByPayload<T extends InterviewReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InterviewReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InterviewReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InterviewReportGroupByOutputType[P]>
            : GetScalarType<T[P], InterviewReportGroupByOutputType[P]>
        }
      >
    >


  export type InterviewReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    interviewId?: boolean
    averageScore?: boolean
    executiveSummary?: boolean
    strengthsSummary?: boolean
    areasOfConcern?: boolean
    recommendationNote?: boolean
    generatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewReport"]>

  export type InterviewReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    interviewId?: boolean
    averageScore?: boolean
    executiveSummary?: boolean
    strengthsSummary?: boolean
    areasOfConcern?: boolean
    recommendationNote?: boolean
    generatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewReport"]>

  export type InterviewReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    interviewId?: boolean
    averageScore?: boolean
    executiveSummary?: boolean
    strengthsSummary?: boolean
    areasOfConcern?: boolean
    recommendationNote?: boolean
    generatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewReport"]>

  export type InterviewReportSelectScalar = {
    id?: boolean
    companyId?: boolean
    interviewId?: boolean
    averageScore?: boolean
    executiveSummary?: boolean
    strengthsSummary?: boolean
    areasOfConcern?: boolean
    recommendationNote?: boolean
    generatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InterviewReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "interviewId" | "averageScore" | "executiveSummary" | "strengthsSummary" | "areasOfConcern" | "recommendationNote" | "generatedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["interviewReport"]>
  export type InterviewReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }
  export type InterviewReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }
  export type InterviewReportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    interview?: boolean | InterviewDefaultArgs<ExtArgs>
  }

  export type $InterviewReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InterviewReport"
    objects: {
      interview: Prisma.$InterviewPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      interviewId: string
      averageScore: number
      executiveSummary: string
      strengthsSummary: Prisma.JsonValue
      areasOfConcern: Prisma.JsonValue
      recommendationNote: string
      generatedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["interviewReport"]>
    composites: {}
  }

  type InterviewReportGetPayload<S extends boolean | null | undefined | InterviewReportDefaultArgs> = $Result.GetResult<Prisma.$InterviewReportPayload, S>

  type InterviewReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InterviewReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InterviewReportCountAggregateInputType | true
    }

  export interface InterviewReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InterviewReport'], meta: { name: 'InterviewReport' } }
    /**
     * Find zero or one InterviewReport that matches the filter.
     * @param {InterviewReportFindUniqueArgs} args - Arguments to find a InterviewReport
     * @example
     * // Get one InterviewReport
     * const interviewReport = await prisma.interviewReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InterviewReportFindUniqueArgs>(args: SelectSubset<T, InterviewReportFindUniqueArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InterviewReport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InterviewReportFindUniqueOrThrowArgs} args - Arguments to find a InterviewReport
     * @example
     * // Get one InterviewReport
     * const interviewReport = await prisma.interviewReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InterviewReportFindUniqueOrThrowArgs>(args: SelectSubset<T, InterviewReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewReportFindFirstArgs} args - Arguments to find a InterviewReport
     * @example
     * // Get one InterviewReport
     * const interviewReport = await prisma.interviewReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InterviewReportFindFirstArgs>(args?: SelectSubset<T, InterviewReportFindFirstArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewReportFindFirstOrThrowArgs} args - Arguments to find a InterviewReport
     * @example
     * // Get one InterviewReport
     * const interviewReport = await prisma.interviewReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InterviewReportFindFirstOrThrowArgs>(args?: SelectSubset<T, InterviewReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InterviewReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InterviewReports
     * const interviewReports = await prisma.interviewReport.findMany()
     * 
     * // Get first 10 InterviewReports
     * const interviewReports = await prisma.interviewReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const interviewReportWithIdOnly = await prisma.interviewReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InterviewReportFindManyArgs>(args?: SelectSubset<T, InterviewReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InterviewReport.
     * @param {InterviewReportCreateArgs} args - Arguments to create a InterviewReport.
     * @example
     * // Create one InterviewReport
     * const InterviewReport = await prisma.interviewReport.create({
     *   data: {
     *     // ... data to create a InterviewReport
     *   }
     * })
     * 
     */
    create<T extends InterviewReportCreateArgs>(args: SelectSubset<T, InterviewReportCreateArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InterviewReports.
     * @param {InterviewReportCreateManyArgs} args - Arguments to create many InterviewReports.
     * @example
     * // Create many InterviewReports
     * const interviewReport = await prisma.interviewReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InterviewReportCreateManyArgs>(args?: SelectSubset<T, InterviewReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InterviewReports and returns the data saved in the database.
     * @param {InterviewReportCreateManyAndReturnArgs} args - Arguments to create many InterviewReports.
     * @example
     * // Create many InterviewReports
     * const interviewReport = await prisma.interviewReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InterviewReports and only return the `id`
     * const interviewReportWithIdOnly = await prisma.interviewReport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InterviewReportCreateManyAndReturnArgs>(args?: SelectSubset<T, InterviewReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InterviewReport.
     * @param {InterviewReportDeleteArgs} args - Arguments to delete one InterviewReport.
     * @example
     * // Delete one InterviewReport
     * const InterviewReport = await prisma.interviewReport.delete({
     *   where: {
     *     // ... filter to delete one InterviewReport
     *   }
     * })
     * 
     */
    delete<T extends InterviewReportDeleteArgs>(args: SelectSubset<T, InterviewReportDeleteArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InterviewReport.
     * @param {InterviewReportUpdateArgs} args - Arguments to update one InterviewReport.
     * @example
     * // Update one InterviewReport
     * const interviewReport = await prisma.interviewReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InterviewReportUpdateArgs>(args: SelectSubset<T, InterviewReportUpdateArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InterviewReports.
     * @param {InterviewReportDeleteManyArgs} args - Arguments to filter InterviewReports to delete.
     * @example
     * // Delete a few InterviewReports
     * const { count } = await prisma.interviewReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InterviewReportDeleteManyArgs>(args?: SelectSubset<T, InterviewReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InterviewReports
     * const interviewReport = await prisma.interviewReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InterviewReportUpdateManyArgs>(args: SelectSubset<T, InterviewReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewReports and returns the data updated in the database.
     * @param {InterviewReportUpdateManyAndReturnArgs} args - Arguments to update many InterviewReports.
     * @example
     * // Update many InterviewReports
     * const interviewReport = await prisma.interviewReport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InterviewReports and only return the `id`
     * const interviewReportWithIdOnly = await prisma.interviewReport.updateManyAndReturn({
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
    updateManyAndReturn<T extends InterviewReportUpdateManyAndReturnArgs>(args: SelectSubset<T, InterviewReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InterviewReport.
     * @param {InterviewReportUpsertArgs} args - Arguments to update or create a InterviewReport.
     * @example
     * // Update or create a InterviewReport
     * const interviewReport = await prisma.interviewReport.upsert({
     *   create: {
     *     // ... data to create a InterviewReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InterviewReport we want to update
     *   }
     * })
     */
    upsert<T extends InterviewReportUpsertArgs>(args: SelectSubset<T, InterviewReportUpsertArgs<ExtArgs>>): Prisma__InterviewReportClient<$Result.GetResult<Prisma.$InterviewReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InterviewReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewReportCountArgs} args - Arguments to filter InterviewReports to count.
     * @example
     * // Count the number of InterviewReports
     * const count = await prisma.interviewReport.count({
     *   where: {
     *     // ... the filter for the InterviewReports we want to count
     *   }
     * })
    **/
    count<T extends InterviewReportCountArgs>(
      args?: Subset<T, InterviewReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InterviewReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InterviewReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InterviewReportAggregateArgs>(args: Subset<T, InterviewReportAggregateArgs>): Prisma.PrismaPromise<GetInterviewReportAggregateType<T>>

    /**
     * Group by InterviewReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewReportGroupByArgs} args - Group by arguments.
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
      T extends InterviewReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InterviewReportGroupByArgs['orderBy'] }
        : { orderBy?: InterviewReportGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, InterviewReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInterviewReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InterviewReport model
   */
  readonly fields: InterviewReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InterviewReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InterviewReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    interview<T extends InterviewDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewDefaultArgs<ExtArgs>>): Prisma__InterviewClient<$Result.GetResult<Prisma.$InterviewPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the InterviewReport model
   */
  interface InterviewReportFieldRefs {
    readonly id: FieldRef<"InterviewReport", 'String'>
    readonly companyId: FieldRef<"InterviewReport", 'String'>
    readonly interviewId: FieldRef<"InterviewReport", 'String'>
    readonly averageScore: FieldRef<"InterviewReport", 'Float'>
    readonly executiveSummary: FieldRef<"InterviewReport", 'String'>
    readonly strengthsSummary: FieldRef<"InterviewReport", 'Json'>
    readonly areasOfConcern: FieldRef<"InterviewReport", 'Json'>
    readonly recommendationNote: FieldRef<"InterviewReport", 'String'>
    readonly generatedAt: FieldRef<"InterviewReport", 'DateTime'>
    readonly createdAt: FieldRef<"InterviewReport", 'DateTime'>
    readonly updatedAt: FieldRef<"InterviewReport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InterviewReport findUnique
   */
  export type InterviewReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * Filter, which InterviewReport to fetch.
     */
    where: InterviewReportWhereUniqueInput
  }

  /**
   * InterviewReport findUniqueOrThrow
   */
  export type InterviewReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * Filter, which InterviewReport to fetch.
     */
    where: InterviewReportWhereUniqueInput
  }

  /**
   * InterviewReport findFirst
   */
  export type InterviewReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * Filter, which InterviewReport to fetch.
     */
    where?: InterviewReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewReports to fetch.
     */
    orderBy?: InterviewReportOrderByWithRelationInput | InterviewReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewReports.
     */
    cursor?: InterviewReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewReports.
     */
    distinct?: InterviewReportScalarFieldEnum | InterviewReportScalarFieldEnum[]
  }

  /**
   * InterviewReport findFirstOrThrow
   */
  export type InterviewReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * Filter, which InterviewReport to fetch.
     */
    where?: InterviewReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewReports to fetch.
     */
    orderBy?: InterviewReportOrderByWithRelationInput | InterviewReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewReports.
     */
    cursor?: InterviewReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewReports.
     */
    distinct?: InterviewReportScalarFieldEnum | InterviewReportScalarFieldEnum[]
  }

  /**
   * InterviewReport findMany
   */
  export type InterviewReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * Filter, which InterviewReports to fetch.
     */
    where?: InterviewReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewReports to fetch.
     */
    orderBy?: InterviewReportOrderByWithRelationInput | InterviewReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InterviewReports.
     */
    cursor?: InterviewReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewReports.
     */
    skip?: number
    distinct?: InterviewReportScalarFieldEnum | InterviewReportScalarFieldEnum[]
  }

  /**
   * InterviewReport create
   */
  export type InterviewReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * The data needed to create a InterviewReport.
     */
    data: XOR<InterviewReportCreateInput, InterviewReportUncheckedCreateInput>
  }

  /**
   * InterviewReport createMany
   */
  export type InterviewReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InterviewReports.
     */
    data: InterviewReportCreateManyInput | InterviewReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InterviewReport createManyAndReturn
   */
  export type InterviewReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * The data used to create many InterviewReports.
     */
    data: InterviewReportCreateManyInput | InterviewReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewReport update
   */
  export type InterviewReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * The data needed to update a InterviewReport.
     */
    data: XOR<InterviewReportUpdateInput, InterviewReportUncheckedUpdateInput>
    /**
     * Choose, which InterviewReport to update.
     */
    where: InterviewReportWhereUniqueInput
  }

  /**
   * InterviewReport updateMany
   */
  export type InterviewReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InterviewReports.
     */
    data: XOR<InterviewReportUpdateManyMutationInput, InterviewReportUncheckedUpdateManyInput>
    /**
     * Filter which InterviewReports to update
     */
    where?: InterviewReportWhereInput
    /**
     * Limit how many InterviewReports to update.
     */
    limit?: number
  }

  /**
   * InterviewReport updateManyAndReturn
   */
  export type InterviewReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * The data used to update InterviewReports.
     */
    data: XOR<InterviewReportUpdateManyMutationInput, InterviewReportUncheckedUpdateManyInput>
    /**
     * Filter which InterviewReports to update
     */
    where?: InterviewReportWhereInput
    /**
     * Limit how many InterviewReports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewReport upsert
   */
  export type InterviewReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * The filter to search for the InterviewReport to update in case it exists.
     */
    where: InterviewReportWhereUniqueInput
    /**
     * In case the InterviewReport found by the `where` argument doesn't exist, create a new InterviewReport with this data.
     */
    create: XOR<InterviewReportCreateInput, InterviewReportUncheckedCreateInput>
    /**
     * In case the InterviewReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InterviewReportUpdateInput, InterviewReportUncheckedUpdateInput>
  }

  /**
   * InterviewReport delete
   */
  export type InterviewReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
    /**
     * Filter which InterviewReport to delete.
     */
    where: InterviewReportWhereUniqueInput
  }

  /**
   * InterviewReport deleteMany
   */
  export type InterviewReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewReports to delete
     */
    where?: InterviewReportWhereInput
    /**
     * Limit how many InterviewReports to delete.
     */
    limit?: number
  }

  /**
   * InterviewReport without action
   */
  export type InterviewReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewReport
     */
    select?: InterviewReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewReport
     */
    omit?: InterviewReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewReportInclude<ExtArgs> | null
  }


  /**
   * Model Assessment
   */

  export type AggregateAssessment = {
    _count: AssessmentCountAggregateOutputType | null
    _avg: AssessmentAvgAggregateOutputType | null
    _sum: AssessmentSumAggregateOutputType | null
    _min: AssessmentMinAggregateOutputType | null
    _max: AssessmentMaxAggregateOutputType | null
  }

  export type AssessmentAvgAggregateOutputType = {
    durationMinutes: number | null
    mcqScore: number | null
    codingScore: number | null
    totalScore: number | null
  }

  export type AssessmentSumAggregateOutputType = {
    durationMinutes: number | null
    mcqScore: number | null
    codingScore: number | null
    totalScore: number | null
  }

  export type AssessmentMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    candidateId: string | null
    candidateUserId: string | null
    candidateEmail: string | null
    applicationId: string | null
    createdByUserId: string | null
    title: string | null
    description: string | null
    difficulty: $Enums.DifficultyLevel | null
    durationMinutes: number | null
    status: $Enums.AssessmentStatus | null
    mcqScore: number | null
    codingScore: number | null
    totalScore: number | null
    aiFeedback: string | null
    startedAt: Date | null
    submittedAt: Date | null
    evaluatedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AssessmentMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    jobId: string | null
    candidateId: string | null
    candidateUserId: string | null
    candidateEmail: string | null
    applicationId: string | null
    createdByUserId: string | null
    title: string | null
    description: string | null
    difficulty: $Enums.DifficultyLevel | null
    durationMinutes: number | null
    status: $Enums.AssessmentStatus | null
    mcqScore: number | null
    codingScore: number | null
    totalScore: number | null
    aiFeedback: string | null
    startedAt: Date | null
    submittedAt: Date | null
    evaluatedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AssessmentCountAggregateOutputType = {
    id: number
    companyId: number
    jobId: number
    candidateId: number
    candidateUserId: number
    candidateEmail: number
    applicationId: number
    createdByUserId: number
    title: number
    description: number
    difficulty: number
    durationMinutes: number
    allowedLanguages: number
    status: number
    mcqScore: number
    codingScore: number
    totalScore: number
    aiFeedback: number
    startedAt: number
    submittedAt: number
    evaluatedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AssessmentAvgAggregateInputType = {
    durationMinutes?: true
    mcqScore?: true
    codingScore?: true
    totalScore?: true
  }

  export type AssessmentSumAggregateInputType = {
    durationMinutes?: true
    mcqScore?: true
    codingScore?: true
    totalScore?: true
  }

  export type AssessmentMinAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    candidateUserId?: true
    candidateEmail?: true
    applicationId?: true
    createdByUserId?: true
    title?: true
    description?: true
    difficulty?: true
    durationMinutes?: true
    status?: true
    mcqScore?: true
    codingScore?: true
    totalScore?: true
    aiFeedback?: true
    startedAt?: true
    submittedAt?: true
    evaluatedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AssessmentMaxAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    candidateUserId?: true
    candidateEmail?: true
    applicationId?: true
    createdByUserId?: true
    title?: true
    description?: true
    difficulty?: true
    durationMinutes?: true
    status?: true
    mcqScore?: true
    codingScore?: true
    totalScore?: true
    aiFeedback?: true
    startedAt?: true
    submittedAt?: true
    evaluatedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AssessmentCountAggregateInputType = {
    id?: true
    companyId?: true
    jobId?: true
    candidateId?: true
    candidateUserId?: true
    candidateEmail?: true
    applicationId?: true
    createdByUserId?: true
    title?: true
    description?: true
    difficulty?: true
    durationMinutes?: true
    allowedLanguages?: true
    status?: true
    mcqScore?: true
    codingScore?: true
    totalScore?: true
    aiFeedback?: true
    startedAt?: true
    submittedAt?: true
    evaluatedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AssessmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Assessment to aggregate.
     */
    where?: AssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assessments to fetch.
     */
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Assessments
    **/
    _count?: true | AssessmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AssessmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AssessmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AssessmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AssessmentMaxAggregateInputType
  }

  export type GetAssessmentAggregateType<T extends AssessmentAggregateArgs> = {
        [P in keyof T & keyof AggregateAssessment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAssessment[P]>
      : GetScalarType<T[P], AggregateAssessment[P]>
  }




  export type AssessmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssessmentWhereInput
    orderBy?: AssessmentOrderByWithAggregationInput | AssessmentOrderByWithAggregationInput[]
    by: AssessmentScalarFieldEnum[] | AssessmentScalarFieldEnum
    having?: AssessmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AssessmentCountAggregateInputType | true
    _avg?: AssessmentAvgAggregateInputType
    _sum?: AssessmentSumAggregateInputType
    _min?: AssessmentMinAggregateInputType
    _max?: AssessmentMaxAggregateInputType
  }

  export type AssessmentGroupByOutputType = {
    id: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId: string | null
    candidateEmail: string | null
    applicationId: string | null
    createdByUserId: string
    title: string
    description: string | null
    difficulty: $Enums.DifficultyLevel
    durationMinutes: number
    allowedLanguages: JsonValue
    status: $Enums.AssessmentStatus
    mcqScore: number | null
    codingScore: number | null
    totalScore: number | null
    aiFeedback: string | null
    startedAt: Date | null
    submittedAt: Date | null
    evaluatedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: AssessmentCountAggregateOutputType | null
    _avg: AssessmentAvgAggregateOutputType | null
    _sum: AssessmentSumAggregateOutputType | null
    _min: AssessmentMinAggregateOutputType | null
    _max: AssessmentMaxAggregateOutputType | null
  }

  type GetAssessmentGroupByPayload<T extends AssessmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AssessmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AssessmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AssessmentGroupByOutputType[P]>
            : GetScalarType<T[P], AssessmentGroupByOutputType[P]>
        }
      >
    >


  export type AssessmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    candidateUserId?: boolean
    candidateEmail?: boolean
    applicationId?: boolean
    createdByUserId?: boolean
    title?: boolean
    description?: boolean
    difficulty?: boolean
    durationMinutes?: boolean
    allowedLanguages?: boolean
    status?: boolean
    mcqScore?: boolean
    codingScore?: boolean
    totalScore?: boolean
    aiFeedback?: boolean
    startedAt?: boolean
    submittedAt?: boolean
    evaluatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    questions?: boolean | Assessment$questionsArgs<ExtArgs>
    submissions?: boolean | Assessment$submissionsArgs<ExtArgs>
    _count?: boolean | AssessmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessment"]>

  export type AssessmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    candidateUserId?: boolean
    candidateEmail?: boolean
    applicationId?: boolean
    createdByUserId?: boolean
    title?: boolean
    description?: boolean
    difficulty?: boolean
    durationMinutes?: boolean
    allowedLanguages?: boolean
    status?: boolean
    mcqScore?: boolean
    codingScore?: boolean
    totalScore?: boolean
    aiFeedback?: boolean
    startedAt?: boolean
    submittedAt?: boolean
    evaluatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["assessment"]>

  export type AssessmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    candidateUserId?: boolean
    candidateEmail?: boolean
    applicationId?: boolean
    createdByUserId?: boolean
    title?: boolean
    description?: boolean
    difficulty?: boolean
    durationMinutes?: boolean
    allowedLanguages?: boolean
    status?: boolean
    mcqScore?: boolean
    codingScore?: boolean
    totalScore?: boolean
    aiFeedback?: boolean
    startedAt?: boolean
    submittedAt?: boolean
    evaluatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["assessment"]>

  export type AssessmentSelectScalar = {
    id?: boolean
    companyId?: boolean
    jobId?: boolean
    candidateId?: boolean
    candidateUserId?: boolean
    candidateEmail?: boolean
    applicationId?: boolean
    createdByUserId?: boolean
    title?: boolean
    description?: boolean
    difficulty?: boolean
    durationMinutes?: boolean
    allowedLanguages?: boolean
    status?: boolean
    mcqScore?: boolean
    codingScore?: boolean
    totalScore?: boolean
    aiFeedback?: boolean
    startedAt?: boolean
    submittedAt?: boolean
    evaluatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AssessmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "jobId" | "candidateId" | "candidateUserId" | "candidateEmail" | "applicationId" | "createdByUserId" | "title" | "description" | "difficulty" | "durationMinutes" | "allowedLanguages" | "status" | "mcqScore" | "codingScore" | "totalScore" | "aiFeedback" | "startedAt" | "submittedAt" | "evaluatedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["assessment"]>
  export type AssessmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    questions?: boolean | Assessment$questionsArgs<ExtArgs>
    submissions?: boolean | Assessment$submissionsArgs<ExtArgs>
    _count?: boolean | AssessmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AssessmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AssessmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AssessmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Assessment"
    objects: {
      questions: Prisma.$AssessmentQuestionPayload<ExtArgs>[]
      submissions: Prisma.$AssessmentSubmissionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      jobId: string
      candidateId: string
      candidateUserId: string | null
      candidateEmail: string | null
      applicationId: string | null
      createdByUserId: string
      title: string
      description: string | null
      difficulty: $Enums.DifficultyLevel
      durationMinutes: number
      allowedLanguages: Prisma.JsonValue
      status: $Enums.AssessmentStatus
      mcqScore: number | null
      codingScore: number | null
      totalScore: number | null
      aiFeedback: string | null
      startedAt: Date | null
      submittedAt: Date | null
      evaluatedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["assessment"]>
    composites: {}
  }

  type AssessmentGetPayload<S extends boolean | null | undefined | AssessmentDefaultArgs> = $Result.GetResult<Prisma.$AssessmentPayload, S>

  type AssessmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AssessmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AssessmentCountAggregateInputType | true
    }

  export interface AssessmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Assessment'], meta: { name: 'Assessment' } }
    /**
     * Find zero or one Assessment that matches the filter.
     * @param {AssessmentFindUniqueArgs} args - Arguments to find a Assessment
     * @example
     * // Get one Assessment
     * const assessment = await prisma.assessment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AssessmentFindUniqueArgs>(args: SelectSubset<T, AssessmentFindUniqueArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Assessment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AssessmentFindUniqueOrThrowArgs} args - Arguments to find a Assessment
     * @example
     * // Get one Assessment
     * const assessment = await prisma.assessment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AssessmentFindUniqueOrThrowArgs>(args: SelectSubset<T, AssessmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Assessment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentFindFirstArgs} args - Arguments to find a Assessment
     * @example
     * // Get one Assessment
     * const assessment = await prisma.assessment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AssessmentFindFirstArgs>(args?: SelectSubset<T, AssessmentFindFirstArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Assessment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentFindFirstOrThrowArgs} args - Arguments to find a Assessment
     * @example
     * // Get one Assessment
     * const assessment = await prisma.assessment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AssessmentFindFirstOrThrowArgs>(args?: SelectSubset<T, AssessmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Assessments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Assessments
     * const assessments = await prisma.assessment.findMany()
     * 
     * // Get first 10 Assessments
     * const assessments = await prisma.assessment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const assessmentWithIdOnly = await prisma.assessment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AssessmentFindManyArgs>(args?: SelectSubset<T, AssessmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Assessment.
     * @param {AssessmentCreateArgs} args - Arguments to create a Assessment.
     * @example
     * // Create one Assessment
     * const Assessment = await prisma.assessment.create({
     *   data: {
     *     // ... data to create a Assessment
     *   }
     * })
     * 
     */
    create<T extends AssessmentCreateArgs>(args: SelectSubset<T, AssessmentCreateArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Assessments.
     * @param {AssessmentCreateManyArgs} args - Arguments to create many Assessments.
     * @example
     * // Create many Assessments
     * const assessment = await prisma.assessment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AssessmentCreateManyArgs>(args?: SelectSubset<T, AssessmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Assessments and returns the data saved in the database.
     * @param {AssessmentCreateManyAndReturnArgs} args - Arguments to create many Assessments.
     * @example
     * // Create many Assessments
     * const assessment = await prisma.assessment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Assessments and only return the `id`
     * const assessmentWithIdOnly = await prisma.assessment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AssessmentCreateManyAndReturnArgs>(args?: SelectSubset<T, AssessmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Assessment.
     * @param {AssessmentDeleteArgs} args - Arguments to delete one Assessment.
     * @example
     * // Delete one Assessment
     * const Assessment = await prisma.assessment.delete({
     *   where: {
     *     // ... filter to delete one Assessment
     *   }
     * })
     * 
     */
    delete<T extends AssessmentDeleteArgs>(args: SelectSubset<T, AssessmentDeleteArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Assessment.
     * @param {AssessmentUpdateArgs} args - Arguments to update one Assessment.
     * @example
     * // Update one Assessment
     * const assessment = await prisma.assessment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AssessmentUpdateArgs>(args: SelectSubset<T, AssessmentUpdateArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Assessments.
     * @param {AssessmentDeleteManyArgs} args - Arguments to filter Assessments to delete.
     * @example
     * // Delete a few Assessments
     * const { count } = await prisma.assessment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AssessmentDeleteManyArgs>(args?: SelectSubset<T, AssessmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Assessments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Assessments
     * const assessment = await prisma.assessment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AssessmentUpdateManyArgs>(args: SelectSubset<T, AssessmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Assessments and returns the data updated in the database.
     * @param {AssessmentUpdateManyAndReturnArgs} args - Arguments to update many Assessments.
     * @example
     * // Update many Assessments
     * const assessment = await prisma.assessment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Assessments and only return the `id`
     * const assessmentWithIdOnly = await prisma.assessment.updateManyAndReturn({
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
    updateManyAndReturn<T extends AssessmentUpdateManyAndReturnArgs>(args: SelectSubset<T, AssessmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Assessment.
     * @param {AssessmentUpsertArgs} args - Arguments to update or create a Assessment.
     * @example
     * // Update or create a Assessment
     * const assessment = await prisma.assessment.upsert({
     *   create: {
     *     // ... data to create a Assessment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Assessment we want to update
     *   }
     * })
     */
    upsert<T extends AssessmentUpsertArgs>(args: SelectSubset<T, AssessmentUpsertArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Assessments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentCountArgs} args - Arguments to filter Assessments to count.
     * @example
     * // Count the number of Assessments
     * const count = await prisma.assessment.count({
     *   where: {
     *     // ... the filter for the Assessments we want to count
     *   }
     * })
    **/
    count<T extends AssessmentCountArgs>(
      args?: Subset<T, AssessmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AssessmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Assessment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AssessmentAggregateArgs>(args: Subset<T, AssessmentAggregateArgs>): Prisma.PrismaPromise<GetAssessmentAggregateType<T>>

    /**
     * Group by Assessment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentGroupByArgs} args - Group by arguments.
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
      T extends AssessmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AssessmentGroupByArgs['orderBy'] }
        : { orderBy?: AssessmentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AssessmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssessmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Assessment model
   */
  readonly fields: AssessmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Assessment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AssessmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    questions<T extends Assessment$questionsArgs<ExtArgs> = {}>(args?: Subset<T, Assessment$questionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    submissions<T extends Assessment$submissionsArgs<ExtArgs> = {}>(args?: Subset<T, Assessment$submissionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Assessment model
   */
  interface AssessmentFieldRefs {
    readonly id: FieldRef<"Assessment", 'String'>
    readonly companyId: FieldRef<"Assessment", 'String'>
    readonly jobId: FieldRef<"Assessment", 'String'>
    readonly candidateId: FieldRef<"Assessment", 'String'>
    readonly candidateUserId: FieldRef<"Assessment", 'String'>
    readonly candidateEmail: FieldRef<"Assessment", 'String'>
    readonly applicationId: FieldRef<"Assessment", 'String'>
    readonly createdByUserId: FieldRef<"Assessment", 'String'>
    readonly title: FieldRef<"Assessment", 'String'>
    readonly description: FieldRef<"Assessment", 'String'>
    readonly difficulty: FieldRef<"Assessment", 'DifficultyLevel'>
    readonly durationMinutes: FieldRef<"Assessment", 'Int'>
    readonly allowedLanguages: FieldRef<"Assessment", 'Json'>
    readonly status: FieldRef<"Assessment", 'AssessmentStatus'>
    readonly mcqScore: FieldRef<"Assessment", 'Float'>
    readonly codingScore: FieldRef<"Assessment", 'Float'>
    readonly totalScore: FieldRef<"Assessment", 'Float'>
    readonly aiFeedback: FieldRef<"Assessment", 'String'>
    readonly startedAt: FieldRef<"Assessment", 'DateTime'>
    readonly submittedAt: FieldRef<"Assessment", 'DateTime'>
    readonly evaluatedAt: FieldRef<"Assessment", 'DateTime'>
    readonly createdAt: FieldRef<"Assessment", 'DateTime'>
    readonly updatedAt: FieldRef<"Assessment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Assessment findUnique
   */
  export type AssessmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessment to fetch.
     */
    where: AssessmentWhereUniqueInput
  }

  /**
   * Assessment findUniqueOrThrow
   */
  export type AssessmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessment to fetch.
     */
    where: AssessmentWhereUniqueInput
  }

  /**
   * Assessment findFirst
   */
  export type AssessmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessment to fetch.
     */
    where?: AssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assessments to fetch.
     */
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Assessments.
     */
    cursor?: AssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Assessments.
     */
    distinct?: AssessmentScalarFieldEnum | AssessmentScalarFieldEnum[]
  }

  /**
   * Assessment findFirstOrThrow
   */
  export type AssessmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessment to fetch.
     */
    where?: AssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assessments to fetch.
     */
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Assessments.
     */
    cursor?: AssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assessments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Assessments.
     */
    distinct?: AssessmentScalarFieldEnum | AssessmentScalarFieldEnum[]
  }

  /**
   * Assessment findMany
   */
  export type AssessmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter, which Assessments to fetch.
     */
    where?: AssessmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assessments to fetch.
     */
    orderBy?: AssessmentOrderByWithRelationInput | AssessmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Assessments.
     */
    cursor?: AssessmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assessments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assessments.
     */
    skip?: number
    distinct?: AssessmentScalarFieldEnum | AssessmentScalarFieldEnum[]
  }

  /**
   * Assessment create
   */
  export type AssessmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * The data needed to create a Assessment.
     */
    data: XOR<AssessmentCreateInput, AssessmentUncheckedCreateInput>
  }

  /**
   * Assessment createMany
   */
  export type AssessmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Assessments.
     */
    data: AssessmentCreateManyInput | AssessmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Assessment createManyAndReturn
   */
  export type AssessmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * The data used to create many Assessments.
     */
    data: AssessmentCreateManyInput | AssessmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Assessment update
   */
  export type AssessmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * The data needed to update a Assessment.
     */
    data: XOR<AssessmentUpdateInput, AssessmentUncheckedUpdateInput>
    /**
     * Choose, which Assessment to update.
     */
    where: AssessmentWhereUniqueInput
  }

  /**
   * Assessment updateMany
   */
  export type AssessmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Assessments.
     */
    data: XOR<AssessmentUpdateManyMutationInput, AssessmentUncheckedUpdateManyInput>
    /**
     * Filter which Assessments to update
     */
    where?: AssessmentWhereInput
    /**
     * Limit how many Assessments to update.
     */
    limit?: number
  }

  /**
   * Assessment updateManyAndReturn
   */
  export type AssessmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * The data used to update Assessments.
     */
    data: XOR<AssessmentUpdateManyMutationInput, AssessmentUncheckedUpdateManyInput>
    /**
     * Filter which Assessments to update
     */
    where?: AssessmentWhereInput
    /**
     * Limit how many Assessments to update.
     */
    limit?: number
  }

  /**
   * Assessment upsert
   */
  export type AssessmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * The filter to search for the Assessment to update in case it exists.
     */
    where: AssessmentWhereUniqueInput
    /**
     * In case the Assessment found by the `where` argument doesn't exist, create a new Assessment with this data.
     */
    create: XOR<AssessmentCreateInput, AssessmentUncheckedCreateInput>
    /**
     * In case the Assessment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AssessmentUpdateInput, AssessmentUncheckedUpdateInput>
  }

  /**
   * Assessment delete
   */
  export type AssessmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
    /**
     * Filter which Assessment to delete.
     */
    where: AssessmentWhereUniqueInput
  }

  /**
   * Assessment deleteMany
   */
  export type AssessmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Assessments to delete
     */
    where?: AssessmentWhereInput
    /**
     * Limit how many Assessments to delete.
     */
    limit?: number
  }

  /**
   * Assessment.questions
   */
  export type Assessment$questionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    where?: AssessmentQuestionWhereInput
    orderBy?: AssessmentQuestionOrderByWithRelationInput | AssessmentQuestionOrderByWithRelationInput[]
    cursor?: AssessmentQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AssessmentQuestionScalarFieldEnum | AssessmentQuestionScalarFieldEnum[]
  }

  /**
   * Assessment.submissions
   */
  export type Assessment$submissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    where?: AssessmentSubmissionWhereInput
    orderBy?: AssessmentSubmissionOrderByWithRelationInput | AssessmentSubmissionOrderByWithRelationInput[]
    cursor?: AssessmentSubmissionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AssessmentSubmissionScalarFieldEnum | AssessmentSubmissionScalarFieldEnum[]
  }

  /**
   * Assessment without action
   */
  export type AssessmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Assessment
     */
    select?: AssessmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Assessment
     */
    omit?: AssessmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentInclude<ExtArgs> | null
  }


  /**
   * Model AssessmentQuestion
   */

  export type AggregateAssessmentQuestion = {
    _count: AssessmentQuestionCountAggregateOutputType | null
    _avg: AssessmentQuestionAvgAggregateOutputType | null
    _sum: AssessmentQuestionSumAggregateOutputType | null
    _min: AssessmentQuestionMinAggregateOutputType | null
    _max: AssessmentQuestionMaxAggregateOutputType | null
  }

  export type AssessmentQuestionAvgAggregateOutputType = {
    orderIndex: number | null
    points: number | null
    correctOptionIndex: number | null
  }

  export type AssessmentQuestionSumAggregateOutputType = {
    orderIndex: number | null
    points: number | null
    correctOptionIndex: number | null
  }

  export type AssessmentQuestionMinAggregateOutputType = {
    id: string | null
    assessmentId: string | null
    orderIndex: number | null
    questionType: $Enums.AssessmentQuestionType | null
    difficulty: $Enums.DifficultyLevel | null
    topic: string | null
    points: number | null
    questionText: string | null
    correctOptionIndex: number | null
    explanation: string | null
    constraints: string | null
    createdAt: Date | null
  }

  export type AssessmentQuestionMaxAggregateOutputType = {
    id: string | null
    assessmentId: string | null
    orderIndex: number | null
    questionType: $Enums.AssessmentQuestionType | null
    difficulty: $Enums.DifficultyLevel | null
    topic: string | null
    points: number | null
    questionText: string | null
    correctOptionIndex: number | null
    explanation: string | null
    constraints: string | null
    createdAt: Date | null
  }

  export type AssessmentQuestionCountAggregateOutputType = {
    id: number
    assessmentId: number
    orderIndex: number
    questionType: number
    difficulty: number
    topic: number
    points: number
    questionText: number
    options: number
    correctOptionIndex: number
    explanation: number
    constraints: number
    starterCode: number
    testCases: number
    createdAt: number
    _all: number
  }


  export type AssessmentQuestionAvgAggregateInputType = {
    orderIndex?: true
    points?: true
    correctOptionIndex?: true
  }

  export type AssessmentQuestionSumAggregateInputType = {
    orderIndex?: true
    points?: true
    correctOptionIndex?: true
  }

  export type AssessmentQuestionMinAggregateInputType = {
    id?: true
    assessmentId?: true
    orderIndex?: true
    questionType?: true
    difficulty?: true
    topic?: true
    points?: true
    questionText?: true
    correctOptionIndex?: true
    explanation?: true
    constraints?: true
    createdAt?: true
  }

  export type AssessmentQuestionMaxAggregateInputType = {
    id?: true
    assessmentId?: true
    orderIndex?: true
    questionType?: true
    difficulty?: true
    topic?: true
    points?: true
    questionText?: true
    correctOptionIndex?: true
    explanation?: true
    constraints?: true
    createdAt?: true
  }

  export type AssessmentQuestionCountAggregateInputType = {
    id?: true
    assessmentId?: true
    orderIndex?: true
    questionType?: true
    difficulty?: true
    topic?: true
    points?: true
    questionText?: true
    options?: true
    correctOptionIndex?: true
    explanation?: true
    constraints?: true
    starterCode?: true
    testCases?: true
    createdAt?: true
    _all?: true
  }

  export type AssessmentQuestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AssessmentQuestion to aggregate.
     */
    where?: AssessmentQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssessmentQuestions to fetch.
     */
    orderBy?: AssessmentQuestionOrderByWithRelationInput | AssessmentQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AssessmentQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssessmentQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssessmentQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AssessmentQuestions
    **/
    _count?: true | AssessmentQuestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AssessmentQuestionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AssessmentQuestionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AssessmentQuestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AssessmentQuestionMaxAggregateInputType
  }

  export type GetAssessmentQuestionAggregateType<T extends AssessmentQuestionAggregateArgs> = {
        [P in keyof T & keyof AggregateAssessmentQuestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAssessmentQuestion[P]>
      : GetScalarType<T[P], AggregateAssessmentQuestion[P]>
  }




  export type AssessmentQuestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssessmentQuestionWhereInput
    orderBy?: AssessmentQuestionOrderByWithAggregationInput | AssessmentQuestionOrderByWithAggregationInput[]
    by: AssessmentQuestionScalarFieldEnum[] | AssessmentQuestionScalarFieldEnum
    having?: AssessmentQuestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AssessmentQuestionCountAggregateInputType | true
    _avg?: AssessmentQuestionAvgAggregateInputType
    _sum?: AssessmentQuestionSumAggregateInputType
    _min?: AssessmentQuestionMinAggregateInputType
    _max?: AssessmentQuestionMaxAggregateInputType
  }

  export type AssessmentQuestionGroupByOutputType = {
    id: string
    assessmentId: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty: $Enums.DifficultyLevel
    topic: string | null
    points: number
    questionText: string
    options: JsonValue | null
    correctOptionIndex: number | null
    explanation: string | null
    constraints: string | null
    starterCode: JsonValue | null
    testCases: JsonValue | null
    createdAt: Date
    _count: AssessmentQuestionCountAggregateOutputType | null
    _avg: AssessmentQuestionAvgAggregateOutputType | null
    _sum: AssessmentQuestionSumAggregateOutputType | null
    _min: AssessmentQuestionMinAggregateOutputType | null
    _max: AssessmentQuestionMaxAggregateOutputType | null
  }

  type GetAssessmentQuestionGroupByPayload<T extends AssessmentQuestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AssessmentQuestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AssessmentQuestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AssessmentQuestionGroupByOutputType[P]>
            : GetScalarType<T[P], AssessmentQuestionGroupByOutputType[P]>
        }
      >
    >


  export type AssessmentQuestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assessmentId?: boolean
    orderIndex?: boolean
    questionType?: boolean
    difficulty?: boolean
    topic?: boolean
    points?: boolean
    questionText?: boolean
    options?: boolean
    correctOptionIndex?: boolean
    explanation?: boolean
    constraints?: boolean
    starterCode?: boolean
    testCases?: boolean
    createdAt?: boolean
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
    submission?: boolean | AssessmentQuestion$submissionArgs<ExtArgs>
  }, ExtArgs["result"]["assessmentQuestion"]>

  export type AssessmentQuestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assessmentId?: boolean
    orderIndex?: boolean
    questionType?: boolean
    difficulty?: boolean
    topic?: boolean
    points?: boolean
    questionText?: boolean
    options?: boolean
    correctOptionIndex?: boolean
    explanation?: boolean
    constraints?: boolean
    starterCode?: boolean
    testCases?: boolean
    createdAt?: boolean
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessmentQuestion"]>

  export type AssessmentQuestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assessmentId?: boolean
    orderIndex?: boolean
    questionType?: boolean
    difficulty?: boolean
    topic?: boolean
    points?: boolean
    questionText?: boolean
    options?: boolean
    correctOptionIndex?: boolean
    explanation?: boolean
    constraints?: boolean
    starterCode?: boolean
    testCases?: boolean
    createdAt?: boolean
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessmentQuestion"]>

  export type AssessmentQuestionSelectScalar = {
    id?: boolean
    assessmentId?: boolean
    orderIndex?: boolean
    questionType?: boolean
    difficulty?: boolean
    topic?: boolean
    points?: boolean
    questionText?: boolean
    options?: boolean
    correctOptionIndex?: boolean
    explanation?: boolean
    constraints?: boolean
    starterCode?: boolean
    testCases?: boolean
    createdAt?: boolean
  }

  export type AssessmentQuestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "assessmentId" | "orderIndex" | "questionType" | "difficulty" | "topic" | "points" | "questionText" | "options" | "correctOptionIndex" | "explanation" | "constraints" | "starterCode" | "testCases" | "createdAt", ExtArgs["result"]["assessmentQuestion"]>
  export type AssessmentQuestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
    submission?: boolean | AssessmentQuestion$submissionArgs<ExtArgs>
  }
  export type AssessmentQuestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
  }
  export type AssessmentQuestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
  }

  export type $AssessmentQuestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AssessmentQuestion"
    objects: {
      assessment: Prisma.$AssessmentPayload<ExtArgs>
      submission: Prisma.$AssessmentSubmissionPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      assessmentId: string
      orderIndex: number
      questionType: $Enums.AssessmentQuestionType
      difficulty: $Enums.DifficultyLevel
      topic: string | null
      points: number
      questionText: string
      options: Prisma.JsonValue | null
      correctOptionIndex: number | null
      explanation: string | null
      constraints: string | null
      starterCode: Prisma.JsonValue | null
      testCases: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["assessmentQuestion"]>
    composites: {}
  }

  type AssessmentQuestionGetPayload<S extends boolean | null | undefined | AssessmentQuestionDefaultArgs> = $Result.GetResult<Prisma.$AssessmentQuestionPayload, S>

  type AssessmentQuestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AssessmentQuestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AssessmentQuestionCountAggregateInputType | true
    }

  export interface AssessmentQuestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AssessmentQuestion'], meta: { name: 'AssessmentQuestion' } }
    /**
     * Find zero or one AssessmentQuestion that matches the filter.
     * @param {AssessmentQuestionFindUniqueArgs} args - Arguments to find a AssessmentQuestion
     * @example
     * // Get one AssessmentQuestion
     * const assessmentQuestion = await prisma.assessmentQuestion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AssessmentQuestionFindUniqueArgs>(args: SelectSubset<T, AssessmentQuestionFindUniqueArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AssessmentQuestion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AssessmentQuestionFindUniqueOrThrowArgs} args - Arguments to find a AssessmentQuestion
     * @example
     * // Get one AssessmentQuestion
     * const assessmentQuestion = await prisma.assessmentQuestion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AssessmentQuestionFindUniqueOrThrowArgs>(args: SelectSubset<T, AssessmentQuestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AssessmentQuestion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentQuestionFindFirstArgs} args - Arguments to find a AssessmentQuestion
     * @example
     * // Get one AssessmentQuestion
     * const assessmentQuestion = await prisma.assessmentQuestion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AssessmentQuestionFindFirstArgs>(args?: SelectSubset<T, AssessmentQuestionFindFirstArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AssessmentQuestion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentQuestionFindFirstOrThrowArgs} args - Arguments to find a AssessmentQuestion
     * @example
     * // Get one AssessmentQuestion
     * const assessmentQuestion = await prisma.assessmentQuestion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AssessmentQuestionFindFirstOrThrowArgs>(args?: SelectSubset<T, AssessmentQuestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AssessmentQuestions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentQuestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AssessmentQuestions
     * const assessmentQuestions = await prisma.assessmentQuestion.findMany()
     * 
     * // Get first 10 AssessmentQuestions
     * const assessmentQuestions = await prisma.assessmentQuestion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const assessmentQuestionWithIdOnly = await prisma.assessmentQuestion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AssessmentQuestionFindManyArgs>(args?: SelectSubset<T, AssessmentQuestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AssessmentQuestion.
     * @param {AssessmentQuestionCreateArgs} args - Arguments to create a AssessmentQuestion.
     * @example
     * // Create one AssessmentQuestion
     * const AssessmentQuestion = await prisma.assessmentQuestion.create({
     *   data: {
     *     // ... data to create a AssessmentQuestion
     *   }
     * })
     * 
     */
    create<T extends AssessmentQuestionCreateArgs>(args: SelectSubset<T, AssessmentQuestionCreateArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AssessmentQuestions.
     * @param {AssessmentQuestionCreateManyArgs} args - Arguments to create many AssessmentQuestions.
     * @example
     * // Create many AssessmentQuestions
     * const assessmentQuestion = await prisma.assessmentQuestion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AssessmentQuestionCreateManyArgs>(args?: SelectSubset<T, AssessmentQuestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AssessmentQuestions and returns the data saved in the database.
     * @param {AssessmentQuestionCreateManyAndReturnArgs} args - Arguments to create many AssessmentQuestions.
     * @example
     * // Create many AssessmentQuestions
     * const assessmentQuestion = await prisma.assessmentQuestion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AssessmentQuestions and only return the `id`
     * const assessmentQuestionWithIdOnly = await prisma.assessmentQuestion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AssessmentQuestionCreateManyAndReturnArgs>(args?: SelectSubset<T, AssessmentQuestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AssessmentQuestion.
     * @param {AssessmentQuestionDeleteArgs} args - Arguments to delete one AssessmentQuestion.
     * @example
     * // Delete one AssessmentQuestion
     * const AssessmentQuestion = await prisma.assessmentQuestion.delete({
     *   where: {
     *     // ... filter to delete one AssessmentQuestion
     *   }
     * })
     * 
     */
    delete<T extends AssessmentQuestionDeleteArgs>(args: SelectSubset<T, AssessmentQuestionDeleteArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AssessmentQuestion.
     * @param {AssessmentQuestionUpdateArgs} args - Arguments to update one AssessmentQuestion.
     * @example
     * // Update one AssessmentQuestion
     * const assessmentQuestion = await prisma.assessmentQuestion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AssessmentQuestionUpdateArgs>(args: SelectSubset<T, AssessmentQuestionUpdateArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AssessmentQuestions.
     * @param {AssessmentQuestionDeleteManyArgs} args - Arguments to filter AssessmentQuestions to delete.
     * @example
     * // Delete a few AssessmentQuestions
     * const { count } = await prisma.assessmentQuestion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AssessmentQuestionDeleteManyArgs>(args?: SelectSubset<T, AssessmentQuestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AssessmentQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentQuestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AssessmentQuestions
     * const assessmentQuestion = await prisma.assessmentQuestion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AssessmentQuestionUpdateManyArgs>(args: SelectSubset<T, AssessmentQuestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AssessmentQuestions and returns the data updated in the database.
     * @param {AssessmentQuestionUpdateManyAndReturnArgs} args - Arguments to update many AssessmentQuestions.
     * @example
     * // Update many AssessmentQuestions
     * const assessmentQuestion = await prisma.assessmentQuestion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AssessmentQuestions and only return the `id`
     * const assessmentQuestionWithIdOnly = await prisma.assessmentQuestion.updateManyAndReturn({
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
    updateManyAndReturn<T extends AssessmentQuestionUpdateManyAndReturnArgs>(args: SelectSubset<T, AssessmentQuestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AssessmentQuestion.
     * @param {AssessmentQuestionUpsertArgs} args - Arguments to update or create a AssessmentQuestion.
     * @example
     * // Update or create a AssessmentQuestion
     * const assessmentQuestion = await prisma.assessmentQuestion.upsert({
     *   create: {
     *     // ... data to create a AssessmentQuestion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AssessmentQuestion we want to update
     *   }
     * })
     */
    upsert<T extends AssessmentQuestionUpsertArgs>(args: SelectSubset<T, AssessmentQuestionUpsertArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AssessmentQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentQuestionCountArgs} args - Arguments to filter AssessmentQuestions to count.
     * @example
     * // Count the number of AssessmentQuestions
     * const count = await prisma.assessmentQuestion.count({
     *   where: {
     *     // ... the filter for the AssessmentQuestions we want to count
     *   }
     * })
    **/
    count<T extends AssessmentQuestionCountArgs>(
      args?: Subset<T, AssessmentQuestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AssessmentQuestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AssessmentQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentQuestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AssessmentQuestionAggregateArgs>(args: Subset<T, AssessmentQuestionAggregateArgs>): Prisma.PrismaPromise<GetAssessmentQuestionAggregateType<T>>

    /**
     * Group by AssessmentQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentQuestionGroupByArgs} args - Group by arguments.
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
      T extends AssessmentQuestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AssessmentQuestionGroupByArgs['orderBy'] }
        : { orderBy?: AssessmentQuestionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AssessmentQuestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssessmentQuestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AssessmentQuestion model
   */
  readonly fields: AssessmentQuestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AssessmentQuestion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AssessmentQuestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    assessment<T extends AssessmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AssessmentDefaultArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    submission<T extends AssessmentQuestion$submissionArgs<ExtArgs> = {}>(args?: Subset<T, AssessmentQuestion$submissionArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the AssessmentQuestion model
   */
  interface AssessmentQuestionFieldRefs {
    readonly id: FieldRef<"AssessmentQuestion", 'String'>
    readonly assessmentId: FieldRef<"AssessmentQuestion", 'String'>
    readonly orderIndex: FieldRef<"AssessmentQuestion", 'Int'>
    readonly questionType: FieldRef<"AssessmentQuestion", 'AssessmentQuestionType'>
    readonly difficulty: FieldRef<"AssessmentQuestion", 'DifficultyLevel'>
    readonly topic: FieldRef<"AssessmentQuestion", 'String'>
    readonly points: FieldRef<"AssessmentQuestion", 'Int'>
    readonly questionText: FieldRef<"AssessmentQuestion", 'String'>
    readonly options: FieldRef<"AssessmentQuestion", 'Json'>
    readonly correctOptionIndex: FieldRef<"AssessmentQuestion", 'Int'>
    readonly explanation: FieldRef<"AssessmentQuestion", 'String'>
    readonly constraints: FieldRef<"AssessmentQuestion", 'String'>
    readonly starterCode: FieldRef<"AssessmentQuestion", 'Json'>
    readonly testCases: FieldRef<"AssessmentQuestion", 'Json'>
    readonly createdAt: FieldRef<"AssessmentQuestion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AssessmentQuestion findUnique
   */
  export type AssessmentQuestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentQuestion to fetch.
     */
    where: AssessmentQuestionWhereUniqueInput
  }

  /**
   * AssessmentQuestion findUniqueOrThrow
   */
  export type AssessmentQuestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentQuestion to fetch.
     */
    where: AssessmentQuestionWhereUniqueInput
  }

  /**
   * AssessmentQuestion findFirst
   */
  export type AssessmentQuestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentQuestion to fetch.
     */
    where?: AssessmentQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssessmentQuestions to fetch.
     */
    orderBy?: AssessmentQuestionOrderByWithRelationInput | AssessmentQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AssessmentQuestions.
     */
    cursor?: AssessmentQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssessmentQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssessmentQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssessmentQuestions.
     */
    distinct?: AssessmentQuestionScalarFieldEnum | AssessmentQuestionScalarFieldEnum[]
  }

  /**
   * AssessmentQuestion findFirstOrThrow
   */
  export type AssessmentQuestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentQuestion to fetch.
     */
    where?: AssessmentQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssessmentQuestions to fetch.
     */
    orderBy?: AssessmentQuestionOrderByWithRelationInput | AssessmentQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AssessmentQuestions.
     */
    cursor?: AssessmentQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssessmentQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssessmentQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssessmentQuestions.
     */
    distinct?: AssessmentQuestionScalarFieldEnum | AssessmentQuestionScalarFieldEnum[]
  }

  /**
   * AssessmentQuestion findMany
   */
  export type AssessmentQuestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentQuestions to fetch.
     */
    where?: AssessmentQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssessmentQuestions to fetch.
     */
    orderBy?: AssessmentQuestionOrderByWithRelationInput | AssessmentQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AssessmentQuestions.
     */
    cursor?: AssessmentQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssessmentQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssessmentQuestions.
     */
    skip?: number
    distinct?: AssessmentQuestionScalarFieldEnum | AssessmentQuestionScalarFieldEnum[]
  }

  /**
   * AssessmentQuestion create
   */
  export type AssessmentQuestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * The data needed to create a AssessmentQuestion.
     */
    data: XOR<AssessmentQuestionCreateInput, AssessmentQuestionUncheckedCreateInput>
  }

  /**
   * AssessmentQuestion createMany
   */
  export type AssessmentQuestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AssessmentQuestions.
     */
    data: AssessmentQuestionCreateManyInput | AssessmentQuestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AssessmentQuestion createManyAndReturn
   */
  export type AssessmentQuestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * The data used to create many AssessmentQuestions.
     */
    data: AssessmentQuestionCreateManyInput | AssessmentQuestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AssessmentQuestion update
   */
  export type AssessmentQuestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * The data needed to update a AssessmentQuestion.
     */
    data: XOR<AssessmentQuestionUpdateInput, AssessmentQuestionUncheckedUpdateInput>
    /**
     * Choose, which AssessmentQuestion to update.
     */
    where: AssessmentQuestionWhereUniqueInput
  }

  /**
   * AssessmentQuestion updateMany
   */
  export type AssessmentQuestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AssessmentQuestions.
     */
    data: XOR<AssessmentQuestionUpdateManyMutationInput, AssessmentQuestionUncheckedUpdateManyInput>
    /**
     * Filter which AssessmentQuestions to update
     */
    where?: AssessmentQuestionWhereInput
    /**
     * Limit how many AssessmentQuestions to update.
     */
    limit?: number
  }

  /**
   * AssessmentQuestion updateManyAndReturn
   */
  export type AssessmentQuestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * The data used to update AssessmentQuestions.
     */
    data: XOR<AssessmentQuestionUpdateManyMutationInput, AssessmentQuestionUncheckedUpdateManyInput>
    /**
     * Filter which AssessmentQuestions to update
     */
    where?: AssessmentQuestionWhereInput
    /**
     * Limit how many AssessmentQuestions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AssessmentQuestion upsert
   */
  export type AssessmentQuestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * The filter to search for the AssessmentQuestion to update in case it exists.
     */
    where: AssessmentQuestionWhereUniqueInput
    /**
     * In case the AssessmentQuestion found by the `where` argument doesn't exist, create a new AssessmentQuestion with this data.
     */
    create: XOR<AssessmentQuestionCreateInput, AssessmentQuestionUncheckedCreateInput>
    /**
     * In case the AssessmentQuestion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AssessmentQuestionUpdateInput, AssessmentQuestionUncheckedUpdateInput>
  }

  /**
   * AssessmentQuestion delete
   */
  export type AssessmentQuestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
    /**
     * Filter which AssessmentQuestion to delete.
     */
    where: AssessmentQuestionWhereUniqueInput
  }

  /**
   * AssessmentQuestion deleteMany
   */
  export type AssessmentQuestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AssessmentQuestions to delete
     */
    where?: AssessmentQuestionWhereInput
    /**
     * Limit how many AssessmentQuestions to delete.
     */
    limit?: number
  }

  /**
   * AssessmentQuestion.submission
   */
  export type AssessmentQuestion$submissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    where?: AssessmentSubmissionWhereInput
  }

  /**
   * AssessmentQuestion without action
   */
  export type AssessmentQuestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentQuestion
     */
    select?: AssessmentQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentQuestion
     */
    omit?: AssessmentQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentQuestionInclude<ExtArgs> | null
  }


  /**
   * Model AssessmentSubmission
   */

  export type AggregateAssessmentSubmission = {
    _count: AssessmentSubmissionCountAggregateOutputType | null
    _avg: AssessmentSubmissionAvgAggregateOutputType | null
    _sum: AssessmentSubmissionSumAggregateOutputType | null
    _min: AssessmentSubmissionMinAggregateOutputType | null
    _max: AssessmentSubmissionMaxAggregateOutputType | null
  }

  export type AssessmentSubmissionAvgAggregateOutputType = {
    selectedOptionIndex: number | null
    passedTestCases: number | null
    totalTestCases: number | null
    scoreEarned: number | null
  }

  export type AssessmentSubmissionSumAggregateOutputType = {
    selectedOptionIndex: number | null
    passedTestCases: number | null
    totalTestCases: number | null
    scoreEarned: number | null
  }

  export type AssessmentSubmissionMinAggregateOutputType = {
    id: string | null
    assessmentId: string | null
    questionId: string | null
    selectedOptionIndex: number | null
    isCorrect: boolean | null
    language: string | null
    sourceCode: string | null
    passedTestCases: number | null
    totalTestCases: number | null
    scoreEarned: number | null
    aiCodeReview: string | null
    submittedAt: Date | null
    updatedAt: Date | null
  }

  export type AssessmentSubmissionMaxAggregateOutputType = {
    id: string | null
    assessmentId: string | null
    questionId: string | null
    selectedOptionIndex: number | null
    isCorrect: boolean | null
    language: string | null
    sourceCode: string | null
    passedTestCases: number | null
    totalTestCases: number | null
    scoreEarned: number | null
    aiCodeReview: string | null
    submittedAt: Date | null
    updatedAt: Date | null
  }

  export type AssessmentSubmissionCountAggregateOutputType = {
    id: number
    assessmentId: number
    questionId: number
    selectedOptionIndex: number
    isCorrect: number
    language: number
    sourceCode: number
    compilerOutput: number
    passedTestCases: number
    totalTestCases: number
    scoreEarned: number
    aiCodeReview: number
    submittedAt: number
    updatedAt: number
    _all: number
  }


  export type AssessmentSubmissionAvgAggregateInputType = {
    selectedOptionIndex?: true
    passedTestCases?: true
    totalTestCases?: true
    scoreEarned?: true
  }

  export type AssessmentSubmissionSumAggregateInputType = {
    selectedOptionIndex?: true
    passedTestCases?: true
    totalTestCases?: true
    scoreEarned?: true
  }

  export type AssessmentSubmissionMinAggregateInputType = {
    id?: true
    assessmentId?: true
    questionId?: true
    selectedOptionIndex?: true
    isCorrect?: true
    language?: true
    sourceCode?: true
    passedTestCases?: true
    totalTestCases?: true
    scoreEarned?: true
    aiCodeReview?: true
    submittedAt?: true
    updatedAt?: true
  }

  export type AssessmentSubmissionMaxAggregateInputType = {
    id?: true
    assessmentId?: true
    questionId?: true
    selectedOptionIndex?: true
    isCorrect?: true
    language?: true
    sourceCode?: true
    passedTestCases?: true
    totalTestCases?: true
    scoreEarned?: true
    aiCodeReview?: true
    submittedAt?: true
    updatedAt?: true
  }

  export type AssessmentSubmissionCountAggregateInputType = {
    id?: true
    assessmentId?: true
    questionId?: true
    selectedOptionIndex?: true
    isCorrect?: true
    language?: true
    sourceCode?: true
    compilerOutput?: true
    passedTestCases?: true
    totalTestCases?: true
    scoreEarned?: true
    aiCodeReview?: true
    submittedAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AssessmentSubmissionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AssessmentSubmission to aggregate.
     */
    where?: AssessmentSubmissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssessmentSubmissions to fetch.
     */
    orderBy?: AssessmentSubmissionOrderByWithRelationInput | AssessmentSubmissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AssessmentSubmissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssessmentSubmissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssessmentSubmissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AssessmentSubmissions
    **/
    _count?: true | AssessmentSubmissionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AssessmentSubmissionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AssessmentSubmissionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AssessmentSubmissionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AssessmentSubmissionMaxAggregateInputType
  }

  export type GetAssessmentSubmissionAggregateType<T extends AssessmentSubmissionAggregateArgs> = {
        [P in keyof T & keyof AggregateAssessmentSubmission]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAssessmentSubmission[P]>
      : GetScalarType<T[P], AggregateAssessmentSubmission[P]>
  }




  export type AssessmentSubmissionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssessmentSubmissionWhereInput
    orderBy?: AssessmentSubmissionOrderByWithAggregationInput | AssessmentSubmissionOrderByWithAggregationInput[]
    by: AssessmentSubmissionScalarFieldEnum[] | AssessmentSubmissionScalarFieldEnum
    having?: AssessmentSubmissionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AssessmentSubmissionCountAggregateInputType | true
    _avg?: AssessmentSubmissionAvgAggregateInputType
    _sum?: AssessmentSubmissionSumAggregateInputType
    _min?: AssessmentSubmissionMinAggregateInputType
    _max?: AssessmentSubmissionMaxAggregateInputType
  }

  export type AssessmentSubmissionGroupByOutputType = {
    id: string
    assessmentId: string
    questionId: string
    selectedOptionIndex: number | null
    isCorrect: boolean | null
    language: string | null
    sourceCode: string | null
    compilerOutput: JsonValue | null
    passedTestCases: number | null
    totalTestCases: number | null
    scoreEarned: number | null
    aiCodeReview: string | null
    submittedAt: Date
    updatedAt: Date
    _count: AssessmentSubmissionCountAggregateOutputType | null
    _avg: AssessmentSubmissionAvgAggregateOutputType | null
    _sum: AssessmentSubmissionSumAggregateOutputType | null
    _min: AssessmentSubmissionMinAggregateOutputType | null
    _max: AssessmentSubmissionMaxAggregateOutputType | null
  }

  type GetAssessmentSubmissionGroupByPayload<T extends AssessmentSubmissionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AssessmentSubmissionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AssessmentSubmissionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AssessmentSubmissionGroupByOutputType[P]>
            : GetScalarType<T[P], AssessmentSubmissionGroupByOutputType[P]>
        }
      >
    >


  export type AssessmentSubmissionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assessmentId?: boolean
    questionId?: boolean
    selectedOptionIndex?: boolean
    isCorrect?: boolean
    language?: boolean
    sourceCode?: boolean
    compilerOutput?: boolean
    passedTestCases?: boolean
    totalTestCases?: boolean
    scoreEarned?: boolean
    aiCodeReview?: boolean
    submittedAt?: boolean
    updatedAt?: boolean
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
    question?: boolean | AssessmentQuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessmentSubmission"]>

  export type AssessmentSubmissionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assessmentId?: boolean
    questionId?: boolean
    selectedOptionIndex?: boolean
    isCorrect?: boolean
    language?: boolean
    sourceCode?: boolean
    compilerOutput?: boolean
    passedTestCases?: boolean
    totalTestCases?: boolean
    scoreEarned?: boolean
    aiCodeReview?: boolean
    submittedAt?: boolean
    updatedAt?: boolean
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
    question?: boolean | AssessmentQuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessmentSubmission"]>

  export type AssessmentSubmissionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assessmentId?: boolean
    questionId?: boolean
    selectedOptionIndex?: boolean
    isCorrect?: boolean
    language?: boolean
    sourceCode?: boolean
    compilerOutput?: boolean
    passedTestCases?: boolean
    totalTestCases?: boolean
    scoreEarned?: boolean
    aiCodeReview?: boolean
    submittedAt?: boolean
    updatedAt?: boolean
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
    question?: boolean | AssessmentQuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assessmentSubmission"]>

  export type AssessmentSubmissionSelectScalar = {
    id?: boolean
    assessmentId?: boolean
    questionId?: boolean
    selectedOptionIndex?: boolean
    isCorrect?: boolean
    language?: boolean
    sourceCode?: boolean
    compilerOutput?: boolean
    passedTestCases?: boolean
    totalTestCases?: boolean
    scoreEarned?: boolean
    aiCodeReview?: boolean
    submittedAt?: boolean
    updatedAt?: boolean
  }

  export type AssessmentSubmissionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "assessmentId" | "questionId" | "selectedOptionIndex" | "isCorrect" | "language" | "sourceCode" | "compilerOutput" | "passedTestCases" | "totalTestCases" | "scoreEarned" | "aiCodeReview" | "submittedAt" | "updatedAt", ExtArgs["result"]["assessmentSubmission"]>
  export type AssessmentSubmissionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
    question?: boolean | AssessmentQuestionDefaultArgs<ExtArgs>
  }
  export type AssessmentSubmissionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
    question?: boolean | AssessmentQuestionDefaultArgs<ExtArgs>
  }
  export type AssessmentSubmissionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assessment?: boolean | AssessmentDefaultArgs<ExtArgs>
    question?: boolean | AssessmentQuestionDefaultArgs<ExtArgs>
  }

  export type $AssessmentSubmissionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AssessmentSubmission"
    objects: {
      assessment: Prisma.$AssessmentPayload<ExtArgs>
      question: Prisma.$AssessmentQuestionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      assessmentId: string
      questionId: string
      selectedOptionIndex: number | null
      isCorrect: boolean | null
      language: string | null
      sourceCode: string | null
      compilerOutput: Prisma.JsonValue | null
      passedTestCases: number | null
      totalTestCases: number | null
      scoreEarned: number | null
      aiCodeReview: string | null
      submittedAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["assessmentSubmission"]>
    composites: {}
  }

  type AssessmentSubmissionGetPayload<S extends boolean | null | undefined | AssessmentSubmissionDefaultArgs> = $Result.GetResult<Prisma.$AssessmentSubmissionPayload, S>

  type AssessmentSubmissionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AssessmentSubmissionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AssessmentSubmissionCountAggregateInputType | true
    }

  export interface AssessmentSubmissionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AssessmentSubmission'], meta: { name: 'AssessmentSubmission' } }
    /**
     * Find zero or one AssessmentSubmission that matches the filter.
     * @param {AssessmentSubmissionFindUniqueArgs} args - Arguments to find a AssessmentSubmission
     * @example
     * // Get one AssessmentSubmission
     * const assessmentSubmission = await prisma.assessmentSubmission.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AssessmentSubmissionFindUniqueArgs>(args: SelectSubset<T, AssessmentSubmissionFindUniqueArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AssessmentSubmission that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AssessmentSubmissionFindUniqueOrThrowArgs} args - Arguments to find a AssessmentSubmission
     * @example
     * // Get one AssessmentSubmission
     * const assessmentSubmission = await prisma.assessmentSubmission.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AssessmentSubmissionFindUniqueOrThrowArgs>(args: SelectSubset<T, AssessmentSubmissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AssessmentSubmission that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentSubmissionFindFirstArgs} args - Arguments to find a AssessmentSubmission
     * @example
     * // Get one AssessmentSubmission
     * const assessmentSubmission = await prisma.assessmentSubmission.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AssessmentSubmissionFindFirstArgs>(args?: SelectSubset<T, AssessmentSubmissionFindFirstArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AssessmentSubmission that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentSubmissionFindFirstOrThrowArgs} args - Arguments to find a AssessmentSubmission
     * @example
     * // Get one AssessmentSubmission
     * const assessmentSubmission = await prisma.assessmentSubmission.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AssessmentSubmissionFindFirstOrThrowArgs>(args?: SelectSubset<T, AssessmentSubmissionFindFirstOrThrowArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AssessmentSubmissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentSubmissionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AssessmentSubmissions
     * const assessmentSubmissions = await prisma.assessmentSubmission.findMany()
     * 
     * // Get first 10 AssessmentSubmissions
     * const assessmentSubmissions = await prisma.assessmentSubmission.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const assessmentSubmissionWithIdOnly = await prisma.assessmentSubmission.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AssessmentSubmissionFindManyArgs>(args?: SelectSubset<T, AssessmentSubmissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AssessmentSubmission.
     * @param {AssessmentSubmissionCreateArgs} args - Arguments to create a AssessmentSubmission.
     * @example
     * // Create one AssessmentSubmission
     * const AssessmentSubmission = await prisma.assessmentSubmission.create({
     *   data: {
     *     // ... data to create a AssessmentSubmission
     *   }
     * })
     * 
     */
    create<T extends AssessmentSubmissionCreateArgs>(args: SelectSubset<T, AssessmentSubmissionCreateArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AssessmentSubmissions.
     * @param {AssessmentSubmissionCreateManyArgs} args - Arguments to create many AssessmentSubmissions.
     * @example
     * // Create many AssessmentSubmissions
     * const assessmentSubmission = await prisma.assessmentSubmission.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AssessmentSubmissionCreateManyArgs>(args?: SelectSubset<T, AssessmentSubmissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AssessmentSubmissions and returns the data saved in the database.
     * @param {AssessmentSubmissionCreateManyAndReturnArgs} args - Arguments to create many AssessmentSubmissions.
     * @example
     * // Create many AssessmentSubmissions
     * const assessmentSubmission = await prisma.assessmentSubmission.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AssessmentSubmissions and only return the `id`
     * const assessmentSubmissionWithIdOnly = await prisma.assessmentSubmission.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AssessmentSubmissionCreateManyAndReturnArgs>(args?: SelectSubset<T, AssessmentSubmissionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AssessmentSubmission.
     * @param {AssessmentSubmissionDeleteArgs} args - Arguments to delete one AssessmentSubmission.
     * @example
     * // Delete one AssessmentSubmission
     * const AssessmentSubmission = await prisma.assessmentSubmission.delete({
     *   where: {
     *     // ... filter to delete one AssessmentSubmission
     *   }
     * })
     * 
     */
    delete<T extends AssessmentSubmissionDeleteArgs>(args: SelectSubset<T, AssessmentSubmissionDeleteArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AssessmentSubmission.
     * @param {AssessmentSubmissionUpdateArgs} args - Arguments to update one AssessmentSubmission.
     * @example
     * // Update one AssessmentSubmission
     * const assessmentSubmission = await prisma.assessmentSubmission.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AssessmentSubmissionUpdateArgs>(args: SelectSubset<T, AssessmentSubmissionUpdateArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AssessmentSubmissions.
     * @param {AssessmentSubmissionDeleteManyArgs} args - Arguments to filter AssessmentSubmissions to delete.
     * @example
     * // Delete a few AssessmentSubmissions
     * const { count } = await prisma.assessmentSubmission.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AssessmentSubmissionDeleteManyArgs>(args?: SelectSubset<T, AssessmentSubmissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AssessmentSubmissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentSubmissionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AssessmentSubmissions
     * const assessmentSubmission = await prisma.assessmentSubmission.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AssessmentSubmissionUpdateManyArgs>(args: SelectSubset<T, AssessmentSubmissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AssessmentSubmissions and returns the data updated in the database.
     * @param {AssessmentSubmissionUpdateManyAndReturnArgs} args - Arguments to update many AssessmentSubmissions.
     * @example
     * // Update many AssessmentSubmissions
     * const assessmentSubmission = await prisma.assessmentSubmission.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AssessmentSubmissions and only return the `id`
     * const assessmentSubmissionWithIdOnly = await prisma.assessmentSubmission.updateManyAndReturn({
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
    updateManyAndReturn<T extends AssessmentSubmissionUpdateManyAndReturnArgs>(args: SelectSubset<T, AssessmentSubmissionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AssessmentSubmission.
     * @param {AssessmentSubmissionUpsertArgs} args - Arguments to update or create a AssessmentSubmission.
     * @example
     * // Update or create a AssessmentSubmission
     * const assessmentSubmission = await prisma.assessmentSubmission.upsert({
     *   create: {
     *     // ... data to create a AssessmentSubmission
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AssessmentSubmission we want to update
     *   }
     * })
     */
    upsert<T extends AssessmentSubmissionUpsertArgs>(args: SelectSubset<T, AssessmentSubmissionUpsertArgs<ExtArgs>>): Prisma__AssessmentSubmissionClient<$Result.GetResult<Prisma.$AssessmentSubmissionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AssessmentSubmissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentSubmissionCountArgs} args - Arguments to filter AssessmentSubmissions to count.
     * @example
     * // Count the number of AssessmentSubmissions
     * const count = await prisma.assessmentSubmission.count({
     *   where: {
     *     // ... the filter for the AssessmentSubmissions we want to count
     *   }
     * })
    **/
    count<T extends AssessmentSubmissionCountArgs>(
      args?: Subset<T, AssessmentSubmissionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AssessmentSubmissionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AssessmentSubmission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentSubmissionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AssessmentSubmissionAggregateArgs>(args: Subset<T, AssessmentSubmissionAggregateArgs>): Prisma.PrismaPromise<GetAssessmentSubmissionAggregateType<T>>

    /**
     * Group by AssessmentSubmission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssessmentSubmissionGroupByArgs} args - Group by arguments.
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
      T extends AssessmentSubmissionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AssessmentSubmissionGroupByArgs['orderBy'] }
        : { orderBy?: AssessmentSubmissionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AssessmentSubmissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssessmentSubmissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AssessmentSubmission model
   */
  readonly fields: AssessmentSubmissionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AssessmentSubmission.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AssessmentSubmissionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    assessment<T extends AssessmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AssessmentDefaultArgs<ExtArgs>>): Prisma__AssessmentClient<$Result.GetResult<Prisma.$AssessmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    question<T extends AssessmentQuestionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AssessmentQuestionDefaultArgs<ExtArgs>>): Prisma__AssessmentQuestionClient<$Result.GetResult<Prisma.$AssessmentQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the AssessmentSubmission model
   */
  interface AssessmentSubmissionFieldRefs {
    readonly id: FieldRef<"AssessmentSubmission", 'String'>
    readonly assessmentId: FieldRef<"AssessmentSubmission", 'String'>
    readonly questionId: FieldRef<"AssessmentSubmission", 'String'>
    readonly selectedOptionIndex: FieldRef<"AssessmentSubmission", 'Int'>
    readonly isCorrect: FieldRef<"AssessmentSubmission", 'Boolean'>
    readonly language: FieldRef<"AssessmentSubmission", 'String'>
    readonly sourceCode: FieldRef<"AssessmentSubmission", 'String'>
    readonly compilerOutput: FieldRef<"AssessmentSubmission", 'Json'>
    readonly passedTestCases: FieldRef<"AssessmentSubmission", 'Int'>
    readonly totalTestCases: FieldRef<"AssessmentSubmission", 'Int'>
    readonly scoreEarned: FieldRef<"AssessmentSubmission", 'Float'>
    readonly aiCodeReview: FieldRef<"AssessmentSubmission", 'String'>
    readonly submittedAt: FieldRef<"AssessmentSubmission", 'DateTime'>
    readonly updatedAt: FieldRef<"AssessmentSubmission", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AssessmentSubmission findUnique
   */
  export type AssessmentSubmissionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentSubmission to fetch.
     */
    where: AssessmentSubmissionWhereUniqueInput
  }

  /**
   * AssessmentSubmission findUniqueOrThrow
   */
  export type AssessmentSubmissionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentSubmission to fetch.
     */
    where: AssessmentSubmissionWhereUniqueInput
  }

  /**
   * AssessmentSubmission findFirst
   */
  export type AssessmentSubmissionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentSubmission to fetch.
     */
    where?: AssessmentSubmissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssessmentSubmissions to fetch.
     */
    orderBy?: AssessmentSubmissionOrderByWithRelationInput | AssessmentSubmissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AssessmentSubmissions.
     */
    cursor?: AssessmentSubmissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssessmentSubmissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssessmentSubmissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssessmentSubmissions.
     */
    distinct?: AssessmentSubmissionScalarFieldEnum | AssessmentSubmissionScalarFieldEnum[]
  }

  /**
   * AssessmentSubmission findFirstOrThrow
   */
  export type AssessmentSubmissionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentSubmission to fetch.
     */
    where?: AssessmentSubmissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssessmentSubmissions to fetch.
     */
    orderBy?: AssessmentSubmissionOrderByWithRelationInput | AssessmentSubmissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AssessmentSubmissions.
     */
    cursor?: AssessmentSubmissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssessmentSubmissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssessmentSubmissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssessmentSubmissions.
     */
    distinct?: AssessmentSubmissionScalarFieldEnum | AssessmentSubmissionScalarFieldEnum[]
  }

  /**
   * AssessmentSubmission findMany
   */
  export type AssessmentSubmissionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * Filter, which AssessmentSubmissions to fetch.
     */
    where?: AssessmentSubmissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssessmentSubmissions to fetch.
     */
    orderBy?: AssessmentSubmissionOrderByWithRelationInput | AssessmentSubmissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AssessmentSubmissions.
     */
    cursor?: AssessmentSubmissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssessmentSubmissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssessmentSubmissions.
     */
    skip?: number
    distinct?: AssessmentSubmissionScalarFieldEnum | AssessmentSubmissionScalarFieldEnum[]
  }

  /**
   * AssessmentSubmission create
   */
  export type AssessmentSubmissionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * The data needed to create a AssessmentSubmission.
     */
    data: XOR<AssessmentSubmissionCreateInput, AssessmentSubmissionUncheckedCreateInput>
  }

  /**
   * AssessmentSubmission createMany
   */
  export type AssessmentSubmissionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AssessmentSubmissions.
     */
    data: AssessmentSubmissionCreateManyInput | AssessmentSubmissionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AssessmentSubmission createManyAndReturn
   */
  export type AssessmentSubmissionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * The data used to create many AssessmentSubmissions.
     */
    data: AssessmentSubmissionCreateManyInput | AssessmentSubmissionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AssessmentSubmission update
   */
  export type AssessmentSubmissionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * The data needed to update a AssessmentSubmission.
     */
    data: XOR<AssessmentSubmissionUpdateInput, AssessmentSubmissionUncheckedUpdateInput>
    /**
     * Choose, which AssessmentSubmission to update.
     */
    where: AssessmentSubmissionWhereUniqueInput
  }

  /**
   * AssessmentSubmission updateMany
   */
  export type AssessmentSubmissionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AssessmentSubmissions.
     */
    data: XOR<AssessmentSubmissionUpdateManyMutationInput, AssessmentSubmissionUncheckedUpdateManyInput>
    /**
     * Filter which AssessmentSubmissions to update
     */
    where?: AssessmentSubmissionWhereInput
    /**
     * Limit how many AssessmentSubmissions to update.
     */
    limit?: number
  }

  /**
   * AssessmentSubmission updateManyAndReturn
   */
  export type AssessmentSubmissionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * The data used to update AssessmentSubmissions.
     */
    data: XOR<AssessmentSubmissionUpdateManyMutationInput, AssessmentSubmissionUncheckedUpdateManyInput>
    /**
     * Filter which AssessmentSubmissions to update
     */
    where?: AssessmentSubmissionWhereInput
    /**
     * Limit how many AssessmentSubmissions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AssessmentSubmission upsert
   */
  export type AssessmentSubmissionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * The filter to search for the AssessmentSubmission to update in case it exists.
     */
    where: AssessmentSubmissionWhereUniqueInput
    /**
     * In case the AssessmentSubmission found by the `where` argument doesn't exist, create a new AssessmentSubmission with this data.
     */
    create: XOR<AssessmentSubmissionCreateInput, AssessmentSubmissionUncheckedCreateInput>
    /**
     * In case the AssessmentSubmission was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AssessmentSubmissionUpdateInput, AssessmentSubmissionUncheckedUpdateInput>
  }

  /**
   * AssessmentSubmission delete
   */
  export type AssessmentSubmissionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
    /**
     * Filter which AssessmentSubmission to delete.
     */
    where: AssessmentSubmissionWhereUniqueInput
  }

  /**
   * AssessmentSubmission deleteMany
   */
  export type AssessmentSubmissionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AssessmentSubmissions to delete
     */
    where?: AssessmentSubmissionWhereInput
    /**
     * Limit how many AssessmentSubmissions to delete.
     */
    limit?: number
  }

  /**
   * AssessmentSubmission without action
   */
  export type AssessmentSubmissionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssessmentSubmission
     */
    select?: AssessmentSubmissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssessmentSubmission
     */
    omit?: AssessmentSubmissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssessmentSubmissionInclude<ExtArgs> | null
  }


  /**
   * Model VideoInterviewRoom
   */

  export type AggregateVideoInterviewRoom = {
    _count: VideoInterviewRoomCountAggregateOutputType | null
    _avg: VideoInterviewRoomAvgAggregateOutputType | null
    _sum: VideoInterviewRoomSumAggregateOutputType | null
    _min: VideoInterviewRoomMinAggregateOutputType | null
    _max: VideoInterviewRoomMaxAggregateOutputType | null
  }

  export type VideoInterviewRoomAvgAggregateOutputType = {
    maxParticipants: number | null
  }

  export type VideoInterviewRoomSumAggregateOutputType = {
    maxParticipants: number | null
  }

  export type VideoInterviewRoomMinAggregateOutputType = {
    id: string | null
    companyId: string | null
    roomCode: string | null
    title: string | null
    jobId: string | null
    candidateId: string | null
    createdByUserId: string | null
    createdByEmail: string | null
    maxParticipants: number | null
    scheduledAt: Date | null
    status: $Enums.VideoRoomStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VideoInterviewRoomMaxAggregateOutputType = {
    id: string | null
    companyId: string | null
    roomCode: string | null
    title: string | null
    jobId: string | null
    candidateId: string | null
    createdByUserId: string | null
    createdByEmail: string | null
    maxParticipants: number | null
    scheduledAt: Date | null
    status: $Enums.VideoRoomStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VideoInterviewRoomCountAggregateOutputType = {
    id: number
    companyId: number
    roomCode: number
    title: number
    jobId: number
    candidateId: number
    createdByUserId: number
    createdByEmail: number
    maxParticipants: number
    allowedEmails: number
    scheduledAt: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type VideoInterviewRoomAvgAggregateInputType = {
    maxParticipants?: true
  }

  export type VideoInterviewRoomSumAggregateInputType = {
    maxParticipants?: true
  }

  export type VideoInterviewRoomMinAggregateInputType = {
    id?: true
    companyId?: true
    roomCode?: true
    title?: true
    jobId?: true
    candidateId?: true
    createdByUserId?: true
    createdByEmail?: true
    maxParticipants?: true
    scheduledAt?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VideoInterviewRoomMaxAggregateInputType = {
    id?: true
    companyId?: true
    roomCode?: true
    title?: true
    jobId?: true
    candidateId?: true
    createdByUserId?: true
    createdByEmail?: true
    maxParticipants?: true
    scheduledAt?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VideoInterviewRoomCountAggregateInputType = {
    id?: true
    companyId?: true
    roomCode?: true
    title?: true
    jobId?: true
    candidateId?: true
    createdByUserId?: true
    createdByEmail?: true
    maxParticipants?: true
    allowedEmails?: true
    scheduledAt?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type VideoInterviewRoomAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VideoInterviewRoom to aggregate.
     */
    where?: VideoInterviewRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewRooms to fetch.
     */
    orderBy?: VideoInterviewRoomOrderByWithRelationInput | VideoInterviewRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VideoInterviewRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VideoInterviewRooms
    **/
    _count?: true | VideoInterviewRoomCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VideoInterviewRoomAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VideoInterviewRoomSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VideoInterviewRoomMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VideoInterviewRoomMaxAggregateInputType
  }

  export type GetVideoInterviewRoomAggregateType<T extends VideoInterviewRoomAggregateArgs> = {
        [P in keyof T & keyof AggregateVideoInterviewRoom]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVideoInterviewRoom[P]>
      : GetScalarType<T[P], AggregateVideoInterviewRoom[P]>
  }




  export type VideoInterviewRoomGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VideoInterviewRoomWhereInput
    orderBy?: VideoInterviewRoomOrderByWithAggregationInput | VideoInterviewRoomOrderByWithAggregationInput[]
    by: VideoInterviewRoomScalarFieldEnum[] | VideoInterviewRoomScalarFieldEnum
    having?: VideoInterviewRoomScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VideoInterviewRoomCountAggregateInputType | true
    _avg?: VideoInterviewRoomAvgAggregateInputType
    _sum?: VideoInterviewRoomSumAggregateInputType
    _min?: VideoInterviewRoomMinAggregateInputType
    _max?: VideoInterviewRoomMaxAggregateInputType
  }

  export type VideoInterviewRoomGroupByOutputType = {
    id: string
    companyId: string
    roomCode: string
    title: string
    jobId: string | null
    candidateId: string | null
    createdByUserId: string
    createdByEmail: string | null
    maxParticipants: number
    allowedEmails: JsonValue
    scheduledAt: Date | null
    status: $Enums.VideoRoomStatus
    createdAt: Date
    updatedAt: Date
    _count: VideoInterviewRoomCountAggregateOutputType | null
    _avg: VideoInterviewRoomAvgAggregateOutputType | null
    _sum: VideoInterviewRoomSumAggregateOutputType | null
    _min: VideoInterviewRoomMinAggregateOutputType | null
    _max: VideoInterviewRoomMaxAggregateOutputType | null
  }

  type GetVideoInterviewRoomGroupByPayload<T extends VideoInterviewRoomGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VideoInterviewRoomGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VideoInterviewRoomGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VideoInterviewRoomGroupByOutputType[P]>
            : GetScalarType<T[P], VideoInterviewRoomGroupByOutputType[P]>
        }
      >
    >


  export type VideoInterviewRoomSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    roomCode?: boolean
    title?: boolean
    jobId?: boolean
    candidateId?: boolean
    createdByUserId?: boolean
    createdByEmail?: boolean
    maxParticipants?: boolean
    allowedEmails?: boolean
    scheduledAt?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    recordings?: boolean | VideoInterviewRoom$recordingsArgs<ExtArgs>
    invites?: boolean | VideoInterviewRoom$invitesArgs<ExtArgs>
    _count?: boolean | VideoInterviewRoomCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["videoInterviewRoom"]>

  export type VideoInterviewRoomSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    roomCode?: boolean
    title?: boolean
    jobId?: boolean
    candidateId?: boolean
    createdByUserId?: boolean
    createdByEmail?: boolean
    maxParticipants?: boolean
    allowedEmails?: boolean
    scheduledAt?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["videoInterviewRoom"]>

  export type VideoInterviewRoomSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    companyId?: boolean
    roomCode?: boolean
    title?: boolean
    jobId?: boolean
    candidateId?: boolean
    createdByUserId?: boolean
    createdByEmail?: boolean
    maxParticipants?: boolean
    allowedEmails?: boolean
    scheduledAt?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["videoInterviewRoom"]>

  export type VideoInterviewRoomSelectScalar = {
    id?: boolean
    companyId?: boolean
    roomCode?: boolean
    title?: boolean
    jobId?: boolean
    candidateId?: boolean
    createdByUserId?: boolean
    createdByEmail?: boolean
    maxParticipants?: boolean
    allowedEmails?: boolean
    scheduledAt?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type VideoInterviewRoomOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "companyId" | "roomCode" | "title" | "jobId" | "candidateId" | "createdByUserId" | "createdByEmail" | "maxParticipants" | "allowedEmails" | "scheduledAt" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["videoInterviewRoom"]>
  export type VideoInterviewRoomInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recordings?: boolean | VideoInterviewRoom$recordingsArgs<ExtArgs>
    invites?: boolean | VideoInterviewRoom$invitesArgs<ExtArgs>
    _count?: boolean | VideoInterviewRoomCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VideoInterviewRoomIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type VideoInterviewRoomIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $VideoInterviewRoomPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VideoInterviewRoom"
    objects: {
      recordings: Prisma.$VideoInterviewRecordingPayload<ExtArgs>[]
      invites: Prisma.$VideoInterviewInviteLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      companyId: string
      roomCode: string
      title: string
      jobId: string | null
      candidateId: string | null
      createdByUserId: string
      createdByEmail: string | null
      maxParticipants: number
      allowedEmails: Prisma.JsonValue
      scheduledAt: Date | null
      status: $Enums.VideoRoomStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["videoInterviewRoom"]>
    composites: {}
  }

  type VideoInterviewRoomGetPayload<S extends boolean | null | undefined | VideoInterviewRoomDefaultArgs> = $Result.GetResult<Prisma.$VideoInterviewRoomPayload, S>

  type VideoInterviewRoomCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VideoInterviewRoomFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VideoInterviewRoomCountAggregateInputType | true
    }

  export interface VideoInterviewRoomDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VideoInterviewRoom'], meta: { name: 'VideoInterviewRoom' } }
    /**
     * Find zero or one VideoInterviewRoom that matches the filter.
     * @param {VideoInterviewRoomFindUniqueArgs} args - Arguments to find a VideoInterviewRoom
     * @example
     * // Get one VideoInterviewRoom
     * const videoInterviewRoom = await prisma.videoInterviewRoom.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VideoInterviewRoomFindUniqueArgs>(args: SelectSubset<T, VideoInterviewRoomFindUniqueArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VideoInterviewRoom that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VideoInterviewRoomFindUniqueOrThrowArgs} args - Arguments to find a VideoInterviewRoom
     * @example
     * // Get one VideoInterviewRoom
     * const videoInterviewRoom = await prisma.videoInterviewRoom.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VideoInterviewRoomFindUniqueOrThrowArgs>(args: SelectSubset<T, VideoInterviewRoomFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VideoInterviewRoom that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRoomFindFirstArgs} args - Arguments to find a VideoInterviewRoom
     * @example
     * // Get one VideoInterviewRoom
     * const videoInterviewRoom = await prisma.videoInterviewRoom.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VideoInterviewRoomFindFirstArgs>(args?: SelectSubset<T, VideoInterviewRoomFindFirstArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VideoInterviewRoom that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRoomFindFirstOrThrowArgs} args - Arguments to find a VideoInterviewRoom
     * @example
     * // Get one VideoInterviewRoom
     * const videoInterviewRoom = await prisma.videoInterviewRoom.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VideoInterviewRoomFindFirstOrThrowArgs>(args?: SelectSubset<T, VideoInterviewRoomFindFirstOrThrowArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VideoInterviewRooms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRoomFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VideoInterviewRooms
     * const videoInterviewRooms = await prisma.videoInterviewRoom.findMany()
     * 
     * // Get first 10 VideoInterviewRooms
     * const videoInterviewRooms = await prisma.videoInterviewRoom.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const videoInterviewRoomWithIdOnly = await prisma.videoInterviewRoom.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VideoInterviewRoomFindManyArgs>(args?: SelectSubset<T, VideoInterviewRoomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VideoInterviewRoom.
     * @param {VideoInterviewRoomCreateArgs} args - Arguments to create a VideoInterviewRoom.
     * @example
     * // Create one VideoInterviewRoom
     * const VideoInterviewRoom = await prisma.videoInterviewRoom.create({
     *   data: {
     *     // ... data to create a VideoInterviewRoom
     *   }
     * })
     * 
     */
    create<T extends VideoInterviewRoomCreateArgs>(args: SelectSubset<T, VideoInterviewRoomCreateArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VideoInterviewRooms.
     * @param {VideoInterviewRoomCreateManyArgs} args - Arguments to create many VideoInterviewRooms.
     * @example
     * // Create many VideoInterviewRooms
     * const videoInterviewRoom = await prisma.videoInterviewRoom.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VideoInterviewRoomCreateManyArgs>(args?: SelectSubset<T, VideoInterviewRoomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VideoInterviewRooms and returns the data saved in the database.
     * @param {VideoInterviewRoomCreateManyAndReturnArgs} args - Arguments to create many VideoInterviewRooms.
     * @example
     * // Create many VideoInterviewRooms
     * const videoInterviewRoom = await prisma.videoInterviewRoom.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VideoInterviewRooms and only return the `id`
     * const videoInterviewRoomWithIdOnly = await prisma.videoInterviewRoom.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VideoInterviewRoomCreateManyAndReturnArgs>(args?: SelectSubset<T, VideoInterviewRoomCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VideoInterviewRoom.
     * @param {VideoInterviewRoomDeleteArgs} args - Arguments to delete one VideoInterviewRoom.
     * @example
     * // Delete one VideoInterviewRoom
     * const VideoInterviewRoom = await prisma.videoInterviewRoom.delete({
     *   where: {
     *     // ... filter to delete one VideoInterviewRoom
     *   }
     * })
     * 
     */
    delete<T extends VideoInterviewRoomDeleteArgs>(args: SelectSubset<T, VideoInterviewRoomDeleteArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VideoInterviewRoom.
     * @param {VideoInterviewRoomUpdateArgs} args - Arguments to update one VideoInterviewRoom.
     * @example
     * // Update one VideoInterviewRoom
     * const videoInterviewRoom = await prisma.videoInterviewRoom.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VideoInterviewRoomUpdateArgs>(args: SelectSubset<T, VideoInterviewRoomUpdateArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VideoInterviewRooms.
     * @param {VideoInterviewRoomDeleteManyArgs} args - Arguments to filter VideoInterviewRooms to delete.
     * @example
     * // Delete a few VideoInterviewRooms
     * const { count } = await prisma.videoInterviewRoom.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VideoInterviewRoomDeleteManyArgs>(args?: SelectSubset<T, VideoInterviewRoomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VideoInterviewRooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRoomUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VideoInterviewRooms
     * const videoInterviewRoom = await prisma.videoInterviewRoom.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VideoInterviewRoomUpdateManyArgs>(args: SelectSubset<T, VideoInterviewRoomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VideoInterviewRooms and returns the data updated in the database.
     * @param {VideoInterviewRoomUpdateManyAndReturnArgs} args - Arguments to update many VideoInterviewRooms.
     * @example
     * // Update many VideoInterviewRooms
     * const videoInterviewRoom = await prisma.videoInterviewRoom.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VideoInterviewRooms and only return the `id`
     * const videoInterviewRoomWithIdOnly = await prisma.videoInterviewRoom.updateManyAndReturn({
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
    updateManyAndReturn<T extends VideoInterviewRoomUpdateManyAndReturnArgs>(args: SelectSubset<T, VideoInterviewRoomUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VideoInterviewRoom.
     * @param {VideoInterviewRoomUpsertArgs} args - Arguments to update or create a VideoInterviewRoom.
     * @example
     * // Update or create a VideoInterviewRoom
     * const videoInterviewRoom = await prisma.videoInterviewRoom.upsert({
     *   create: {
     *     // ... data to create a VideoInterviewRoom
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VideoInterviewRoom we want to update
     *   }
     * })
     */
    upsert<T extends VideoInterviewRoomUpsertArgs>(args: SelectSubset<T, VideoInterviewRoomUpsertArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VideoInterviewRooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRoomCountArgs} args - Arguments to filter VideoInterviewRooms to count.
     * @example
     * // Count the number of VideoInterviewRooms
     * const count = await prisma.videoInterviewRoom.count({
     *   where: {
     *     // ... the filter for the VideoInterviewRooms we want to count
     *   }
     * })
    **/
    count<T extends VideoInterviewRoomCountArgs>(
      args?: Subset<T, VideoInterviewRoomCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VideoInterviewRoomCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VideoInterviewRoom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRoomAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VideoInterviewRoomAggregateArgs>(args: Subset<T, VideoInterviewRoomAggregateArgs>): Prisma.PrismaPromise<GetVideoInterviewRoomAggregateType<T>>

    /**
     * Group by VideoInterviewRoom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRoomGroupByArgs} args - Group by arguments.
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
      T extends VideoInterviewRoomGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VideoInterviewRoomGroupByArgs['orderBy'] }
        : { orderBy?: VideoInterviewRoomGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VideoInterviewRoomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVideoInterviewRoomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VideoInterviewRoom model
   */
  readonly fields: VideoInterviewRoomFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VideoInterviewRoom.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VideoInterviewRoomClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    recordings<T extends VideoInterviewRoom$recordingsArgs<ExtArgs> = {}>(args?: Subset<T, VideoInterviewRoom$recordingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    invites<T extends VideoInterviewRoom$invitesArgs<ExtArgs> = {}>(args?: Subset<T, VideoInterviewRoom$invitesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the VideoInterviewRoom model
   */
  interface VideoInterviewRoomFieldRefs {
    readonly id: FieldRef<"VideoInterviewRoom", 'String'>
    readonly companyId: FieldRef<"VideoInterviewRoom", 'String'>
    readonly roomCode: FieldRef<"VideoInterviewRoom", 'String'>
    readonly title: FieldRef<"VideoInterviewRoom", 'String'>
    readonly jobId: FieldRef<"VideoInterviewRoom", 'String'>
    readonly candidateId: FieldRef<"VideoInterviewRoom", 'String'>
    readonly createdByUserId: FieldRef<"VideoInterviewRoom", 'String'>
    readonly createdByEmail: FieldRef<"VideoInterviewRoom", 'String'>
    readonly maxParticipants: FieldRef<"VideoInterviewRoom", 'Int'>
    readonly allowedEmails: FieldRef<"VideoInterviewRoom", 'Json'>
    readonly scheduledAt: FieldRef<"VideoInterviewRoom", 'DateTime'>
    readonly status: FieldRef<"VideoInterviewRoom", 'VideoRoomStatus'>
    readonly createdAt: FieldRef<"VideoInterviewRoom", 'DateTime'>
    readonly updatedAt: FieldRef<"VideoInterviewRoom", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VideoInterviewRoom findUnique
   */
  export type VideoInterviewRoomFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRoom to fetch.
     */
    where: VideoInterviewRoomWhereUniqueInput
  }

  /**
   * VideoInterviewRoom findUniqueOrThrow
   */
  export type VideoInterviewRoomFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRoom to fetch.
     */
    where: VideoInterviewRoomWhereUniqueInput
  }

  /**
   * VideoInterviewRoom findFirst
   */
  export type VideoInterviewRoomFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRoom to fetch.
     */
    where?: VideoInterviewRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewRooms to fetch.
     */
    orderBy?: VideoInterviewRoomOrderByWithRelationInput | VideoInterviewRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VideoInterviewRooms.
     */
    cursor?: VideoInterviewRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VideoInterviewRooms.
     */
    distinct?: VideoInterviewRoomScalarFieldEnum | VideoInterviewRoomScalarFieldEnum[]
  }

  /**
   * VideoInterviewRoom findFirstOrThrow
   */
  export type VideoInterviewRoomFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRoom to fetch.
     */
    where?: VideoInterviewRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewRooms to fetch.
     */
    orderBy?: VideoInterviewRoomOrderByWithRelationInput | VideoInterviewRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VideoInterviewRooms.
     */
    cursor?: VideoInterviewRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VideoInterviewRooms.
     */
    distinct?: VideoInterviewRoomScalarFieldEnum | VideoInterviewRoomScalarFieldEnum[]
  }

  /**
   * VideoInterviewRoom findMany
   */
  export type VideoInterviewRoomFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRooms to fetch.
     */
    where?: VideoInterviewRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewRooms to fetch.
     */
    orderBy?: VideoInterviewRoomOrderByWithRelationInput | VideoInterviewRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VideoInterviewRooms.
     */
    cursor?: VideoInterviewRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewRooms.
     */
    skip?: number
    distinct?: VideoInterviewRoomScalarFieldEnum | VideoInterviewRoomScalarFieldEnum[]
  }

  /**
   * VideoInterviewRoom create
   */
  export type VideoInterviewRoomCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * The data needed to create a VideoInterviewRoom.
     */
    data: XOR<VideoInterviewRoomCreateInput, VideoInterviewRoomUncheckedCreateInput>
  }

  /**
   * VideoInterviewRoom createMany
   */
  export type VideoInterviewRoomCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VideoInterviewRooms.
     */
    data: VideoInterviewRoomCreateManyInput | VideoInterviewRoomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VideoInterviewRoom createManyAndReturn
   */
  export type VideoInterviewRoomCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * The data used to create many VideoInterviewRooms.
     */
    data: VideoInterviewRoomCreateManyInput | VideoInterviewRoomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VideoInterviewRoom update
   */
  export type VideoInterviewRoomUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * The data needed to update a VideoInterviewRoom.
     */
    data: XOR<VideoInterviewRoomUpdateInput, VideoInterviewRoomUncheckedUpdateInput>
    /**
     * Choose, which VideoInterviewRoom to update.
     */
    where: VideoInterviewRoomWhereUniqueInput
  }

  /**
   * VideoInterviewRoom updateMany
   */
  export type VideoInterviewRoomUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VideoInterviewRooms.
     */
    data: XOR<VideoInterviewRoomUpdateManyMutationInput, VideoInterviewRoomUncheckedUpdateManyInput>
    /**
     * Filter which VideoInterviewRooms to update
     */
    where?: VideoInterviewRoomWhereInput
    /**
     * Limit how many VideoInterviewRooms to update.
     */
    limit?: number
  }

  /**
   * VideoInterviewRoom updateManyAndReturn
   */
  export type VideoInterviewRoomUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * The data used to update VideoInterviewRooms.
     */
    data: XOR<VideoInterviewRoomUpdateManyMutationInput, VideoInterviewRoomUncheckedUpdateManyInput>
    /**
     * Filter which VideoInterviewRooms to update
     */
    where?: VideoInterviewRoomWhereInput
    /**
     * Limit how many VideoInterviewRooms to update.
     */
    limit?: number
  }

  /**
   * VideoInterviewRoom upsert
   */
  export type VideoInterviewRoomUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * The filter to search for the VideoInterviewRoom to update in case it exists.
     */
    where: VideoInterviewRoomWhereUniqueInput
    /**
     * In case the VideoInterviewRoom found by the `where` argument doesn't exist, create a new VideoInterviewRoom with this data.
     */
    create: XOR<VideoInterviewRoomCreateInput, VideoInterviewRoomUncheckedCreateInput>
    /**
     * In case the VideoInterviewRoom was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VideoInterviewRoomUpdateInput, VideoInterviewRoomUncheckedUpdateInput>
  }

  /**
   * VideoInterviewRoom delete
   */
  export type VideoInterviewRoomDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
    /**
     * Filter which VideoInterviewRoom to delete.
     */
    where: VideoInterviewRoomWhereUniqueInput
  }

  /**
   * VideoInterviewRoom deleteMany
   */
  export type VideoInterviewRoomDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VideoInterviewRooms to delete
     */
    where?: VideoInterviewRoomWhereInput
    /**
     * Limit how many VideoInterviewRooms to delete.
     */
    limit?: number
  }

  /**
   * VideoInterviewRoom.recordings
   */
  export type VideoInterviewRoom$recordingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    where?: VideoInterviewRecordingWhereInput
    orderBy?: VideoInterviewRecordingOrderByWithRelationInput | VideoInterviewRecordingOrderByWithRelationInput[]
    cursor?: VideoInterviewRecordingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VideoInterviewRecordingScalarFieldEnum | VideoInterviewRecordingScalarFieldEnum[]
  }

  /**
   * VideoInterviewRoom.invites
   */
  export type VideoInterviewRoom$invitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    where?: VideoInterviewInviteLogWhereInput
    orderBy?: VideoInterviewInviteLogOrderByWithRelationInput | VideoInterviewInviteLogOrderByWithRelationInput[]
    cursor?: VideoInterviewInviteLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VideoInterviewInviteLogScalarFieldEnum | VideoInterviewInviteLogScalarFieldEnum[]
  }

  /**
   * VideoInterviewRoom without action
   */
  export type VideoInterviewRoomDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRoom
     */
    select?: VideoInterviewRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRoom
     */
    omit?: VideoInterviewRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRoomInclude<ExtArgs> | null
  }


  /**
   * Model VideoInterviewRecording
   */

  export type AggregateVideoInterviewRecording = {
    _count: VideoInterviewRecordingCountAggregateOutputType | null
    _avg: VideoInterviewRecordingAvgAggregateOutputType | null
    _sum: VideoInterviewRecordingSumAggregateOutputType | null
    _min: VideoInterviewRecordingMinAggregateOutputType | null
    _max: VideoInterviewRecordingMaxAggregateOutputType | null
  }

  export type VideoInterviewRecordingAvgAggregateOutputType = {
    fileSizeBytes: number | null
    durationSeconds: number | null
  }

  export type VideoInterviewRecordingSumAggregateOutputType = {
    fileSizeBytes: number | null
    durationSeconds: number | null
  }

  export type VideoInterviewRecordingMinAggregateOutputType = {
    id: string | null
    roomId: string | null
    companyId: string | null
    recordedByEmail: string | null
    fileName: string | null
    mimeType: string | null
    fileSizeBytes: number | null
    storagePath: string | null
    durationSeconds: number | null
    createdAt: Date | null
  }

  export type VideoInterviewRecordingMaxAggregateOutputType = {
    id: string | null
    roomId: string | null
    companyId: string | null
    recordedByEmail: string | null
    fileName: string | null
    mimeType: string | null
    fileSizeBytes: number | null
    storagePath: string | null
    durationSeconds: number | null
    createdAt: Date | null
  }

  export type VideoInterviewRecordingCountAggregateOutputType = {
    id: number
    roomId: number
    companyId: number
    recordedByEmail: number
    fileName: number
    mimeType: number
    fileSizeBytes: number
    storagePath: number
    durationSeconds: number
    createdAt: number
    _all: number
  }


  export type VideoInterviewRecordingAvgAggregateInputType = {
    fileSizeBytes?: true
    durationSeconds?: true
  }

  export type VideoInterviewRecordingSumAggregateInputType = {
    fileSizeBytes?: true
    durationSeconds?: true
  }

  export type VideoInterviewRecordingMinAggregateInputType = {
    id?: true
    roomId?: true
    companyId?: true
    recordedByEmail?: true
    fileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storagePath?: true
    durationSeconds?: true
    createdAt?: true
  }

  export type VideoInterviewRecordingMaxAggregateInputType = {
    id?: true
    roomId?: true
    companyId?: true
    recordedByEmail?: true
    fileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storagePath?: true
    durationSeconds?: true
    createdAt?: true
  }

  export type VideoInterviewRecordingCountAggregateInputType = {
    id?: true
    roomId?: true
    companyId?: true
    recordedByEmail?: true
    fileName?: true
    mimeType?: true
    fileSizeBytes?: true
    storagePath?: true
    durationSeconds?: true
    createdAt?: true
    _all?: true
  }

  export type VideoInterviewRecordingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VideoInterviewRecording to aggregate.
     */
    where?: VideoInterviewRecordingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewRecordings to fetch.
     */
    orderBy?: VideoInterviewRecordingOrderByWithRelationInput | VideoInterviewRecordingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VideoInterviewRecordingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewRecordings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewRecordings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VideoInterviewRecordings
    **/
    _count?: true | VideoInterviewRecordingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VideoInterviewRecordingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VideoInterviewRecordingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VideoInterviewRecordingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VideoInterviewRecordingMaxAggregateInputType
  }

  export type GetVideoInterviewRecordingAggregateType<T extends VideoInterviewRecordingAggregateArgs> = {
        [P in keyof T & keyof AggregateVideoInterviewRecording]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVideoInterviewRecording[P]>
      : GetScalarType<T[P], AggregateVideoInterviewRecording[P]>
  }




  export type VideoInterviewRecordingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VideoInterviewRecordingWhereInput
    orderBy?: VideoInterviewRecordingOrderByWithAggregationInput | VideoInterviewRecordingOrderByWithAggregationInput[]
    by: VideoInterviewRecordingScalarFieldEnum[] | VideoInterviewRecordingScalarFieldEnum
    having?: VideoInterviewRecordingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VideoInterviewRecordingCountAggregateInputType | true
    _avg?: VideoInterviewRecordingAvgAggregateInputType
    _sum?: VideoInterviewRecordingSumAggregateInputType
    _min?: VideoInterviewRecordingMinAggregateInputType
    _max?: VideoInterviewRecordingMaxAggregateInputType
  }

  export type VideoInterviewRecordingGroupByOutputType = {
    id: string
    roomId: string
    companyId: string
    recordedByEmail: string | null
    fileName: string
    mimeType: string
    fileSizeBytes: number
    storagePath: string
    durationSeconds: number | null
    createdAt: Date
    _count: VideoInterviewRecordingCountAggregateOutputType | null
    _avg: VideoInterviewRecordingAvgAggregateOutputType | null
    _sum: VideoInterviewRecordingSumAggregateOutputType | null
    _min: VideoInterviewRecordingMinAggregateOutputType | null
    _max: VideoInterviewRecordingMaxAggregateOutputType | null
  }

  type GetVideoInterviewRecordingGroupByPayload<T extends VideoInterviewRecordingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VideoInterviewRecordingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VideoInterviewRecordingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VideoInterviewRecordingGroupByOutputType[P]>
            : GetScalarType<T[P], VideoInterviewRecordingGroupByOutputType[P]>
        }
      >
    >


  export type VideoInterviewRecordingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    companyId?: boolean
    recordedByEmail?: boolean
    fileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storagePath?: boolean
    durationSeconds?: boolean
    createdAt?: boolean
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["videoInterviewRecording"]>

  export type VideoInterviewRecordingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    companyId?: boolean
    recordedByEmail?: boolean
    fileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storagePath?: boolean
    durationSeconds?: boolean
    createdAt?: boolean
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["videoInterviewRecording"]>

  export type VideoInterviewRecordingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    companyId?: boolean
    recordedByEmail?: boolean
    fileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storagePath?: boolean
    durationSeconds?: boolean
    createdAt?: boolean
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["videoInterviewRecording"]>

  export type VideoInterviewRecordingSelectScalar = {
    id?: boolean
    roomId?: boolean
    companyId?: boolean
    recordedByEmail?: boolean
    fileName?: boolean
    mimeType?: boolean
    fileSizeBytes?: boolean
    storagePath?: boolean
    durationSeconds?: boolean
    createdAt?: boolean
  }

  export type VideoInterviewRecordingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "roomId" | "companyId" | "recordedByEmail" | "fileName" | "mimeType" | "fileSizeBytes" | "storagePath" | "durationSeconds" | "createdAt", ExtArgs["result"]["videoInterviewRecording"]>
  export type VideoInterviewRecordingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }
  export type VideoInterviewRecordingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }
  export type VideoInterviewRecordingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }

  export type $VideoInterviewRecordingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VideoInterviewRecording"
    objects: {
      room: Prisma.$VideoInterviewRoomPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      roomId: string
      companyId: string
      recordedByEmail: string | null
      fileName: string
      mimeType: string
      fileSizeBytes: number
      storagePath: string
      durationSeconds: number | null
      createdAt: Date
    }, ExtArgs["result"]["videoInterviewRecording"]>
    composites: {}
  }

  type VideoInterviewRecordingGetPayload<S extends boolean | null | undefined | VideoInterviewRecordingDefaultArgs> = $Result.GetResult<Prisma.$VideoInterviewRecordingPayload, S>

  type VideoInterviewRecordingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VideoInterviewRecordingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VideoInterviewRecordingCountAggregateInputType | true
    }

  export interface VideoInterviewRecordingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VideoInterviewRecording'], meta: { name: 'VideoInterviewRecording' } }
    /**
     * Find zero or one VideoInterviewRecording that matches the filter.
     * @param {VideoInterviewRecordingFindUniqueArgs} args - Arguments to find a VideoInterviewRecording
     * @example
     * // Get one VideoInterviewRecording
     * const videoInterviewRecording = await prisma.videoInterviewRecording.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VideoInterviewRecordingFindUniqueArgs>(args: SelectSubset<T, VideoInterviewRecordingFindUniqueArgs<ExtArgs>>): Prisma__VideoInterviewRecordingClient<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VideoInterviewRecording that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VideoInterviewRecordingFindUniqueOrThrowArgs} args - Arguments to find a VideoInterviewRecording
     * @example
     * // Get one VideoInterviewRecording
     * const videoInterviewRecording = await prisma.videoInterviewRecording.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VideoInterviewRecordingFindUniqueOrThrowArgs>(args: SelectSubset<T, VideoInterviewRecordingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VideoInterviewRecordingClient<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VideoInterviewRecording that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRecordingFindFirstArgs} args - Arguments to find a VideoInterviewRecording
     * @example
     * // Get one VideoInterviewRecording
     * const videoInterviewRecording = await prisma.videoInterviewRecording.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VideoInterviewRecordingFindFirstArgs>(args?: SelectSubset<T, VideoInterviewRecordingFindFirstArgs<ExtArgs>>): Prisma__VideoInterviewRecordingClient<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VideoInterviewRecording that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRecordingFindFirstOrThrowArgs} args - Arguments to find a VideoInterviewRecording
     * @example
     * // Get one VideoInterviewRecording
     * const videoInterviewRecording = await prisma.videoInterviewRecording.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VideoInterviewRecordingFindFirstOrThrowArgs>(args?: SelectSubset<T, VideoInterviewRecordingFindFirstOrThrowArgs<ExtArgs>>): Prisma__VideoInterviewRecordingClient<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VideoInterviewRecordings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRecordingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VideoInterviewRecordings
     * const videoInterviewRecordings = await prisma.videoInterviewRecording.findMany()
     * 
     * // Get first 10 VideoInterviewRecordings
     * const videoInterviewRecordings = await prisma.videoInterviewRecording.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const videoInterviewRecordingWithIdOnly = await prisma.videoInterviewRecording.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VideoInterviewRecordingFindManyArgs>(args?: SelectSubset<T, VideoInterviewRecordingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VideoInterviewRecording.
     * @param {VideoInterviewRecordingCreateArgs} args - Arguments to create a VideoInterviewRecording.
     * @example
     * // Create one VideoInterviewRecording
     * const VideoInterviewRecording = await prisma.videoInterviewRecording.create({
     *   data: {
     *     // ... data to create a VideoInterviewRecording
     *   }
     * })
     * 
     */
    create<T extends VideoInterviewRecordingCreateArgs>(args: SelectSubset<T, VideoInterviewRecordingCreateArgs<ExtArgs>>): Prisma__VideoInterviewRecordingClient<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VideoInterviewRecordings.
     * @param {VideoInterviewRecordingCreateManyArgs} args - Arguments to create many VideoInterviewRecordings.
     * @example
     * // Create many VideoInterviewRecordings
     * const videoInterviewRecording = await prisma.videoInterviewRecording.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VideoInterviewRecordingCreateManyArgs>(args?: SelectSubset<T, VideoInterviewRecordingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VideoInterviewRecordings and returns the data saved in the database.
     * @param {VideoInterviewRecordingCreateManyAndReturnArgs} args - Arguments to create many VideoInterviewRecordings.
     * @example
     * // Create many VideoInterviewRecordings
     * const videoInterviewRecording = await prisma.videoInterviewRecording.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VideoInterviewRecordings and only return the `id`
     * const videoInterviewRecordingWithIdOnly = await prisma.videoInterviewRecording.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VideoInterviewRecordingCreateManyAndReturnArgs>(args?: SelectSubset<T, VideoInterviewRecordingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VideoInterviewRecording.
     * @param {VideoInterviewRecordingDeleteArgs} args - Arguments to delete one VideoInterviewRecording.
     * @example
     * // Delete one VideoInterviewRecording
     * const VideoInterviewRecording = await prisma.videoInterviewRecording.delete({
     *   where: {
     *     // ... filter to delete one VideoInterviewRecording
     *   }
     * })
     * 
     */
    delete<T extends VideoInterviewRecordingDeleteArgs>(args: SelectSubset<T, VideoInterviewRecordingDeleteArgs<ExtArgs>>): Prisma__VideoInterviewRecordingClient<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VideoInterviewRecording.
     * @param {VideoInterviewRecordingUpdateArgs} args - Arguments to update one VideoInterviewRecording.
     * @example
     * // Update one VideoInterviewRecording
     * const videoInterviewRecording = await prisma.videoInterviewRecording.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VideoInterviewRecordingUpdateArgs>(args: SelectSubset<T, VideoInterviewRecordingUpdateArgs<ExtArgs>>): Prisma__VideoInterviewRecordingClient<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VideoInterviewRecordings.
     * @param {VideoInterviewRecordingDeleteManyArgs} args - Arguments to filter VideoInterviewRecordings to delete.
     * @example
     * // Delete a few VideoInterviewRecordings
     * const { count } = await prisma.videoInterviewRecording.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VideoInterviewRecordingDeleteManyArgs>(args?: SelectSubset<T, VideoInterviewRecordingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VideoInterviewRecordings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRecordingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VideoInterviewRecordings
     * const videoInterviewRecording = await prisma.videoInterviewRecording.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VideoInterviewRecordingUpdateManyArgs>(args: SelectSubset<T, VideoInterviewRecordingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VideoInterviewRecordings and returns the data updated in the database.
     * @param {VideoInterviewRecordingUpdateManyAndReturnArgs} args - Arguments to update many VideoInterviewRecordings.
     * @example
     * // Update many VideoInterviewRecordings
     * const videoInterviewRecording = await prisma.videoInterviewRecording.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VideoInterviewRecordings and only return the `id`
     * const videoInterviewRecordingWithIdOnly = await prisma.videoInterviewRecording.updateManyAndReturn({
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
    updateManyAndReturn<T extends VideoInterviewRecordingUpdateManyAndReturnArgs>(args: SelectSubset<T, VideoInterviewRecordingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VideoInterviewRecording.
     * @param {VideoInterviewRecordingUpsertArgs} args - Arguments to update or create a VideoInterviewRecording.
     * @example
     * // Update or create a VideoInterviewRecording
     * const videoInterviewRecording = await prisma.videoInterviewRecording.upsert({
     *   create: {
     *     // ... data to create a VideoInterviewRecording
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VideoInterviewRecording we want to update
     *   }
     * })
     */
    upsert<T extends VideoInterviewRecordingUpsertArgs>(args: SelectSubset<T, VideoInterviewRecordingUpsertArgs<ExtArgs>>): Prisma__VideoInterviewRecordingClient<$Result.GetResult<Prisma.$VideoInterviewRecordingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VideoInterviewRecordings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRecordingCountArgs} args - Arguments to filter VideoInterviewRecordings to count.
     * @example
     * // Count the number of VideoInterviewRecordings
     * const count = await prisma.videoInterviewRecording.count({
     *   where: {
     *     // ... the filter for the VideoInterviewRecordings we want to count
     *   }
     * })
    **/
    count<T extends VideoInterviewRecordingCountArgs>(
      args?: Subset<T, VideoInterviewRecordingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VideoInterviewRecordingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VideoInterviewRecording.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRecordingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VideoInterviewRecordingAggregateArgs>(args: Subset<T, VideoInterviewRecordingAggregateArgs>): Prisma.PrismaPromise<GetVideoInterviewRecordingAggregateType<T>>

    /**
     * Group by VideoInterviewRecording.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewRecordingGroupByArgs} args - Group by arguments.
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
      T extends VideoInterviewRecordingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VideoInterviewRecordingGroupByArgs['orderBy'] }
        : { orderBy?: VideoInterviewRecordingGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VideoInterviewRecordingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVideoInterviewRecordingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VideoInterviewRecording model
   */
  readonly fields: VideoInterviewRecordingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VideoInterviewRecording.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VideoInterviewRecordingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    room<T extends VideoInterviewRoomDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VideoInterviewRoomDefaultArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the VideoInterviewRecording model
   */
  interface VideoInterviewRecordingFieldRefs {
    readonly id: FieldRef<"VideoInterviewRecording", 'String'>
    readonly roomId: FieldRef<"VideoInterviewRecording", 'String'>
    readonly companyId: FieldRef<"VideoInterviewRecording", 'String'>
    readonly recordedByEmail: FieldRef<"VideoInterviewRecording", 'String'>
    readonly fileName: FieldRef<"VideoInterviewRecording", 'String'>
    readonly mimeType: FieldRef<"VideoInterviewRecording", 'String'>
    readonly fileSizeBytes: FieldRef<"VideoInterviewRecording", 'Int'>
    readonly storagePath: FieldRef<"VideoInterviewRecording", 'String'>
    readonly durationSeconds: FieldRef<"VideoInterviewRecording", 'Int'>
    readonly createdAt: FieldRef<"VideoInterviewRecording", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VideoInterviewRecording findUnique
   */
  export type VideoInterviewRecordingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRecording to fetch.
     */
    where: VideoInterviewRecordingWhereUniqueInput
  }

  /**
   * VideoInterviewRecording findUniqueOrThrow
   */
  export type VideoInterviewRecordingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRecording to fetch.
     */
    where: VideoInterviewRecordingWhereUniqueInput
  }

  /**
   * VideoInterviewRecording findFirst
   */
  export type VideoInterviewRecordingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRecording to fetch.
     */
    where?: VideoInterviewRecordingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewRecordings to fetch.
     */
    orderBy?: VideoInterviewRecordingOrderByWithRelationInput | VideoInterviewRecordingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VideoInterviewRecordings.
     */
    cursor?: VideoInterviewRecordingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewRecordings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewRecordings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VideoInterviewRecordings.
     */
    distinct?: VideoInterviewRecordingScalarFieldEnum | VideoInterviewRecordingScalarFieldEnum[]
  }

  /**
   * VideoInterviewRecording findFirstOrThrow
   */
  export type VideoInterviewRecordingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRecording to fetch.
     */
    where?: VideoInterviewRecordingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewRecordings to fetch.
     */
    orderBy?: VideoInterviewRecordingOrderByWithRelationInput | VideoInterviewRecordingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VideoInterviewRecordings.
     */
    cursor?: VideoInterviewRecordingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewRecordings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewRecordings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VideoInterviewRecordings.
     */
    distinct?: VideoInterviewRecordingScalarFieldEnum | VideoInterviewRecordingScalarFieldEnum[]
  }

  /**
   * VideoInterviewRecording findMany
   */
  export type VideoInterviewRecordingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewRecordings to fetch.
     */
    where?: VideoInterviewRecordingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewRecordings to fetch.
     */
    orderBy?: VideoInterviewRecordingOrderByWithRelationInput | VideoInterviewRecordingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VideoInterviewRecordings.
     */
    cursor?: VideoInterviewRecordingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewRecordings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewRecordings.
     */
    skip?: number
    distinct?: VideoInterviewRecordingScalarFieldEnum | VideoInterviewRecordingScalarFieldEnum[]
  }

  /**
   * VideoInterviewRecording create
   */
  export type VideoInterviewRecordingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * The data needed to create a VideoInterviewRecording.
     */
    data: XOR<VideoInterviewRecordingCreateInput, VideoInterviewRecordingUncheckedCreateInput>
  }

  /**
   * VideoInterviewRecording createMany
   */
  export type VideoInterviewRecordingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VideoInterviewRecordings.
     */
    data: VideoInterviewRecordingCreateManyInput | VideoInterviewRecordingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VideoInterviewRecording createManyAndReturn
   */
  export type VideoInterviewRecordingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * The data used to create many VideoInterviewRecordings.
     */
    data: VideoInterviewRecordingCreateManyInput | VideoInterviewRecordingCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VideoInterviewRecording update
   */
  export type VideoInterviewRecordingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * The data needed to update a VideoInterviewRecording.
     */
    data: XOR<VideoInterviewRecordingUpdateInput, VideoInterviewRecordingUncheckedUpdateInput>
    /**
     * Choose, which VideoInterviewRecording to update.
     */
    where: VideoInterviewRecordingWhereUniqueInput
  }

  /**
   * VideoInterviewRecording updateMany
   */
  export type VideoInterviewRecordingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VideoInterviewRecordings.
     */
    data: XOR<VideoInterviewRecordingUpdateManyMutationInput, VideoInterviewRecordingUncheckedUpdateManyInput>
    /**
     * Filter which VideoInterviewRecordings to update
     */
    where?: VideoInterviewRecordingWhereInput
    /**
     * Limit how many VideoInterviewRecordings to update.
     */
    limit?: number
  }

  /**
   * VideoInterviewRecording updateManyAndReturn
   */
  export type VideoInterviewRecordingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * The data used to update VideoInterviewRecordings.
     */
    data: XOR<VideoInterviewRecordingUpdateManyMutationInput, VideoInterviewRecordingUncheckedUpdateManyInput>
    /**
     * Filter which VideoInterviewRecordings to update
     */
    where?: VideoInterviewRecordingWhereInput
    /**
     * Limit how many VideoInterviewRecordings to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VideoInterviewRecording upsert
   */
  export type VideoInterviewRecordingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * The filter to search for the VideoInterviewRecording to update in case it exists.
     */
    where: VideoInterviewRecordingWhereUniqueInput
    /**
     * In case the VideoInterviewRecording found by the `where` argument doesn't exist, create a new VideoInterviewRecording with this data.
     */
    create: XOR<VideoInterviewRecordingCreateInput, VideoInterviewRecordingUncheckedCreateInput>
    /**
     * In case the VideoInterviewRecording was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VideoInterviewRecordingUpdateInput, VideoInterviewRecordingUncheckedUpdateInput>
  }

  /**
   * VideoInterviewRecording delete
   */
  export type VideoInterviewRecordingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
    /**
     * Filter which VideoInterviewRecording to delete.
     */
    where: VideoInterviewRecordingWhereUniqueInput
  }

  /**
   * VideoInterviewRecording deleteMany
   */
  export type VideoInterviewRecordingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VideoInterviewRecordings to delete
     */
    where?: VideoInterviewRecordingWhereInput
    /**
     * Limit how many VideoInterviewRecordings to delete.
     */
    limit?: number
  }

  /**
   * VideoInterviewRecording without action
   */
  export type VideoInterviewRecordingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewRecording
     */
    select?: VideoInterviewRecordingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewRecording
     */
    omit?: VideoInterviewRecordingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewRecordingInclude<ExtArgs> | null
  }


  /**
   * Model VideoInterviewInviteLog
   */

  export type AggregateVideoInterviewInviteLog = {
    _count: VideoInterviewInviteLogCountAggregateOutputType | null
    _min: VideoInterviewInviteLogMinAggregateOutputType | null
    _max: VideoInterviewInviteLogMaxAggregateOutputType | null
  }

  export type VideoInterviewInviteLogMinAggregateOutputType = {
    id: string | null
    roomId: string | null
    recipientEmail: string | null
    recipientRole: string | null
    status: string | null
    errorMessage: string | null
    sentAt: Date | null
  }

  export type VideoInterviewInviteLogMaxAggregateOutputType = {
    id: string | null
    roomId: string | null
    recipientEmail: string | null
    recipientRole: string | null
    status: string | null
    errorMessage: string | null
    sentAt: Date | null
  }

  export type VideoInterviewInviteLogCountAggregateOutputType = {
    id: number
    roomId: number
    recipientEmail: number
    recipientRole: number
    status: number
    errorMessage: number
    sentAt: number
    _all: number
  }


  export type VideoInterviewInviteLogMinAggregateInputType = {
    id?: true
    roomId?: true
    recipientEmail?: true
    recipientRole?: true
    status?: true
    errorMessage?: true
    sentAt?: true
  }

  export type VideoInterviewInviteLogMaxAggregateInputType = {
    id?: true
    roomId?: true
    recipientEmail?: true
    recipientRole?: true
    status?: true
    errorMessage?: true
    sentAt?: true
  }

  export type VideoInterviewInviteLogCountAggregateInputType = {
    id?: true
    roomId?: true
    recipientEmail?: true
    recipientRole?: true
    status?: true
    errorMessage?: true
    sentAt?: true
    _all?: true
  }

  export type VideoInterviewInviteLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VideoInterviewInviteLog to aggregate.
     */
    where?: VideoInterviewInviteLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewInviteLogs to fetch.
     */
    orderBy?: VideoInterviewInviteLogOrderByWithRelationInput | VideoInterviewInviteLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VideoInterviewInviteLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewInviteLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewInviteLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VideoInterviewInviteLogs
    **/
    _count?: true | VideoInterviewInviteLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VideoInterviewInviteLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VideoInterviewInviteLogMaxAggregateInputType
  }

  export type GetVideoInterviewInviteLogAggregateType<T extends VideoInterviewInviteLogAggregateArgs> = {
        [P in keyof T & keyof AggregateVideoInterviewInviteLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVideoInterviewInviteLog[P]>
      : GetScalarType<T[P], AggregateVideoInterviewInviteLog[P]>
  }




  export type VideoInterviewInviteLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VideoInterviewInviteLogWhereInput
    orderBy?: VideoInterviewInviteLogOrderByWithAggregationInput | VideoInterviewInviteLogOrderByWithAggregationInput[]
    by: VideoInterviewInviteLogScalarFieldEnum[] | VideoInterviewInviteLogScalarFieldEnum
    having?: VideoInterviewInviteLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VideoInterviewInviteLogCountAggregateInputType | true
    _min?: VideoInterviewInviteLogMinAggregateInputType
    _max?: VideoInterviewInviteLogMaxAggregateInputType
  }

  export type VideoInterviewInviteLogGroupByOutputType = {
    id: string
    roomId: string
    recipientEmail: string
    recipientRole: string
    status: string
    errorMessage: string | null
    sentAt: Date
    _count: VideoInterviewInviteLogCountAggregateOutputType | null
    _min: VideoInterviewInviteLogMinAggregateOutputType | null
    _max: VideoInterviewInviteLogMaxAggregateOutputType | null
  }

  type GetVideoInterviewInviteLogGroupByPayload<T extends VideoInterviewInviteLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VideoInterviewInviteLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VideoInterviewInviteLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VideoInterviewInviteLogGroupByOutputType[P]>
            : GetScalarType<T[P], VideoInterviewInviteLogGroupByOutputType[P]>
        }
      >
    >


  export type VideoInterviewInviteLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    recipientEmail?: boolean
    recipientRole?: boolean
    status?: boolean
    errorMessage?: boolean
    sentAt?: boolean
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["videoInterviewInviteLog"]>

  export type VideoInterviewInviteLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    recipientEmail?: boolean
    recipientRole?: boolean
    status?: boolean
    errorMessage?: boolean
    sentAt?: boolean
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["videoInterviewInviteLog"]>

  export type VideoInterviewInviteLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    recipientEmail?: boolean
    recipientRole?: boolean
    status?: boolean
    errorMessage?: boolean
    sentAt?: boolean
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["videoInterviewInviteLog"]>

  export type VideoInterviewInviteLogSelectScalar = {
    id?: boolean
    roomId?: boolean
    recipientEmail?: boolean
    recipientRole?: boolean
    status?: boolean
    errorMessage?: boolean
    sentAt?: boolean
  }

  export type VideoInterviewInviteLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "roomId" | "recipientEmail" | "recipientRole" | "status" | "errorMessage" | "sentAt", ExtArgs["result"]["videoInterviewInviteLog"]>
  export type VideoInterviewInviteLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }
  export type VideoInterviewInviteLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }
  export type VideoInterviewInviteLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | VideoInterviewRoomDefaultArgs<ExtArgs>
  }

  export type $VideoInterviewInviteLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VideoInterviewInviteLog"
    objects: {
      room: Prisma.$VideoInterviewRoomPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      roomId: string
      recipientEmail: string
      recipientRole: string
      status: string
      errorMessage: string | null
      sentAt: Date
    }, ExtArgs["result"]["videoInterviewInviteLog"]>
    composites: {}
  }

  type VideoInterviewInviteLogGetPayload<S extends boolean | null | undefined | VideoInterviewInviteLogDefaultArgs> = $Result.GetResult<Prisma.$VideoInterviewInviteLogPayload, S>

  type VideoInterviewInviteLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VideoInterviewInviteLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VideoInterviewInviteLogCountAggregateInputType | true
    }

  export interface VideoInterviewInviteLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VideoInterviewInviteLog'], meta: { name: 'VideoInterviewInviteLog' } }
    /**
     * Find zero or one VideoInterviewInviteLog that matches the filter.
     * @param {VideoInterviewInviteLogFindUniqueArgs} args - Arguments to find a VideoInterviewInviteLog
     * @example
     * // Get one VideoInterviewInviteLog
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VideoInterviewInviteLogFindUniqueArgs>(args: SelectSubset<T, VideoInterviewInviteLogFindUniqueArgs<ExtArgs>>): Prisma__VideoInterviewInviteLogClient<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VideoInterviewInviteLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VideoInterviewInviteLogFindUniqueOrThrowArgs} args - Arguments to find a VideoInterviewInviteLog
     * @example
     * // Get one VideoInterviewInviteLog
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VideoInterviewInviteLogFindUniqueOrThrowArgs>(args: SelectSubset<T, VideoInterviewInviteLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VideoInterviewInviteLogClient<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VideoInterviewInviteLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewInviteLogFindFirstArgs} args - Arguments to find a VideoInterviewInviteLog
     * @example
     * // Get one VideoInterviewInviteLog
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VideoInterviewInviteLogFindFirstArgs>(args?: SelectSubset<T, VideoInterviewInviteLogFindFirstArgs<ExtArgs>>): Prisma__VideoInterviewInviteLogClient<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VideoInterviewInviteLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewInviteLogFindFirstOrThrowArgs} args - Arguments to find a VideoInterviewInviteLog
     * @example
     * // Get one VideoInterviewInviteLog
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VideoInterviewInviteLogFindFirstOrThrowArgs>(args?: SelectSubset<T, VideoInterviewInviteLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__VideoInterviewInviteLogClient<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VideoInterviewInviteLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewInviteLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VideoInterviewInviteLogs
     * const videoInterviewInviteLogs = await prisma.videoInterviewInviteLog.findMany()
     * 
     * // Get first 10 VideoInterviewInviteLogs
     * const videoInterviewInviteLogs = await prisma.videoInterviewInviteLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const videoInterviewInviteLogWithIdOnly = await prisma.videoInterviewInviteLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VideoInterviewInviteLogFindManyArgs>(args?: SelectSubset<T, VideoInterviewInviteLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VideoInterviewInviteLog.
     * @param {VideoInterviewInviteLogCreateArgs} args - Arguments to create a VideoInterviewInviteLog.
     * @example
     * // Create one VideoInterviewInviteLog
     * const VideoInterviewInviteLog = await prisma.videoInterviewInviteLog.create({
     *   data: {
     *     // ... data to create a VideoInterviewInviteLog
     *   }
     * })
     * 
     */
    create<T extends VideoInterviewInviteLogCreateArgs>(args: SelectSubset<T, VideoInterviewInviteLogCreateArgs<ExtArgs>>): Prisma__VideoInterviewInviteLogClient<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VideoInterviewInviteLogs.
     * @param {VideoInterviewInviteLogCreateManyArgs} args - Arguments to create many VideoInterviewInviteLogs.
     * @example
     * // Create many VideoInterviewInviteLogs
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VideoInterviewInviteLogCreateManyArgs>(args?: SelectSubset<T, VideoInterviewInviteLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VideoInterviewInviteLogs and returns the data saved in the database.
     * @param {VideoInterviewInviteLogCreateManyAndReturnArgs} args - Arguments to create many VideoInterviewInviteLogs.
     * @example
     * // Create many VideoInterviewInviteLogs
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VideoInterviewInviteLogs and only return the `id`
     * const videoInterviewInviteLogWithIdOnly = await prisma.videoInterviewInviteLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VideoInterviewInviteLogCreateManyAndReturnArgs>(args?: SelectSubset<T, VideoInterviewInviteLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VideoInterviewInviteLog.
     * @param {VideoInterviewInviteLogDeleteArgs} args - Arguments to delete one VideoInterviewInviteLog.
     * @example
     * // Delete one VideoInterviewInviteLog
     * const VideoInterviewInviteLog = await prisma.videoInterviewInviteLog.delete({
     *   where: {
     *     // ... filter to delete one VideoInterviewInviteLog
     *   }
     * })
     * 
     */
    delete<T extends VideoInterviewInviteLogDeleteArgs>(args: SelectSubset<T, VideoInterviewInviteLogDeleteArgs<ExtArgs>>): Prisma__VideoInterviewInviteLogClient<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VideoInterviewInviteLog.
     * @param {VideoInterviewInviteLogUpdateArgs} args - Arguments to update one VideoInterviewInviteLog.
     * @example
     * // Update one VideoInterviewInviteLog
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VideoInterviewInviteLogUpdateArgs>(args: SelectSubset<T, VideoInterviewInviteLogUpdateArgs<ExtArgs>>): Prisma__VideoInterviewInviteLogClient<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VideoInterviewInviteLogs.
     * @param {VideoInterviewInviteLogDeleteManyArgs} args - Arguments to filter VideoInterviewInviteLogs to delete.
     * @example
     * // Delete a few VideoInterviewInviteLogs
     * const { count } = await prisma.videoInterviewInviteLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VideoInterviewInviteLogDeleteManyArgs>(args?: SelectSubset<T, VideoInterviewInviteLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VideoInterviewInviteLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewInviteLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VideoInterviewInviteLogs
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VideoInterviewInviteLogUpdateManyArgs>(args: SelectSubset<T, VideoInterviewInviteLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VideoInterviewInviteLogs and returns the data updated in the database.
     * @param {VideoInterviewInviteLogUpdateManyAndReturnArgs} args - Arguments to update many VideoInterviewInviteLogs.
     * @example
     * // Update many VideoInterviewInviteLogs
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VideoInterviewInviteLogs and only return the `id`
     * const videoInterviewInviteLogWithIdOnly = await prisma.videoInterviewInviteLog.updateManyAndReturn({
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
    updateManyAndReturn<T extends VideoInterviewInviteLogUpdateManyAndReturnArgs>(args: SelectSubset<T, VideoInterviewInviteLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VideoInterviewInviteLog.
     * @param {VideoInterviewInviteLogUpsertArgs} args - Arguments to update or create a VideoInterviewInviteLog.
     * @example
     * // Update or create a VideoInterviewInviteLog
     * const videoInterviewInviteLog = await prisma.videoInterviewInviteLog.upsert({
     *   create: {
     *     // ... data to create a VideoInterviewInviteLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VideoInterviewInviteLog we want to update
     *   }
     * })
     */
    upsert<T extends VideoInterviewInviteLogUpsertArgs>(args: SelectSubset<T, VideoInterviewInviteLogUpsertArgs<ExtArgs>>): Prisma__VideoInterviewInviteLogClient<$Result.GetResult<Prisma.$VideoInterviewInviteLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VideoInterviewInviteLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewInviteLogCountArgs} args - Arguments to filter VideoInterviewInviteLogs to count.
     * @example
     * // Count the number of VideoInterviewInviteLogs
     * const count = await prisma.videoInterviewInviteLog.count({
     *   where: {
     *     // ... the filter for the VideoInterviewInviteLogs we want to count
     *   }
     * })
    **/
    count<T extends VideoInterviewInviteLogCountArgs>(
      args?: Subset<T, VideoInterviewInviteLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VideoInterviewInviteLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VideoInterviewInviteLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewInviteLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VideoInterviewInviteLogAggregateArgs>(args: Subset<T, VideoInterviewInviteLogAggregateArgs>): Prisma.PrismaPromise<GetVideoInterviewInviteLogAggregateType<T>>

    /**
     * Group by VideoInterviewInviteLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VideoInterviewInviteLogGroupByArgs} args - Group by arguments.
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
      T extends VideoInterviewInviteLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VideoInterviewInviteLogGroupByArgs['orderBy'] }
        : { orderBy?: VideoInterviewInviteLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VideoInterviewInviteLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVideoInterviewInviteLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VideoInterviewInviteLog model
   */
  readonly fields: VideoInterviewInviteLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VideoInterviewInviteLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VideoInterviewInviteLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    room<T extends VideoInterviewRoomDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VideoInterviewRoomDefaultArgs<ExtArgs>>): Prisma__VideoInterviewRoomClient<$Result.GetResult<Prisma.$VideoInterviewRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the VideoInterviewInviteLog model
   */
  interface VideoInterviewInviteLogFieldRefs {
    readonly id: FieldRef<"VideoInterviewInviteLog", 'String'>
    readonly roomId: FieldRef<"VideoInterviewInviteLog", 'String'>
    readonly recipientEmail: FieldRef<"VideoInterviewInviteLog", 'String'>
    readonly recipientRole: FieldRef<"VideoInterviewInviteLog", 'String'>
    readonly status: FieldRef<"VideoInterviewInviteLog", 'String'>
    readonly errorMessage: FieldRef<"VideoInterviewInviteLog", 'String'>
    readonly sentAt: FieldRef<"VideoInterviewInviteLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VideoInterviewInviteLog findUnique
   */
  export type VideoInterviewInviteLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewInviteLog to fetch.
     */
    where: VideoInterviewInviteLogWhereUniqueInput
  }

  /**
   * VideoInterviewInviteLog findUniqueOrThrow
   */
  export type VideoInterviewInviteLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewInviteLog to fetch.
     */
    where: VideoInterviewInviteLogWhereUniqueInput
  }

  /**
   * VideoInterviewInviteLog findFirst
   */
  export type VideoInterviewInviteLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewInviteLog to fetch.
     */
    where?: VideoInterviewInviteLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewInviteLogs to fetch.
     */
    orderBy?: VideoInterviewInviteLogOrderByWithRelationInput | VideoInterviewInviteLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VideoInterviewInviteLogs.
     */
    cursor?: VideoInterviewInviteLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewInviteLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewInviteLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VideoInterviewInviteLogs.
     */
    distinct?: VideoInterviewInviteLogScalarFieldEnum | VideoInterviewInviteLogScalarFieldEnum[]
  }

  /**
   * VideoInterviewInviteLog findFirstOrThrow
   */
  export type VideoInterviewInviteLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewInviteLog to fetch.
     */
    where?: VideoInterviewInviteLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewInviteLogs to fetch.
     */
    orderBy?: VideoInterviewInviteLogOrderByWithRelationInput | VideoInterviewInviteLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VideoInterviewInviteLogs.
     */
    cursor?: VideoInterviewInviteLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewInviteLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewInviteLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VideoInterviewInviteLogs.
     */
    distinct?: VideoInterviewInviteLogScalarFieldEnum | VideoInterviewInviteLogScalarFieldEnum[]
  }

  /**
   * VideoInterviewInviteLog findMany
   */
  export type VideoInterviewInviteLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * Filter, which VideoInterviewInviteLogs to fetch.
     */
    where?: VideoInterviewInviteLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VideoInterviewInviteLogs to fetch.
     */
    orderBy?: VideoInterviewInviteLogOrderByWithRelationInput | VideoInterviewInviteLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VideoInterviewInviteLogs.
     */
    cursor?: VideoInterviewInviteLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VideoInterviewInviteLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VideoInterviewInviteLogs.
     */
    skip?: number
    distinct?: VideoInterviewInviteLogScalarFieldEnum | VideoInterviewInviteLogScalarFieldEnum[]
  }

  /**
   * VideoInterviewInviteLog create
   */
  export type VideoInterviewInviteLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * The data needed to create a VideoInterviewInviteLog.
     */
    data: XOR<VideoInterviewInviteLogCreateInput, VideoInterviewInviteLogUncheckedCreateInput>
  }

  /**
   * VideoInterviewInviteLog createMany
   */
  export type VideoInterviewInviteLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VideoInterviewInviteLogs.
     */
    data: VideoInterviewInviteLogCreateManyInput | VideoInterviewInviteLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VideoInterviewInviteLog createManyAndReturn
   */
  export type VideoInterviewInviteLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * The data used to create many VideoInterviewInviteLogs.
     */
    data: VideoInterviewInviteLogCreateManyInput | VideoInterviewInviteLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VideoInterviewInviteLog update
   */
  export type VideoInterviewInviteLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * The data needed to update a VideoInterviewInviteLog.
     */
    data: XOR<VideoInterviewInviteLogUpdateInput, VideoInterviewInviteLogUncheckedUpdateInput>
    /**
     * Choose, which VideoInterviewInviteLog to update.
     */
    where: VideoInterviewInviteLogWhereUniqueInput
  }

  /**
   * VideoInterviewInviteLog updateMany
   */
  export type VideoInterviewInviteLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VideoInterviewInviteLogs.
     */
    data: XOR<VideoInterviewInviteLogUpdateManyMutationInput, VideoInterviewInviteLogUncheckedUpdateManyInput>
    /**
     * Filter which VideoInterviewInviteLogs to update
     */
    where?: VideoInterviewInviteLogWhereInput
    /**
     * Limit how many VideoInterviewInviteLogs to update.
     */
    limit?: number
  }

  /**
   * VideoInterviewInviteLog updateManyAndReturn
   */
  export type VideoInterviewInviteLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * The data used to update VideoInterviewInviteLogs.
     */
    data: XOR<VideoInterviewInviteLogUpdateManyMutationInput, VideoInterviewInviteLogUncheckedUpdateManyInput>
    /**
     * Filter which VideoInterviewInviteLogs to update
     */
    where?: VideoInterviewInviteLogWhereInput
    /**
     * Limit how many VideoInterviewInviteLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VideoInterviewInviteLog upsert
   */
  export type VideoInterviewInviteLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * The filter to search for the VideoInterviewInviteLog to update in case it exists.
     */
    where: VideoInterviewInviteLogWhereUniqueInput
    /**
     * In case the VideoInterviewInviteLog found by the `where` argument doesn't exist, create a new VideoInterviewInviteLog with this data.
     */
    create: XOR<VideoInterviewInviteLogCreateInput, VideoInterviewInviteLogUncheckedCreateInput>
    /**
     * In case the VideoInterviewInviteLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VideoInterviewInviteLogUpdateInput, VideoInterviewInviteLogUncheckedUpdateInput>
  }

  /**
   * VideoInterviewInviteLog delete
   */
  export type VideoInterviewInviteLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
    /**
     * Filter which VideoInterviewInviteLog to delete.
     */
    where: VideoInterviewInviteLogWhereUniqueInput
  }

  /**
   * VideoInterviewInviteLog deleteMany
   */
  export type VideoInterviewInviteLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VideoInterviewInviteLogs to delete
     */
    where?: VideoInterviewInviteLogWhereInput
    /**
     * Limit how many VideoInterviewInviteLogs to delete.
     */
    limit?: number
  }

  /**
   * VideoInterviewInviteLog without action
   */
  export type VideoInterviewInviteLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VideoInterviewInviteLog
     */
    select?: VideoInterviewInviteLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VideoInterviewInviteLog
     */
    omit?: VideoInterviewInviteLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VideoInterviewInviteLogInclude<ExtArgs> | null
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


  export const InterviewScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    jobId: 'jobId',
    candidateId: 'candidateId',
    candidateUserId: 'candidateUserId',
    candidateEmail: 'candidateEmail',
    applicationId: 'applicationId',
    interviewerUserId: 'interviewerUserId',
    title: 'title',
    mode: 'mode',
    interviewType: 'interviewType',
    status: 'status',
    conversationTranscript: 'conversationTranscript',
    tabSwitchCount: 'tabSwitchCount',
    maxTabSwitches: 'maxTabSwitches',
    abandonedReason: 'abandonedReason',
    abandonedAt: 'abandonedAt',
    proctoringEvents: 'proctoringEvents',
    proctoringSummary: 'proctoringSummary',
    recordingUrl: 'recordingUrl',
    recordingPublicId: 'recordingPublicId',
    recordingProvider: 'recordingProvider',
    recordingMimeType: 'recordingMimeType',
    recordingSizeBytes: 'recordingSizeBytes',
    recordingDurationSeconds: 'recordingDurationSeconds',
    scheduledAt: 'scheduledAt',
    completedAt: 'completedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InterviewScalarFieldEnum = (typeof InterviewScalarFieldEnum)[keyof typeof InterviewScalarFieldEnum]


  export const InterviewQuestionScalarFieldEnum: {
    id: 'id',
    interviewId: 'interviewId',
    orderIndex: 'orderIndex',
    category: 'category',
    difficulty: 'difficulty',
    questionText: 'questionText',
    expectedKeyPoints: 'expectedKeyPoints',
    rationale: 'rationale',
    followUpQuestion: 'followUpQuestion',
    followUpAnswer: 'followUpAnswer',
    createdAt: 'createdAt'
  };

  export type InterviewQuestionScalarFieldEnum = (typeof InterviewQuestionScalarFieldEnum)[keyof typeof InterviewQuestionScalarFieldEnum]


  export const InterviewAnswerScalarFieldEnum: {
    id: 'id',
    interviewId: 'interviewId',
    questionId: 'questionId',
    answerText: 'answerText',
    recordingNotes: 'recordingNotes',
    submittedByUserId: 'submittedByUserId',
    submittedAt: 'submittedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InterviewAnswerScalarFieldEnum = (typeof InterviewAnswerScalarFieldEnum)[keyof typeof InterviewAnswerScalarFieldEnum]


  export const InterviewEvaluationScalarFieldEnum: {
    id: 'id',
    interviewId: 'interviewId',
    answerId: 'answerId',
    overallScore: 'overallScore',
    technicalCorrectness: 'technicalCorrectness',
    problemSolving: 'problemSolving',
    communication: 'communication',
    relevance: 'relevance',
    depthOfKnowledge: 'depthOfKnowledge',
    explanation: 'explanation',
    strengths: 'strengths',
    weaknesses: 'weaknesses',
    suggestedImprovements: 'suggestedImprovements',
    modelUsed: 'modelUsed',
    createdAt: 'createdAt'
  };

  export type InterviewEvaluationScalarFieldEnum = (typeof InterviewEvaluationScalarFieldEnum)[keyof typeof InterviewEvaluationScalarFieldEnum]


  export const InterviewReportScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    interviewId: 'interviewId',
    averageScore: 'averageScore',
    executiveSummary: 'executiveSummary',
    strengthsSummary: 'strengthsSummary',
    areasOfConcern: 'areasOfConcern',
    recommendationNote: 'recommendationNote',
    generatedAt: 'generatedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InterviewReportScalarFieldEnum = (typeof InterviewReportScalarFieldEnum)[keyof typeof InterviewReportScalarFieldEnum]


  export const AssessmentScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    jobId: 'jobId',
    candidateId: 'candidateId',
    candidateUserId: 'candidateUserId',
    candidateEmail: 'candidateEmail',
    applicationId: 'applicationId',
    createdByUserId: 'createdByUserId',
    title: 'title',
    description: 'description',
    difficulty: 'difficulty',
    durationMinutes: 'durationMinutes',
    allowedLanguages: 'allowedLanguages',
    status: 'status',
    mcqScore: 'mcqScore',
    codingScore: 'codingScore',
    totalScore: 'totalScore',
    aiFeedback: 'aiFeedback',
    startedAt: 'startedAt',
    submittedAt: 'submittedAt',
    evaluatedAt: 'evaluatedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AssessmentScalarFieldEnum = (typeof AssessmentScalarFieldEnum)[keyof typeof AssessmentScalarFieldEnum]


  export const AssessmentQuestionScalarFieldEnum: {
    id: 'id',
    assessmentId: 'assessmentId',
    orderIndex: 'orderIndex',
    questionType: 'questionType',
    difficulty: 'difficulty',
    topic: 'topic',
    points: 'points',
    questionText: 'questionText',
    options: 'options',
    correctOptionIndex: 'correctOptionIndex',
    explanation: 'explanation',
    constraints: 'constraints',
    starterCode: 'starterCode',
    testCases: 'testCases',
    createdAt: 'createdAt'
  };

  export type AssessmentQuestionScalarFieldEnum = (typeof AssessmentQuestionScalarFieldEnum)[keyof typeof AssessmentQuestionScalarFieldEnum]


  export const AssessmentSubmissionScalarFieldEnum: {
    id: 'id',
    assessmentId: 'assessmentId',
    questionId: 'questionId',
    selectedOptionIndex: 'selectedOptionIndex',
    isCorrect: 'isCorrect',
    language: 'language',
    sourceCode: 'sourceCode',
    compilerOutput: 'compilerOutput',
    passedTestCases: 'passedTestCases',
    totalTestCases: 'totalTestCases',
    scoreEarned: 'scoreEarned',
    aiCodeReview: 'aiCodeReview',
    submittedAt: 'submittedAt',
    updatedAt: 'updatedAt'
  };

  export type AssessmentSubmissionScalarFieldEnum = (typeof AssessmentSubmissionScalarFieldEnum)[keyof typeof AssessmentSubmissionScalarFieldEnum]


  export const VideoInterviewRoomScalarFieldEnum: {
    id: 'id',
    companyId: 'companyId',
    roomCode: 'roomCode',
    title: 'title',
    jobId: 'jobId',
    candidateId: 'candidateId',
    createdByUserId: 'createdByUserId',
    createdByEmail: 'createdByEmail',
    maxParticipants: 'maxParticipants',
    allowedEmails: 'allowedEmails',
    scheduledAt: 'scheduledAt',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type VideoInterviewRoomScalarFieldEnum = (typeof VideoInterviewRoomScalarFieldEnum)[keyof typeof VideoInterviewRoomScalarFieldEnum]


  export const VideoInterviewRecordingScalarFieldEnum: {
    id: 'id',
    roomId: 'roomId',
    companyId: 'companyId',
    recordedByEmail: 'recordedByEmail',
    fileName: 'fileName',
    mimeType: 'mimeType',
    fileSizeBytes: 'fileSizeBytes',
    storagePath: 'storagePath',
    durationSeconds: 'durationSeconds',
    createdAt: 'createdAt'
  };

  export type VideoInterviewRecordingScalarFieldEnum = (typeof VideoInterviewRecordingScalarFieldEnum)[keyof typeof VideoInterviewRecordingScalarFieldEnum]


  export const VideoInterviewInviteLogScalarFieldEnum: {
    id: 'id',
    roomId: 'roomId',
    recipientEmail: 'recipientEmail',
    recipientRole: 'recipientRole',
    status: 'status',
    errorMessage: 'errorMessage',
    sentAt: 'sentAt'
  };

  export type VideoInterviewInviteLogScalarFieldEnum = (typeof VideoInterviewInviteLogScalarFieldEnum)[keyof typeof VideoInterviewInviteLogScalarFieldEnum]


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


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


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
   * Reference to a field of type 'InterviewType'
   */
  export type EnumInterviewTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InterviewType'>
    


  /**
   * Reference to a field of type 'InterviewType[]'
   */
  export type ListEnumInterviewTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InterviewType[]'>
    


  /**
   * Reference to a field of type 'InterviewStatus'
   */
  export type EnumInterviewStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InterviewStatus'>
    


  /**
   * Reference to a field of type 'InterviewStatus[]'
   */
  export type ListEnumInterviewStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InterviewStatus[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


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
   * Reference to a field of type 'QuestionCategory'
   */
  export type EnumQuestionCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QuestionCategory'>
    


  /**
   * Reference to a field of type 'QuestionCategory[]'
   */
  export type ListEnumQuestionCategoryFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QuestionCategory[]'>
    


  /**
   * Reference to a field of type 'DifficultyLevel'
   */
  export type EnumDifficultyLevelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DifficultyLevel'>
    


  /**
   * Reference to a field of type 'DifficultyLevel[]'
   */
  export type ListEnumDifficultyLevelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DifficultyLevel[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'AssessmentStatus'
   */
  export type EnumAssessmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssessmentStatus'>
    


  /**
   * Reference to a field of type 'AssessmentStatus[]'
   */
  export type ListEnumAssessmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssessmentStatus[]'>
    


  /**
   * Reference to a field of type 'AssessmentQuestionType'
   */
  export type EnumAssessmentQuestionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssessmentQuestionType'>
    


  /**
   * Reference to a field of type 'AssessmentQuestionType[]'
   */
  export type ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssessmentQuestionType[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'VideoRoomStatus'
   */
  export type EnumVideoRoomStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VideoRoomStatus'>
    


  /**
   * Reference to a field of type 'VideoRoomStatus[]'
   */
  export type ListEnumVideoRoomStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VideoRoomStatus[]'>
    
  /**
   * Deep Input Types
   */


  export type InterviewWhereInput = {
    AND?: InterviewWhereInput | InterviewWhereInput[]
    OR?: InterviewWhereInput[]
    NOT?: InterviewWhereInput | InterviewWhereInput[]
    id?: UuidFilter<"Interview"> | string
    companyId?: UuidFilter<"Interview"> | string
    jobId?: UuidFilter<"Interview"> | string
    candidateId?: UuidFilter<"Interview"> | string
    candidateUserId?: UuidNullableFilter<"Interview"> | string | null
    candidateEmail?: StringNullableFilter<"Interview"> | string | null
    applicationId?: UuidNullableFilter<"Interview"> | string | null
    interviewerUserId?: UuidFilter<"Interview"> | string
    title?: StringFilter<"Interview"> | string
    mode?: StringFilter<"Interview"> | string
    interviewType?: EnumInterviewTypeFilter<"Interview"> | $Enums.InterviewType
    status?: EnumInterviewStatusFilter<"Interview"> | $Enums.InterviewStatus
    conversationTranscript?: JsonNullableFilter<"Interview">
    tabSwitchCount?: IntFilter<"Interview"> | number
    maxTabSwitches?: IntFilter<"Interview"> | number
    abandonedReason?: StringNullableFilter<"Interview"> | string | null
    abandonedAt?: DateTimeNullableFilter<"Interview"> | Date | string | null
    proctoringEvents?: JsonNullableFilter<"Interview">
    proctoringSummary?: JsonNullableFilter<"Interview">
    recordingUrl?: StringNullableFilter<"Interview"> | string | null
    recordingPublicId?: StringNullableFilter<"Interview"> | string | null
    recordingProvider?: StringNullableFilter<"Interview"> | string | null
    recordingMimeType?: StringNullableFilter<"Interview"> | string | null
    recordingSizeBytes?: IntNullableFilter<"Interview"> | number | null
    recordingDurationSeconds?: IntNullableFilter<"Interview"> | number | null
    scheduledAt?: DateTimeNullableFilter<"Interview"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"Interview"> | Date | string | null
    createdAt?: DateTimeFilter<"Interview"> | Date | string
    updatedAt?: DateTimeFilter<"Interview"> | Date | string
    questions?: InterviewQuestionListRelationFilter
    answers?: InterviewAnswerListRelationFilter
    evaluations?: InterviewEvaluationListRelationFilter
    report?: XOR<InterviewReportNullableScalarRelationFilter, InterviewReportWhereInput> | null
  }

  export type InterviewOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrderInput | SortOrder
    candidateEmail?: SortOrderInput | SortOrder
    applicationId?: SortOrderInput | SortOrder
    interviewerUserId?: SortOrder
    title?: SortOrder
    mode?: SortOrder
    interviewType?: SortOrder
    status?: SortOrder
    conversationTranscript?: SortOrderInput | SortOrder
    tabSwitchCount?: SortOrder
    maxTabSwitches?: SortOrder
    abandonedReason?: SortOrderInput | SortOrder
    abandonedAt?: SortOrderInput | SortOrder
    proctoringEvents?: SortOrderInput | SortOrder
    proctoringSummary?: SortOrderInput | SortOrder
    recordingUrl?: SortOrderInput | SortOrder
    recordingPublicId?: SortOrderInput | SortOrder
    recordingProvider?: SortOrderInput | SortOrder
    recordingMimeType?: SortOrderInput | SortOrder
    recordingSizeBytes?: SortOrderInput | SortOrder
    recordingDurationSeconds?: SortOrderInput | SortOrder
    scheduledAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    questions?: InterviewQuestionOrderByRelationAggregateInput
    answers?: InterviewAnswerOrderByRelationAggregateInput
    evaluations?: InterviewEvaluationOrderByRelationAggregateInput
    report?: InterviewReportOrderByWithRelationInput
  }

  export type InterviewWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InterviewWhereInput | InterviewWhereInput[]
    OR?: InterviewWhereInput[]
    NOT?: InterviewWhereInput | InterviewWhereInput[]
    companyId?: UuidFilter<"Interview"> | string
    jobId?: UuidFilter<"Interview"> | string
    candidateId?: UuidFilter<"Interview"> | string
    candidateUserId?: UuidNullableFilter<"Interview"> | string | null
    candidateEmail?: StringNullableFilter<"Interview"> | string | null
    applicationId?: UuidNullableFilter<"Interview"> | string | null
    interviewerUserId?: UuidFilter<"Interview"> | string
    title?: StringFilter<"Interview"> | string
    mode?: StringFilter<"Interview"> | string
    interviewType?: EnumInterviewTypeFilter<"Interview"> | $Enums.InterviewType
    status?: EnumInterviewStatusFilter<"Interview"> | $Enums.InterviewStatus
    conversationTranscript?: JsonNullableFilter<"Interview">
    tabSwitchCount?: IntFilter<"Interview"> | number
    maxTabSwitches?: IntFilter<"Interview"> | number
    abandonedReason?: StringNullableFilter<"Interview"> | string | null
    abandonedAt?: DateTimeNullableFilter<"Interview"> | Date | string | null
    proctoringEvents?: JsonNullableFilter<"Interview">
    proctoringSummary?: JsonNullableFilter<"Interview">
    recordingUrl?: StringNullableFilter<"Interview"> | string | null
    recordingPublicId?: StringNullableFilter<"Interview"> | string | null
    recordingProvider?: StringNullableFilter<"Interview"> | string | null
    recordingMimeType?: StringNullableFilter<"Interview"> | string | null
    recordingSizeBytes?: IntNullableFilter<"Interview"> | number | null
    recordingDurationSeconds?: IntNullableFilter<"Interview"> | number | null
    scheduledAt?: DateTimeNullableFilter<"Interview"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"Interview"> | Date | string | null
    createdAt?: DateTimeFilter<"Interview"> | Date | string
    updatedAt?: DateTimeFilter<"Interview"> | Date | string
    questions?: InterviewQuestionListRelationFilter
    answers?: InterviewAnswerListRelationFilter
    evaluations?: InterviewEvaluationListRelationFilter
    report?: XOR<InterviewReportNullableScalarRelationFilter, InterviewReportWhereInput> | null
  }, "id">

  export type InterviewOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrderInput | SortOrder
    candidateEmail?: SortOrderInput | SortOrder
    applicationId?: SortOrderInput | SortOrder
    interviewerUserId?: SortOrder
    title?: SortOrder
    mode?: SortOrder
    interviewType?: SortOrder
    status?: SortOrder
    conversationTranscript?: SortOrderInput | SortOrder
    tabSwitchCount?: SortOrder
    maxTabSwitches?: SortOrder
    abandonedReason?: SortOrderInput | SortOrder
    abandonedAt?: SortOrderInput | SortOrder
    proctoringEvents?: SortOrderInput | SortOrder
    proctoringSummary?: SortOrderInput | SortOrder
    recordingUrl?: SortOrderInput | SortOrder
    recordingPublicId?: SortOrderInput | SortOrder
    recordingProvider?: SortOrderInput | SortOrder
    recordingMimeType?: SortOrderInput | SortOrder
    recordingSizeBytes?: SortOrderInput | SortOrder
    recordingDurationSeconds?: SortOrderInput | SortOrder
    scheduledAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InterviewCountOrderByAggregateInput
    _avg?: InterviewAvgOrderByAggregateInput
    _max?: InterviewMaxOrderByAggregateInput
    _min?: InterviewMinOrderByAggregateInput
    _sum?: InterviewSumOrderByAggregateInput
  }

  export type InterviewScalarWhereWithAggregatesInput = {
    AND?: InterviewScalarWhereWithAggregatesInput | InterviewScalarWhereWithAggregatesInput[]
    OR?: InterviewScalarWhereWithAggregatesInput[]
    NOT?: InterviewScalarWhereWithAggregatesInput | InterviewScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Interview"> | string
    companyId?: UuidWithAggregatesFilter<"Interview"> | string
    jobId?: UuidWithAggregatesFilter<"Interview"> | string
    candidateId?: UuidWithAggregatesFilter<"Interview"> | string
    candidateUserId?: UuidNullableWithAggregatesFilter<"Interview"> | string | null
    candidateEmail?: StringNullableWithAggregatesFilter<"Interview"> | string | null
    applicationId?: UuidNullableWithAggregatesFilter<"Interview"> | string | null
    interviewerUserId?: UuidWithAggregatesFilter<"Interview"> | string
    title?: StringWithAggregatesFilter<"Interview"> | string
    mode?: StringWithAggregatesFilter<"Interview"> | string
    interviewType?: EnumInterviewTypeWithAggregatesFilter<"Interview"> | $Enums.InterviewType
    status?: EnumInterviewStatusWithAggregatesFilter<"Interview"> | $Enums.InterviewStatus
    conversationTranscript?: JsonNullableWithAggregatesFilter<"Interview">
    tabSwitchCount?: IntWithAggregatesFilter<"Interview"> | number
    maxTabSwitches?: IntWithAggregatesFilter<"Interview"> | number
    abandonedReason?: StringNullableWithAggregatesFilter<"Interview"> | string | null
    abandonedAt?: DateTimeNullableWithAggregatesFilter<"Interview"> | Date | string | null
    proctoringEvents?: JsonNullableWithAggregatesFilter<"Interview">
    proctoringSummary?: JsonNullableWithAggregatesFilter<"Interview">
    recordingUrl?: StringNullableWithAggregatesFilter<"Interview"> | string | null
    recordingPublicId?: StringNullableWithAggregatesFilter<"Interview"> | string | null
    recordingProvider?: StringNullableWithAggregatesFilter<"Interview"> | string | null
    recordingMimeType?: StringNullableWithAggregatesFilter<"Interview"> | string | null
    recordingSizeBytes?: IntNullableWithAggregatesFilter<"Interview"> | number | null
    recordingDurationSeconds?: IntNullableWithAggregatesFilter<"Interview"> | number | null
    scheduledAt?: DateTimeNullableWithAggregatesFilter<"Interview"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"Interview"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Interview"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Interview"> | Date | string
  }

  export type InterviewQuestionWhereInput = {
    AND?: InterviewQuestionWhereInput | InterviewQuestionWhereInput[]
    OR?: InterviewQuestionWhereInput[]
    NOT?: InterviewQuestionWhereInput | InterviewQuestionWhereInput[]
    id?: UuidFilter<"InterviewQuestion"> | string
    interviewId?: UuidFilter<"InterviewQuestion"> | string
    orderIndex?: IntFilter<"InterviewQuestion"> | number
    category?: EnumQuestionCategoryFilter<"InterviewQuestion"> | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFilter<"InterviewQuestion"> | $Enums.DifficultyLevel
    questionText?: StringFilter<"InterviewQuestion"> | string
    expectedKeyPoints?: JsonFilter<"InterviewQuestion">
    rationale?: StringNullableFilter<"InterviewQuestion"> | string | null
    followUpQuestion?: StringNullableFilter<"InterviewQuestion"> | string | null
    followUpAnswer?: StringNullableFilter<"InterviewQuestion"> | string | null
    createdAt?: DateTimeFilter<"InterviewQuestion"> | Date | string
    interview?: XOR<InterviewScalarRelationFilter, InterviewWhereInput>
    answer?: XOR<InterviewAnswerNullableScalarRelationFilter, InterviewAnswerWhereInput> | null
  }

  export type InterviewQuestionOrderByWithRelationInput = {
    id?: SortOrder
    interviewId?: SortOrder
    orderIndex?: SortOrder
    category?: SortOrder
    difficulty?: SortOrder
    questionText?: SortOrder
    expectedKeyPoints?: SortOrder
    rationale?: SortOrderInput | SortOrder
    followUpQuestion?: SortOrderInput | SortOrder
    followUpAnswer?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    interview?: InterviewOrderByWithRelationInput
    answer?: InterviewAnswerOrderByWithRelationInput
  }

  export type InterviewQuestionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InterviewQuestionWhereInput | InterviewQuestionWhereInput[]
    OR?: InterviewQuestionWhereInput[]
    NOT?: InterviewQuestionWhereInput | InterviewQuestionWhereInput[]
    interviewId?: UuidFilter<"InterviewQuestion"> | string
    orderIndex?: IntFilter<"InterviewQuestion"> | number
    category?: EnumQuestionCategoryFilter<"InterviewQuestion"> | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFilter<"InterviewQuestion"> | $Enums.DifficultyLevel
    questionText?: StringFilter<"InterviewQuestion"> | string
    expectedKeyPoints?: JsonFilter<"InterviewQuestion">
    rationale?: StringNullableFilter<"InterviewQuestion"> | string | null
    followUpQuestion?: StringNullableFilter<"InterviewQuestion"> | string | null
    followUpAnswer?: StringNullableFilter<"InterviewQuestion"> | string | null
    createdAt?: DateTimeFilter<"InterviewQuestion"> | Date | string
    interview?: XOR<InterviewScalarRelationFilter, InterviewWhereInput>
    answer?: XOR<InterviewAnswerNullableScalarRelationFilter, InterviewAnswerWhereInput> | null
  }, "id">

  export type InterviewQuestionOrderByWithAggregationInput = {
    id?: SortOrder
    interviewId?: SortOrder
    orderIndex?: SortOrder
    category?: SortOrder
    difficulty?: SortOrder
    questionText?: SortOrder
    expectedKeyPoints?: SortOrder
    rationale?: SortOrderInput | SortOrder
    followUpQuestion?: SortOrderInput | SortOrder
    followUpAnswer?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: InterviewQuestionCountOrderByAggregateInput
    _avg?: InterviewQuestionAvgOrderByAggregateInput
    _max?: InterviewQuestionMaxOrderByAggregateInput
    _min?: InterviewQuestionMinOrderByAggregateInput
    _sum?: InterviewQuestionSumOrderByAggregateInput
  }

  export type InterviewQuestionScalarWhereWithAggregatesInput = {
    AND?: InterviewQuestionScalarWhereWithAggregatesInput | InterviewQuestionScalarWhereWithAggregatesInput[]
    OR?: InterviewQuestionScalarWhereWithAggregatesInput[]
    NOT?: InterviewQuestionScalarWhereWithAggregatesInput | InterviewQuestionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"InterviewQuestion"> | string
    interviewId?: UuidWithAggregatesFilter<"InterviewQuestion"> | string
    orderIndex?: IntWithAggregatesFilter<"InterviewQuestion"> | number
    category?: EnumQuestionCategoryWithAggregatesFilter<"InterviewQuestion"> | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelWithAggregatesFilter<"InterviewQuestion"> | $Enums.DifficultyLevel
    questionText?: StringWithAggregatesFilter<"InterviewQuestion"> | string
    expectedKeyPoints?: JsonWithAggregatesFilter<"InterviewQuestion">
    rationale?: StringNullableWithAggregatesFilter<"InterviewQuestion"> | string | null
    followUpQuestion?: StringNullableWithAggregatesFilter<"InterviewQuestion"> | string | null
    followUpAnswer?: StringNullableWithAggregatesFilter<"InterviewQuestion"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InterviewQuestion"> | Date | string
  }

  export type InterviewAnswerWhereInput = {
    AND?: InterviewAnswerWhereInput | InterviewAnswerWhereInput[]
    OR?: InterviewAnswerWhereInput[]
    NOT?: InterviewAnswerWhereInput | InterviewAnswerWhereInput[]
    id?: UuidFilter<"InterviewAnswer"> | string
    interviewId?: UuidFilter<"InterviewAnswer"> | string
    questionId?: UuidFilter<"InterviewAnswer"> | string
    answerText?: StringFilter<"InterviewAnswer"> | string
    recordingNotes?: StringNullableFilter<"InterviewAnswer"> | string | null
    submittedByUserId?: UuidFilter<"InterviewAnswer"> | string
    submittedAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
    createdAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
    updatedAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
    interview?: XOR<InterviewScalarRelationFilter, InterviewWhereInput>
    question?: XOR<InterviewQuestionScalarRelationFilter, InterviewQuestionWhereInput>
    evaluation?: XOR<InterviewEvaluationNullableScalarRelationFilter, InterviewEvaluationWhereInput> | null
  }

  export type InterviewAnswerOrderByWithRelationInput = {
    id?: SortOrder
    interviewId?: SortOrder
    questionId?: SortOrder
    answerText?: SortOrder
    recordingNotes?: SortOrderInput | SortOrder
    submittedByUserId?: SortOrder
    submittedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    interview?: InterviewOrderByWithRelationInput
    question?: InterviewQuestionOrderByWithRelationInput
    evaluation?: InterviewEvaluationOrderByWithRelationInput
  }

  export type InterviewAnswerWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    questionId?: string
    AND?: InterviewAnswerWhereInput | InterviewAnswerWhereInput[]
    OR?: InterviewAnswerWhereInput[]
    NOT?: InterviewAnswerWhereInput | InterviewAnswerWhereInput[]
    interviewId?: UuidFilter<"InterviewAnswer"> | string
    answerText?: StringFilter<"InterviewAnswer"> | string
    recordingNotes?: StringNullableFilter<"InterviewAnswer"> | string | null
    submittedByUserId?: UuidFilter<"InterviewAnswer"> | string
    submittedAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
    createdAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
    updatedAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
    interview?: XOR<InterviewScalarRelationFilter, InterviewWhereInput>
    question?: XOR<InterviewQuestionScalarRelationFilter, InterviewQuestionWhereInput>
    evaluation?: XOR<InterviewEvaluationNullableScalarRelationFilter, InterviewEvaluationWhereInput> | null
  }, "id" | "questionId">

  export type InterviewAnswerOrderByWithAggregationInput = {
    id?: SortOrder
    interviewId?: SortOrder
    questionId?: SortOrder
    answerText?: SortOrder
    recordingNotes?: SortOrderInput | SortOrder
    submittedByUserId?: SortOrder
    submittedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InterviewAnswerCountOrderByAggregateInput
    _max?: InterviewAnswerMaxOrderByAggregateInput
    _min?: InterviewAnswerMinOrderByAggregateInput
  }

  export type InterviewAnswerScalarWhereWithAggregatesInput = {
    AND?: InterviewAnswerScalarWhereWithAggregatesInput | InterviewAnswerScalarWhereWithAggregatesInput[]
    OR?: InterviewAnswerScalarWhereWithAggregatesInput[]
    NOT?: InterviewAnswerScalarWhereWithAggregatesInput | InterviewAnswerScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"InterviewAnswer"> | string
    interviewId?: UuidWithAggregatesFilter<"InterviewAnswer"> | string
    questionId?: UuidWithAggregatesFilter<"InterviewAnswer"> | string
    answerText?: StringWithAggregatesFilter<"InterviewAnswer"> | string
    recordingNotes?: StringNullableWithAggregatesFilter<"InterviewAnswer"> | string | null
    submittedByUserId?: UuidWithAggregatesFilter<"InterviewAnswer"> | string
    submittedAt?: DateTimeWithAggregatesFilter<"InterviewAnswer"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"InterviewAnswer"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"InterviewAnswer"> | Date | string
  }

  export type InterviewEvaluationWhereInput = {
    AND?: InterviewEvaluationWhereInput | InterviewEvaluationWhereInput[]
    OR?: InterviewEvaluationWhereInput[]
    NOT?: InterviewEvaluationWhereInput | InterviewEvaluationWhereInput[]
    id?: UuidFilter<"InterviewEvaluation"> | string
    interviewId?: UuidFilter<"InterviewEvaluation"> | string
    answerId?: UuidFilter<"InterviewEvaluation"> | string
    overallScore?: FloatFilter<"InterviewEvaluation"> | number
    technicalCorrectness?: FloatFilter<"InterviewEvaluation"> | number
    problemSolving?: FloatFilter<"InterviewEvaluation"> | number
    communication?: FloatFilter<"InterviewEvaluation"> | number
    relevance?: FloatFilter<"InterviewEvaluation"> | number
    depthOfKnowledge?: FloatFilter<"InterviewEvaluation"> | number
    explanation?: StringFilter<"InterviewEvaluation"> | string
    strengths?: JsonFilter<"InterviewEvaluation">
    weaknesses?: JsonFilter<"InterviewEvaluation">
    suggestedImprovements?: JsonFilter<"InterviewEvaluation">
    modelUsed?: StringFilter<"InterviewEvaluation"> | string
    createdAt?: DateTimeFilter<"InterviewEvaluation"> | Date | string
    interview?: XOR<InterviewScalarRelationFilter, InterviewWhereInput>
    answer?: XOR<InterviewAnswerScalarRelationFilter, InterviewAnswerWhereInput>
  }

  export type InterviewEvaluationOrderByWithRelationInput = {
    id?: SortOrder
    interviewId?: SortOrder
    answerId?: SortOrder
    overallScore?: SortOrder
    technicalCorrectness?: SortOrder
    problemSolving?: SortOrder
    communication?: SortOrder
    relevance?: SortOrder
    depthOfKnowledge?: SortOrder
    explanation?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    suggestedImprovements?: SortOrder
    modelUsed?: SortOrder
    createdAt?: SortOrder
    interview?: InterviewOrderByWithRelationInput
    answer?: InterviewAnswerOrderByWithRelationInput
  }

  export type InterviewEvaluationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    answerId?: string
    AND?: InterviewEvaluationWhereInput | InterviewEvaluationWhereInput[]
    OR?: InterviewEvaluationWhereInput[]
    NOT?: InterviewEvaluationWhereInput | InterviewEvaluationWhereInput[]
    interviewId?: UuidFilter<"InterviewEvaluation"> | string
    overallScore?: FloatFilter<"InterviewEvaluation"> | number
    technicalCorrectness?: FloatFilter<"InterviewEvaluation"> | number
    problemSolving?: FloatFilter<"InterviewEvaluation"> | number
    communication?: FloatFilter<"InterviewEvaluation"> | number
    relevance?: FloatFilter<"InterviewEvaluation"> | number
    depthOfKnowledge?: FloatFilter<"InterviewEvaluation"> | number
    explanation?: StringFilter<"InterviewEvaluation"> | string
    strengths?: JsonFilter<"InterviewEvaluation">
    weaknesses?: JsonFilter<"InterviewEvaluation">
    suggestedImprovements?: JsonFilter<"InterviewEvaluation">
    modelUsed?: StringFilter<"InterviewEvaluation"> | string
    createdAt?: DateTimeFilter<"InterviewEvaluation"> | Date | string
    interview?: XOR<InterviewScalarRelationFilter, InterviewWhereInput>
    answer?: XOR<InterviewAnswerScalarRelationFilter, InterviewAnswerWhereInput>
  }, "id" | "answerId">

  export type InterviewEvaluationOrderByWithAggregationInput = {
    id?: SortOrder
    interviewId?: SortOrder
    answerId?: SortOrder
    overallScore?: SortOrder
    technicalCorrectness?: SortOrder
    problemSolving?: SortOrder
    communication?: SortOrder
    relevance?: SortOrder
    depthOfKnowledge?: SortOrder
    explanation?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    suggestedImprovements?: SortOrder
    modelUsed?: SortOrder
    createdAt?: SortOrder
    _count?: InterviewEvaluationCountOrderByAggregateInput
    _avg?: InterviewEvaluationAvgOrderByAggregateInput
    _max?: InterviewEvaluationMaxOrderByAggregateInput
    _min?: InterviewEvaluationMinOrderByAggregateInput
    _sum?: InterviewEvaluationSumOrderByAggregateInput
  }

  export type InterviewEvaluationScalarWhereWithAggregatesInput = {
    AND?: InterviewEvaluationScalarWhereWithAggregatesInput | InterviewEvaluationScalarWhereWithAggregatesInput[]
    OR?: InterviewEvaluationScalarWhereWithAggregatesInput[]
    NOT?: InterviewEvaluationScalarWhereWithAggregatesInput | InterviewEvaluationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"InterviewEvaluation"> | string
    interviewId?: UuidWithAggregatesFilter<"InterviewEvaluation"> | string
    answerId?: UuidWithAggregatesFilter<"InterviewEvaluation"> | string
    overallScore?: FloatWithAggregatesFilter<"InterviewEvaluation"> | number
    technicalCorrectness?: FloatWithAggregatesFilter<"InterviewEvaluation"> | number
    problemSolving?: FloatWithAggregatesFilter<"InterviewEvaluation"> | number
    communication?: FloatWithAggregatesFilter<"InterviewEvaluation"> | number
    relevance?: FloatWithAggregatesFilter<"InterviewEvaluation"> | number
    depthOfKnowledge?: FloatWithAggregatesFilter<"InterviewEvaluation"> | number
    explanation?: StringWithAggregatesFilter<"InterviewEvaluation"> | string
    strengths?: JsonWithAggregatesFilter<"InterviewEvaluation">
    weaknesses?: JsonWithAggregatesFilter<"InterviewEvaluation">
    suggestedImprovements?: JsonWithAggregatesFilter<"InterviewEvaluation">
    modelUsed?: StringWithAggregatesFilter<"InterviewEvaluation"> | string
    createdAt?: DateTimeWithAggregatesFilter<"InterviewEvaluation"> | Date | string
  }

  export type InterviewReportWhereInput = {
    AND?: InterviewReportWhereInput | InterviewReportWhereInput[]
    OR?: InterviewReportWhereInput[]
    NOT?: InterviewReportWhereInput | InterviewReportWhereInput[]
    id?: UuidFilter<"InterviewReport"> | string
    companyId?: UuidFilter<"InterviewReport"> | string
    interviewId?: UuidFilter<"InterviewReport"> | string
    averageScore?: FloatFilter<"InterviewReport"> | number
    executiveSummary?: StringFilter<"InterviewReport"> | string
    strengthsSummary?: JsonFilter<"InterviewReport">
    areasOfConcern?: JsonFilter<"InterviewReport">
    recommendationNote?: StringFilter<"InterviewReport"> | string
    generatedAt?: DateTimeFilter<"InterviewReport"> | Date | string
    createdAt?: DateTimeFilter<"InterviewReport"> | Date | string
    updatedAt?: DateTimeFilter<"InterviewReport"> | Date | string
    interview?: XOR<InterviewScalarRelationFilter, InterviewWhereInput>
  }

  export type InterviewReportOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    interviewId?: SortOrder
    averageScore?: SortOrder
    executiveSummary?: SortOrder
    strengthsSummary?: SortOrder
    areasOfConcern?: SortOrder
    recommendationNote?: SortOrder
    generatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    interview?: InterviewOrderByWithRelationInput
  }

  export type InterviewReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    interviewId?: string
    AND?: InterviewReportWhereInput | InterviewReportWhereInput[]
    OR?: InterviewReportWhereInput[]
    NOT?: InterviewReportWhereInput | InterviewReportWhereInput[]
    companyId?: UuidFilter<"InterviewReport"> | string
    averageScore?: FloatFilter<"InterviewReport"> | number
    executiveSummary?: StringFilter<"InterviewReport"> | string
    strengthsSummary?: JsonFilter<"InterviewReport">
    areasOfConcern?: JsonFilter<"InterviewReport">
    recommendationNote?: StringFilter<"InterviewReport"> | string
    generatedAt?: DateTimeFilter<"InterviewReport"> | Date | string
    createdAt?: DateTimeFilter<"InterviewReport"> | Date | string
    updatedAt?: DateTimeFilter<"InterviewReport"> | Date | string
    interview?: XOR<InterviewScalarRelationFilter, InterviewWhereInput>
  }, "id" | "interviewId">

  export type InterviewReportOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    interviewId?: SortOrder
    averageScore?: SortOrder
    executiveSummary?: SortOrder
    strengthsSummary?: SortOrder
    areasOfConcern?: SortOrder
    recommendationNote?: SortOrder
    generatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InterviewReportCountOrderByAggregateInput
    _avg?: InterviewReportAvgOrderByAggregateInput
    _max?: InterviewReportMaxOrderByAggregateInput
    _min?: InterviewReportMinOrderByAggregateInput
    _sum?: InterviewReportSumOrderByAggregateInput
  }

  export type InterviewReportScalarWhereWithAggregatesInput = {
    AND?: InterviewReportScalarWhereWithAggregatesInput | InterviewReportScalarWhereWithAggregatesInput[]
    OR?: InterviewReportScalarWhereWithAggregatesInput[]
    NOT?: InterviewReportScalarWhereWithAggregatesInput | InterviewReportScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"InterviewReport"> | string
    companyId?: UuidWithAggregatesFilter<"InterviewReport"> | string
    interviewId?: UuidWithAggregatesFilter<"InterviewReport"> | string
    averageScore?: FloatWithAggregatesFilter<"InterviewReport"> | number
    executiveSummary?: StringWithAggregatesFilter<"InterviewReport"> | string
    strengthsSummary?: JsonWithAggregatesFilter<"InterviewReport">
    areasOfConcern?: JsonWithAggregatesFilter<"InterviewReport">
    recommendationNote?: StringWithAggregatesFilter<"InterviewReport"> | string
    generatedAt?: DateTimeWithAggregatesFilter<"InterviewReport"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"InterviewReport"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"InterviewReport"> | Date | string
  }

  export type AssessmentWhereInput = {
    AND?: AssessmentWhereInput | AssessmentWhereInput[]
    OR?: AssessmentWhereInput[]
    NOT?: AssessmentWhereInput | AssessmentWhereInput[]
    id?: UuidFilter<"Assessment"> | string
    companyId?: UuidFilter<"Assessment"> | string
    jobId?: UuidFilter<"Assessment"> | string
    candidateId?: UuidFilter<"Assessment"> | string
    candidateUserId?: UuidNullableFilter<"Assessment"> | string | null
    candidateEmail?: StringNullableFilter<"Assessment"> | string | null
    applicationId?: UuidNullableFilter<"Assessment"> | string | null
    createdByUserId?: UuidFilter<"Assessment"> | string
    title?: StringFilter<"Assessment"> | string
    description?: StringNullableFilter<"Assessment"> | string | null
    difficulty?: EnumDifficultyLevelFilter<"Assessment"> | $Enums.DifficultyLevel
    durationMinutes?: IntFilter<"Assessment"> | number
    allowedLanguages?: JsonFilter<"Assessment">
    status?: EnumAssessmentStatusFilter<"Assessment"> | $Enums.AssessmentStatus
    mcqScore?: FloatNullableFilter<"Assessment"> | number | null
    codingScore?: FloatNullableFilter<"Assessment"> | number | null
    totalScore?: FloatNullableFilter<"Assessment"> | number | null
    aiFeedback?: StringNullableFilter<"Assessment"> | string | null
    startedAt?: DateTimeNullableFilter<"Assessment"> | Date | string | null
    submittedAt?: DateTimeNullableFilter<"Assessment"> | Date | string | null
    evaluatedAt?: DateTimeNullableFilter<"Assessment"> | Date | string | null
    createdAt?: DateTimeFilter<"Assessment"> | Date | string
    updatedAt?: DateTimeFilter<"Assessment"> | Date | string
    questions?: AssessmentQuestionListRelationFilter
    submissions?: AssessmentSubmissionListRelationFilter
  }

  export type AssessmentOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrderInput | SortOrder
    candidateEmail?: SortOrderInput | SortOrder
    applicationId?: SortOrderInput | SortOrder
    createdByUserId?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    difficulty?: SortOrder
    durationMinutes?: SortOrder
    allowedLanguages?: SortOrder
    status?: SortOrder
    mcqScore?: SortOrderInput | SortOrder
    codingScore?: SortOrderInput | SortOrder
    totalScore?: SortOrderInput | SortOrder
    aiFeedback?: SortOrderInput | SortOrder
    startedAt?: SortOrderInput | SortOrder
    submittedAt?: SortOrderInput | SortOrder
    evaluatedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    questions?: AssessmentQuestionOrderByRelationAggregateInput
    submissions?: AssessmentSubmissionOrderByRelationAggregateInput
  }

  export type AssessmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AssessmentWhereInput | AssessmentWhereInput[]
    OR?: AssessmentWhereInput[]
    NOT?: AssessmentWhereInput | AssessmentWhereInput[]
    companyId?: UuidFilter<"Assessment"> | string
    jobId?: UuidFilter<"Assessment"> | string
    candidateId?: UuidFilter<"Assessment"> | string
    candidateUserId?: UuidNullableFilter<"Assessment"> | string | null
    candidateEmail?: StringNullableFilter<"Assessment"> | string | null
    applicationId?: UuidNullableFilter<"Assessment"> | string | null
    createdByUserId?: UuidFilter<"Assessment"> | string
    title?: StringFilter<"Assessment"> | string
    description?: StringNullableFilter<"Assessment"> | string | null
    difficulty?: EnumDifficultyLevelFilter<"Assessment"> | $Enums.DifficultyLevel
    durationMinutes?: IntFilter<"Assessment"> | number
    allowedLanguages?: JsonFilter<"Assessment">
    status?: EnumAssessmentStatusFilter<"Assessment"> | $Enums.AssessmentStatus
    mcqScore?: FloatNullableFilter<"Assessment"> | number | null
    codingScore?: FloatNullableFilter<"Assessment"> | number | null
    totalScore?: FloatNullableFilter<"Assessment"> | number | null
    aiFeedback?: StringNullableFilter<"Assessment"> | string | null
    startedAt?: DateTimeNullableFilter<"Assessment"> | Date | string | null
    submittedAt?: DateTimeNullableFilter<"Assessment"> | Date | string | null
    evaluatedAt?: DateTimeNullableFilter<"Assessment"> | Date | string | null
    createdAt?: DateTimeFilter<"Assessment"> | Date | string
    updatedAt?: DateTimeFilter<"Assessment"> | Date | string
    questions?: AssessmentQuestionListRelationFilter
    submissions?: AssessmentSubmissionListRelationFilter
  }, "id">

  export type AssessmentOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrderInput | SortOrder
    candidateEmail?: SortOrderInput | SortOrder
    applicationId?: SortOrderInput | SortOrder
    createdByUserId?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    difficulty?: SortOrder
    durationMinutes?: SortOrder
    allowedLanguages?: SortOrder
    status?: SortOrder
    mcqScore?: SortOrderInput | SortOrder
    codingScore?: SortOrderInput | SortOrder
    totalScore?: SortOrderInput | SortOrder
    aiFeedback?: SortOrderInput | SortOrder
    startedAt?: SortOrderInput | SortOrder
    submittedAt?: SortOrderInput | SortOrder
    evaluatedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AssessmentCountOrderByAggregateInput
    _avg?: AssessmentAvgOrderByAggregateInput
    _max?: AssessmentMaxOrderByAggregateInput
    _min?: AssessmentMinOrderByAggregateInput
    _sum?: AssessmentSumOrderByAggregateInput
  }

  export type AssessmentScalarWhereWithAggregatesInput = {
    AND?: AssessmentScalarWhereWithAggregatesInput | AssessmentScalarWhereWithAggregatesInput[]
    OR?: AssessmentScalarWhereWithAggregatesInput[]
    NOT?: AssessmentScalarWhereWithAggregatesInput | AssessmentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Assessment"> | string
    companyId?: UuidWithAggregatesFilter<"Assessment"> | string
    jobId?: UuidWithAggregatesFilter<"Assessment"> | string
    candidateId?: UuidWithAggregatesFilter<"Assessment"> | string
    candidateUserId?: UuidNullableWithAggregatesFilter<"Assessment"> | string | null
    candidateEmail?: StringNullableWithAggregatesFilter<"Assessment"> | string | null
    applicationId?: UuidNullableWithAggregatesFilter<"Assessment"> | string | null
    createdByUserId?: UuidWithAggregatesFilter<"Assessment"> | string
    title?: StringWithAggregatesFilter<"Assessment"> | string
    description?: StringNullableWithAggregatesFilter<"Assessment"> | string | null
    difficulty?: EnumDifficultyLevelWithAggregatesFilter<"Assessment"> | $Enums.DifficultyLevel
    durationMinutes?: IntWithAggregatesFilter<"Assessment"> | number
    allowedLanguages?: JsonWithAggregatesFilter<"Assessment">
    status?: EnumAssessmentStatusWithAggregatesFilter<"Assessment"> | $Enums.AssessmentStatus
    mcqScore?: FloatNullableWithAggregatesFilter<"Assessment"> | number | null
    codingScore?: FloatNullableWithAggregatesFilter<"Assessment"> | number | null
    totalScore?: FloatNullableWithAggregatesFilter<"Assessment"> | number | null
    aiFeedback?: StringNullableWithAggregatesFilter<"Assessment"> | string | null
    startedAt?: DateTimeNullableWithAggregatesFilter<"Assessment"> | Date | string | null
    submittedAt?: DateTimeNullableWithAggregatesFilter<"Assessment"> | Date | string | null
    evaluatedAt?: DateTimeNullableWithAggregatesFilter<"Assessment"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Assessment"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Assessment"> | Date | string
  }

  export type AssessmentQuestionWhereInput = {
    AND?: AssessmentQuestionWhereInput | AssessmentQuestionWhereInput[]
    OR?: AssessmentQuestionWhereInput[]
    NOT?: AssessmentQuestionWhereInput | AssessmentQuestionWhereInput[]
    id?: UuidFilter<"AssessmentQuestion"> | string
    assessmentId?: UuidFilter<"AssessmentQuestion"> | string
    orderIndex?: IntFilter<"AssessmentQuestion"> | number
    questionType?: EnumAssessmentQuestionTypeFilter<"AssessmentQuestion"> | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFilter<"AssessmentQuestion"> | $Enums.DifficultyLevel
    topic?: StringNullableFilter<"AssessmentQuestion"> | string | null
    points?: IntFilter<"AssessmentQuestion"> | number
    questionText?: StringFilter<"AssessmentQuestion"> | string
    options?: JsonNullableFilter<"AssessmentQuestion">
    correctOptionIndex?: IntNullableFilter<"AssessmentQuestion"> | number | null
    explanation?: StringNullableFilter<"AssessmentQuestion"> | string | null
    constraints?: StringNullableFilter<"AssessmentQuestion"> | string | null
    starterCode?: JsonNullableFilter<"AssessmentQuestion">
    testCases?: JsonNullableFilter<"AssessmentQuestion">
    createdAt?: DateTimeFilter<"AssessmentQuestion"> | Date | string
    assessment?: XOR<AssessmentScalarRelationFilter, AssessmentWhereInput>
    submission?: XOR<AssessmentSubmissionNullableScalarRelationFilter, AssessmentSubmissionWhereInput> | null
  }

  export type AssessmentQuestionOrderByWithRelationInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    orderIndex?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    topic?: SortOrderInput | SortOrder
    points?: SortOrder
    questionText?: SortOrder
    options?: SortOrderInput | SortOrder
    correctOptionIndex?: SortOrderInput | SortOrder
    explanation?: SortOrderInput | SortOrder
    constraints?: SortOrderInput | SortOrder
    starterCode?: SortOrderInput | SortOrder
    testCases?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    assessment?: AssessmentOrderByWithRelationInput
    submission?: AssessmentSubmissionOrderByWithRelationInput
  }

  export type AssessmentQuestionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AssessmentQuestionWhereInput | AssessmentQuestionWhereInput[]
    OR?: AssessmentQuestionWhereInput[]
    NOT?: AssessmentQuestionWhereInput | AssessmentQuestionWhereInput[]
    assessmentId?: UuidFilter<"AssessmentQuestion"> | string
    orderIndex?: IntFilter<"AssessmentQuestion"> | number
    questionType?: EnumAssessmentQuestionTypeFilter<"AssessmentQuestion"> | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFilter<"AssessmentQuestion"> | $Enums.DifficultyLevel
    topic?: StringNullableFilter<"AssessmentQuestion"> | string | null
    points?: IntFilter<"AssessmentQuestion"> | number
    questionText?: StringFilter<"AssessmentQuestion"> | string
    options?: JsonNullableFilter<"AssessmentQuestion">
    correctOptionIndex?: IntNullableFilter<"AssessmentQuestion"> | number | null
    explanation?: StringNullableFilter<"AssessmentQuestion"> | string | null
    constraints?: StringNullableFilter<"AssessmentQuestion"> | string | null
    starterCode?: JsonNullableFilter<"AssessmentQuestion">
    testCases?: JsonNullableFilter<"AssessmentQuestion">
    createdAt?: DateTimeFilter<"AssessmentQuestion"> | Date | string
    assessment?: XOR<AssessmentScalarRelationFilter, AssessmentWhereInput>
    submission?: XOR<AssessmentSubmissionNullableScalarRelationFilter, AssessmentSubmissionWhereInput> | null
  }, "id">

  export type AssessmentQuestionOrderByWithAggregationInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    orderIndex?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    topic?: SortOrderInput | SortOrder
    points?: SortOrder
    questionText?: SortOrder
    options?: SortOrderInput | SortOrder
    correctOptionIndex?: SortOrderInput | SortOrder
    explanation?: SortOrderInput | SortOrder
    constraints?: SortOrderInput | SortOrder
    starterCode?: SortOrderInput | SortOrder
    testCases?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AssessmentQuestionCountOrderByAggregateInput
    _avg?: AssessmentQuestionAvgOrderByAggregateInput
    _max?: AssessmentQuestionMaxOrderByAggregateInput
    _min?: AssessmentQuestionMinOrderByAggregateInput
    _sum?: AssessmentQuestionSumOrderByAggregateInput
  }

  export type AssessmentQuestionScalarWhereWithAggregatesInput = {
    AND?: AssessmentQuestionScalarWhereWithAggregatesInput | AssessmentQuestionScalarWhereWithAggregatesInput[]
    OR?: AssessmentQuestionScalarWhereWithAggregatesInput[]
    NOT?: AssessmentQuestionScalarWhereWithAggregatesInput | AssessmentQuestionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AssessmentQuestion"> | string
    assessmentId?: UuidWithAggregatesFilter<"AssessmentQuestion"> | string
    orderIndex?: IntWithAggregatesFilter<"AssessmentQuestion"> | number
    questionType?: EnumAssessmentQuestionTypeWithAggregatesFilter<"AssessmentQuestion"> | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelWithAggregatesFilter<"AssessmentQuestion"> | $Enums.DifficultyLevel
    topic?: StringNullableWithAggregatesFilter<"AssessmentQuestion"> | string | null
    points?: IntWithAggregatesFilter<"AssessmentQuestion"> | number
    questionText?: StringWithAggregatesFilter<"AssessmentQuestion"> | string
    options?: JsonNullableWithAggregatesFilter<"AssessmentQuestion">
    correctOptionIndex?: IntNullableWithAggregatesFilter<"AssessmentQuestion"> | number | null
    explanation?: StringNullableWithAggregatesFilter<"AssessmentQuestion"> | string | null
    constraints?: StringNullableWithAggregatesFilter<"AssessmentQuestion"> | string | null
    starterCode?: JsonNullableWithAggregatesFilter<"AssessmentQuestion">
    testCases?: JsonNullableWithAggregatesFilter<"AssessmentQuestion">
    createdAt?: DateTimeWithAggregatesFilter<"AssessmentQuestion"> | Date | string
  }

  export type AssessmentSubmissionWhereInput = {
    AND?: AssessmentSubmissionWhereInput | AssessmentSubmissionWhereInput[]
    OR?: AssessmentSubmissionWhereInput[]
    NOT?: AssessmentSubmissionWhereInput | AssessmentSubmissionWhereInput[]
    id?: UuidFilter<"AssessmentSubmission"> | string
    assessmentId?: UuidFilter<"AssessmentSubmission"> | string
    questionId?: UuidFilter<"AssessmentSubmission"> | string
    selectedOptionIndex?: IntNullableFilter<"AssessmentSubmission"> | number | null
    isCorrect?: BoolNullableFilter<"AssessmentSubmission"> | boolean | null
    language?: StringNullableFilter<"AssessmentSubmission"> | string | null
    sourceCode?: StringNullableFilter<"AssessmentSubmission"> | string | null
    compilerOutput?: JsonNullableFilter<"AssessmentSubmission">
    passedTestCases?: IntNullableFilter<"AssessmentSubmission"> | number | null
    totalTestCases?: IntNullableFilter<"AssessmentSubmission"> | number | null
    scoreEarned?: FloatNullableFilter<"AssessmentSubmission"> | number | null
    aiCodeReview?: StringNullableFilter<"AssessmentSubmission"> | string | null
    submittedAt?: DateTimeFilter<"AssessmentSubmission"> | Date | string
    updatedAt?: DateTimeFilter<"AssessmentSubmission"> | Date | string
    assessment?: XOR<AssessmentScalarRelationFilter, AssessmentWhereInput>
    question?: XOR<AssessmentQuestionScalarRelationFilter, AssessmentQuestionWhereInput>
  }

  export type AssessmentSubmissionOrderByWithRelationInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    questionId?: SortOrder
    selectedOptionIndex?: SortOrderInput | SortOrder
    isCorrect?: SortOrderInput | SortOrder
    language?: SortOrderInput | SortOrder
    sourceCode?: SortOrderInput | SortOrder
    compilerOutput?: SortOrderInput | SortOrder
    passedTestCases?: SortOrderInput | SortOrder
    totalTestCases?: SortOrderInput | SortOrder
    scoreEarned?: SortOrderInput | SortOrder
    aiCodeReview?: SortOrderInput | SortOrder
    submittedAt?: SortOrder
    updatedAt?: SortOrder
    assessment?: AssessmentOrderByWithRelationInput
    question?: AssessmentQuestionOrderByWithRelationInput
  }

  export type AssessmentSubmissionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    questionId?: string
    AND?: AssessmentSubmissionWhereInput | AssessmentSubmissionWhereInput[]
    OR?: AssessmentSubmissionWhereInput[]
    NOT?: AssessmentSubmissionWhereInput | AssessmentSubmissionWhereInput[]
    assessmentId?: UuidFilter<"AssessmentSubmission"> | string
    selectedOptionIndex?: IntNullableFilter<"AssessmentSubmission"> | number | null
    isCorrect?: BoolNullableFilter<"AssessmentSubmission"> | boolean | null
    language?: StringNullableFilter<"AssessmentSubmission"> | string | null
    sourceCode?: StringNullableFilter<"AssessmentSubmission"> | string | null
    compilerOutput?: JsonNullableFilter<"AssessmentSubmission">
    passedTestCases?: IntNullableFilter<"AssessmentSubmission"> | number | null
    totalTestCases?: IntNullableFilter<"AssessmentSubmission"> | number | null
    scoreEarned?: FloatNullableFilter<"AssessmentSubmission"> | number | null
    aiCodeReview?: StringNullableFilter<"AssessmentSubmission"> | string | null
    submittedAt?: DateTimeFilter<"AssessmentSubmission"> | Date | string
    updatedAt?: DateTimeFilter<"AssessmentSubmission"> | Date | string
    assessment?: XOR<AssessmentScalarRelationFilter, AssessmentWhereInput>
    question?: XOR<AssessmentQuestionScalarRelationFilter, AssessmentQuestionWhereInput>
  }, "id" | "questionId">

  export type AssessmentSubmissionOrderByWithAggregationInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    questionId?: SortOrder
    selectedOptionIndex?: SortOrderInput | SortOrder
    isCorrect?: SortOrderInput | SortOrder
    language?: SortOrderInput | SortOrder
    sourceCode?: SortOrderInput | SortOrder
    compilerOutput?: SortOrderInput | SortOrder
    passedTestCases?: SortOrderInput | SortOrder
    totalTestCases?: SortOrderInput | SortOrder
    scoreEarned?: SortOrderInput | SortOrder
    aiCodeReview?: SortOrderInput | SortOrder
    submittedAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AssessmentSubmissionCountOrderByAggregateInput
    _avg?: AssessmentSubmissionAvgOrderByAggregateInput
    _max?: AssessmentSubmissionMaxOrderByAggregateInput
    _min?: AssessmentSubmissionMinOrderByAggregateInput
    _sum?: AssessmentSubmissionSumOrderByAggregateInput
  }

  export type AssessmentSubmissionScalarWhereWithAggregatesInput = {
    AND?: AssessmentSubmissionScalarWhereWithAggregatesInput | AssessmentSubmissionScalarWhereWithAggregatesInput[]
    OR?: AssessmentSubmissionScalarWhereWithAggregatesInput[]
    NOT?: AssessmentSubmissionScalarWhereWithAggregatesInput | AssessmentSubmissionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AssessmentSubmission"> | string
    assessmentId?: UuidWithAggregatesFilter<"AssessmentSubmission"> | string
    questionId?: UuidWithAggregatesFilter<"AssessmentSubmission"> | string
    selectedOptionIndex?: IntNullableWithAggregatesFilter<"AssessmentSubmission"> | number | null
    isCorrect?: BoolNullableWithAggregatesFilter<"AssessmentSubmission"> | boolean | null
    language?: StringNullableWithAggregatesFilter<"AssessmentSubmission"> | string | null
    sourceCode?: StringNullableWithAggregatesFilter<"AssessmentSubmission"> | string | null
    compilerOutput?: JsonNullableWithAggregatesFilter<"AssessmentSubmission">
    passedTestCases?: IntNullableWithAggregatesFilter<"AssessmentSubmission"> | number | null
    totalTestCases?: IntNullableWithAggregatesFilter<"AssessmentSubmission"> | number | null
    scoreEarned?: FloatNullableWithAggregatesFilter<"AssessmentSubmission"> | number | null
    aiCodeReview?: StringNullableWithAggregatesFilter<"AssessmentSubmission"> | string | null
    submittedAt?: DateTimeWithAggregatesFilter<"AssessmentSubmission"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AssessmentSubmission"> | Date | string
  }

  export type VideoInterviewRoomWhereInput = {
    AND?: VideoInterviewRoomWhereInput | VideoInterviewRoomWhereInput[]
    OR?: VideoInterviewRoomWhereInput[]
    NOT?: VideoInterviewRoomWhereInput | VideoInterviewRoomWhereInput[]
    id?: UuidFilter<"VideoInterviewRoom"> | string
    companyId?: UuidFilter<"VideoInterviewRoom"> | string
    roomCode?: StringFilter<"VideoInterviewRoom"> | string
    title?: StringFilter<"VideoInterviewRoom"> | string
    jobId?: UuidNullableFilter<"VideoInterviewRoom"> | string | null
    candidateId?: UuidNullableFilter<"VideoInterviewRoom"> | string | null
    createdByUserId?: UuidFilter<"VideoInterviewRoom"> | string
    createdByEmail?: StringNullableFilter<"VideoInterviewRoom"> | string | null
    maxParticipants?: IntFilter<"VideoInterviewRoom"> | number
    allowedEmails?: JsonFilter<"VideoInterviewRoom">
    scheduledAt?: DateTimeNullableFilter<"VideoInterviewRoom"> | Date | string | null
    status?: EnumVideoRoomStatusFilter<"VideoInterviewRoom"> | $Enums.VideoRoomStatus
    createdAt?: DateTimeFilter<"VideoInterviewRoom"> | Date | string
    updatedAt?: DateTimeFilter<"VideoInterviewRoom"> | Date | string
    recordings?: VideoInterviewRecordingListRelationFilter
    invites?: VideoInterviewInviteLogListRelationFilter
  }

  export type VideoInterviewRoomOrderByWithRelationInput = {
    id?: SortOrder
    companyId?: SortOrder
    roomCode?: SortOrder
    title?: SortOrder
    jobId?: SortOrderInput | SortOrder
    candidateId?: SortOrderInput | SortOrder
    createdByUserId?: SortOrder
    createdByEmail?: SortOrderInput | SortOrder
    maxParticipants?: SortOrder
    allowedEmails?: SortOrder
    scheduledAt?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    recordings?: VideoInterviewRecordingOrderByRelationAggregateInput
    invites?: VideoInterviewInviteLogOrderByRelationAggregateInput
  }

  export type VideoInterviewRoomWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    roomCode?: string
    AND?: VideoInterviewRoomWhereInput | VideoInterviewRoomWhereInput[]
    OR?: VideoInterviewRoomWhereInput[]
    NOT?: VideoInterviewRoomWhereInput | VideoInterviewRoomWhereInput[]
    companyId?: UuidFilter<"VideoInterviewRoom"> | string
    title?: StringFilter<"VideoInterviewRoom"> | string
    jobId?: UuidNullableFilter<"VideoInterviewRoom"> | string | null
    candidateId?: UuidNullableFilter<"VideoInterviewRoom"> | string | null
    createdByUserId?: UuidFilter<"VideoInterviewRoom"> | string
    createdByEmail?: StringNullableFilter<"VideoInterviewRoom"> | string | null
    maxParticipants?: IntFilter<"VideoInterviewRoom"> | number
    allowedEmails?: JsonFilter<"VideoInterviewRoom">
    scheduledAt?: DateTimeNullableFilter<"VideoInterviewRoom"> | Date | string | null
    status?: EnumVideoRoomStatusFilter<"VideoInterviewRoom"> | $Enums.VideoRoomStatus
    createdAt?: DateTimeFilter<"VideoInterviewRoom"> | Date | string
    updatedAt?: DateTimeFilter<"VideoInterviewRoom"> | Date | string
    recordings?: VideoInterviewRecordingListRelationFilter
    invites?: VideoInterviewInviteLogListRelationFilter
  }, "id" | "roomCode">

  export type VideoInterviewRoomOrderByWithAggregationInput = {
    id?: SortOrder
    companyId?: SortOrder
    roomCode?: SortOrder
    title?: SortOrder
    jobId?: SortOrderInput | SortOrder
    candidateId?: SortOrderInput | SortOrder
    createdByUserId?: SortOrder
    createdByEmail?: SortOrderInput | SortOrder
    maxParticipants?: SortOrder
    allowedEmails?: SortOrder
    scheduledAt?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: VideoInterviewRoomCountOrderByAggregateInput
    _avg?: VideoInterviewRoomAvgOrderByAggregateInput
    _max?: VideoInterviewRoomMaxOrderByAggregateInput
    _min?: VideoInterviewRoomMinOrderByAggregateInput
    _sum?: VideoInterviewRoomSumOrderByAggregateInput
  }

  export type VideoInterviewRoomScalarWhereWithAggregatesInput = {
    AND?: VideoInterviewRoomScalarWhereWithAggregatesInput | VideoInterviewRoomScalarWhereWithAggregatesInput[]
    OR?: VideoInterviewRoomScalarWhereWithAggregatesInput[]
    NOT?: VideoInterviewRoomScalarWhereWithAggregatesInput | VideoInterviewRoomScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"VideoInterviewRoom"> | string
    companyId?: UuidWithAggregatesFilter<"VideoInterviewRoom"> | string
    roomCode?: StringWithAggregatesFilter<"VideoInterviewRoom"> | string
    title?: StringWithAggregatesFilter<"VideoInterviewRoom"> | string
    jobId?: UuidNullableWithAggregatesFilter<"VideoInterviewRoom"> | string | null
    candidateId?: UuidNullableWithAggregatesFilter<"VideoInterviewRoom"> | string | null
    createdByUserId?: UuidWithAggregatesFilter<"VideoInterviewRoom"> | string
    createdByEmail?: StringNullableWithAggregatesFilter<"VideoInterviewRoom"> | string | null
    maxParticipants?: IntWithAggregatesFilter<"VideoInterviewRoom"> | number
    allowedEmails?: JsonWithAggregatesFilter<"VideoInterviewRoom">
    scheduledAt?: DateTimeNullableWithAggregatesFilter<"VideoInterviewRoom"> | Date | string | null
    status?: EnumVideoRoomStatusWithAggregatesFilter<"VideoInterviewRoom"> | $Enums.VideoRoomStatus
    createdAt?: DateTimeWithAggregatesFilter<"VideoInterviewRoom"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"VideoInterviewRoom"> | Date | string
  }

  export type VideoInterviewRecordingWhereInput = {
    AND?: VideoInterviewRecordingWhereInput | VideoInterviewRecordingWhereInput[]
    OR?: VideoInterviewRecordingWhereInput[]
    NOT?: VideoInterviewRecordingWhereInput | VideoInterviewRecordingWhereInput[]
    id?: UuidFilter<"VideoInterviewRecording"> | string
    roomId?: UuidFilter<"VideoInterviewRecording"> | string
    companyId?: UuidFilter<"VideoInterviewRecording"> | string
    recordedByEmail?: StringNullableFilter<"VideoInterviewRecording"> | string | null
    fileName?: StringFilter<"VideoInterviewRecording"> | string
    mimeType?: StringFilter<"VideoInterviewRecording"> | string
    fileSizeBytes?: IntFilter<"VideoInterviewRecording"> | number
    storagePath?: StringFilter<"VideoInterviewRecording"> | string
    durationSeconds?: IntNullableFilter<"VideoInterviewRecording"> | number | null
    createdAt?: DateTimeFilter<"VideoInterviewRecording"> | Date | string
    room?: XOR<VideoInterviewRoomScalarRelationFilter, VideoInterviewRoomWhereInput>
  }

  export type VideoInterviewRecordingOrderByWithRelationInput = {
    id?: SortOrder
    roomId?: SortOrder
    companyId?: SortOrder
    recordedByEmail?: SortOrderInput | SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storagePath?: SortOrder
    durationSeconds?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    room?: VideoInterviewRoomOrderByWithRelationInput
  }

  export type VideoInterviewRecordingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VideoInterviewRecordingWhereInput | VideoInterviewRecordingWhereInput[]
    OR?: VideoInterviewRecordingWhereInput[]
    NOT?: VideoInterviewRecordingWhereInput | VideoInterviewRecordingWhereInput[]
    roomId?: UuidFilter<"VideoInterviewRecording"> | string
    companyId?: UuidFilter<"VideoInterviewRecording"> | string
    recordedByEmail?: StringNullableFilter<"VideoInterviewRecording"> | string | null
    fileName?: StringFilter<"VideoInterviewRecording"> | string
    mimeType?: StringFilter<"VideoInterviewRecording"> | string
    fileSizeBytes?: IntFilter<"VideoInterviewRecording"> | number
    storagePath?: StringFilter<"VideoInterviewRecording"> | string
    durationSeconds?: IntNullableFilter<"VideoInterviewRecording"> | number | null
    createdAt?: DateTimeFilter<"VideoInterviewRecording"> | Date | string
    room?: XOR<VideoInterviewRoomScalarRelationFilter, VideoInterviewRoomWhereInput>
  }, "id">

  export type VideoInterviewRecordingOrderByWithAggregationInput = {
    id?: SortOrder
    roomId?: SortOrder
    companyId?: SortOrder
    recordedByEmail?: SortOrderInput | SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storagePath?: SortOrder
    durationSeconds?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: VideoInterviewRecordingCountOrderByAggregateInput
    _avg?: VideoInterviewRecordingAvgOrderByAggregateInput
    _max?: VideoInterviewRecordingMaxOrderByAggregateInput
    _min?: VideoInterviewRecordingMinOrderByAggregateInput
    _sum?: VideoInterviewRecordingSumOrderByAggregateInput
  }

  export type VideoInterviewRecordingScalarWhereWithAggregatesInput = {
    AND?: VideoInterviewRecordingScalarWhereWithAggregatesInput | VideoInterviewRecordingScalarWhereWithAggregatesInput[]
    OR?: VideoInterviewRecordingScalarWhereWithAggregatesInput[]
    NOT?: VideoInterviewRecordingScalarWhereWithAggregatesInput | VideoInterviewRecordingScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"VideoInterviewRecording"> | string
    roomId?: UuidWithAggregatesFilter<"VideoInterviewRecording"> | string
    companyId?: UuidWithAggregatesFilter<"VideoInterviewRecording"> | string
    recordedByEmail?: StringNullableWithAggregatesFilter<"VideoInterviewRecording"> | string | null
    fileName?: StringWithAggregatesFilter<"VideoInterviewRecording"> | string
    mimeType?: StringWithAggregatesFilter<"VideoInterviewRecording"> | string
    fileSizeBytes?: IntWithAggregatesFilter<"VideoInterviewRecording"> | number
    storagePath?: StringWithAggregatesFilter<"VideoInterviewRecording"> | string
    durationSeconds?: IntNullableWithAggregatesFilter<"VideoInterviewRecording"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"VideoInterviewRecording"> | Date | string
  }

  export type VideoInterviewInviteLogWhereInput = {
    AND?: VideoInterviewInviteLogWhereInput | VideoInterviewInviteLogWhereInput[]
    OR?: VideoInterviewInviteLogWhereInput[]
    NOT?: VideoInterviewInviteLogWhereInput | VideoInterviewInviteLogWhereInput[]
    id?: UuidFilter<"VideoInterviewInviteLog"> | string
    roomId?: UuidFilter<"VideoInterviewInviteLog"> | string
    recipientEmail?: StringFilter<"VideoInterviewInviteLog"> | string
    recipientRole?: StringFilter<"VideoInterviewInviteLog"> | string
    status?: StringFilter<"VideoInterviewInviteLog"> | string
    errorMessage?: StringNullableFilter<"VideoInterviewInviteLog"> | string | null
    sentAt?: DateTimeFilter<"VideoInterviewInviteLog"> | Date | string
    room?: XOR<VideoInterviewRoomScalarRelationFilter, VideoInterviewRoomWhereInput>
  }

  export type VideoInterviewInviteLogOrderByWithRelationInput = {
    id?: SortOrder
    roomId?: SortOrder
    recipientEmail?: SortOrder
    recipientRole?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    sentAt?: SortOrder
    room?: VideoInterviewRoomOrderByWithRelationInput
  }

  export type VideoInterviewInviteLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VideoInterviewInviteLogWhereInput | VideoInterviewInviteLogWhereInput[]
    OR?: VideoInterviewInviteLogWhereInput[]
    NOT?: VideoInterviewInviteLogWhereInput | VideoInterviewInviteLogWhereInput[]
    roomId?: UuidFilter<"VideoInterviewInviteLog"> | string
    recipientEmail?: StringFilter<"VideoInterviewInviteLog"> | string
    recipientRole?: StringFilter<"VideoInterviewInviteLog"> | string
    status?: StringFilter<"VideoInterviewInviteLog"> | string
    errorMessage?: StringNullableFilter<"VideoInterviewInviteLog"> | string | null
    sentAt?: DateTimeFilter<"VideoInterviewInviteLog"> | Date | string
    room?: XOR<VideoInterviewRoomScalarRelationFilter, VideoInterviewRoomWhereInput>
  }, "id">

  export type VideoInterviewInviteLogOrderByWithAggregationInput = {
    id?: SortOrder
    roomId?: SortOrder
    recipientEmail?: SortOrder
    recipientRole?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    sentAt?: SortOrder
    _count?: VideoInterviewInviteLogCountOrderByAggregateInput
    _max?: VideoInterviewInviteLogMaxOrderByAggregateInput
    _min?: VideoInterviewInviteLogMinOrderByAggregateInput
  }

  export type VideoInterviewInviteLogScalarWhereWithAggregatesInput = {
    AND?: VideoInterviewInviteLogScalarWhereWithAggregatesInput | VideoInterviewInviteLogScalarWhereWithAggregatesInput[]
    OR?: VideoInterviewInviteLogScalarWhereWithAggregatesInput[]
    NOT?: VideoInterviewInviteLogScalarWhereWithAggregatesInput | VideoInterviewInviteLogScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"VideoInterviewInviteLog"> | string
    roomId?: UuidWithAggregatesFilter<"VideoInterviewInviteLog"> | string
    recipientEmail?: StringWithAggregatesFilter<"VideoInterviewInviteLog"> | string
    recipientRole?: StringWithAggregatesFilter<"VideoInterviewInviteLog"> | string
    status?: StringWithAggregatesFilter<"VideoInterviewInviteLog"> | string
    errorMessage?: StringNullableWithAggregatesFilter<"VideoInterviewInviteLog"> | string | null
    sentAt?: DateTimeWithAggregatesFilter<"VideoInterviewInviteLog"> | Date | string
  }

  export type InterviewCreateInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: InterviewQuestionCreateNestedManyWithoutInterviewInput
    answers?: InterviewAnswerCreateNestedManyWithoutInterviewInput
    evaluations?: InterviewEvaluationCreateNestedManyWithoutInterviewInput
    report?: InterviewReportCreateNestedOneWithoutInterviewInput
  }

  export type InterviewUncheckedCreateInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: InterviewQuestionUncheckedCreateNestedManyWithoutInterviewInput
    answers?: InterviewAnswerUncheckedCreateNestedManyWithoutInterviewInput
    evaluations?: InterviewEvaluationUncheckedCreateNestedManyWithoutInterviewInput
    report?: InterviewReportUncheckedCreateNestedOneWithoutInterviewInput
  }

  export type InterviewUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: InterviewQuestionUpdateManyWithoutInterviewNestedInput
    answers?: InterviewAnswerUpdateManyWithoutInterviewNestedInput
    evaluations?: InterviewEvaluationUpdateManyWithoutInterviewNestedInput
    report?: InterviewReportUpdateOneWithoutInterviewNestedInput
  }

  export type InterviewUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: InterviewQuestionUncheckedUpdateManyWithoutInterviewNestedInput
    answers?: InterviewAnswerUncheckedUpdateManyWithoutInterviewNestedInput
    evaluations?: InterviewEvaluationUncheckedUpdateManyWithoutInterviewNestedInput
    report?: InterviewReportUncheckedUpdateOneWithoutInterviewNestedInput
  }

  export type InterviewCreateManyInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InterviewUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewQuestionCreateInput = {
    id?: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty?: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonNullValueInput | InputJsonValue
    rationale?: string | null
    followUpQuestion?: string | null
    followUpAnswer?: string | null
    createdAt?: Date | string
    interview: InterviewCreateNestedOneWithoutQuestionsInput
    answer?: InterviewAnswerCreateNestedOneWithoutQuestionInput
  }

  export type InterviewQuestionUncheckedCreateInput = {
    id?: string
    interviewId: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty?: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonNullValueInput | InputJsonValue
    rationale?: string | null
    followUpQuestion?: string | null
    followUpAnswer?: string | null
    createdAt?: Date | string
    answer?: InterviewAnswerUncheckedCreateNestedOneWithoutQuestionInput
  }

  export type InterviewQuestionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    interview?: InterviewUpdateOneRequiredWithoutQuestionsNestedInput
    answer?: InterviewAnswerUpdateOneWithoutQuestionNestedInput
  }

  export type InterviewQuestionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answer?: InterviewAnswerUncheckedUpdateOneWithoutQuestionNestedInput
  }

  export type InterviewQuestionCreateManyInput = {
    id?: string
    interviewId: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty?: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonNullValueInput | InputJsonValue
    rationale?: string | null
    followUpQuestion?: string | null
    followUpAnswer?: string | null
    createdAt?: Date | string
  }

  export type InterviewQuestionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewQuestionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewAnswerCreateInput = {
    id?: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    interview: InterviewCreateNestedOneWithoutAnswersInput
    question: InterviewQuestionCreateNestedOneWithoutAnswerInput
    evaluation?: InterviewEvaluationCreateNestedOneWithoutAnswerInput
  }

  export type InterviewAnswerUncheckedCreateInput = {
    id?: string
    interviewId: string
    questionId: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    evaluation?: InterviewEvaluationUncheckedCreateNestedOneWithoutAnswerInput
  }

  export type InterviewAnswerUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    interview?: InterviewUpdateOneRequiredWithoutAnswersNestedInput
    question?: InterviewQuestionUpdateOneRequiredWithoutAnswerNestedInput
    evaluation?: InterviewEvaluationUpdateOneWithoutAnswerNestedInput
  }

  export type InterviewAnswerUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluation?: InterviewEvaluationUncheckedUpdateOneWithoutAnswerNestedInput
  }

  export type InterviewAnswerCreateManyInput = {
    id?: string
    interviewId: string
    questionId: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InterviewAnswerUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewAnswerUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewEvaluationCreateInput = {
    id?: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    suggestedImprovements: JsonNullValueInput | InputJsonValue
    modelUsed: string
    createdAt?: Date | string
    interview: InterviewCreateNestedOneWithoutEvaluationsInput
    answer: InterviewAnswerCreateNestedOneWithoutEvaluationInput
  }

  export type InterviewEvaluationUncheckedCreateInput = {
    id?: string
    interviewId: string
    answerId: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    suggestedImprovements: JsonNullValueInput | InputJsonValue
    modelUsed: string
    createdAt?: Date | string
  }

  export type InterviewEvaluationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    interview?: InterviewUpdateOneRequiredWithoutEvaluationsNestedInput
    answer?: InterviewAnswerUpdateOneRequiredWithoutEvaluationNestedInput
  }

  export type InterviewEvaluationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    answerId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewEvaluationCreateManyInput = {
    id?: string
    interviewId: string
    answerId: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    suggestedImprovements: JsonNullValueInput | InputJsonValue
    modelUsed: string
    createdAt?: Date | string
  }

  export type InterviewEvaluationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewEvaluationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    answerId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewReportCreateInput = {
    id?: string
    companyId: string
    averageScore: number
    executiveSummary: string
    strengthsSummary: JsonNullValueInput | InputJsonValue
    areasOfConcern: JsonNullValueInput | InputJsonValue
    recommendationNote: string
    generatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    interview: InterviewCreateNestedOneWithoutReportInput
  }

  export type InterviewReportUncheckedCreateInput = {
    id?: string
    companyId: string
    interviewId: string
    averageScore: number
    executiveSummary: string
    strengthsSummary: JsonNullValueInput | InputJsonValue
    areasOfConcern: JsonNullValueInput | InputJsonValue
    recommendationNote: string
    generatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InterviewReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    averageScore?: FloatFieldUpdateOperationsInput | number
    executiveSummary?: StringFieldUpdateOperationsInput | string
    strengthsSummary?: JsonNullValueInput | InputJsonValue
    areasOfConcern?: JsonNullValueInput | InputJsonValue
    recommendationNote?: StringFieldUpdateOperationsInput | string
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    interview?: InterviewUpdateOneRequiredWithoutReportNestedInput
  }

  export type InterviewReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    averageScore?: FloatFieldUpdateOperationsInput | number
    executiveSummary?: StringFieldUpdateOperationsInput | string
    strengthsSummary?: JsonNullValueInput | InputJsonValue
    areasOfConcern?: JsonNullValueInput | InputJsonValue
    recommendationNote?: StringFieldUpdateOperationsInput | string
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewReportCreateManyInput = {
    id?: string
    companyId: string
    interviewId: string
    averageScore: number
    executiveSummary: string
    strengthsSummary: JsonNullValueInput | InputJsonValue
    areasOfConcern: JsonNullValueInput | InputJsonValue
    recommendationNote: string
    generatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InterviewReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    averageScore?: FloatFieldUpdateOperationsInput | number
    executiveSummary?: StringFieldUpdateOperationsInput | string
    strengthsSummary?: JsonNullValueInput | InputJsonValue
    areasOfConcern?: JsonNullValueInput | InputJsonValue
    recommendationNote?: StringFieldUpdateOperationsInput | string
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    averageScore?: FloatFieldUpdateOperationsInput | number
    executiveSummary?: StringFieldUpdateOperationsInput | string
    strengthsSummary?: JsonNullValueInput | InputJsonValue
    areasOfConcern?: JsonNullValueInput | InputJsonValue
    recommendationNote?: StringFieldUpdateOperationsInput | string
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentCreateInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    createdByUserId: string
    title: string
    description?: string | null
    difficulty?: $Enums.DifficultyLevel
    durationMinutes?: number
    allowedLanguages: JsonNullValueInput | InputJsonValue
    status?: $Enums.AssessmentStatus
    mcqScore?: number | null
    codingScore?: number | null
    totalScore?: number | null
    aiFeedback?: string | null
    startedAt?: Date | string | null
    submittedAt?: Date | string | null
    evaluatedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: AssessmentQuestionCreateNestedManyWithoutAssessmentInput
    submissions?: AssessmentSubmissionCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentUncheckedCreateInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    createdByUserId: string
    title: string
    description?: string | null
    difficulty?: $Enums.DifficultyLevel
    durationMinutes?: number
    allowedLanguages: JsonNullValueInput | InputJsonValue
    status?: $Enums.AssessmentStatus
    mcqScore?: number | null
    codingScore?: number | null
    totalScore?: number | null
    aiFeedback?: string | null
    startedAt?: Date | string | null
    submittedAt?: Date | string | null
    evaluatedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: AssessmentQuestionUncheckedCreateNestedManyWithoutAssessmentInput
    submissions?: AssessmentSubmissionUncheckedCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    durationMinutes?: IntFieldUpdateOperationsInput | number
    allowedLanguages?: JsonNullValueInput | InputJsonValue
    status?: EnumAssessmentStatusFieldUpdateOperationsInput | $Enums.AssessmentStatus
    mcqScore?: NullableFloatFieldUpdateOperationsInput | number | null
    codingScore?: NullableFloatFieldUpdateOperationsInput | number | null
    totalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    aiFeedback?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: AssessmentQuestionUpdateManyWithoutAssessmentNestedInput
    submissions?: AssessmentSubmissionUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    durationMinutes?: IntFieldUpdateOperationsInput | number
    allowedLanguages?: JsonNullValueInput | InputJsonValue
    status?: EnumAssessmentStatusFieldUpdateOperationsInput | $Enums.AssessmentStatus
    mcqScore?: NullableFloatFieldUpdateOperationsInput | number | null
    codingScore?: NullableFloatFieldUpdateOperationsInput | number | null
    totalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    aiFeedback?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: AssessmentQuestionUncheckedUpdateManyWithoutAssessmentNestedInput
    submissions?: AssessmentSubmissionUncheckedUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentCreateManyInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    createdByUserId: string
    title: string
    description?: string | null
    difficulty?: $Enums.DifficultyLevel
    durationMinutes?: number
    allowedLanguages: JsonNullValueInput | InputJsonValue
    status?: $Enums.AssessmentStatus
    mcqScore?: number | null
    codingScore?: number | null
    totalScore?: number | null
    aiFeedback?: string | null
    startedAt?: Date | string | null
    submittedAt?: Date | string | null
    evaluatedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    durationMinutes?: IntFieldUpdateOperationsInput | number
    allowedLanguages?: JsonNullValueInput | InputJsonValue
    status?: EnumAssessmentStatusFieldUpdateOperationsInput | $Enums.AssessmentStatus
    mcqScore?: NullableFloatFieldUpdateOperationsInput | number | null
    codingScore?: NullableFloatFieldUpdateOperationsInput | number | null
    totalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    aiFeedback?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    durationMinutes?: IntFieldUpdateOperationsInput | number
    allowedLanguages?: JsonNullValueInput | InputJsonValue
    status?: EnumAssessmentStatusFieldUpdateOperationsInput | $Enums.AssessmentStatus
    mcqScore?: NullableFloatFieldUpdateOperationsInput | number | null
    codingScore?: NullableFloatFieldUpdateOperationsInput | number | null
    totalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    aiFeedback?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentQuestionCreateInput = {
    id?: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty?: $Enums.DifficultyLevel
    topic?: string | null
    points?: number
    questionText: string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: number | null
    explanation?: string | null
    constraints?: string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    assessment: AssessmentCreateNestedOneWithoutQuestionsInput
    submission?: AssessmentSubmissionCreateNestedOneWithoutQuestionInput
  }

  export type AssessmentQuestionUncheckedCreateInput = {
    id?: string
    assessmentId: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty?: $Enums.DifficultyLevel
    topic?: string | null
    points?: number
    questionText: string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: number | null
    explanation?: string | null
    constraints?: string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    submission?: AssessmentSubmissionUncheckedCreateNestedOneWithoutQuestionInput
  }

  export type AssessmentQuestionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessment?: AssessmentUpdateOneRequiredWithoutQuestionsNestedInput
    submission?: AssessmentSubmissionUpdateOneWithoutQuestionNestedInput
  }

  export type AssessmentQuestionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    assessmentId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submission?: AssessmentSubmissionUncheckedUpdateOneWithoutQuestionNestedInput
  }

  export type AssessmentQuestionCreateManyInput = {
    id?: string
    assessmentId: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty?: $Enums.DifficultyLevel
    topic?: string | null
    points?: number
    questionText: string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: number | null
    explanation?: string | null
    constraints?: string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AssessmentQuestionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentQuestionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    assessmentId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentSubmissionCreateInput = {
    id?: string
    selectedOptionIndex?: number | null
    isCorrect?: boolean | null
    language?: string | null
    sourceCode?: string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: number | null
    totalTestCases?: number | null
    scoreEarned?: number | null
    aiCodeReview?: string | null
    submittedAt?: Date | string
    updatedAt?: Date | string
    assessment: AssessmentCreateNestedOneWithoutSubmissionsInput
    question: AssessmentQuestionCreateNestedOneWithoutSubmissionInput
  }

  export type AssessmentSubmissionUncheckedCreateInput = {
    id?: string
    assessmentId: string
    questionId: string
    selectedOptionIndex?: number | null
    isCorrect?: boolean | null
    language?: string | null
    sourceCode?: string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: number | null
    totalTestCases?: number | null
    scoreEarned?: number | null
    aiCodeReview?: string | null
    submittedAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentSubmissionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessment?: AssessmentUpdateOneRequiredWithoutSubmissionsNestedInput
    question?: AssessmentQuestionUpdateOneRequiredWithoutSubmissionNestedInput
  }

  export type AssessmentSubmissionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    assessmentId?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentSubmissionCreateManyInput = {
    id?: string
    assessmentId: string
    questionId: string
    selectedOptionIndex?: number | null
    isCorrect?: boolean | null
    language?: string | null
    sourceCode?: string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: number | null
    totalTestCases?: number | null
    scoreEarned?: number | null
    aiCodeReview?: string | null
    submittedAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentSubmissionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentSubmissionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    assessmentId?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRoomCreateInput = {
    id?: string
    companyId: string
    roomCode: string
    title: string
    jobId?: string | null
    candidateId?: string | null
    createdByUserId: string
    createdByEmail?: string | null
    maxParticipants?: number
    allowedEmails: JsonNullValueInput | InputJsonValue
    scheduledAt?: Date | string | null
    status?: $Enums.VideoRoomStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    recordings?: VideoInterviewRecordingCreateNestedManyWithoutRoomInput
    invites?: VideoInterviewInviteLogCreateNestedManyWithoutRoomInput
  }

  export type VideoInterviewRoomUncheckedCreateInput = {
    id?: string
    companyId: string
    roomCode: string
    title: string
    jobId?: string | null
    candidateId?: string | null
    createdByUserId: string
    createdByEmail?: string | null
    maxParticipants?: number
    allowedEmails: JsonNullValueInput | InputJsonValue
    scheduledAt?: Date | string | null
    status?: $Enums.VideoRoomStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    recordings?: VideoInterviewRecordingUncheckedCreateNestedManyWithoutRoomInput
    invites?: VideoInterviewInviteLogUncheckedCreateNestedManyWithoutRoomInput
  }

  export type VideoInterviewRoomUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    roomCode?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    createdByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    maxParticipants?: IntFieldUpdateOperationsInput | number
    allowedEmails?: JsonNullValueInput | InputJsonValue
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumVideoRoomStatusFieldUpdateOperationsInput | $Enums.VideoRoomStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recordings?: VideoInterviewRecordingUpdateManyWithoutRoomNestedInput
    invites?: VideoInterviewInviteLogUpdateManyWithoutRoomNestedInput
  }

  export type VideoInterviewRoomUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    roomCode?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    createdByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    maxParticipants?: IntFieldUpdateOperationsInput | number
    allowedEmails?: JsonNullValueInput | InputJsonValue
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumVideoRoomStatusFieldUpdateOperationsInput | $Enums.VideoRoomStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recordings?: VideoInterviewRecordingUncheckedUpdateManyWithoutRoomNestedInput
    invites?: VideoInterviewInviteLogUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type VideoInterviewRoomCreateManyInput = {
    id?: string
    companyId: string
    roomCode: string
    title: string
    jobId?: string | null
    candidateId?: string | null
    createdByUserId: string
    createdByEmail?: string | null
    maxParticipants?: number
    allowedEmails: JsonNullValueInput | InputJsonValue
    scheduledAt?: Date | string | null
    status?: $Enums.VideoRoomStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VideoInterviewRoomUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    roomCode?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    createdByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    maxParticipants?: IntFieldUpdateOperationsInput | number
    allowedEmails?: JsonNullValueInput | InputJsonValue
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumVideoRoomStatusFieldUpdateOperationsInput | $Enums.VideoRoomStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRoomUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    roomCode?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    createdByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    maxParticipants?: IntFieldUpdateOperationsInput | number
    allowedEmails?: JsonNullValueInput | InputJsonValue
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumVideoRoomStatusFieldUpdateOperationsInput | $Enums.VideoRoomStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRecordingCreateInput = {
    id?: string
    companyId: string
    recordedByEmail?: string | null
    fileName: string
    mimeType: string
    fileSizeBytes: number
    storagePath: string
    durationSeconds?: number | null
    createdAt?: Date | string
    room: VideoInterviewRoomCreateNestedOneWithoutRecordingsInput
  }

  export type VideoInterviewRecordingUncheckedCreateInput = {
    id?: string
    roomId: string
    companyId: string
    recordedByEmail?: string | null
    fileName: string
    mimeType: string
    fileSizeBytes: number
    storagePath: string
    durationSeconds?: number | null
    createdAt?: Date | string
  }

  export type VideoInterviewRecordingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    recordedByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storagePath?: StringFieldUpdateOperationsInput | string
    durationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    room?: VideoInterviewRoomUpdateOneRequiredWithoutRecordingsNestedInput
  }

  export type VideoInterviewRecordingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    recordedByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storagePath?: StringFieldUpdateOperationsInput | string
    durationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRecordingCreateManyInput = {
    id?: string
    roomId: string
    companyId: string
    recordedByEmail?: string | null
    fileName: string
    mimeType: string
    fileSizeBytes: number
    storagePath: string
    durationSeconds?: number | null
    createdAt?: Date | string
  }

  export type VideoInterviewRecordingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    recordedByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storagePath?: StringFieldUpdateOperationsInput | string
    durationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRecordingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    recordedByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storagePath?: StringFieldUpdateOperationsInput | string
    durationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewInviteLogCreateInput = {
    id?: string
    recipientEmail: string
    recipientRole?: string
    status?: string
    errorMessage?: string | null
    sentAt?: Date | string
    room: VideoInterviewRoomCreateNestedOneWithoutInvitesInput
  }

  export type VideoInterviewInviteLogUncheckedCreateInput = {
    id?: string
    roomId: string
    recipientEmail: string
    recipientRole?: string
    status?: string
    errorMessage?: string | null
    sentAt?: Date | string
  }

  export type VideoInterviewInviteLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientRole?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    room?: VideoInterviewRoomUpdateOneRequiredWithoutInvitesNestedInput
  }

  export type VideoInterviewInviteLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientRole?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewInviteLogCreateManyInput = {
    id?: string
    roomId: string
    recipientEmail: string
    recipientRole?: string
    status?: string
    errorMessage?: string | null
    sentAt?: Date | string
  }

  export type VideoInterviewInviteLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientRole?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewInviteLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientRole?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type EnumInterviewTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InterviewType | EnumInterviewTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InterviewType[] | ListEnumInterviewTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InterviewType[] | ListEnumInterviewTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInterviewTypeFilter<$PrismaModel> | $Enums.InterviewType
  }

  export type EnumInterviewStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InterviewStatus | EnumInterviewStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InterviewStatus[] | ListEnumInterviewStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InterviewStatus[] | ListEnumInterviewStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInterviewStatusFilter<$PrismaModel> | $Enums.InterviewStatus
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

  export type InterviewQuestionListRelationFilter = {
    every?: InterviewQuestionWhereInput
    some?: InterviewQuestionWhereInput
    none?: InterviewQuestionWhereInput
  }

  export type InterviewAnswerListRelationFilter = {
    every?: InterviewAnswerWhereInput
    some?: InterviewAnswerWhereInput
    none?: InterviewAnswerWhereInput
  }

  export type InterviewEvaluationListRelationFilter = {
    every?: InterviewEvaluationWhereInput
    some?: InterviewEvaluationWhereInput
    none?: InterviewEvaluationWhereInput
  }

  export type InterviewReportNullableScalarRelationFilter = {
    is?: InterviewReportWhereInput | null
    isNot?: InterviewReportWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type InterviewQuestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InterviewAnswerOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InterviewEvaluationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InterviewCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrder
    candidateEmail?: SortOrder
    applicationId?: SortOrder
    interviewerUserId?: SortOrder
    title?: SortOrder
    mode?: SortOrder
    interviewType?: SortOrder
    status?: SortOrder
    conversationTranscript?: SortOrder
    tabSwitchCount?: SortOrder
    maxTabSwitches?: SortOrder
    abandonedReason?: SortOrder
    abandonedAt?: SortOrder
    proctoringEvents?: SortOrder
    proctoringSummary?: SortOrder
    recordingUrl?: SortOrder
    recordingPublicId?: SortOrder
    recordingProvider?: SortOrder
    recordingMimeType?: SortOrder
    recordingSizeBytes?: SortOrder
    recordingDurationSeconds?: SortOrder
    scheduledAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InterviewAvgOrderByAggregateInput = {
    tabSwitchCount?: SortOrder
    maxTabSwitches?: SortOrder
    recordingSizeBytes?: SortOrder
    recordingDurationSeconds?: SortOrder
  }

  export type InterviewMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrder
    candidateEmail?: SortOrder
    applicationId?: SortOrder
    interviewerUserId?: SortOrder
    title?: SortOrder
    mode?: SortOrder
    interviewType?: SortOrder
    status?: SortOrder
    tabSwitchCount?: SortOrder
    maxTabSwitches?: SortOrder
    abandonedReason?: SortOrder
    abandonedAt?: SortOrder
    recordingUrl?: SortOrder
    recordingPublicId?: SortOrder
    recordingProvider?: SortOrder
    recordingMimeType?: SortOrder
    recordingSizeBytes?: SortOrder
    recordingDurationSeconds?: SortOrder
    scheduledAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InterviewMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrder
    candidateEmail?: SortOrder
    applicationId?: SortOrder
    interviewerUserId?: SortOrder
    title?: SortOrder
    mode?: SortOrder
    interviewType?: SortOrder
    status?: SortOrder
    tabSwitchCount?: SortOrder
    maxTabSwitches?: SortOrder
    abandonedReason?: SortOrder
    abandonedAt?: SortOrder
    recordingUrl?: SortOrder
    recordingPublicId?: SortOrder
    recordingProvider?: SortOrder
    recordingMimeType?: SortOrder
    recordingSizeBytes?: SortOrder
    recordingDurationSeconds?: SortOrder
    scheduledAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InterviewSumOrderByAggregateInput = {
    tabSwitchCount?: SortOrder
    maxTabSwitches?: SortOrder
    recordingSizeBytes?: SortOrder
    recordingDurationSeconds?: SortOrder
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

  export type EnumInterviewTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InterviewType | EnumInterviewTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InterviewType[] | ListEnumInterviewTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InterviewType[] | ListEnumInterviewTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInterviewTypeWithAggregatesFilter<$PrismaModel> | $Enums.InterviewType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInterviewTypeFilter<$PrismaModel>
    _max?: NestedEnumInterviewTypeFilter<$PrismaModel>
  }

  export type EnumInterviewStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InterviewStatus | EnumInterviewStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InterviewStatus[] | ListEnumInterviewStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InterviewStatus[] | ListEnumInterviewStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInterviewStatusWithAggregatesFilter<$PrismaModel> | $Enums.InterviewStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInterviewStatusFilter<$PrismaModel>
    _max?: NestedEnumInterviewStatusFilter<$PrismaModel>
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

  export type EnumQuestionCategoryFilter<$PrismaModel = never> = {
    equals?: $Enums.QuestionCategory | EnumQuestionCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.QuestionCategory[] | ListEnumQuestionCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.QuestionCategory[] | ListEnumQuestionCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumQuestionCategoryFilter<$PrismaModel> | $Enums.QuestionCategory
  }

  export type EnumDifficultyLevelFilter<$PrismaModel = never> = {
    equals?: $Enums.DifficultyLevel | EnumDifficultyLevelFieldRefInput<$PrismaModel>
    in?: $Enums.DifficultyLevel[] | ListEnumDifficultyLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.DifficultyLevel[] | ListEnumDifficultyLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumDifficultyLevelFilter<$PrismaModel> | $Enums.DifficultyLevel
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

  export type InterviewScalarRelationFilter = {
    is?: InterviewWhereInput
    isNot?: InterviewWhereInput
  }

  export type InterviewAnswerNullableScalarRelationFilter = {
    is?: InterviewAnswerWhereInput | null
    isNot?: InterviewAnswerWhereInput | null
  }

  export type InterviewQuestionCountOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    orderIndex?: SortOrder
    category?: SortOrder
    difficulty?: SortOrder
    questionText?: SortOrder
    expectedKeyPoints?: SortOrder
    rationale?: SortOrder
    followUpQuestion?: SortOrder
    followUpAnswer?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewQuestionAvgOrderByAggregateInput = {
    orderIndex?: SortOrder
  }

  export type InterviewQuestionMaxOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    orderIndex?: SortOrder
    category?: SortOrder
    difficulty?: SortOrder
    questionText?: SortOrder
    rationale?: SortOrder
    followUpQuestion?: SortOrder
    followUpAnswer?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewQuestionMinOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    orderIndex?: SortOrder
    category?: SortOrder
    difficulty?: SortOrder
    questionText?: SortOrder
    rationale?: SortOrder
    followUpQuestion?: SortOrder
    followUpAnswer?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewQuestionSumOrderByAggregateInput = {
    orderIndex?: SortOrder
  }

  export type EnumQuestionCategoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.QuestionCategory | EnumQuestionCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.QuestionCategory[] | ListEnumQuestionCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.QuestionCategory[] | ListEnumQuestionCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumQuestionCategoryWithAggregatesFilter<$PrismaModel> | $Enums.QuestionCategory
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumQuestionCategoryFilter<$PrismaModel>
    _max?: NestedEnumQuestionCategoryFilter<$PrismaModel>
  }

  export type EnumDifficultyLevelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DifficultyLevel | EnumDifficultyLevelFieldRefInput<$PrismaModel>
    in?: $Enums.DifficultyLevel[] | ListEnumDifficultyLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.DifficultyLevel[] | ListEnumDifficultyLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumDifficultyLevelWithAggregatesFilter<$PrismaModel> | $Enums.DifficultyLevel
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDifficultyLevelFilter<$PrismaModel>
    _max?: NestedEnumDifficultyLevelFilter<$PrismaModel>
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

  export type InterviewQuestionScalarRelationFilter = {
    is?: InterviewQuestionWhereInput
    isNot?: InterviewQuestionWhereInput
  }

  export type InterviewEvaluationNullableScalarRelationFilter = {
    is?: InterviewEvaluationWhereInput | null
    isNot?: InterviewEvaluationWhereInput | null
  }

  export type InterviewAnswerCountOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    questionId?: SortOrder
    answerText?: SortOrder
    recordingNotes?: SortOrder
    submittedByUserId?: SortOrder
    submittedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InterviewAnswerMaxOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    questionId?: SortOrder
    answerText?: SortOrder
    recordingNotes?: SortOrder
    submittedByUserId?: SortOrder
    submittedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InterviewAnswerMinOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    questionId?: SortOrder
    answerText?: SortOrder
    recordingNotes?: SortOrder
    submittedByUserId?: SortOrder
    submittedAt?: SortOrder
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

  export type InterviewAnswerScalarRelationFilter = {
    is?: InterviewAnswerWhereInput
    isNot?: InterviewAnswerWhereInput
  }

  export type InterviewEvaluationCountOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    answerId?: SortOrder
    overallScore?: SortOrder
    technicalCorrectness?: SortOrder
    problemSolving?: SortOrder
    communication?: SortOrder
    relevance?: SortOrder
    depthOfKnowledge?: SortOrder
    explanation?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    suggestedImprovements?: SortOrder
    modelUsed?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewEvaluationAvgOrderByAggregateInput = {
    overallScore?: SortOrder
    technicalCorrectness?: SortOrder
    problemSolving?: SortOrder
    communication?: SortOrder
    relevance?: SortOrder
    depthOfKnowledge?: SortOrder
  }

  export type InterviewEvaluationMaxOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    answerId?: SortOrder
    overallScore?: SortOrder
    technicalCorrectness?: SortOrder
    problemSolving?: SortOrder
    communication?: SortOrder
    relevance?: SortOrder
    depthOfKnowledge?: SortOrder
    explanation?: SortOrder
    modelUsed?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewEvaluationMinOrderByAggregateInput = {
    id?: SortOrder
    interviewId?: SortOrder
    answerId?: SortOrder
    overallScore?: SortOrder
    technicalCorrectness?: SortOrder
    problemSolving?: SortOrder
    communication?: SortOrder
    relevance?: SortOrder
    depthOfKnowledge?: SortOrder
    explanation?: SortOrder
    modelUsed?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewEvaluationSumOrderByAggregateInput = {
    overallScore?: SortOrder
    technicalCorrectness?: SortOrder
    problemSolving?: SortOrder
    communication?: SortOrder
    relevance?: SortOrder
    depthOfKnowledge?: SortOrder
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

  export type InterviewReportCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    interviewId?: SortOrder
    averageScore?: SortOrder
    executiveSummary?: SortOrder
    strengthsSummary?: SortOrder
    areasOfConcern?: SortOrder
    recommendationNote?: SortOrder
    generatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InterviewReportAvgOrderByAggregateInput = {
    averageScore?: SortOrder
  }

  export type InterviewReportMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    interviewId?: SortOrder
    averageScore?: SortOrder
    executiveSummary?: SortOrder
    recommendationNote?: SortOrder
    generatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InterviewReportMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    interviewId?: SortOrder
    averageScore?: SortOrder
    executiveSummary?: SortOrder
    recommendationNote?: SortOrder
    generatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InterviewReportSumOrderByAggregateInput = {
    averageScore?: SortOrder
  }

  export type EnumAssessmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AssessmentStatus | EnumAssessmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AssessmentStatus[] | ListEnumAssessmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssessmentStatus[] | ListEnumAssessmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAssessmentStatusFilter<$PrismaModel> | $Enums.AssessmentStatus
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

  export type AssessmentQuestionListRelationFilter = {
    every?: AssessmentQuestionWhereInput
    some?: AssessmentQuestionWhereInput
    none?: AssessmentQuestionWhereInput
  }

  export type AssessmentSubmissionListRelationFilter = {
    every?: AssessmentSubmissionWhereInput
    some?: AssessmentSubmissionWhereInput
    none?: AssessmentSubmissionWhereInput
  }

  export type AssessmentQuestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AssessmentSubmissionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AssessmentCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrder
    candidateEmail?: SortOrder
    applicationId?: SortOrder
    createdByUserId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    difficulty?: SortOrder
    durationMinutes?: SortOrder
    allowedLanguages?: SortOrder
    status?: SortOrder
    mcqScore?: SortOrder
    codingScore?: SortOrder
    totalScore?: SortOrder
    aiFeedback?: SortOrder
    startedAt?: SortOrder
    submittedAt?: SortOrder
    evaluatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentAvgOrderByAggregateInput = {
    durationMinutes?: SortOrder
    mcqScore?: SortOrder
    codingScore?: SortOrder
    totalScore?: SortOrder
  }

  export type AssessmentMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrder
    candidateEmail?: SortOrder
    applicationId?: SortOrder
    createdByUserId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    difficulty?: SortOrder
    durationMinutes?: SortOrder
    status?: SortOrder
    mcqScore?: SortOrder
    codingScore?: SortOrder
    totalScore?: SortOrder
    aiFeedback?: SortOrder
    startedAt?: SortOrder
    submittedAt?: SortOrder
    evaluatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    candidateUserId?: SortOrder
    candidateEmail?: SortOrder
    applicationId?: SortOrder
    createdByUserId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    difficulty?: SortOrder
    durationMinutes?: SortOrder
    status?: SortOrder
    mcqScore?: SortOrder
    codingScore?: SortOrder
    totalScore?: SortOrder
    aiFeedback?: SortOrder
    startedAt?: SortOrder
    submittedAt?: SortOrder
    evaluatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentSumOrderByAggregateInput = {
    durationMinutes?: SortOrder
    mcqScore?: SortOrder
    codingScore?: SortOrder
    totalScore?: SortOrder
  }

  export type EnumAssessmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssessmentStatus | EnumAssessmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AssessmentStatus[] | ListEnumAssessmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssessmentStatus[] | ListEnumAssessmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAssessmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.AssessmentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAssessmentStatusFilter<$PrismaModel>
    _max?: NestedEnumAssessmentStatusFilter<$PrismaModel>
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

  export type EnumAssessmentQuestionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AssessmentQuestionType | EnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AssessmentQuestionType[] | ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssessmentQuestionType[] | ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAssessmentQuestionTypeFilter<$PrismaModel> | $Enums.AssessmentQuestionType
  }

  export type AssessmentScalarRelationFilter = {
    is?: AssessmentWhereInput
    isNot?: AssessmentWhereInput
  }

  export type AssessmentSubmissionNullableScalarRelationFilter = {
    is?: AssessmentSubmissionWhereInput | null
    isNot?: AssessmentSubmissionWhereInput | null
  }

  export type AssessmentQuestionCountOrderByAggregateInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    orderIndex?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    topic?: SortOrder
    points?: SortOrder
    questionText?: SortOrder
    options?: SortOrder
    correctOptionIndex?: SortOrder
    explanation?: SortOrder
    constraints?: SortOrder
    starterCode?: SortOrder
    testCases?: SortOrder
    createdAt?: SortOrder
  }

  export type AssessmentQuestionAvgOrderByAggregateInput = {
    orderIndex?: SortOrder
    points?: SortOrder
    correctOptionIndex?: SortOrder
  }

  export type AssessmentQuestionMaxOrderByAggregateInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    orderIndex?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    topic?: SortOrder
    points?: SortOrder
    questionText?: SortOrder
    correctOptionIndex?: SortOrder
    explanation?: SortOrder
    constraints?: SortOrder
    createdAt?: SortOrder
  }

  export type AssessmentQuestionMinOrderByAggregateInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    orderIndex?: SortOrder
    questionType?: SortOrder
    difficulty?: SortOrder
    topic?: SortOrder
    points?: SortOrder
    questionText?: SortOrder
    correctOptionIndex?: SortOrder
    explanation?: SortOrder
    constraints?: SortOrder
    createdAt?: SortOrder
  }

  export type AssessmentQuestionSumOrderByAggregateInput = {
    orderIndex?: SortOrder
    points?: SortOrder
    correctOptionIndex?: SortOrder
  }

  export type EnumAssessmentQuestionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssessmentQuestionType | EnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AssessmentQuestionType[] | ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssessmentQuestionType[] | ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAssessmentQuestionTypeWithAggregatesFilter<$PrismaModel> | $Enums.AssessmentQuestionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAssessmentQuestionTypeFilter<$PrismaModel>
    _max?: NestedEnumAssessmentQuestionTypeFilter<$PrismaModel>
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type AssessmentQuestionScalarRelationFilter = {
    is?: AssessmentQuestionWhereInput
    isNot?: AssessmentQuestionWhereInput
  }

  export type AssessmentSubmissionCountOrderByAggregateInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    questionId?: SortOrder
    selectedOptionIndex?: SortOrder
    isCorrect?: SortOrder
    language?: SortOrder
    sourceCode?: SortOrder
    compilerOutput?: SortOrder
    passedTestCases?: SortOrder
    totalTestCases?: SortOrder
    scoreEarned?: SortOrder
    aiCodeReview?: SortOrder
    submittedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentSubmissionAvgOrderByAggregateInput = {
    selectedOptionIndex?: SortOrder
    passedTestCases?: SortOrder
    totalTestCases?: SortOrder
    scoreEarned?: SortOrder
  }

  export type AssessmentSubmissionMaxOrderByAggregateInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    questionId?: SortOrder
    selectedOptionIndex?: SortOrder
    isCorrect?: SortOrder
    language?: SortOrder
    sourceCode?: SortOrder
    passedTestCases?: SortOrder
    totalTestCases?: SortOrder
    scoreEarned?: SortOrder
    aiCodeReview?: SortOrder
    submittedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentSubmissionMinOrderByAggregateInput = {
    id?: SortOrder
    assessmentId?: SortOrder
    questionId?: SortOrder
    selectedOptionIndex?: SortOrder
    isCorrect?: SortOrder
    language?: SortOrder
    sourceCode?: SortOrder
    passedTestCases?: SortOrder
    totalTestCases?: SortOrder
    scoreEarned?: SortOrder
    aiCodeReview?: SortOrder
    submittedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssessmentSubmissionSumOrderByAggregateInput = {
    selectedOptionIndex?: SortOrder
    passedTestCases?: SortOrder
    totalTestCases?: SortOrder
    scoreEarned?: SortOrder
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type EnumVideoRoomStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.VideoRoomStatus | EnumVideoRoomStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VideoRoomStatus[] | ListEnumVideoRoomStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VideoRoomStatus[] | ListEnumVideoRoomStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVideoRoomStatusFilter<$PrismaModel> | $Enums.VideoRoomStatus
  }

  export type VideoInterviewRecordingListRelationFilter = {
    every?: VideoInterviewRecordingWhereInput
    some?: VideoInterviewRecordingWhereInput
    none?: VideoInterviewRecordingWhereInput
  }

  export type VideoInterviewInviteLogListRelationFilter = {
    every?: VideoInterviewInviteLogWhereInput
    some?: VideoInterviewInviteLogWhereInput
    none?: VideoInterviewInviteLogWhereInput
  }

  export type VideoInterviewRecordingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VideoInterviewInviteLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VideoInterviewRoomCountOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    roomCode?: SortOrder
    title?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    createdByUserId?: SortOrder
    createdByEmail?: SortOrder
    maxParticipants?: SortOrder
    allowedEmails?: SortOrder
    scheduledAt?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VideoInterviewRoomAvgOrderByAggregateInput = {
    maxParticipants?: SortOrder
  }

  export type VideoInterviewRoomMaxOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    roomCode?: SortOrder
    title?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    createdByUserId?: SortOrder
    createdByEmail?: SortOrder
    maxParticipants?: SortOrder
    scheduledAt?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VideoInterviewRoomMinOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
    roomCode?: SortOrder
    title?: SortOrder
    jobId?: SortOrder
    candidateId?: SortOrder
    createdByUserId?: SortOrder
    createdByEmail?: SortOrder
    maxParticipants?: SortOrder
    scheduledAt?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VideoInterviewRoomSumOrderByAggregateInput = {
    maxParticipants?: SortOrder
  }

  export type EnumVideoRoomStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VideoRoomStatus | EnumVideoRoomStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VideoRoomStatus[] | ListEnumVideoRoomStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VideoRoomStatus[] | ListEnumVideoRoomStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVideoRoomStatusWithAggregatesFilter<$PrismaModel> | $Enums.VideoRoomStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVideoRoomStatusFilter<$PrismaModel>
    _max?: NestedEnumVideoRoomStatusFilter<$PrismaModel>
  }

  export type VideoInterviewRoomScalarRelationFilter = {
    is?: VideoInterviewRoomWhereInput
    isNot?: VideoInterviewRoomWhereInput
  }

  export type VideoInterviewRecordingCountOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    companyId?: SortOrder
    recordedByEmail?: SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storagePath?: SortOrder
    durationSeconds?: SortOrder
    createdAt?: SortOrder
  }

  export type VideoInterviewRecordingAvgOrderByAggregateInput = {
    fileSizeBytes?: SortOrder
    durationSeconds?: SortOrder
  }

  export type VideoInterviewRecordingMaxOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    companyId?: SortOrder
    recordedByEmail?: SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storagePath?: SortOrder
    durationSeconds?: SortOrder
    createdAt?: SortOrder
  }

  export type VideoInterviewRecordingMinOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    companyId?: SortOrder
    recordedByEmail?: SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    fileSizeBytes?: SortOrder
    storagePath?: SortOrder
    durationSeconds?: SortOrder
    createdAt?: SortOrder
  }

  export type VideoInterviewRecordingSumOrderByAggregateInput = {
    fileSizeBytes?: SortOrder
    durationSeconds?: SortOrder
  }

  export type VideoInterviewInviteLogCountOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    recipientEmail?: SortOrder
    recipientRole?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrder
    sentAt?: SortOrder
  }

  export type VideoInterviewInviteLogMaxOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    recipientEmail?: SortOrder
    recipientRole?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrder
    sentAt?: SortOrder
  }

  export type VideoInterviewInviteLogMinOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    recipientEmail?: SortOrder
    recipientRole?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrder
    sentAt?: SortOrder
  }

  export type InterviewQuestionCreateNestedManyWithoutInterviewInput = {
    create?: XOR<InterviewQuestionCreateWithoutInterviewInput, InterviewQuestionUncheckedCreateWithoutInterviewInput> | InterviewQuestionCreateWithoutInterviewInput[] | InterviewQuestionUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutInterviewInput | InterviewQuestionCreateOrConnectWithoutInterviewInput[]
    createMany?: InterviewQuestionCreateManyInterviewInputEnvelope
    connect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
  }

  export type InterviewAnswerCreateNestedManyWithoutInterviewInput = {
    create?: XOR<InterviewAnswerCreateWithoutInterviewInput, InterviewAnswerUncheckedCreateWithoutInterviewInput> | InterviewAnswerCreateWithoutInterviewInput[] | InterviewAnswerUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutInterviewInput | InterviewAnswerCreateOrConnectWithoutInterviewInput[]
    createMany?: InterviewAnswerCreateManyInterviewInputEnvelope
    connect?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
  }

  export type InterviewEvaluationCreateNestedManyWithoutInterviewInput = {
    create?: XOR<InterviewEvaluationCreateWithoutInterviewInput, InterviewEvaluationUncheckedCreateWithoutInterviewInput> | InterviewEvaluationCreateWithoutInterviewInput[] | InterviewEvaluationUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewEvaluationCreateOrConnectWithoutInterviewInput | InterviewEvaluationCreateOrConnectWithoutInterviewInput[]
    createMany?: InterviewEvaluationCreateManyInterviewInputEnvelope
    connect?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
  }

  export type InterviewReportCreateNestedOneWithoutInterviewInput = {
    create?: XOR<InterviewReportCreateWithoutInterviewInput, InterviewReportUncheckedCreateWithoutInterviewInput>
    connectOrCreate?: InterviewReportCreateOrConnectWithoutInterviewInput
    connect?: InterviewReportWhereUniqueInput
  }

  export type InterviewQuestionUncheckedCreateNestedManyWithoutInterviewInput = {
    create?: XOR<InterviewQuestionCreateWithoutInterviewInput, InterviewQuestionUncheckedCreateWithoutInterviewInput> | InterviewQuestionCreateWithoutInterviewInput[] | InterviewQuestionUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutInterviewInput | InterviewQuestionCreateOrConnectWithoutInterviewInput[]
    createMany?: InterviewQuestionCreateManyInterviewInputEnvelope
    connect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
  }

  export type InterviewAnswerUncheckedCreateNestedManyWithoutInterviewInput = {
    create?: XOR<InterviewAnswerCreateWithoutInterviewInput, InterviewAnswerUncheckedCreateWithoutInterviewInput> | InterviewAnswerCreateWithoutInterviewInput[] | InterviewAnswerUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutInterviewInput | InterviewAnswerCreateOrConnectWithoutInterviewInput[]
    createMany?: InterviewAnswerCreateManyInterviewInputEnvelope
    connect?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
  }

  export type InterviewEvaluationUncheckedCreateNestedManyWithoutInterviewInput = {
    create?: XOR<InterviewEvaluationCreateWithoutInterviewInput, InterviewEvaluationUncheckedCreateWithoutInterviewInput> | InterviewEvaluationCreateWithoutInterviewInput[] | InterviewEvaluationUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewEvaluationCreateOrConnectWithoutInterviewInput | InterviewEvaluationCreateOrConnectWithoutInterviewInput[]
    createMany?: InterviewEvaluationCreateManyInterviewInputEnvelope
    connect?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
  }

  export type InterviewReportUncheckedCreateNestedOneWithoutInterviewInput = {
    create?: XOR<InterviewReportCreateWithoutInterviewInput, InterviewReportUncheckedCreateWithoutInterviewInput>
    connectOrCreate?: InterviewReportCreateOrConnectWithoutInterviewInput
    connect?: InterviewReportWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumInterviewTypeFieldUpdateOperationsInput = {
    set?: $Enums.InterviewType
  }

  export type EnumInterviewStatusFieldUpdateOperationsInput = {
    set?: $Enums.InterviewStatus
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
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

  export type InterviewQuestionUpdateManyWithoutInterviewNestedInput = {
    create?: XOR<InterviewQuestionCreateWithoutInterviewInput, InterviewQuestionUncheckedCreateWithoutInterviewInput> | InterviewQuestionCreateWithoutInterviewInput[] | InterviewQuestionUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutInterviewInput | InterviewQuestionCreateOrConnectWithoutInterviewInput[]
    upsert?: InterviewQuestionUpsertWithWhereUniqueWithoutInterviewInput | InterviewQuestionUpsertWithWhereUniqueWithoutInterviewInput[]
    createMany?: InterviewQuestionCreateManyInterviewInputEnvelope
    set?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    disconnect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    delete?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    connect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    update?: InterviewQuestionUpdateWithWhereUniqueWithoutInterviewInput | InterviewQuestionUpdateWithWhereUniqueWithoutInterviewInput[]
    updateMany?: InterviewQuestionUpdateManyWithWhereWithoutInterviewInput | InterviewQuestionUpdateManyWithWhereWithoutInterviewInput[]
    deleteMany?: InterviewQuestionScalarWhereInput | InterviewQuestionScalarWhereInput[]
  }

  export type InterviewAnswerUpdateManyWithoutInterviewNestedInput = {
    create?: XOR<InterviewAnswerCreateWithoutInterviewInput, InterviewAnswerUncheckedCreateWithoutInterviewInput> | InterviewAnswerCreateWithoutInterviewInput[] | InterviewAnswerUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutInterviewInput | InterviewAnswerCreateOrConnectWithoutInterviewInput[]
    upsert?: InterviewAnswerUpsertWithWhereUniqueWithoutInterviewInput | InterviewAnswerUpsertWithWhereUniqueWithoutInterviewInput[]
    createMany?: InterviewAnswerCreateManyInterviewInputEnvelope
    set?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
    disconnect?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
    delete?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
    connect?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
    update?: InterviewAnswerUpdateWithWhereUniqueWithoutInterviewInput | InterviewAnswerUpdateWithWhereUniqueWithoutInterviewInput[]
    updateMany?: InterviewAnswerUpdateManyWithWhereWithoutInterviewInput | InterviewAnswerUpdateManyWithWhereWithoutInterviewInput[]
    deleteMany?: InterviewAnswerScalarWhereInput | InterviewAnswerScalarWhereInput[]
  }

  export type InterviewEvaluationUpdateManyWithoutInterviewNestedInput = {
    create?: XOR<InterviewEvaluationCreateWithoutInterviewInput, InterviewEvaluationUncheckedCreateWithoutInterviewInput> | InterviewEvaluationCreateWithoutInterviewInput[] | InterviewEvaluationUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewEvaluationCreateOrConnectWithoutInterviewInput | InterviewEvaluationCreateOrConnectWithoutInterviewInput[]
    upsert?: InterviewEvaluationUpsertWithWhereUniqueWithoutInterviewInput | InterviewEvaluationUpsertWithWhereUniqueWithoutInterviewInput[]
    createMany?: InterviewEvaluationCreateManyInterviewInputEnvelope
    set?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
    disconnect?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
    delete?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
    connect?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
    update?: InterviewEvaluationUpdateWithWhereUniqueWithoutInterviewInput | InterviewEvaluationUpdateWithWhereUniqueWithoutInterviewInput[]
    updateMany?: InterviewEvaluationUpdateManyWithWhereWithoutInterviewInput | InterviewEvaluationUpdateManyWithWhereWithoutInterviewInput[]
    deleteMany?: InterviewEvaluationScalarWhereInput | InterviewEvaluationScalarWhereInput[]
  }

  export type InterviewReportUpdateOneWithoutInterviewNestedInput = {
    create?: XOR<InterviewReportCreateWithoutInterviewInput, InterviewReportUncheckedCreateWithoutInterviewInput>
    connectOrCreate?: InterviewReportCreateOrConnectWithoutInterviewInput
    upsert?: InterviewReportUpsertWithoutInterviewInput
    disconnect?: InterviewReportWhereInput | boolean
    delete?: InterviewReportWhereInput | boolean
    connect?: InterviewReportWhereUniqueInput
    update?: XOR<XOR<InterviewReportUpdateToOneWithWhereWithoutInterviewInput, InterviewReportUpdateWithoutInterviewInput>, InterviewReportUncheckedUpdateWithoutInterviewInput>
  }

  export type InterviewQuestionUncheckedUpdateManyWithoutInterviewNestedInput = {
    create?: XOR<InterviewQuestionCreateWithoutInterviewInput, InterviewQuestionUncheckedCreateWithoutInterviewInput> | InterviewQuestionCreateWithoutInterviewInput[] | InterviewQuestionUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutInterviewInput | InterviewQuestionCreateOrConnectWithoutInterviewInput[]
    upsert?: InterviewQuestionUpsertWithWhereUniqueWithoutInterviewInput | InterviewQuestionUpsertWithWhereUniqueWithoutInterviewInput[]
    createMany?: InterviewQuestionCreateManyInterviewInputEnvelope
    set?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    disconnect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    delete?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    connect?: InterviewQuestionWhereUniqueInput | InterviewQuestionWhereUniqueInput[]
    update?: InterviewQuestionUpdateWithWhereUniqueWithoutInterviewInput | InterviewQuestionUpdateWithWhereUniqueWithoutInterviewInput[]
    updateMany?: InterviewQuestionUpdateManyWithWhereWithoutInterviewInput | InterviewQuestionUpdateManyWithWhereWithoutInterviewInput[]
    deleteMany?: InterviewQuestionScalarWhereInput | InterviewQuestionScalarWhereInput[]
  }

  export type InterviewAnswerUncheckedUpdateManyWithoutInterviewNestedInput = {
    create?: XOR<InterviewAnswerCreateWithoutInterviewInput, InterviewAnswerUncheckedCreateWithoutInterviewInput> | InterviewAnswerCreateWithoutInterviewInput[] | InterviewAnswerUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutInterviewInput | InterviewAnswerCreateOrConnectWithoutInterviewInput[]
    upsert?: InterviewAnswerUpsertWithWhereUniqueWithoutInterviewInput | InterviewAnswerUpsertWithWhereUniqueWithoutInterviewInput[]
    createMany?: InterviewAnswerCreateManyInterviewInputEnvelope
    set?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
    disconnect?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
    delete?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
    connect?: InterviewAnswerWhereUniqueInput | InterviewAnswerWhereUniqueInput[]
    update?: InterviewAnswerUpdateWithWhereUniqueWithoutInterviewInput | InterviewAnswerUpdateWithWhereUniqueWithoutInterviewInput[]
    updateMany?: InterviewAnswerUpdateManyWithWhereWithoutInterviewInput | InterviewAnswerUpdateManyWithWhereWithoutInterviewInput[]
    deleteMany?: InterviewAnswerScalarWhereInput | InterviewAnswerScalarWhereInput[]
  }

  export type InterviewEvaluationUncheckedUpdateManyWithoutInterviewNestedInput = {
    create?: XOR<InterviewEvaluationCreateWithoutInterviewInput, InterviewEvaluationUncheckedCreateWithoutInterviewInput> | InterviewEvaluationCreateWithoutInterviewInput[] | InterviewEvaluationUncheckedCreateWithoutInterviewInput[]
    connectOrCreate?: InterviewEvaluationCreateOrConnectWithoutInterviewInput | InterviewEvaluationCreateOrConnectWithoutInterviewInput[]
    upsert?: InterviewEvaluationUpsertWithWhereUniqueWithoutInterviewInput | InterviewEvaluationUpsertWithWhereUniqueWithoutInterviewInput[]
    createMany?: InterviewEvaluationCreateManyInterviewInputEnvelope
    set?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
    disconnect?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
    delete?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
    connect?: InterviewEvaluationWhereUniqueInput | InterviewEvaluationWhereUniqueInput[]
    update?: InterviewEvaluationUpdateWithWhereUniqueWithoutInterviewInput | InterviewEvaluationUpdateWithWhereUniqueWithoutInterviewInput[]
    updateMany?: InterviewEvaluationUpdateManyWithWhereWithoutInterviewInput | InterviewEvaluationUpdateManyWithWhereWithoutInterviewInput[]
    deleteMany?: InterviewEvaluationScalarWhereInput | InterviewEvaluationScalarWhereInput[]
  }

  export type InterviewReportUncheckedUpdateOneWithoutInterviewNestedInput = {
    create?: XOR<InterviewReportCreateWithoutInterviewInput, InterviewReportUncheckedCreateWithoutInterviewInput>
    connectOrCreate?: InterviewReportCreateOrConnectWithoutInterviewInput
    upsert?: InterviewReportUpsertWithoutInterviewInput
    disconnect?: InterviewReportWhereInput | boolean
    delete?: InterviewReportWhereInput | boolean
    connect?: InterviewReportWhereUniqueInput
    update?: XOR<XOR<InterviewReportUpdateToOneWithWhereWithoutInterviewInput, InterviewReportUpdateWithoutInterviewInput>, InterviewReportUncheckedUpdateWithoutInterviewInput>
  }

  export type InterviewCreateNestedOneWithoutQuestionsInput = {
    create?: XOR<InterviewCreateWithoutQuestionsInput, InterviewUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: InterviewCreateOrConnectWithoutQuestionsInput
    connect?: InterviewWhereUniqueInput
  }

  export type InterviewAnswerCreateNestedOneWithoutQuestionInput = {
    create?: XOR<InterviewAnswerCreateWithoutQuestionInput, InterviewAnswerUncheckedCreateWithoutQuestionInput>
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutQuestionInput
    connect?: InterviewAnswerWhereUniqueInput
  }

  export type InterviewAnswerUncheckedCreateNestedOneWithoutQuestionInput = {
    create?: XOR<InterviewAnswerCreateWithoutQuestionInput, InterviewAnswerUncheckedCreateWithoutQuestionInput>
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutQuestionInput
    connect?: InterviewAnswerWhereUniqueInput
  }

  export type EnumQuestionCategoryFieldUpdateOperationsInput = {
    set?: $Enums.QuestionCategory
  }

  export type EnumDifficultyLevelFieldUpdateOperationsInput = {
    set?: $Enums.DifficultyLevel
  }

  export type InterviewUpdateOneRequiredWithoutQuestionsNestedInput = {
    create?: XOR<InterviewCreateWithoutQuestionsInput, InterviewUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: InterviewCreateOrConnectWithoutQuestionsInput
    upsert?: InterviewUpsertWithoutQuestionsInput
    connect?: InterviewWhereUniqueInput
    update?: XOR<XOR<InterviewUpdateToOneWithWhereWithoutQuestionsInput, InterviewUpdateWithoutQuestionsInput>, InterviewUncheckedUpdateWithoutQuestionsInput>
  }

  export type InterviewAnswerUpdateOneWithoutQuestionNestedInput = {
    create?: XOR<InterviewAnswerCreateWithoutQuestionInput, InterviewAnswerUncheckedCreateWithoutQuestionInput>
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutQuestionInput
    upsert?: InterviewAnswerUpsertWithoutQuestionInput
    disconnect?: InterviewAnswerWhereInput | boolean
    delete?: InterviewAnswerWhereInput | boolean
    connect?: InterviewAnswerWhereUniqueInput
    update?: XOR<XOR<InterviewAnswerUpdateToOneWithWhereWithoutQuestionInput, InterviewAnswerUpdateWithoutQuestionInput>, InterviewAnswerUncheckedUpdateWithoutQuestionInput>
  }

  export type InterviewAnswerUncheckedUpdateOneWithoutQuestionNestedInput = {
    create?: XOR<InterviewAnswerCreateWithoutQuestionInput, InterviewAnswerUncheckedCreateWithoutQuestionInput>
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutQuestionInput
    upsert?: InterviewAnswerUpsertWithoutQuestionInput
    disconnect?: InterviewAnswerWhereInput | boolean
    delete?: InterviewAnswerWhereInput | boolean
    connect?: InterviewAnswerWhereUniqueInput
    update?: XOR<XOR<InterviewAnswerUpdateToOneWithWhereWithoutQuestionInput, InterviewAnswerUpdateWithoutQuestionInput>, InterviewAnswerUncheckedUpdateWithoutQuestionInput>
  }

  export type InterviewCreateNestedOneWithoutAnswersInput = {
    create?: XOR<InterviewCreateWithoutAnswersInput, InterviewUncheckedCreateWithoutAnswersInput>
    connectOrCreate?: InterviewCreateOrConnectWithoutAnswersInput
    connect?: InterviewWhereUniqueInput
  }

  export type InterviewQuestionCreateNestedOneWithoutAnswerInput = {
    create?: XOR<InterviewQuestionCreateWithoutAnswerInput, InterviewQuestionUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutAnswerInput
    connect?: InterviewQuestionWhereUniqueInput
  }

  export type InterviewEvaluationCreateNestedOneWithoutAnswerInput = {
    create?: XOR<InterviewEvaluationCreateWithoutAnswerInput, InterviewEvaluationUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: InterviewEvaluationCreateOrConnectWithoutAnswerInput
    connect?: InterviewEvaluationWhereUniqueInput
  }

  export type InterviewEvaluationUncheckedCreateNestedOneWithoutAnswerInput = {
    create?: XOR<InterviewEvaluationCreateWithoutAnswerInput, InterviewEvaluationUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: InterviewEvaluationCreateOrConnectWithoutAnswerInput
    connect?: InterviewEvaluationWhereUniqueInput
  }

  export type InterviewUpdateOneRequiredWithoutAnswersNestedInput = {
    create?: XOR<InterviewCreateWithoutAnswersInput, InterviewUncheckedCreateWithoutAnswersInput>
    connectOrCreate?: InterviewCreateOrConnectWithoutAnswersInput
    upsert?: InterviewUpsertWithoutAnswersInput
    connect?: InterviewWhereUniqueInput
    update?: XOR<XOR<InterviewUpdateToOneWithWhereWithoutAnswersInput, InterviewUpdateWithoutAnswersInput>, InterviewUncheckedUpdateWithoutAnswersInput>
  }

  export type InterviewQuestionUpdateOneRequiredWithoutAnswerNestedInput = {
    create?: XOR<InterviewQuestionCreateWithoutAnswerInput, InterviewQuestionUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: InterviewQuestionCreateOrConnectWithoutAnswerInput
    upsert?: InterviewQuestionUpsertWithoutAnswerInput
    connect?: InterviewQuestionWhereUniqueInput
    update?: XOR<XOR<InterviewQuestionUpdateToOneWithWhereWithoutAnswerInput, InterviewQuestionUpdateWithoutAnswerInput>, InterviewQuestionUncheckedUpdateWithoutAnswerInput>
  }

  export type InterviewEvaluationUpdateOneWithoutAnswerNestedInput = {
    create?: XOR<InterviewEvaluationCreateWithoutAnswerInput, InterviewEvaluationUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: InterviewEvaluationCreateOrConnectWithoutAnswerInput
    upsert?: InterviewEvaluationUpsertWithoutAnswerInput
    disconnect?: InterviewEvaluationWhereInput | boolean
    delete?: InterviewEvaluationWhereInput | boolean
    connect?: InterviewEvaluationWhereUniqueInput
    update?: XOR<XOR<InterviewEvaluationUpdateToOneWithWhereWithoutAnswerInput, InterviewEvaluationUpdateWithoutAnswerInput>, InterviewEvaluationUncheckedUpdateWithoutAnswerInput>
  }

  export type InterviewEvaluationUncheckedUpdateOneWithoutAnswerNestedInput = {
    create?: XOR<InterviewEvaluationCreateWithoutAnswerInput, InterviewEvaluationUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: InterviewEvaluationCreateOrConnectWithoutAnswerInput
    upsert?: InterviewEvaluationUpsertWithoutAnswerInput
    disconnect?: InterviewEvaluationWhereInput | boolean
    delete?: InterviewEvaluationWhereInput | boolean
    connect?: InterviewEvaluationWhereUniqueInput
    update?: XOR<XOR<InterviewEvaluationUpdateToOneWithWhereWithoutAnswerInput, InterviewEvaluationUpdateWithoutAnswerInput>, InterviewEvaluationUncheckedUpdateWithoutAnswerInput>
  }

  export type InterviewCreateNestedOneWithoutEvaluationsInput = {
    create?: XOR<InterviewCreateWithoutEvaluationsInput, InterviewUncheckedCreateWithoutEvaluationsInput>
    connectOrCreate?: InterviewCreateOrConnectWithoutEvaluationsInput
    connect?: InterviewWhereUniqueInput
  }

  export type InterviewAnswerCreateNestedOneWithoutEvaluationInput = {
    create?: XOR<InterviewAnswerCreateWithoutEvaluationInput, InterviewAnswerUncheckedCreateWithoutEvaluationInput>
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutEvaluationInput
    connect?: InterviewAnswerWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type InterviewUpdateOneRequiredWithoutEvaluationsNestedInput = {
    create?: XOR<InterviewCreateWithoutEvaluationsInput, InterviewUncheckedCreateWithoutEvaluationsInput>
    connectOrCreate?: InterviewCreateOrConnectWithoutEvaluationsInput
    upsert?: InterviewUpsertWithoutEvaluationsInput
    connect?: InterviewWhereUniqueInput
    update?: XOR<XOR<InterviewUpdateToOneWithWhereWithoutEvaluationsInput, InterviewUpdateWithoutEvaluationsInput>, InterviewUncheckedUpdateWithoutEvaluationsInput>
  }

  export type InterviewAnswerUpdateOneRequiredWithoutEvaluationNestedInput = {
    create?: XOR<InterviewAnswerCreateWithoutEvaluationInput, InterviewAnswerUncheckedCreateWithoutEvaluationInput>
    connectOrCreate?: InterviewAnswerCreateOrConnectWithoutEvaluationInput
    upsert?: InterviewAnswerUpsertWithoutEvaluationInput
    connect?: InterviewAnswerWhereUniqueInput
    update?: XOR<XOR<InterviewAnswerUpdateToOneWithWhereWithoutEvaluationInput, InterviewAnswerUpdateWithoutEvaluationInput>, InterviewAnswerUncheckedUpdateWithoutEvaluationInput>
  }

  export type InterviewCreateNestedOneWithoutReportInput = {
    create?: XOR<InterviewCreateWithoutReportInput, InterviewUncheckedCreateWithoutReportInput>
    connectOrCreate?: InterviewCreateOrConnectWithoutReportInput
    connect?: InterviewWhereUniqueInput
  }

  export type InterviewUpdateOneRequiredWithoutReportNestedInput = {
    create?: XOR<InterviewCreateWithoutReportInput, InterviewUncheckedCreateWithoutReportInput>
    connectOrCreate?: InterviewCreateOrConnectWithoutReportInput
    upsert?: InterviewUpsertWithoutReportInput
    connect?: InterviewWhereUniqueInput
    update?: XOR<XOR<InterviewUpdateToOneWithWhereWithoutReportInput, InterviewUpdateWithoutReportInput>, InterviewUncheckedUpdateWithoutReportInput>
  }

  export type AssessmentQuestionCreateNestedManyWithoutAssessmentInput = {
    create?: XOR<AssessmentQuestionCreateWithoutAssessmentInput, AssessmentQuestionUncheckedCreateWithoutAssessmentInput> | AssessmentQuestionCreateWithoutAssessmentInput[] | AssessmentQuestionUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: AssessmentQuestionCreateOrConnectWithoutAssessmentInput | AssessmentQuestionCreateOrConnectWithoutAssessmentInput[]
    createMany?: AssessmentQuestionCreateManyAssessmentInputEnvelope
    connect?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
  }

  export type AssessmentSubmissionCreateNestedManyWithoutAssessmentInput = {
    create?: XOR<AssessmentSubmissionCreateWithoutAssessmentInput, AssessmentSubmissionUncheckedCreateWithoutAssessmentInput> | AssessmentSubmissionCreateWithoutAssessmentInput[] | AssessmentSubmissionUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: AssessmentSubmissionCreateOrConnectWithoutAssessmentInput | AssessmentSubmissionCreateOrConnectWithoutAssessmentInput[]
    createMany?: AssessmentSubmissionCreateManyAssessmentInputEnvelope
    connect?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
  }

  export type AssessmentQuestionUncheckedCreateNestedManyWithoutAssessmentInput = {
    create?: XOR<AssessmentQuestionCreateWithoutAssessmentInput, AssessmentQuestionUncheckedCreateWithoutAssessmentInput> | AssessmentQuestionCreateWithoutAssessmentInput[] | AssessmentQuestionUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: AssessmentQuestionCreateOrConnectWithoutAssessmentInput | AssessmentQuestionCreateOrConnectWithoutAssessmentInput[]
    createMany?: AssessmentQuestionCreateManyAssessmentInputEnvelope
    connect?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
  }

  export type AssessmentSubmissionUncheckedCreateNestedManyWithoutAssessmentInput = {
    create?: XOR<AssessmentSubmissionCreateWithoutAssessmentInput, AssessmentSubmissionUncheckedCreateWithoutAssessmentInput> | AssessmentSubmissionCreateWithoutAssessmentInput[] | AssessmentSubmissionUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: AssessmentSubmissionCreateOrConnectWithoutAssessmentInput | AssessmentSubmissionCreateOrConnectWithoutAssessmentInput[]
    createMany?: AssessmentSubmissionCreateManyAssessmentInputEnvelope
    connect?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
  }

  export type EnumAssessmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.AssessmentStatus
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type AssessmentQuestionUpdateManyWithoutAssessmentNestedInput = {
    create?: XOR<AssessmentQuestionCreateWithoutAssessmentInput, AssessmentQuestionUncheckedCreateWithoutAssessmentInput> | AssessmentQuestionCreateWithoutAssessmentInput[] | AssessmentQuestionUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: AssessmentQuestionCreateOrConnectWithoutAssessmentInput | AssessmentQuestionCreateOrConnectWithoutAssessmentInput[]
    upsert?: AssessmentQuestionUpsertWithWhereUniqueWithoutAssessmentInput | AssessmentQuestionUpsertWithWhereUniqueWithoutAssessmentInput[]
    createMany?: AssessmentQuestionCreateManyAssessmentInputEnvelope
    set?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
    disconnect?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
    delete?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
    connect?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
    update?: AssessmentQuestionUpdateWithWhereUniqueWithoutAssessmentInput | AssessmentQuestionUpdateWithWhereUniqueWithoutAssessmentInput[]
    updateMany?: AssessmentQuestionUpdateManyWithWhereWithoutAssessmentInput | AssessmentQuestionUpdateManyWithWhereWithoutAssessmentInput[]
    deleteMany?: AssessmentQuestionScalarWhereInput | AssessmentQuestionScalarWhereInput[]
  }

  export type AssessmentSubmissionUpdateManyWithoutAssessmentNestedInput = {
    create?: XOR<AssessmentSubmissionCreateWithoutAssessmentInput, AssessmentSubmissionUncheckedCreateWithoutAssessmentInput> | AssessmentSubmissionCreateWithoutAssessmentInput[] | AssessmentSubmissionUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: AssessmentSubmissionCreateOrConnectWithoutAssessmentInput | AssessmentSubmissionCreateOrConnectWithoutAssessmentInput[]
    upsert?: AssessmentSubmissionUpsertWithWhereUniqueWithoutAssessmentInput | AssessmentSubmissionUpsertWithWhereUniqueWithoutAssessmentInput[]
    createMany?: AssessmentSubmissionCreateManyAssessmentInputEnvelope
    set?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
    disconnect?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
    delete?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
    connect?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
    update?: AssessmentSubmissionUpdateWithWhereUniqueWithoutAssessmentInput | AssessmentSubmissionUpdateWithWhereUniqueWithoutAssessmentInput[]
    updateMany?: AssessmentSubmissionUpdateManyWithWhereWithoutAssessmentInput | AssessmentSubmissionUpdateManyWithWhereWithoutAssessmentInput[]
    deleteMany?: AssessmentSubmissionScalarWhereInput | AssessmentSubmissionScalarWhereInput[]
  }

  export type AssessmentQuestionUncheckedUpdateManyWithoutAssessmentNestedInput = {
    create?: XOR<AssessmentQuestionCreateWithoutAssessmentInput, AssessmentQuestionUncheckedCreateWithoutAssessmentInput> | AssessmentQuestionCreateWithoutAssessmentInput[] | AssessmentQuestionUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: AssessmentQuestionCreateOrConnectWithoutAssessmentInput | AssessmentQuestionCreateOrConnectWithoutAssessmentInput[]
    upsert?: AssessmentQuestionUpsertWithWhereUniqueWithoutAssessmentInput | AssessmentQuestionUpsertWithWhereUniqueWithoutAssessmentInput[]
    createMany?: AssessmentQuestionCreateManyAssessmentInputEnvelope
    set?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
    disconnect?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
    delete?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
    connect?: AssessmentQuestionWhereUniqueInput | AssessmentQuestionWhereUniqueInput[]
    update?: AssessmentQuestionUpdateWithWhereUniqueWithoutAssessmentInput | AssessmentQuestionUpdateWithWhereUniqueWithoutAssessmentInput[]
    updateMany?: AssessmentQuestionUpdateManyWithWhereWithoutAssessmentInput | AssessmentQuestionUpdateManyWithWhereWithoutAssessmentInput[]
    deleteMany?: AssessmentQuestionScalarWhereInput | AssessmentQuestionScalarWhereInput[]
  }

  export type AssessmentSubmissionUncheckedUpdateManyWithoutAssessmentNestedInput = {
    create?: XOR<AssessmentSubmissionCreateWithoutAssessmentInput, AssessmentSubmissionUncheckedCreateWithoutAssessmentInput> | AssessmentSubmissionCreateWithoutAssessmentInput[] | AssessmentSubmissionUncheckedCreateWithoutAssessmentInput[]
    connectOrCreate?: AssessmentSubmissionCreateOrConnectWithoutAssessmentInput | AssessmentSubmissionCreateOrConnectWithoutAssessmentInput[]
    upsert?: AssessmentSubmissionUpsertWithWhereUniqueWithoutAssessmentInput | AssessmentSubmissionUpsertWithWhereUniqueWithoutAssessmentInput[]
    createMany?: AssessmentSubmissionCreateManyAssessmentInputEnvelope
    set?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
    disconnect?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
    delete?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
    connect?: AssessmentSubmissionWhereUniqueInput | AssessmentSubmissionWhereUniqueInput[]
    update?: AssessmentSubmissionUpdateWithWhereUniqueWithoutAssessmentInput | AssessmentSubmissionUpdateWithWhereUniqueWithoutAssessmentInput[]
    updateMany?: AssessmentSubmissionUpdateManyWithWhereWithoutAssessmentInput | AssessmentSubmissionUpdateManyWithWhereWithoutAssessmentInput[]
    deleteMany?: AssessmentSubmissionScalarWhereInput | AssessmentSubmissionScalarWhereInput[]
  }

  export type AssessmentCreateNestedOneWithoutQuestionsInput = {
    create?: XOR<AssessmentCreateWithoutQuestionsInput, AssessmentUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: AssessmentCreateOrConnectWithoutQuestionsInput
    connect?: AssessmentWhereUniqueInput
  }

  export type AssessmentSubmissionCreateNestedOneWithoutQuestionInput = {
    create?: XOR<AssessmentSubmissionCreateWithoutQuestionInput, AssessmentSubmissionUncheckedCreateWithoutQuestionInput>
    connectOrCreate?: AssessmentSubmissionCreateOrConnectWithoutQuestionInput
    connect?: AssessmentSubmissionWhereUniqueInput
  }

  export type AssessmentSubmissionUncheckedCreateNestedOneWithoutQuestionInput = {
    create?: XOR<AssessmentSubmissionCreateWithoutQuestionInput, AssessmentSubmissionUncheckedCreateWithoutQuestionInput>
    connectOrCreate?: AssessmentSubmissionCreateOrConnectWithoutQuestionInput
    connect?: AssessmentSubmissionWhereUniqueInput
  }

  export type EnumAssessmentQuestionTypeFieldUpdateOperationsInput = {
    set?: $Enums.AssessmentQuestionType
  }

  export type AssessmentUpdateOneRequiredWithoutQuestionsNestedInput = {
    create?: XOR<AssessmentCreateWithoutQuestionsInput, AssessmentUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: AssessmentCreateOrConnectWithoutQuestionsInput
    upsert?: AssessmentUpsertWithoutQuestionsInput
    connect?: AssessmentWhereUniqueInput
    update?: XOR<XOR<AssessmentUpdateToOneWithWhereWithoutQuestionsInput, AssessmentUpdateWithoutQuestionsInput>, AssessmentUncheckedUpdateWithoutQuestionsInput>
  }

  export type AssessmentSubmissionUpdateOneWithoutQuestionNestedInput = {
    create?: XOR<AssessmentSubmissionCreateWithoutQuestionInput, AssessmentSubmissionUncheckedCreateWithoutQuestionInput>
    connectOrCreate?: AssessmentSubmissionCreateOrConnectWithoutQuestionInput
    upsert?: AssessmentSubmissionUpsertWithoutQuestionInput
    disconnect?: AssessmentSubmissionWhereInput | boolean
    delete?: AssessmentSubmissionWhereInput | boolean
    connect?: AssessmentSubmissionWhereUniqueInput
    update?: XOR<XOR<AssessmentSubmissionUpdateToOneWithWhereWithoutQuestionInput, AssessmentSubmissionUpdateWithoutQuestionInput>, AssessmentSubmissionUncheckedUpdateWithoutQuestionInput>
  }

  export type AssessmentSubmissionUncheckedUpdateOneWithoutQuestionNestedInput = {
    create?: XOR<AssessmentSubmissionCreateWithoutQuestionInput, AssessmentSubmissionUncheckedCreateWithoutQuestionInput>
    connectOrCreate?: AssessmentSubmissionCreateOrConnectWithoutQuestionInput
    upsert?: AssessmentSubmissionUpsertWithoutQuestionInput
    disconnect?: AssessmentSubmissionWhereInput | boolean
    delete?: AssessmentSubmissionWhereInput | boolean
    connect?: AssessmentSubmissionWhereUniqueInput
    update?: XOR<XOR<AssessmentSubmissionUpdateToOneWithWhereWithoutQuestionInput, AssessmentSubmissionUpdateWithoutQuestionInput>, AssessmentSubmissionUncheckedUpdateWithoutQuestionInput>
  }

  export type AssessmentCreateNestedOneWithoutSubmissionsInput = {
    create?: XOR<AssessmentCreateWithoutSubmissionsInput, AssessmentUncheckedCreateWithoutSubmissionsInput>
    connectOrCreate?: AssessmentCreateOrConnectWithoutSubmissionsInput
    connect?: AssessmentWhereUniqueInput
  }

  export type AssessmentQuestionCreateNestedOneWithoutSubmissionInput = {
    create?: XOR<AssessmentQuestionCreateWithoutSubmissionInput, AssessmentQuestionUncheckedCreateWithoutSubmissionInput>
    connectOrCreate?: AssessmentQuestionCreateOrConnectWithoutSubmissionInput
    connect?: AssessmentQuestionWhereUniqueInput
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type AssessmentUpdateOneRequiredWithoutSubmissionsNestedInput = {
    create?: XOR<AssessmentCreateWithoutSubmissionsInput, AssessmentUncheckedCreateWithoutSubmissionsInput>
    connectOrCreate?: AssessmentCreateOrConnectWithoutSubmissionsInput
    upsert?: AssessmentUpsertWithoutSubmissionsInput
    connect?: AssessmentWhereUniqueInput
    update?: XOR<XOR<AssessmentUpdateToOneWithWhereWithoutSubmissionsInput, AssessmentUpdateWithoutSubmissionsInput>, AssessmentUncheckedUpdateWithoutSubmissionsInput>
  }

  export type AssessmentQuestionUpdateOneRequiredWithoutSubmissionNestedInput = {
    create?: XOR<AssessmentQuestionCreateWithoutSubmissionInput, AssessmentQuestionUncheckedCreateWithoutSubmissionInput>
    connectOrCreate?: AssessmentQuestionCreateOrConnectWithoutSubmissionInput
    upsert?: AssessmentQuestionUpsertWithoutSubmissionInput
    connect?: AssessmentQuestionWhereUniqueInput
    update?: XOR<XOR<AssessmentQuestionUpdateToOneWithWhereWithoutSubmissionInput, AssessmentQuestionUpdateWithoutSubmissionInput>, AssessmentQuestionUncheckedUpdateWithoutSubmissionInput>
  }

  export type VideoInterviewRecordingCreateNestedManyWithoutRoomInput = {
    create?: XOR<VideoInterviewRecordingCreateWithoutRoomInput, VideoInterviewRecordingUncheckedCreateWithoutRoomInput> | VideoInterviewRecordingCreateWithoutRoomInput[] | VideoInterviewRecordingUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: VideoInterviewRecordingCreateOrConnectWithoutRoomInput | VideoInterviewRecordingCreateOrConnectWithoutRoomInput[]
    createMany?: VideoInterviewRecordingCreateManyRoomInputEnvelope
    connect?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
  }

  export type VideoInterviewInviteLogCreateNestedManyWithoutRoomInput = {
    create?: XOR<VideoInterviewInviteLogCreateWithoutRoomInput, VideoInterviewInviteLogUncheckedCreateWithoutRoomInput> | VideoInterviewInviteLogCreateWithoutRoomInput[] | VideoInterviewInviteLogUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: VideoInterviewInviteLogCreateOrConnectWithoutRoomInput | VideoInterviewInviteLogCreateOrConnectWithoutRoomInput[]
    createMany?: VideoInterviewInviteLogCreateManyRoomInputEnvelope
    connect?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
  }

  export type VideoInterviewRecordingUncheckedCreateNestedManyWithoutRoomInput = {
    create?: XOR<VideoInterviewRecordingCreateWithoutRoomInput, VideoInterviewRecordingUncheckedCreateWithoutRoomInput> | VideoInterviewRecordingCreateWithoutRoomInput[] | VideoInterviewRecordingUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: VideoInterviewRecordingCreateOrConnectWithoutRoomInput | VideoInterviewRecordingCreateOrConnectWithoutRoomInput[]
    createMany?: VideoInterviewRecordingCreateManyRoomInputEnvelope
    connect?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
  }

  export type VideoInterviewInviteLogUncheckedCreateNestedManyWithoutRoomInput = {
    create?: XOR<VideoInterviewInviteLogCreateWithoutRoomInput, VideoInterviewInviteLogUncheckedCreateWithoutRoomInput> | VideoInterviewInviteLogCreateWithoutRoomInput[] | VideoInterviewInviteLogUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: VideoInterviewInviteLogCreateOrConnectWithoutRoomInput | VideoInterviewInviteLogCreateOrConnectWithoutRoomInput[]
    createMany?: VideoInterviewInviteLogCreateManyRoomInputEnvelope
    connect?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
  }

  export type EnumVideoRoomStatusFieldUpdateOperationsInput = {
    set?: $Enums.VideoRoomStatus
  }

  export type VideoInterviewRecordingUpdateManyWithoutRoomNestedInput = {
    create?: XOR<VideoInterviewRecordingCreateWithoutRoomInput, VideoInterviewRecordingUncheckedCreateWithoutRoomInput> | VideoInterviewRecordingCreateWithoutRoomInput[] | VideoInterviewRecordingUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: VideoInterviewRecordingCreateOrConnectWithoutRoomInput | VideoInterviewRecordingCreateOrConnectWithoutRoomInput[]
    upsert?: VideoInterviewRecordingUpsertWithWhereUniqueWithoutRoomInput | VideoInterviewRecordingUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: VideoInterviewRecordingCreateManyRoomInputEnvelope
    set?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
    disconnect?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
    delete?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
    connect?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
    update?: VideoInterviewRecordingUpdateWithWhereUniqueWithoutRoomInput | VideoInterviewRecordingUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: VideoInterviewRecordingUpdateManyWithWhereWithoutRoomInput | VideoInterviewRecordingUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: VideoInterviewRecordingScalarWhereInput | VideoInterviewRecordingScalarWhereInput[]
  }

  export type VideoInterviewInviteLogUpdateManyWithoutRoomNestedInput = {
    create?: XOR<VideoInterviewInviteLogCreateWithoutRoomInput, VideoInterviewInviteLogUncheckedCreateWithoutRoomInput> | VideoInterviewInviteLogCreateWithoutRoomInput[] | VideoInterviewInviteLogUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: VideoInterviewInviteLogCreateOrConnectWithoutRoomInput | VideoInterviewInviteLogCreateOrConnectWithoutRoomInput[]
    upsert?: VideoInterviewInviteLogUpsertWithWhereUniqueWithoutRoomInput | VideoInterviewInviteLogUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: VideoInterviewInviteLogCreateManyRoomInputEnvelope
    set?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
    disconnect?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
    delete?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
    connect?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
    update?: VideoInterviewInviteLogUpdateWithWhereUniqueWithoutRoomInput | VideoInterviewInviteLogUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: VideoInterviewInviteLogUpdateManyWithWhereWithoutRoomInput | VideoInterviewInviteLogUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: VideoInterviewInviteLogScalarWhereInput | VideoInterviewInviteLogScalarWhereInput[]
  }

  export type VideoInterviewRecordingUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: XOR<VideoInterviewRecordingCreateWithoutRoomInput, VideoInterviewRecordingUncheckedCreateWithoutRoomInput> | VideoInterviewRecordingCreateWithoutRoomInput[] | VideoInterviewRecordingUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: VideoInterviewRecordingCreateOrConnectWithoutRoomInput | VideoInterviewRecordingCreateOrConnectWithoutRoomInput[]
    upsert?: VideoInterviewRecordingUpsertWithWhereUniqueWithoutRoomInput | VideoInterviewRecordingUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: VideoInterviewRecordingCreateManyRoomInputEnvelope
    set?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
    disconnect?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
    delete?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
    connect?: VideoInterviewRecordingWhereUniqueInput | VideoInterviewRecordingWhereUniqueInput[]
    update?: VideoInterviewRecordingUpdateWithWhereUniqueWithoutRoomInput | VideoInterviewRecordingUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: VideoInterviewRecordingUpdateManyWithWhereWithoutRoomInput | VideoInterviewRecordingUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: VideoInterviewRecordingScalarWhereInput | VideoInterviewRecordingScalarWhereInput[]
  }

  export type VideoInterviewInviteLogUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: XOR<VideoInterviewInviteLogCreateWithoutRoomInput, VideoInterviewInviteLogUncheckedCreateWithoutRoomInput> | VideoInterviewInviteLogCreateWithoutRoomInput[] | VideoInterviewInviteLogUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: VideoInterviewInviteLogCreateOrConnectWithoutRoomInput | VideoInterviewInviteLogCreateOrConnectWithoutRoomInput[]
    upsert?: VideoInterviewInviteLogUpsertWithWhereUniqueWithoutRoomInput | VideoInterviewInviteLogUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: VideoInterviewInviteLogCreateManyRoomInputEnvelope
    set?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
    disconnect?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
    delete?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
    connect?: VideoInterviewInviteLogWhereUniqueInput | VideoInterviewInviteLogWhereUniqueInput[]
    update?: VideoInterviewInviteLogUpdateWithWhereUniqueWithoutRoomInput | VideoInterviewInviteLogUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: VideoInterviewInviteLogUpdateManyWithWhereWithoutRoomInput | VideoInterviewInviteLogUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: VideoInterviewInviteLogScalarWhereInput | VideoInterviewInviteLogScalarWhereInput[]
  }

  export type VideoInterviewRoomCreateNestedOneWithoutRecordingsInput = {
    create?: XOR<VideoInterviewRoomCreateWithoutRecordingsInput, VideoInterviewRoomUncheckedCreateWithoutRecordingsInput>
    connectOrCreate?: VideoInterviewRoomCreateOrConnectWithoutRecordingsInput
    connect?: VideoInterviewRoomWhereUniqueInput
  }

  export type VideoInterviewRoomUpdateOneRequiredWithoutRecordingsNestedInput = {
    create?: XOR<VideoInterviewRoomCreateWithoutRecordingsInput, VideoInterviewRoomUncheckedCreateWithoutRecordingsInput>
    connectOrCreate?: VideoInterviewRoomCreateOrConnectWithoutRecordingsInput
    upsert?: VideoInterviewRoomUpsertWithoutRecordingsInput
    connect?: VideoInterviewRoomWhereUniqueInput
    update?: XOR<XOR<VideoInterviewRoomUpdateToOneWithWhereWithoutRecordingsInput, VideoInterviewRoomUpdateWithoutRecordingsInput>, VideoInterviewRoomUncheckedUpdateWithoutRecordingsInput>
  }

  export type VideoInterviewRoomCreateNestedOneWithoutInvitesInput = {
    create?: XOR<VideoInterviewRoomCreateWithoutInvitesInput, VideoInterviewRoomUncheckedCreateWithoutInvitesInput>
    connectOrCreate?: VideoInterviewRoomCreateOrConnectWithoutInvitesInput
    connect?: VideoInterviewRoomWhereUniqueInput
  }

  export type VideoInterviewRoomUpdateOneRequiredWithoutInvitesNestedInput = {
    create?: XOR<VideoInterviewRoomCreateWithoutInvitesInput, VideoInterviewRoomUncheckedCreateWithoutInvitesInput>
    connectOrCreate?: VideoInterviewRoomCreateOrConnectWithoutInvitesInput
    upsert?: VideoInterviewRoomUpsertWithoutInvitesInput
    connect?: VideoInterviewRoomWhereUniqueInput
    update?: XOR<XOR<VideoInterviewRoomUpdateToOneWithWhereWithoutInvitesInput, VideoInterviewRoomUpdateWithoutInvitesInput>, VideoInterviewRoomUncheckedUpdateWithoutInvitesInput>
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

  export type NestedEnumInterviewTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InterviewType | EnumInterviewTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InterviewType[] | ListEnumInterviewTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InterviewType[] | ListEnumInterviewTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInterviewTypeFilter<$PrismaModel> | $Enums.InterviewType
  }

  export type NestedEnumInterviewStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InterviewStatus | EnumInterviewStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InterviewStatus[] | ListEnumInterviewStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InterviewStatus[] | ListEnumInterviewStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInterviewStatusFilter<$PrismaModel> | $Enums.InterviewStatus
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

  export type NestedEnumInterviewTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InterviewType | EnumInterviewTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InterviewType[] | ListEnumInterviewTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InterviewType[] | ListEnumInterviewTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInterviewTypeWithAggregatesFilter<$PrismaModel> | $Enums.InterviewType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInterviewTypeFilter<$PrismaModel>
    _max?: NestedEnumInterviewTypeFilter<$PrismaModel>
  }

  export type NestedEnumInterviewStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InterviewStatus | EnumInterviewStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InterviewStatus[] | ListEnumInterviewStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InterviewStatus[] | ListEnumInterviewStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInterviewStatusWithAggregatesFilter<$PrismaModel> | $Enums.InterviewStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInterviewStatusFilter<$PrismaModel>
    _max?: NestedEnumInterviewStatusFilter<$PrismaModel>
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

  export type NestedEnumQuestionCategoryFilter<$PrismaModel = never> = {
    equals?: $Enums.QuestionCategory | EnumQuestionCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.QuestionCategory[] | ListEnumQuestionCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.QuestionCategory[] | ListEnumQuestionCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumQuestionCategoryFilter<$PrismaModel> | $Enums.QuestionCategory
  }

  export type NestedEnumDifficultyLevelFilter<$PrismaModel = never> = {
    equals?: $Enums.DifficultyLevel | EnumDifficultyLevelFieldRefInput<$PrismaModel>
    in?: $Enums.DifficultyLevel[] | ListEnumDifficultyLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.DifficultyLevel[] | ListEnumDifficultyLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumDifficultyLevelFilter<$PrismaModel> | $Enums.DifficultyLevel
  }

  export type NestedEnumQuestionCategoryWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.QuestionCategory | EnumQuestionCategoryFieldRefInput<$PrismaModel>
    in?: $Enums.QuestionCategory[] | ListEnumQuestionCategoryFieldRefInput<$PrismaModel>
    notIn?: $Enums.QuestionCategory[] | ListEnumQuestionCategoryFieldRefInput<$PrismaModel>
    not?: NestedEnumQuestionCategoryWithAggregatesFilter<$PrismaModel> | $Enums.QuestionCategory
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumQuestionCategoryFilter<$PrismaModel>
    _max?: NestedEnumQuestionCategoryFilter<$PrismaModel>
  }

  export type NestedEnumDifficultyLevelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DifficultyLevel | EnumDifficultyLevelFieldRefInput<$PrismaModel>
    in?: $Enums.DifficultyLevel[] | ListEnumDifficultyLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.DifficultyLevel[] | ListEnumDifficultyLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumDifficultyLevelWithAggregatesFilter<$PrismaModel> | $Enums.DifficultyLevel
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDifficultyLevelFilter<$PrismaModel>
    _max?: NestedEnumDifficultyLevelFilter<$PrismaModel>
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

  export type NestedEnumAssessmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AssessmentStatus | EnumAssessmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AssessmentStatus[] | ListEnumAssessmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssessmentStatus[] | ListEnumAssessmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAssessmentStatusFilter<$PrismaModel> | $Enums.AssessmentStatus
  }

  export type NestedEnumAssessmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssessmentStatus | EnumAssessmentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AssessmentStatus[] | ListEnumAssessmentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssessmentStatus[] | ListEnumAssessmentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAssessmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.AssessmentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAssessmentStatusFilter<$PrismaModel>
    _max?: NestedEnumAssessmentStatusFilter<$PrismaModel>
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

  export type NestedEnumAssessmentQuestionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AssessmentQuestionType | EnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AssessmentQuestionType[] | ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssessmentQuestionType[] | ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAssessmentQuestionTypeFilter<$PrismaModel> | $Enums.AssessmentQuestionType
  }

  export type NestedEnumAssessmentQuestionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssessmentQuestionType | EnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AssessmentQuestionType[] | ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssessmentQuestionType[] | ListEnumAssessmentQuestionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAssessmentQuestionTypeWithAggregatesFilter<$PrismaModel> | $Enums.AssessmentQuestionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAssessmentQuestionTypeFilter<$PrismaModel>
    _max?: NestedEnumAssessmentQuestionTypeFilter<$PrismaModel>
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type NestedEnumVideoRoomStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.VideoRoomStatus | EnumVideoRoomStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VideoRoomStatus[] | ListEnumVideoRoomStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VideoRoomStatus[] | ListEnumVideoRoomStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVideoRoomStatusFilter<$PrismaModel> | $Enums.VideoRoomStatus
  }

  export type NestedEnumVideoRoomStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VideoRoomStatus | EnumVideoRoomStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VideoRoomStatus[] | ListEnumVideoRoomStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VideoRoomStatus[] | ListEnumVideoRoomStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVideoRoomStatusWithAggregatesFilter<$PrismaModel> | $Enums.VideoRoomStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVideoRoomStatusFilter<$PrismaModel>
    _max?: NestedEnumVideoRoomStatusFilter<$PrismaModel>
  }

  export type InterviewQuestionCreateWithoutInterviewInput = {
    id?: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty?: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonNullValueInput | InputJsonValue
    rationale?: string | null
    followUpQuestion?: string | null
    followUpAnswer?: string | null
    createdAt?: Date | string
    answer?: InterviewAnswerCreateNestedOneWithoutQuestionInput
  }

  export type InterviewQuestionUncheckedCreateWithoutInterviewInput = {
    id?: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty?: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonNullValueInput | InputJsonValue
    rationale?: string | null
    followUpQuestion?: string | null
    followUpAnswer?: string | null
    createdAt?: Date | string
    answer?: InterviewAnswerUncheckedCreateNestedOneWithoutQuestionInput
  }

  export type InterviewQuestionCreateOrConnectWithoutInterviewInput = {
    where: InterviewQuestionWhereUniqueInput
    create: XOR<InterviewQuestionCreateWithoutInterviewInput, InterviewQuestionUncheckedCreateWithoutInterviewInput>
  }

  export type InterviewQuestionCreateManyInterviewInputEnvelope = {
    data: InterviewQuestionCreateManyInterviewInput | InterviewQuestionCreateManyInterviewInput[]
    skipDuplicates?: boolean
  }

  export type InterviewAnswerCreateWithoutInterviewInput = {
    id?: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    question: InterviewQuestionCreateNestedOneWithoutAnswerInput
    evaluation?: InterviewEvaluationCreateNestedOneWithoutAnswerInput
  }

  export type InterviewAnswerUncheckedCreateWithoutInterviewInput = {
    id?: string
    questionId: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    evaluation?: InterviewEvaluationUncheckedCreateNestedOneWithoutAnswerInput
  }

  export type InterviewAnswerCreateOrConnectWithoutInterviewInput = {
    where: InterviewAnswerWhereUniqueInput
    create: XOR<InterviewAnswerCreateWithoutInterviewInput, InterviewAnswerUncheckedCreateWithoutInterviewInput>
  }

  export type InterviewAnswerCreateManyInterviewInputEnvelope = {
    data: InterviewAnswerCreateManyInterviewInput | InterviewAnswerCreateManyInterviewInput[]
    skipDuplicates?: boolean
  }

  export type InterviewEvaluationCreateWithoutInterviewInput = {
    id?: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    suggestedImprovements: JsonNullValueInput | InputJsonValue
    modelUsed: string
    createdAt?: Date | string
    answer: InterviewAnswerCreateNestedOneWithoutEvaluationInput
  }

  export type InterviewEvaluationUncheckedCreateWithoutInterviewInput = {
    id?: string
    answerId: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    suggestedImprovements: JsonNullValueInput | InputJsonValue
    modelUsed: string
    createdAt?: Date | string
  }

  export type InterviewEvaluationCreateOrConnectWithoutInterviewInput = {
    where: InterviewEvaluationWhereUniqueInput
    create: XOR<InterviewEvaluationCreateWithoutInterviewInput, InterviewEvaluationUncheckedCreateWithoutInterviewInput>
  }

  export type InterviewEvaluationCreateManyInterviewInputEnvelope = {
    data: InterviewEvaluationCreateManyInterviewInput | InterviewEvaluationCreateManyInterviewInput[]
    skipDuplicates?: boolean
  }

  export type InterviewReportCreateWithoutInterviewInput = {
    id?: string
    companyId: string
    averageScore: number
    executiveSummary: string
    strengthsSummary: JsonNullValueInput | InputJsonValue
    areasOfConcern: JsonNullValueInput | InputJsonValue
    recommendationNote: string
    generatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InterviewReportUncheckedCreateWithoutInterviewInput = {
    id?: string
    companyId: string
    averageScore: number
    executiveSummary: string
    strengthsSummary: JsonNullValueInput | InputJsonValue
    areasOfConcern: JsonNullValueInput | InputJsonValue
    recommendationNote: string
    generatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InterviewReportCreateOrConnectWithoutInterviewInput = {
    where: InterviewReportWhereUniqueInput
    create: XOR<InterviewReportCreateWithoutInterviewInput, InterviewReportUncheckedCreateWithoutInterviewInput>
  }

  export type InterviewQuestionUpsertWithWhereUniqueWithoutInterviewInput = {
    where: InterviewQuestionWhereUniqueInput
    update: XOR<InterviewQuestionUpdateWithoutInterviewInput, InterviewQuestionUncheckedUpdateWithoutInterviewInput>
    create: XOR<InterviewQuestionCreateWithoutInterviewInput, InterviewQuestionUncheckedCreateWithoutInterviewInput>
  }

  export type InterviewQuestionUpdateWithWhereUniqueWithoutInterviewInput = {
    where: InterviewQuestionWhereUniqueInput
    data: XOR<InterviewQuestionUpdateWithoutInterviewInput, InterviewQuestionUncheckedUpdateWithoutInterviewInput>
  }

  export type InterviewQuestionUpdateManyWithWhereWithoutInterviewInput = {
    where: InterviewQuestionScalarWhereInput
    data: XOR<InterviewQuestionUpdateManyMutationInput, InterviewQuestionUncheckedUpdateManyWithoutInterviewInput>
  }

  export type InterviewQuestionScalarWhereInput = {
    AND?: InterviewQuestionScalarWhereInput | InterviewQuestionScalarWhereInput[]
    OR?: InterviewQuestionScalarWhereInput[]
    NOT?: InterviewQuestionScalarWhereInput | InterviewQuestionScalarWhereInput[]
    id?: UuidFilter<"InterviewQuestion"> | string
    interviewId?: UuidFilter<"InterviewQuestion"> | string
    orderIndex?: IntFilter<"InterviewQuestion"> | number
    category?: EnumQuestionCategoryFilter<"InterviewQuestion"> | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFilter<"InterviewQuestion"> | $Enums.DifficultyLevel
    questionText?: StringFilter<"InterviewQuestion"> | string
    expectedKeyPoints?: JsonFilter<"InterviewQuestion">
    rationale?: StringNullableFilter<"InterviewQuestion"> | string | null
    followUpQuestion?: StringNullableFilter<"InterviewQuestion"> | string | null
    followUpAnswer?: StringNullableFilter<"InterviewQuestion"> | string | null
    createdAt?: DateTimeFilter<"InterviewQuestion"> | Date | string
  }

  export type InterviewAnswerUpsertWithWhereUniqueWithoutInterviewInput = {
    where: InterviewAnswerWhereUniqueInput
    update: XOR<InterviewAnswerUpdateWithoutInterviewInput, InterviewAnswerUncheckedUpdateWithoutInterviewInput>
    create: XOR<InterviewAnswerCreateWithoutInterviewInput, InterviewAnswerUncheckedCreateWithoutInterviewInput>
  }

  export type InterviewAnswerUpdateWithWhereUniqueWithoutInterviewInput = {
    where: InterviewAnswerWhereUniqueInput
    data: XOR<InterviewAnswerUpdateWithoutInterviewInput, InterviewAnswerUncheckedUpdateWithoutInterviewInput>
  }

  export type InterviewAnswerUpdateManyWithWhereWithoutInterviewInput = {
    where: InterviewAnswerScalarWhereInput
    data: XOR<InterviewAnswerUpdateManyMutationInput, InterviewAnswerUncheckedUpdateManyWithoutInterviewInput>
  }

  export type InterviewAnswerScalarWhereInput = {
    AND?: InterviewAnswerScalarWhereInput | InterviewAnswerScalarWhereInput[]
    OR?: InterviewAnswerScalarWhereInput[]
    NOT?: InterviewAnswerScalarWhereInput | InterviewAnswerScalarWhereInput[]
    id?: UuidFilter<"InterviewAnswer"> | string
    interviewId?: UuidFilter<"InterviewAnswer"> | string
    questionId?: UuidFilter<"InterviewAnswer"> | string
    answerText?: StringFilter<"InterviewAnswer"> | string
    recordingNotes?: StringNullableFilter<"InterviewAnswer"> | string | null
    submittedByUserId?: UuidFilter<"InterviewAnswer"> | string
    submittedAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
    createdAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
    updatedAt?: DateTimeFilter<"InterviewAnswer"> | Date | string
  }

  export type InterviewEvaluationUpsertWithWhereUniqueWithoutInterviewInput = {
    where: InterviewEvaluationWhereUniqueInput
    update: XOR<InterviewEvaluationUpdateWithoutInterviewInput, InterviewEvaluationUncheckedUpdateWithoutInterviewInput>
    create: XOR<InterviewEvaluationCreateWithoutInterviewInput, InterviewEvaluationUncheckedCreateWithoutInterviewInput>
  }

  export type InterviewEvaluationUpdateWithWhereUniqueWithoutInterviewInput = {
    where: InterviewEvaluationWhereUniqueInput
    data: XOR<InterviewEvaluationUpdateWithoutInterviewInput, InterviewEvaluationUncheckedUpdateWithoutInterviewInput>
  }

  export type InterviewEvaluationUpdateManyWithWhereWithoutInterviewInput = {
    where: InterviewEvaluationScalarWhereInput
    data: XOR<InterviewEvaluationUpdateManyMutationInput, InterviewEvaluationUncheckedUpdateManyWithoutInterviewInput>
  }

  export type InterviewEvaluationScalarWhereInput = {
    AND?: InterviewEvaluationScalarWhereInput | InterviewEvaluationScalarWhereInput[]
    OR?: InterviewEvaluationScalarWhereInput[]
    NOT?: InterviewEvaluationScalarWhereInput | InterviewEvaluationScalarWhereInput[]
    id?: UuidFilter<"InterviewEvaluation"> | string
    interviewId?: UuidFilter<"InterviewEvaluation"> | string
    answerId?: UuidFilter<"InterviewEvaluation"> | string
    overallScore?: FloatFilter<"InterviewEvaluation"> | number
    technicalCorrectness?: FloatFilter<"InterviewEvaluation"> | number
    problemSolving?: FloatFilter<"InterviewEvaluation"> | number
    communication?: FloatFilter<"InterviewEvaluation"> | number
    relevance?: FloatFilter<"InterviewEvaluation"> | number
    depthOfKnowledge?: FloatFilter<"InterviewEvaluation"> | number
    explanation?: StringFilter<"InterviewEvaluation"> | string
    strengths?: JsonFilter<"InterviewEvaluation">
    weaknesses?: JsonFilter<"InterviewEvaluation">
    suggestedImprovements?: JsonFilter<"InterviewEvaluation">
    modelUsed?: StringFilter<"InterviewEvaluation"> | string
    createdAt?: DateTimeFilter<"InterviewEvaluation"> | Date | string
  }

  export type InterviewReportUpsertWithoutInterviewInput = {
    update: XOR<InterviewReportUpdateWithoutInterviewInput, InterviewReportUncheckedUpdateWithoutInterviewInput>
    create: XOR<InterviewReportCreateWithoutInterviewInput, InterviewReportUncheckedCreateWithoutInterviewInput>
    where?: InterviewReportWhereInput
  }

  export type InterviewReportUpdateToOneWithWhereWithoutInterviewInput = {
    where?: InterviewReportWhereInput
    data: XOR<InterviewReportUpdateWithoutInterviewInput, InterviewReportUncheckedUpdateWithoutInterviewInput>
  }

  export type InterviewReportUpdateWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    averageScore?: FloatFieldUpdateOperationsInput | number
    executiveSummary?: StringFieldUpdateOperationsInput | string
    strengthsSummary?: JsonNullValueInput | InputJsonValue
    areasOfConcern?: JsonNullValueInput | InputJsonValue
    recommendationNote?: StringFieldUpdateOperationsInput | string
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewReportUncheckedUpdateWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    averageScore?: FloatFieldUpdateOperationsInput | number
    executiveSummary?: StringFieldUpdateOperationsInput | string
    strengthsSummary?: JsonNullValueInput | InputJsonValue
    areasOfConcern?: JsonNullValueInput | InputJsonValue
    recommendationNote?: StringFieldUpdateOperationsInput | string
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewCreateWithoutQuestionsInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    answers?: InterviewAnswerCreateNestedManyWithoutInterviewInput
    evaluations?: InterviewEvaluationCreateNestedManyWithoutInterviewInput
    report?: InterviewReportCreateNestedOneWithoutInterviewInput
  }

  export type InterviewUncheckedCreateWithoutQuestionsInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    answers?: InterviewAnswerUncheckedCreateNestedManyWithoutInterviewInput
    evaluations?: InterviewEvaluationUncheckedCreateNestedManyWithoutInterviewInput
    report?: InterviewReportUncheckedCreateNestedOneWithoutInterviewInput
  }

  export type InterviewCreateOrConnectWithoutQuestionsInput = {
    where: InterviewWhereUniqueInput
    create: XOR<InterviewCreateWithoutQuestionsInput, InterviewUncheckedCreateWithoutQuestionsInput>
  }

  export type InterviewAnswerCreateWithoutQuestionInput = {
    id?: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    interview: InterviewCreateNestedOneWithoutAnswersInput
    evaluation?: InterviewEvaluationCreateNestedOneWithoutAnswerInput
  }

  export type InterviewAnswerUncheckedCreateWithoutQuestionInput = {
    id?: string
    interviewId: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    evaluation?: InterviewEvaluationUncheckedCreateNestedOneWithoutAnswerInput
  }

  export type InterviewAnswerCreateOrConnectWithoutQuestionInput = {
    where: InterviewAnswerWhereUniqueInput
    create: XOR<InterviewAnswerCreateWithoutQuestionInput, InterviewAnswerUncheckedCreateWithoutQuestionInput>
  }

  export type InterviewUpsertWithoutQuestionsInput = {
    update: XOR<InterviewUpdateWithoutQuestionsInput, InterviewUncheckedUpdateWithoutQuestionsInput>
    create: XOR<InterviewCreateWithoutQuestionsInput, InterviewUncheckedCreateWithoutQuestionsInput>
    where?: InterviewWhereInput
  }

  export type InterviewUpdateToOneWithWhereWithoutQuestionsInput = {
    where?: InterviewWhereInput
    data: XOR<InterviewUpdateWithoutQuestionsInput, InterviewUncheckedUpdateWithoutQuestionsInput>
  }

  export type InterviewUpdateWithoutQuestionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: InterviewAnswerUpdateManyWithoutInterviewNestedInput
    evaluations?: InterviewEvaluationUpdateManyWithoutInterviewNestedInput
    report?: InterviewReportUpdateOneWithoutInterviewNestedInput
  }

  export type InterviewUncheckedUpdateWithoutQuestionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: InterviewAnswerUncheckedUpdateManyWithoutInterviewNestedInput
    evaluations?: InterviewEvaluationUncheckedUpdateManyWithoutInterviewNestedInput
    report?: InterviewReportUncheckedUpdateOneWithoutInterviewNestedInput
  }

  export type InterviewAnswerUpsertWithoutQuestionInput = {
    update: XOR<InterviewAnswerUpdateWithoutQuestionInput, InterviewAnswerUncheckedUpdateWithoutQuestionInput>
    create: XOR<InterviewAnswerCreateWithoutQuestionInput, InterviewAnswerUncheckedCreateWithoutQuestionInput>
    where?: InterviewAnswerWhereInput
  }

  export type InterviewAnswerUpdateToOneWithWhereWithoutQuestionInput = {
    where?: InterviewAnswerWhereInput
    data: XOR<InterviewAnswerUpdateWithoutQuestionInput, InterviewAnswerUncheckedUpdateWithoutQuestionInput>
  }

  export type InterviewAnswerUpdateWithoutQuestionInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    interview?: InterviewUpdateOneRequiredWithoutAnswersNestedInput
    evaluation?: InterviewEvaluationUpdateOneWithoutAnswerNestedInput
  }

  export type InterviewAnswerUncheckedUpdateWithoutQuestionInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluation?: InterviewEvaluationUncheckedUpdateOneWithoutAnswerNestedInput
  }

  export type InterviewCreateWithoutAnswersInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: InterviewQuestionCreateNestedManyWithoutInterviewInput
    evaluations?: InterviewEvaluationCreateNestedManyWithoutInterviewInput
    report?: InterviewReportCreateNestedOneWithoutInterviewInput
  }

  export type InterviewUncheckedCreateWithoutAnswersInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: InterviewQuestionUncheckedCreateNestedManyWithoutInterviewInput
    evaluations?: InterviewEvaluationUncheckedCreateNestedManyWithoutInterviewInput
    report?: InterviewReportUncheckedCreateNestedOneWithoutInterviewInput
  }

  export type InterviewCreateOrConnectWithoutAnswersInput = {
    where: InterviewWhereUniqueInput
    create: XOR<InterviewCreateWithoutAnswersInput, InterviewUncheckedCreateWithoutAnswersInput>
  }

  export type InterviewQuestionCreateWithoutAnswerInput = {
    id?: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty?: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonNullValueInput | InputJsonValue
    rationale?: string | null
    followUpQuestion?: string | null
    followUpAnswer?: string | null
    createdAt?: Date | string
    interview: InterviewCreateNestedOneWithoutQuestionsInput
  }

  export type InterviewQuestionUncheckedCreateWithoutAnswerInput = {
    id?: string
    interviewId: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty?: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonNullValueInput | InputJsonValue
    rationale?: string | null
    followUpQuestion?: string | null
    followUpAnswer?: string | null
    createdAt?: Date | string
  }

  export type InterviewQuestionCreateOrConnectWithoutAnswerInput = {
    where: InterviewQuestionWhereUniqueInput
    create: XOR<InterviewQuestionCreateWithoutAnswerInput, InterviewQuestionUncheckedCreateWithoutAnswerInput>
  }

  export type InterviewEvaluationCreateWithoutAnswerInput = {
    id?: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    suggestedImprovements: JsonNullValueInput | InputJsonValue
    modelUsed: string
    createdAt?: Date | string
    interview: InterviewCreateNestedOneWithoutEvaluationsInput
  }

  export type InterviewEvaluationUncheckedCreateWithoutAnswerInput = {
    id?: string
    interviewId: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    suggestedImprovements: JsonNullValueInput | InputJsonValue
    modelUsed: string
    createdAt?: Date | string
  }

  export type InterviewEvaluationCreateOrConnectWithoutAnswerInput = {
    where: InterviewEvaluationWhereUniqueInput
    create: XOR<InterviewEvaluationCreateWithoutAnswerInput, InterviewEvaluationUncheckedCreateWithoutAnswerInput>
  }

  export type InterviewUpsertWithoutAnswersInput = {
    update: XOR<InterviewUpdateWithoutAnswersInput, InterviewUncheckedUpdateWithoutAnswersInput>
    create: XOR<InterviewCreateWithoutAnswersInput, InterviewUncheckedCreateWithoutAnswersInput>
    where?: InterviewWhereInput
  }

  export type InterviewUpdateToOneWithWhereWithoutAnswersInput = {
    where?: InterviewWhereInput
    data: XOR<InterviewUpdateWithoutAnswersInput, InterviewUncheckedUpdateWithoutAnswersInput>
  }

  export type InterviewUpdateWithoutAnswersInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: InterviewQuestionUpdateManyWithoutInterviewNestedInput
    evaluations?: InterviewEvaluationUpdateManyWithoutInterviewNestedInput
    report?: InterviewReportUpdateOneWithoutInterviewNestedInput
  }

  export type InterviewUncheckedUpdateWithoutAnswersInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: InterviewQuestionUncheckedUpdateManyWithoutInterviewNestedInput
    evaluations?: InterviewEvaluationUncheckedUpdateManyWithoutInterviewNestedInput
    report?: InterviewReportUncheckedUpdateOneWithoutInterviewNestedInput
  }

  export type InterviewQuestionUpsertWithoutAnswerInput = {
    update: XOR<InterviewQuestionUpdateWithoutAnswerInput, InterviewQuestionUncheckedUpdateWithoutAnswerInput>
    create: XOR<InterviewQuestionCreateWithoutAnswerInput, InterviewQuestionUncheckedCreateWithoutAnswerInput>
    where?: InterviewQuestionWhereInput
  }

  export type InterviewQuestionUpdateToOneWithWhereWithoutAnswerInput = {
    where?: InterviewQuestionWhereInput
    data: XOR<InterviewQuestionUpdateWithoutAnswerInput, InterviewQuestionUncheckedUpdateWithoutAnswerInput>
  }

  export type InterviewQuestionUpdateWithoutAnswerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    interview?: InterviewUpdateOneRequiredWithoutQuestionsNestedInput
  }

  export type InterviewQuestionUncheckedUpdateWithoutAnswerInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewEvaluationUpsertWithoutAnswerInput = {
    update: XOR<InterviewEvaluationUpdateWithoutAnswerInput, InterviewEvaluationUncheckedUpdateWithoutAnswerInput>
    create: XOR<InterviewEvaluationCreateWithoutAnswerInput, InterviewEvaluationUncheckedCreateWithoutAnswerInput>
    where?: InterviewEvaluationWhereInput
  }

  export type InterviewEvaluationUpdateToOneWithWhereWithoutAnswerInput = {
    where?: InterviewEvaluationWhereInput
    data: XOR<InterviewEvaluationUpdateWithoutAnswerInput, InterviewEvaluationUncheckedUpdateWithoutAnswerInput>
  }

  export type InterviewEvaluationUpdateWithoutAnswerInput = {
    id?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    interview?: InterviewUpdateOneRequiredWithoutEvaluationsNestedInput
  }

  export type InterviewEvaluationUncheckedUpdateWithoutAnswerInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewCreateWithoutEvaluationsInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: InterviewQuestionCreateNestedManyWithoutInterviewInput
    answers?: InterviewAnswerCreateNestedManyWithoutInterviewInput
    report?: InterviewReportCreateNestedOneWithoutInterviewInput
  }

  export type InterviewUncheckedCreateWithoutEvaluationsInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: InterviewQuestionUncheckedCreateNestedManyWithoutInterviewInput
    answers?: InterviewAnswerUncheckedCreateNestedManyWithoutInterviewInput
    report?: InterviewReportUncheckedCreateNestedOneWithoutInterviewInput
  }

  export type InterviewCreateOrConnectWithoutEvaluationsInput = {
    where: InterviewWhereUniqueInput
    create: XOR<InterviewCreateWithoutEvaluationsInput, InterviewUncheckedCreateWithoutEvaluationsInput>
  }

  export type InterviewAnswerCreateWithoutEvaluationInput = {
    id?: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    interview: InterviewCreateNestedOneWithoutAnswersInput
    question: InterviewQuestionCreateNestedOneWithoutAnswerInput
  }

  export type InterviewAnswerUncheckedCreateWithoutEvaluationInput = {
    id?: string
    interviewId: string
    questionId: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InterviewAnswerCreateOrConnectWithoutEvaluationInput = {
    where: InterviewAnswerWhereUniqueInput
    create: XOR<InterviewAnswerCreateWithoutEvaluationInput, InterviewAnswerUncheckedCreateWithoutEvaluationInput>
  }

  export type InterviewUpsertWithoutEvaluationsInput = {
    update: XOR<InterviewUpdateWithoutEvaluationsInput, InterviewUncheckedUpdateWithoutEvaluationsInput>
    create: XOR<InterviewCreateWithoutEvaluationsInput, InterviewUncheckedCreateWithoutEvaluationsInput>
    where?: InterviewWhereInput
  }

  export type InterviewUpdateToOneWithWhereWithoutEvaluationsInput = {
    where?: InterviewWhereInput
    data: XOR<InterviewUpdateWithoutEvaluationsInput, InterviewUncheckedUpdateWithoutEvaluationsInput>
  }

  export type InterviewUpdateWithoutEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: InterviewQuestionUpdateManyWithoutInterviewNestedInput
    answers?: InterviewAnswerUpdateManyWithoutInterviewNestedInput
    report?: InterviewReportUpdateOneWithoutInterviewNestedInput
  }

  export type InterviewUncheckedUpdateWithoutEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: InterviewQuestionUncheckedUpdateManyWithoutInterviewNestedInput
    answers?: InterviewAnswerUncheckedUpdateManyWithoutInterviewNestedInput
    report?: InterviewReportUncheckedUpdateOneWithoutInterviewNestedInput
  }

  export type InterviewAnswerUpsertWithoutEvaluationInput = {
    update: XOR<InterviewAnswerUpdateWithoutEvaluationInput, InterviewAnswerUncheckedUpdateWithoutEvaluationInput>
    create: XOR<InterviewAnswerCreateWithoutEvaluationInput, InterviewAnswerUncheckedCreateWithoutEvaluationInput>
    where?: InterviewAnswerWhereInput
  }

  export type InterviewAnswerUpdateToOneWithWhereWithoutEvaluationInput = {
    where?: InterviewAnswerWhereInput
    data: XOR<InterviewAnswerUpdateWithoutEvaluationInput, InterviewAnswerUncheckedUpdateWithoutEvaluationInput>
  }

  export type InterviewAnswerUpdateWithoutEvaluationInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    interview?: InterviewUpdateOneRequiredWithoutAnswersNestedInput
    question?: InterviewQuestionUpdateOneRequiredWithoutAnswerNestedInput
  }

  export type InterviewAnswerUncheckedUpdateWithoutEvaluationInput = {
    id?: StringFieldUpdateOperationsInput | string
    interviewId?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewCreateWithoutReportInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: InterviewQuestionCreateNestedManyWithoutInterviewInput
    answers?: InterviewAnswerCreateNestedManyWithoutInterviewInput
    evaluations?: InterviewEvaluationCreateNestedManyWithoutInterviewInput
  }

  export type InterviewUncheckedCreateWithoutReportInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    interviewerUserId: string
    title: string
    mode?: string
    interviewType?: $Enums.InterviewType
    status?: $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: number
    maxTabSwitches?: number
    abandonedReason?: string | null
    abandonedAt?: Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: string | null
    recordingPublicId?: string | null
    recordingProvider?: string | null
    recordingMimeType?: string | null
    recordingSizeBytes?: number | null
    recordingDurationSeconds?: number | null
    scheduledAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: InterviewQuestionUncheckedCreateNestedManyWithoutInterviewInput
    answers?: InterviewAnswerUncheckedCreateNestedManyWithoutInterviewInput
    evaluations?: InterviewEvaluationUncheckedCreateNestedManyWithoutInterviewInput
  }

  export type InterviewCreateOrConnectWithoutReportInput = {
    where: InterviewWhereUniqueInput
    create: XOR<InterviewCreateWithoutReportInput, InterviewUncheckedCreateWithoutReportInput>
  }

  export type InterviewUpsertWithoutReportInput = {
    update: XOR<InterviewUpdateWithoutReportInput, InterviewUncheckedUpdateWithoutReportInput>
    create: XOR<InterviewCreateWithoutReportInput, InterviewUncheckedCreateWithoutReportInput>
    where?: InterviewWhereInput
  }

  export type InterviewUpdateToOneWithWhereWithoutReportInput = {
    where?: InterviewWhereInput
    data: XOR<InterviewUpdateWithoutReportInput, InterviewUncheckedUpdateWithoutReportInput>
  }

  export type InterviewUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: InterviewQuestionUpdateManyWithoutInterviewNestedInput
    answers?: InterviewAnswerUpdateManyWithoutInterviewNestedInput
    evaluations?: InterviewEvaluationUpdateManyWithoutInterviewNestedInput
  }

  export type InterviewUncheckedUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    interviewerUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
    interviewType?: EnumInterviewTypeFieldUpdateOperationsInput | $Enums.InterviewType
    status?: EnumInterviewStatusFieldUpdateOperationsInput | $Enums.InterviewStatus
    conversationTranscript?: NullableJsonNullValueInput | InputJsonValue
    tabSwitchCount?: IntFieldUpdateOperationsInput | number
    maxTabSwitches?: IntFieldUpdateOperationsInput | number
    abandonedReason?: NullableStringFieldUpdateOperationsInput | string | null
    abandonedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    proctoringEvents?: NullableJsonNullValueInput | InputJsonValue
    proctoringSummary?: NullableJsonNullValueInput | InputJsonValue
    recordingUrl?: NullableStringFieldUpdateOperationsInput | string | null
    recordingPublicId?: NullableStringFieldUpdateOperationsInput | string | null
    recordingProvider?: NullableStringFieldUpdateOperationsInput | string | null
    recordingMimeType?: NullableStringFieldUpdateOperationsInput | string | null
    recordingSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    recordingDurationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: InterviewQuestionUncheckedUpdateManyWithoutInterviewNestedInput
    answers?: InterviewAnswerUncheckedUpdateManyWithoutInterviewNestedInput
    evaluations?: InterviewEvaluationUncheckedUpdateManyWithoutInterviewNestedInput
  }

  export type AssessmentQuestionCreateWithoutAssessmentInput = {
    id?: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty?: $Enums.DifficultyLevel
    topic?: string | null
    points?: number
    questionText: string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: number | null
    explanation?: string | null
    constraints?: string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    submission?: AssessmentSubmissionCreateNestedOneWithoutQuestionInput
  }

  export type AssessmentQuestionUncheckedCreateWithoutAssessmentInput = {
    id?: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty?: $Enums.DifficultyLevel
    topic?: string | null
    points?: number
    questionText: string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: number | null
    explanation?: string | null
    constraints?: string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    submission?: AssessmentSubmissionUncheckedCreateNestedOneWithoutQuestionInput
  }

  export type AssessmentQuestionCreateOrConnectWithoutAssessmentInput = {
    where: AssessmentQuestionWhereUniqueInput
    create: XOR<AssessmentQuestionCreateWithoutAssessmentInput, AssessmentQuestionUncheckedCreateWithoutAssessmentInput>
  }

  export type AssessmentQuestionCreateManyAssessmentInputEnvelope = {
    data: AssessmentQuestionCreateManyAssessmentInput | AssessmentQuestionCreateManyAssessmentInput[]
    skipDuplicates?: boolean
  }

  export type AssessmentSubmissionCreateWithoutAssessmentInput = {
    id?: string
    selectedOptionIndex?: number | null
    isCorrect?: boolean | null
    language?: string | null
    sourceCode?: string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: number | null
    totalTestCases?: number | null
    scoreEarned?: number | null
    aiCodeReview?: string | null
    submittedAt?: Date | string
    updatedAt?: Date | string
    question: AssessmentQuestionCreateNestedOneWithoutSubmissionInput
  }

  export type AssessmentSubmissionUncheckedCreateWithoutAssessmentInput = {
    id?: string
    questionId: string
    selectedOptionIndex?: number | null
    isCorrect?: boolean | null
    language?: string | null
    sourceCode?: string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: number | null
    totalTestCases?: number | null
    scoreEarned?: number | null
    aiCodeReview?: string | null
    submittedAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentSubmissionCreateOrConnectWithoutAssessmentInput = {
    where: AssessmentSubmissionWhereUniqueInput
    create: XOR<AssessmentSubmissionCreateWithoutAssessmentInput, AssessmentSubmissionUncheckedCreateWithoutAssessmentInput>
  }

  export type AssessmentSubmissionCreateManyAssessmentInputEnvelope = {
    data: AssessmentSubmissionCreateManyAssessmentInput | AssessmentSubmissionCreateManyAssessmentInput[]
    skipDuplicates?: boolean
  }

  export type AssessmentQuestionUpsertWithWhereUniqueWithoutAssessmentInput = {
    where: AssessmentQuestionWhereUniqueInput
    update: XOR<AssessmentQuestionUpdateWithoutAssessmentInput, AssessmentQuestionUncheckedUpdateWithoutAssessmentInput>
    create: XOR<AssessmentQuestionCreateWithoutAssessmentInput, AssessmentQuestionUncheckedCreateWithoutAssessmentInput>
  }

  export type AssessmentQuestionUpdateWithWhereUniqueWithoutAssessmentInput = {
    where: AssessmentQuestionWhereUniqueInput
    data: XOR<AssessmentQuestionUpdateWithoutAssessmentInput, AssessmentQuestionUncheckedUpdateWithoutAssessmentInput>
  }

  export type AssessmentQuestionUpdateManyWithWhereWithoutAssessmentInput = {
    where: AssessmentQuestionScalarWhereInput
    data: XOR<AssessmentQuestionUpdateManyMutationInput, AssessmentQuestionUncheckedUpdateManyWithoutAssessmentInput>
  }

  export type AssessmentQuestionScalarWhereInput = {
    AND?: AssessmentQuestionScalarWhereInput | AssessmentQuestionScalarWhereInput[]
    OR?: AssessmentQuestionScalarWhereInput[]
    NOT?: AssessmentQuestionScalarWhereInput | AssessmentQuestionScalarWhereInput[]
    id?: UuidFilter<"AssessmentQuestion"> | string
    assessmentId?: UuidFilter<"AssessmentQuestion"> | string
    orderIndex?: IntFilter<"AssessmentQuestion"> | number
    questionType?: EnumAssessmentQuestionTypeFilter<"AssessmentQuestion"> | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFilter<"AssessmentQuestion"> | $Enums.DifficultyLevel
    topic?: StringNullableFilter<"AssessmentQuestion"> | string | null
    points?: IntFilter<"AssessmentQuestion"> | number
    questionText?: StringFilter<"AssessmentQuestion"> | string
    options?: JsonNullableFilter<"AssessmentQuestion">
    correctOptionIndex?: IntNullableFilter<"AssessmentQuestion"> | number | null
    explanation?: StringNullableFilter<"AssessmentQuestion"> | string | null
    constraints?: StringNullableFilter<"AssessmentQuestion"> | string | null
    starterCode?: JsonNullableFilter<"AssessmentQuestion">
    testCases?: JsonNullableFilter<"AssessmentQuestion">
    createdAt?: DateTimeFilter<"AssessmentQuestion"> | Date | string
  }

  export type AssessmentSubmissionUpsertWithWhereUniqueWithoutAssessmentInput = {
    where: AssessmentSubmissionWhereUniqueInput
    update: XOR<AssessmentSubmissionUpdateWithoutAssessmentInput, AssessmentSubmissionUncheckedUpdateWithoutAssessmentInput>
    create: XOR<AssessmentSubmissionCreateWithoutAssessmentInput, AssessmentSubmissionUncheckedCreateWithoutAssessmentInput>
  }

  export type AssessmentSubmissionUpdateWithWhereUniqueWithoutAssessmentInput = {
    where: AssessmentSubmissionWhereUniqueInput
    data: XOR<AssessmentSubmissionUpdateWithoutAssessmentInput, AssessmentSubmissionUncheckedUpdateWithoutAssessmentInput>
  }

  export type AssessmentSubmissionUpdateManyWithWhereWithoutAssessmentInput = {
    where: AssessmentSubmissionScalarWhereInput
    data: XOR<AssessmentSubmissionUpdateManyMutationInput, AssessmentSubmissionUncheckedUpdateManyWithoutAssessmentInput>
  }

  export type AssessmentSubmissionScalarWhereInput = {
    AND?: AssessmentSubmissionScalarWhereInput | AssessmentSubmissionScalarWhereInput[]
    OR?: AssessmentSubmissionScalarWhereInput[]
    NOT?: AssessmentSubmissionScalarWhereInput | AssessmentSubmissionScalarWhereInput[]
    id?: UuidFilter<"AssessmentSubmission"> | string
    assessmentId?: UuidFilter<"AssessmentSubmission"> | string
    questionId?: UuidFilter<"AssessmentSubmission"> | string
    selectedOptionIndex?: IntNullableFilter<"AssessmentSubmission"> | number | null
    isCorrect?: BoolNullableFilter<"AssessmentSubmission"> | boolean | null
    language?: StringNullableFilter<"AssessmentSubmission"> | string | null
    sourceCode?: StringNullableFilter<"AssessmentSubmission"> | string | null
    compilerOutput?: JsonNullableFilter<"AssessmentSubmission">
    passedTestCases?: IntNullableFilter<"AssessmentSubmission"> | number | null
    totalTestCases?: IntNullableFilter<"AssessmentSubmission"> | number | null
    scoreEarned?: FloatNullableFilter<"AssessmentSubmission"> | number | null
    aiCodeReview?: StringNullableFilter<"AssessmentSubmission"> | string | null
    submittedAt?: DateTimeFilter<"AssessmentSubmission"> | Date | string
    updatedAt?: DateTimeFilter<"AssessmentSubmission"> | Date | string
  }

  export type AssessmentCreateWithoutQuestionsInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    createdByUserId: string
    title: string
    description?: string | null
    difficulty?: $Enums.DifficultyLevel
    durationMinutes?: number
    allowedLanguages: JsonNullValueInput | InputJsonValue
    status?: $Enums.AssessmentStatus
    mcqScore?: number | null
    codingScore?: number | null
    totalScore?: number | null
    aiFeedback?: string | null
    startedAt?: Date | string | null
    submittedAt?: Date | string | null
    evaluatedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submissions?: AssessmentSubmissionCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentUncheckedCreateWithoutQuestionsInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    createdByUserId: string
    title: string
    description?: string | null
    difficulty?: $Enums.DifficultyLevel
    durationMinutes?: number
    allowedLanguages: JsonNullValueInput | InputJsonValue
    status?: $Enums.AssessmentStatus
    mcqScore?: number | null
    codingScore?: number | null
    totalScore?: number | null
    aiFeedback?: string | null
    startedAt?: Date | string | null
    submittedAt?: Date | string | null
    evaluatedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submissions?: AssessmentSubmissionUncheckedCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentCreateOrConnectWithoutQuestionsInput = {
    where: AssessmentWhereUniqueInput
    create: XOR<AssessmentCreateWithoutQuestionsInput, AssessmentUncheckedCreateWithoutQuestionsInput>
  }

  export type AssessmentSubmissionCreateWithoutQuestionInput = {
    id?: string
    selectedOptionIndex?: number | null
    isCorrect?: boolean | null
    language?: string | null
    sourceCode?: string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: number | null
    totalTestCases?: number | null
    scoreEarned?: number | null
    aiCodeReview?: string | null
    submittedAt?: Date | string
    updatedAt?: Date | string
    assessment: AssessmentCreateNestedOneWithoutSubmissionsInput
  }

  export type AssessmentSubmissionUncheckedCreateWithoutQuestionInput = {
    id?: string
    assessmentId: string
    selectedOptionIndex?: number | null
    isCorrect?: boolean | null
    language?: string | null
    sourceCode?: string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: number | null
    totalTestCases?: number | null
    scoreEarned?: number | null
    aiCodeReview?: string | null
    submittedAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentSubmissionCreateOrConnectWithoutQuestionInput = {
    where: AssessmentSubmissionWhereUniqueInput
    create: XOR<AssessmentSubmissionCreateWithoutQuestionInput, AssessmentSubmissionUncheckedCreateWithoutQuestionInput>
  }

  export type AssessmentUpsertWithoutQuestionsInput = {
    update: XOR<AssessmentUpdateWithoutQuestionsInput, AssessmentUncheckedUpdateWithoutQuestionsInput>
    create: XOR<AssessmentCreateWithoutQuestionsInput, AssessmentUncheckedCreateWithoutQuestionsInput>
    where?: AssessmentWhereInput
  }

  export type AssessmentUpdateToOneWithWhereWithoutQuestionsInput = {
    where?: AssessmentWhereInput
    data: XOR<AssessmentUpdateWithoutQuestionsInput, AssessmentUncheckedUpdateWithoutQuestionsInput>
  }

  export type AssessmentUpdateWithoutQuestionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    durationMinutes?: IntFieldUpdateOperationsInput | number
    allowedLanguages?: JsonNullValueInput | InputJsonValue
    status?: EnumAssessmentStatusFieldUpdateOperationsInput | $Enums.AssessmentStatus
    mcqScore?: NullableFloatFieldUpdateOperationsInput | number | null
    codingScore?: NullableFloatFieldUpdateOperationsInput | number | null
    totalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    aiFeedback?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submissions?: AssessmentSubmissionUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentUncheckedUpdateWithoutQuestionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    durationMinutes?: IntFieldUpdateOperationsInput | number
    allowedLanguages?: JsonNullValueInput | InputJsonValue
    status?: EnumAssessmentStatusFieldUpdateOperationsInput | $Enums.AssessmentStatus
    mcqScore?: NullableFloatFieldUpdateOperationsInput | number | null
    codingScore?: NullableFloatFieldUpdateOperationsInput | number | null
    totalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    aiFeedback?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submissions?: AssessmentSubmissionUncheckedUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentSubmissionUpsertWithoutQuestionInput = {
    update: XOR<AssessmentSubmissionUpdateWithoutQuestionInput, AssessmentSubmissionUncheckedUpdateWithoutQuestionInput>
    create: XOR<AssessmentSubmissionCreateWithoutQuestionInput, AssessmentSubmissionUncheckedCreateWithoutQuestionInput>
    where?: AssessmentSubmissionWhereInput
  }

  export type AssessmentSubmissionUpdateToOneWithWhereWithoutQuestionInput = {
    where?: AssessmentSubmissionWhereInput
    data: XOR<AssessmentSubmissionUpdateWithoutQuestionInput, AssessmentSubmissionUncheckedUpdateWithoutQuestionInput>
  }

  export type AssessmentSubmissionUpdateWithoutQuestionInput = {
    id?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessment?: AssessmentUpdateOneRequiredWithoutSubmissionsNestedInput
  }

  export type AssessmentSubmissionUncheckedUpdateWithoutQuestionInput = {
    id?: StringFieldUpdateOperationsInput | string
    assessmentId?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentCreateWithoutSubmissionsInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    createdByUserId: string
    title: string
    description?: string | null
    difficulty?: $Enums.DifficultyLevel
    durationMinutes?: number
    allowedLanguages: JsonNullValueInput | InputJsonValue
    status?: $Enums.AssessmentStatus
    mcqScore?: number | null
    codingScore?: number | null
    totalScore?: number | null
    aiFeedback?: string | null
    startedAt?: Date | string | null
    submittedAt?: Date | string | null
    evaluatedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: AssessmentQuestionCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentUncheckedCreateWithoutSubmissionsInput = {
    id?: string
    companyId: string
    jobId: string
    candidateId: string
    candidateUserId?: string | null
    candidateEmail?: string | null
    applicationId?: string | null
    createdByUserId: string
    title: string
    description?: string | null
    difficulty?: $Enums.DifficultyLevel
    durationMinutes?: number
    allowedLanguages: JsonNullValueInput | InputJsonValue
    status?: $Enums.AssessmentStatus
    mcqScore?: number | null
    codingScore?: number | null
    totalScore?: number | null
    aiFeedback?: string | null
    startedAt?: Date | string | null
    submittedAt?: Date | string | null
    evaluatedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    questions?: AssessmentQuestionUncheckedCreateNestedManyWithoutAssessmentInput
  }

  export type AssessmentCreateOrConnectWithoutSubmissionsInput = {
    where: AssessmentWhereUniqueInput
    create: XOR<AssessmentCreateWithoutSubmissionsInput, AssessmentUncheckedCreateWithoutSubmissionsInput>
  }

  export type AssessmentQuestionCreateWithoutSubmissionInput = {
    id?: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty?: $Enums.DifficultyLevel
    topic?: string | null
    points?: number
    questionText: string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: number | null
    explanation?: string | null
    constraints?: string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    assessment: AssessmentCreateNestedOneWithoutQuestionsInput
  }

  export type AssessmentQuestionUncheckedCreateWithoutSubmissionInput = {
    id?: string
    assessmentId: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty?: $Enums.DifficultyLevel
    topic?: string | null
    points?: number
    questionText: string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: number | null
    explanation?: string | null
    constraints?: string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AssessmentQuestionCreateOrConnectWithoutSubmissionInput = {
    where: AssessmentQuestionWhereUniqueInput
    create: XOR<AssessmentQuestionCreateWithoutSubmissionInput, AssessmentQuestionUncheckedCreateWithoutSubmissionInput>
  }

  export type AssessmentUpsertWithoutSubmissionsInput = {
    update: XOR<AssessmentUpdateWithoutSubmissionsInput, AssessmentUncheckedUpdateWithoutSubmissionsInput>
    create: XOR<AssessmentCreateWithoutSubmissionsInput, AssessmentUncheckedCreateWithoutSubmissionsInput>
    where?: AssessmentWhereInput
  }

  export type AssessmentUpdateToOneWithWhereWithoutSubmissionsInput = {
    where?: AssessmentWhereInput
    data: XOR<AssessmentUpdateWithoutSubmissionsInput, AssessmentUncheckedUpdateWithoutSubmissionsInput>
  }

  export type AssessmentUpdateWithoutSubmissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    durationMinutes?: IntFieldUpdateOperationsInput | number
    allowedLanguages?: JsonNullValueInput | InputJsonValue
    status?: EnumAssessmentStatusFieldUpdateOperationsInput | $Enums.AssessmentStatus
    mcqScore?: NullableFloatFieldUpdateOperationsInput | number | null
    codingScore?: NullableFloatFieldUpdateOperationsInput | number | null
    totalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    aiFeedback?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: AssessmentQuestionUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentUncheckedUpdateWithoutSubmissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    jobId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    candidateUserId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateEmail?: NullableStringFieldUpdateOperationsInput | string | null
    applicationId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    durationMinutes?: IntFieldUpdateOperationsInput | number
    allowedLanguages?: JsonNullValueInput | InputJsonValue
    status?: EnumAssessmentStatusFieldUpdateOperationsInput | $Enums.AssessmentStatus
    mcqScore?: NullableFloatFieldUpdateOperationsInput | number | null
    codingScore?: NullableFloatFieldUpdateOperationsInput | number | null
    totalScore?: NullableFloatFieldUpdateOperationsInput | number | null
    aiFeedback?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: AssessmentQuestionUncheckedUpdateManyWithoutAssessmentNestedInput
  }

  export type AssessmentQuestionUpsertWithoutSubmissionInput = {
    update: XOR<AssessmentQuestionUpdateWithoutSubmissionInput, AssessmentQuestionUncheckedUpdateWithoutSubmissionInput>
    create: XOR<AssessmentQuestionCreateWithoutSubmissionInput, AssessmentQuestionUncheckedCreateWithoutSubmissionInput>
    where?: AssessmentQuestionWhereInput
  }

  export type AssessmentQuestionUpdateToOneWithWhereWithoutSubmissionInput = {
    where?: AssessmentQuestionWhereInput
    data: XOR<AssessmentQuestionUpdateWithoutSubmissionInput, AssessmentQuestionUncheckedUpdateWithoutSubmissionInput>
  }

  export type AssessmentQuestionUpdateWithoutSubmissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assessment?: AssessmentUpdateOneRequiredWithoutQuestionsNestedInput
  }

  export type AssessmentQuestionUncheckedUpdateWithoutSubmissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    assessmentId?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRecordingCreateWithoutRoomInput = {
    id?: string
    companyId: string
    recordedByEmail?: string | null
    fileName: string
    mimeType: string
    fileSizeBytes: number
    storagePath: string
    durationSeconds?: number | null
    createdAt?: Date | string
  }

  export type VideoInterviewRecordingUncheckedCreateWithoutRoomInput = {
    id?: string
    companyId: string
    recordedByEmail?: string | null
    fileName: string
    mimeType: string
    fileSizeBytes: number
    storagePath: string
    durationSeconds?: number | null
    createdAt?: Date | string
  }

  export type VideoInterviewRecordingCreateOrConnectWithoutRoomInput = {
    where: VideoInterviewRecordingWhereUniqueInput
    create: XOR<VideoInterviewRecordingCreateWithoutRoomInput, VideoInterviewRecordingUncheckedCreateWithoutRoomInput>
  }

  export type VideoInterviewRecordingCreateManyRoomInputEnvelope = {
    data: VideoInterviewRecordingCreateManyRoomInput | VideoInterviewRecordingCreateManyRoomInput[]
    skipDuplicates?: boolean
  }

  export type VideoInterviewInviteLogCreateWithoutRoomInput = {
    id?: string
    recipientEmail: string
    recipientRole?: string
    status?: string
    errorMessage?: string | null
    sentAt?: Date | string
  }

  export type VideoInterviewInviteLogUncheckedCreateWithoutRoomInput = {
    id?: string
    recipientEmail: string
    recipientRole?: string
    status?: string
    errorMessage?: string | null
    sentAt?: Date | string
  }

  export type VideoInterviewInviteLogCreateOrConnectWithoutRoomInput = {
    where: VideoInterviewInviteLogWhereUniqueInput
    create: XOR<VideoInterviewInviteLogCreateWithoutRoomInput, VideoInterviewInviteLogUncheckedCreateWithoutRoomInput>
  }

  export type VideoInterviewInviteLogCreateManyRoomInputEnvelope = {
    data: VideoInterviewInviteLogCreateManyRoomInput | VideoInterviewInviteLogCreateManyRoomInput[]
    skipDuplicates?: boolean
  }

  export type VideoInterviewRecordingUpsertWithWhereUniqueWithoutRoomInput = {
    where: VideoInterviewRecordingWhereUniqueInput
    update: XOR<VideoInterviewRecordingUpdateWithoutRoomInput, VideoInterviewRecordingUncheckedUpdateWithoutRoomInput>
    create: XOR<VideoInterviewRecordingCreateWithoutRoomInput, VideoInterviewRecordingUncheckedCreateWithoutRoomInput>
  }

  export type VideoInterviewRecordingUpdateWithWhereUniqueWithoutRoomInput = {
    where: VideoInterviewRecordingWhereUniqueInput
    data: XOR<VideoInterviewRecordingUpdateWithoutRoomInput, VideoInterviewRecordingUncheckedUpdateWithoutRoomInput>
  }

  export type VideoInterviewRecordingUpdateManyWithWhereWithoutRoomInput = {
    where: VideoInterviewRecordingScalarWhereInput
    data: XOR<VideoInterviewRecordingUpdateManyMutationInput, VideoInterviewRecordingUncheckedUpdateManyWithoutRoomInput>
  }

  export type VideoInterviewRecordingScalarWhereInput = {
    AND?: VideoInterviewRecordingScalarWhereInput | VideoInterviewRecordingScalarWhereInput[]
    OR?: VideoInterviewRecordingScalarWhereInput[]
    NOT?: VideoInterviewRecordingScalarWhereInput | VideoInterviewRecordingScalarWhereInput[]
    id?: UuidFilter<"VideoInterviewRecording"> | string
    roomId?: UuidFilter<"VideoInterviewRecording"> | string
    companyId?: UuidFilter<"VideoInterviewRecording"> | string
    recordedByEmail?: StringNullableFilter<"VideoInterviewRecording"> | string | null
    fileName?: StringFilter<"VideoInterviewRecording"> | string
    mimeType?: StringFilter<"VideoInterviewRecording"> | string
    fileSizeBytes?: IntFilter<"VideoInterviewRecording"> | number
    storagePath?: StringFilter<"VideoInterviewRecording"> | string
    durationSeconds?: IntNullableFilter<"VideoInterviewRecording"> | number | null
    createdAt?: DateTimeFilter<"VideoInterviewRecording"> | Date | string
  }

  export type VideoInterviewInviteLogUpsertWithWhereUniqueWithoutRoomInput = {
    where: VideoInterviewInviteLogWhereUniqueInput
    update: XOR<VideoInterviewInviteLogUpdateWithoutRoomInput, VideoInterviewInviteLogUncheckedUpdateWithoutRoomInput>
    create: XOR<VideoInterviewInviteLogCreateWithoutRoomInput, VideoInterviewInviteLogUncheckedCreateWithoutRoomInput>
  }

  export type VideoInterviewInviteLogUpdateWithWhereUniqueWithoutRoomInput = {
    where: VideoInterviewInviteLogWhereUniqueInput
    data: XOR<VideoInterviewInviteLogUpdateWithoutRoomInput, VideoInterviewInviteLogUncheckedUpdateWithoutRoomInput>
  }

  export type VideoInterviewInviteLogUpdateManyWithWhereWithoutRoomInput = {
    where: VideoInterviewInviteLogScalarWhereInput
    data: XOR<VideoInterviewInviteLogUpdateManyMutationInput, VideoInterviewInviteLogUncheckedUpdateManyWithoutRoomInput>
  }

  export type VideoInterviewInviteLogScalarWhereInput = {
    AND?: VideoInterviewInviteLogScalarWhereInput | VideoInterviewInviteLogScalarWhereInput[]
    OR?: VideoInterviewInviteLogScalarWhereInput[]
    NOT?: VideoInterviewInviteLogScalarWhereInput | VideoInterviewInviteLogScalarWhereInput[]
    id?: UuidFilter<"VideoInterviewInviteLog"> | string
    roomId?: UuidFilter<"VideoInterviewInviteLog"> | string
    recipientEmail?: StringFilter<"VideoInterviewInviteLog"> | string
    recipientRole?: StringFilter<"VideoInterviewInviteLog"> | string
    status?: StringFilter<"VideoInterviewInviteLog"> | string
    errorMessage?: StringNullableFilter<"VideoInterviewInviteLog"> | string | null
    sentAt?: DateTimeFilter<"VideoInterviewInviteLog"> | Date | string
  }

  export type VideoInterviewRoomCreateWithoutRecordingsInput = {
    id?: string
    companyId: string
    roomCode: string
    title: string
    jobId?: string | null
    candidateId?: string | null
    createdByUserId: string
    createdByEmail?: string | null
    maxParticipants?: number
    allowedEmails: JsonNullValueInput | InputJsonValue
    scheduledAt?: Date | string | null
    status?: $Enums.VideoRoomStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    invites?: VideoInterviewInviteLogCreateNestedManyWithoutRoomInput
  }

  export type VideoInterviewRoomUncheckedCreateWithoutRecordingsInput = {
    id?: string
    companyId: string
    roomCode: string
    title: string
    jobId?: string | null
    candidateId?: string | null
    createdByUserId: string
    createdByEmail?: string | null
    maxParticipants?: number
    allowedEmails: JsonNullValueInput | InputJsonValue
    scheduledAt?: Date | string | null
    status?: $Enums.VideoRoomStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    invites?: VideoInterviewInviteLogUncheckedCreateNestedManyWithoutRoomInput
  }

  export type VideoInterviewRoomCreateOrConnectWithoutRecordingsInput = {
    where: VideoInterviewRoomWhereUniqueInput
    create: XOR<VideoInterviewRoomCreateWithoutRecordingsInput, VideoInterviewRoomUncheckedCreateWithoutRecordingsInput>
  }

  export type VideoInterviewRoomUpsertWithoutRecordingsInput = {
    update: XOR<VideoInterviewRoomUpdateWithoutRecordingsInput, VideoInterviewRoomUncheckedUpdateWithoutRecordingsInput>
    create: XOR<VideoInterviewRoomCreateWithoutRecordingsInput, VideoInterviewRoomUncheckedCreateWithoutRecordingsInput>
    where?: VideoInterviewRoomWhereInput
  }

  export type VideoInterviewRoomUpdateToOneWithWhereWithoutRecordingsInput = {
    where?: VideoInterviewRoomWhereInput
    data: XOR<VideoInterviewRoomUpdateWithoutRecordingsInput, VideoInterviewRoomUncheckedUpdateWithoutRecordingsInput>
  }

  export type VideoInterviewRoomUpdateWithoutRecordingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    roomCode?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    createdByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    maxParticipants?: IntFieldUpdateOperationsInput | number
    allowedEmails?: JsonNullValueInput | InputJsonValue
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumVideoRoomStatusFieldUpdateOperationsInput | $Enums.VideoRoomStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invites?: VideoInterviewInviteLogUpdateManyWithoutRoomNestedInput
  }

  export type VideoInterviewRoomUncheckedUpdateWithoutRecordingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    roomCode?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    createdByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    maxParticipants?: IntFieldUpdateOperationsInput | number
    allowedEmails?: JsonNullValueInput | InputJsonValue
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumVideoRoomStatusFieldUpdateOperationsInput | $Enums.VideoRoomStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invites?: VideoInterviewInviteLogUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type VideoInterviewRoomCreateWithoutInvitesInput = {
    id?: string
    companyId: string
    roomCode: string
    title: string
    jobId?: string | null
    candidateId?: string | null
    createdByUserId: string
    createdByEmail?: string | null
    maxParticipants?: number
    allowedEmails: JsonNullValueInput | InputJsonValue
    scheduledAt?: Date | string | null
    status?: $Enums.VideoRoomStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    recordings?: VideoInterviewRecordingCreateNestedManyWithoutRoomInput
  }

  export type VideoInterviewRoomUncheckedCreateWithoutInvitesInput = {
    id?: string
    companyId: string
    roomCode: string
    title: string
    jobId?: string | null
    candidateId?: string | null
    createdByUserId: string
    createdByEmail?: string | null
    maxParticipants?: number
    allowedEmails: JsonNullValueInput | InputJsonValue
    scheduledAt?: Date | string | null
    status?: $Enums.VideoRoomStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    recordings?: VideoInterviewRecordingUncheckedCreateNestedManyWithoutRoomInput
  }

  export type VideoInterviewRoomCreateOrConnectWithoutInvitesInput = {
    where: VideoInterviewRoomWhereUniqueInput
    create: XOR<VideoInterviewRoomCreateWithoutInvitesInput, VideoInterviewRoomUncheckedCreateWithoutInvitesInput>
  }

  export type VideoInterviewRoomUpsertWithoutInvitesInput = {
    update: XOR<VideoInterviewRoomUpdateWithoutInvitesInput, VideoInterviewRoomUncheckedUpdateWithoutInvitesInput>
    create: XOR<VideoInterviewRoomCreateWithoutInvitesInput, VideoInterviewRoomUncheckedCreateWithoutInvitesInput>
    where?: VideoInterviewRoomWhereInput
  }

  export type VideoInterviewRoomUpdateToOneWithWhereWithoutInvitesInput = {
    where?: VideoInterviewRoomWhereInput
    data: XOR<VideoInterviewRoomUpdateWithoutInvitesInput, VideoInterviewRoomUncheckedUpdateWithoutInvitesInput>
  }

  export type VideoInterviewRoomUpdateWithoutInvitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    roomCode?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    createdByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    maxParticipants?: IntFieldUpdateOperationsInput | number
    allowedEmails?: JsonNullValueInput | InputJsonValue
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumVideoRoomStatusFieldUpdateOperationsInput | $Enums.VideoRoomStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recordings?: VideoInterviewRecordingUpdateManyWithoutRoomNestedInput
  }

  export type VideoInterviewRoomUncheckedUpdateWithoutInvitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    roomCode?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobId?: NullableStringFieldUpdateOperationsInput | string | null
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    createdByUserId?: StringFieldUpdateOperationsInput | string
    createdByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    maxParticipants?: IntFieldUpdateOperationsInput | number
    allowedEmails?: JsonNullValueInput | InputJsonValue
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumVideoRoomStatusFieldUpdateOperationsInput | $Enums.VideoRoomStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recordings?: VideoInterviewRecordingUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type InterviewQuestionCreateManyInterviewInput = {
    id?: string
    orderIndex: number
    category: $Enums.QuestionCategory
    difficulty?: $Enums.DifficultyLevel
    questionText: string
    expectedKeyPoints: JsonNullValueInput | InputJsonValue
    rationale?: string | null
    followUpQuestion?: string | null
    followUpAnswer?: string | null
    createdAt?: Date | string
  }

  export type InterviewAnswerCreateManyInterviewInput = {
    id?: string
    questionId: string
    answerText: string
    recordingNotes?: string | null
    submittedByUserId: string
    submittedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InterviewEvaluationCreateManyInterviewInput = {
    id?: string
    answerId: string
    overallScore: number
    technicalCorrectness: number
    problemSolving: number
    communication: number
    relevance: number
    depthOfKnowledge: number
    explanation: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    suggestedImprovements: JsonNullValueInput | InputJsonValue
    modelUsed: string
    createdAt?: Date | string
  }

  export type InterviewQuestionUpdateWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answer?: InterviewAnswerUpdateOneWithoutQuestionNestedInput
  }

  export type InterviewQuestionUncheckedUpdateWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answer?: InterviewAnswerUncheckedUpdateOneWithoutQuestionNestedInput
  }

  export type InterviewQuestionUncheckedUpdateManyWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    category?: EnumQuestionCategoryFieldUpdateOperationsInput | $Enums.QuestionCategory
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    questionText?: StringFieldUpdateOperationsInput | string
    expectedKeyPoints?: JsonNullValueInput | InputJsonValue
    rationale?: NullableStringFieldUpdateOperationsInput | string | null
    followUpQuestion?: NullableStringFieldUpdateOperationsInput | string | null
    followUpAnswer?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewAnswerUpdateWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    question?: InterviewQuestionUpdateOneRequiredWithoutAnswerNestedInput
    evaluation?: InterviewEvaluationUpdateOneWithoutAnswerNestedInput
  }

  export type InterviewAnswerUncheckedUpdateWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    evaluation?: InterviewEvaluationUncheckedUpdateOneWithoutAnswerNestedInput
  }

  export type InterviewAnswerUncheckedUpdateManyWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    answerText?: StringFieldUpdateOperationsInput | string
    recordingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    submittedByUserId?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewEvaluationUpdateWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answer?: InterviewAnswerUpdateOneRequiredWithoutEvaluationNestedInput
  }

  export type InterviewEvaluationUncheckedUpdateWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewEvaluationUncheckedUpdateManyWithoutInterviewInput = {
    id?: StringFieldUpdateOperationsInput | string
    answerId?: StringFieldUpdateOperationsInput | string
    overallScore?: FloatFieldUpdateOperationsInput | number
    technicalCorrectness?: FloatFieldUpdateOperationsInput | number
    problemSolving?: FloatFieldUpdateOperationsInput | number
    communication?: FloatFieldUpdateOperationsInput | number
    relevance?: FloatFieldUpdateOperationsInput | number
    depthOfKnowledge?: FloatFieldUpdateOperationsInput | number
    explanation?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    suggestedImprovements?: JsonNullValueInput | InputJsonValue
    modelUsed?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentQuestionCreateManyAssessmentInput = {
    id?: string
    orderIndex: number
    questionType: $Enums.AssessmentQuestionType
    difficulty?: $Enums.DifficultyLevel
    topic?: string | null
    points?: number
    questionText: string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: number | null
    explanation?: string | null
    constraints?: string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AssessmentSubmissionCreateManyAssessmentInput = {
    id?: string
    questionId: string
    selectedOptionIndex?: number | null
    isCorrect?: boolean | null
    language?: string | null
    sourceCode?: string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: number | null
    totalTestCases?: number | null
    scoreEarned?: number | null
    aiCodeReview?: string | null
    submittedAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssessmentQuestionUpdateWithoutAssessmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submission?: AssessmentSubmissionUpdateOneWithoutQuestionNestedInput
  }

  export type AssessmentQuestionUncheckedUpdateWithoutAssessmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submission?: AssessmentSubmissionUncheckedUpdateOneWithoutQuestionNestedInput
  }

  export type AssessmentQuestionUncheckedUpdateManyWithoutAssessmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderIndex?: IntFieldUpdateOperationsInput | number
    questionType?: EnumAssessmentQuestionTypeFieldUpdateOperationsInput | $Enums.AssessmentQuestionType
    difficulty?: EnumDifficultyLevelFieldUpdateOperationsInput | $Enums.DifficultyLevel
    topic?: NullableStringFieldUpdateOperationsInput | string | null
    points?: IntFieldUpdateOperationsInput | number
    questionText?: StringFieldUpdateOperationsInput | string
    options?: NullableJsonNullValueInput | InputJsonValue
    correctOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    explanation?: NullableStringFieldUpdateOperationsInput | string | null
    constraints?: NullableStringFieldUpdateOperationsInput | string | null
    starterCode?: NullableJsonNullValueInput | InputJsonValue
    testCases?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentSubmissionUpdateWithoutAssessmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    question?: AssessmentQuestionUpdateOneRequiredWithoutSubmissionNestedInput
  }

  export type AssessmentSubmissionUncheckedUpdateWithoutAssessmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssessmentSubmissionUncheckedUpdateManyWithoutAssessmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    questionId?: StringFieldUpdateOperationsInput | string
    selectedOptionIndex?: NullableIntFieldUpdateOperationsInput | number | null
    isCorrect?: NullableBoolFieldUpdateOperationsInput | boolean | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    sourceCode?: NullableStringFieldUpdateOperationsInput | string | null
    compilerOutput?: NullableJsonNullValueInput | InputJsonValue
    passedTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    totalTestCases?: NullableIntFieldUpdateOperationsInput | number | null
    scoreEarned?: NullableFloatFieldUpdateOperationsInput | number | null
    aiCodeReview?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRecordingCreateManyRoomInput = {
    id?: string
    companyId: string
    recordedByEmail?: string | null
    fileName: string
    mimeType: string
    fileSizeBytes: number
    storagePath: string
    durationSeconds?: number | null
    createdAt?: Date | string
  }

  export type VideoInterviewInviteLogCreateManyRoomInput = {
    id?: string
    recipientEmail: string
    recipientRole?: string
    status?: string
    errorMessage?: string | null
    sentAt?: Date | string
  }

  export type VideoInterviewRecordingUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    recordedByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storagePath?: StringFieldUpdateOperationsInput | string
    durationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRecordingUncheckedUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    recordedByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storagePath?: StringFieldUpdateOperationsInput | string
    durationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewRecordingUncheckedUpdateManyWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    companyId?: StringFieldUpdateOperationsInput | string
    recordedByEmail?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    fileSizeBytes?: IntFieldUpdateOperationsInput | number
    storagePath?: StringFieldUpdateOperationsInput | string
    durationSeconds?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewInviteLogUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientRole?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewInviteLogUncheckedUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientRole?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VideoInterviewInviteLogUncheckedUpdateManyWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientRole?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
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