import { buildSchema } from 'graphql';
import '@graphql-codegen/testing';
import { plugin } from '../src/index.js';

const OUTPUT_FILE = 'com/kotlin/generated/resolvers.kt';

describe('Kotlin', () => {
  // language=GraphQL
  const schema = buildSchema(`
    type Query {
      me: User!
      user(id: ID!): User!
      searchUser(searchFields: SearchUser!): [User!]!
      updateUser(input: UpdateUserMetadataInput!): [User!]!
    }

    input InputWithArray {
      f: [String]
      g: [SearchUser]
    }

    input SearchUser {
      username: String
      email: String
      name: String
      role: UserRole = USER
      sort: ResultSort
      metadata: MetadataSearch
    }

    input MetadataSearch {
      something: Int
    }
    
    input UpdateUserInput {
      id: ID!
      username: String
      metadata: UpdateUserMetadataInput
    }
    
    input UpdateUserMetadataInput {
      something: Int
    }
    
    enum ResultSort {
      ASC
      DESC
    }

    interface Node {
      id: ID!
    }

    type User implements Node {
      id: ID!
      username: String!
      email: String!
      name: String
      friends(skip: Int, limit: Int): [User!]!
      hobbies(skip: Int = 0, limit: Int! = 10): [String!]!
    }

    type Chat implements Node {
      id: ID!
      users: [User!]!
      title: String
    }

    enum UserRole {
      ADMIN
      USER
      EDITOR
    }

    union SearchResult = Chat | User
  `);

  // TODO need a parser
  // it('Should produce valid Kotlin code', async () => {
  //   const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE }) as string;
  //
  //   validateJava(result);
  // });

  describe('Config', () => {
    it('Should use the correct package name by default', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      expect(result).toContain(`package com.kotlin.generated\n`);
    });

    it('Should use the package name provided from the config', async () => {
      const result = await plugin(
        schema,
        [],
        { package: 'com.my.package' },
        { outputFile: OUTPUT_FILE },
      );

      expect(result).toContain(`package com.my.package\n`);
    });
  });

  describe('Enums', () => {
    it('Should generate basic enums correctly', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`    enum class UserRole(val label: String) {
        Admin("ADMIN"),
        User("USER"),
        Editor("EDITOR");
        
        companion object {
          @JvmStatic
          fun valueOfLabel(label: String): UserRole? {
            return values().find { it.label == label }
          }
        }
      }`);
    });

    it('Should allow to override enum values with custom values', async () => {
      const result = await plugin(
        schema,
        [],
        {
          enumValues: {
            UserRole: {
              ADMIN: 'AdminRoleValue',
            },
          },
        },
        { outputFile: OUTPUT_FILE },
      );

      expect(result).toContain(`Admin("AdminRoleValue"),`);
      expect(result).toContain(`User("USER"),`);
    });

    it('Should omit JvmStatic annotation if the option is set', async () => {
      const result = await plugin(schema, [], { omitJvmStatic: true }, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`    enum class UserRole(val label: String) {
        Admin("ADMIN"),
        User("USER"),
        Editor("EDITOR");
        
        companion object {
          
          fun valueOfLabel(label: String): UserRole? {
            return values().find { it.label == label }
          }
        }
      }`);
    });

    it('Should omit typesPrefix/typesSuffix in enum names if the option is set', async () => {
      const result = await plugin(
        schema,
        [],
        { typesPrefix: 'Graphql', typesSuffix: 'Type' },
        { outputFile: OUTPUT_FILE },
      );

      // language=kotlin
      expect(result).toBeSimilarStringTo(`    enum class GraphqlUserRoleType(val label: String) {
          Admin("ADMIN"),
          User("USER"),
          Editor("EDITOR");
        
        companion object {
          @JvmStatic
          fun valueOfLabel(label: String): GraphqlUserRoleType? {
            return values().find { it.label == label }
          }
        }
    }`);

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class GraphqlSearchUserTypeInput(
    val username: String? = null,
    val email: String? = null,
    val name: String? = null,
    val role: GraphqlUserRoleType? = GraphqlUserRoleType.User,
    val sort: GraphqlResultSortType? = null,
    val metadata: GraphqlMetadataSearchTypeInput? = null
  ) {
    @Suppress("UNCHECKED_CAST")
    constructor(args: Map<String, Any>) : this(
        args["username"] as String?,
        args["email"] as String?,
        args["name"] as String?,
        args["role"] as GraphqlUserRoleType? ?: GraphqlUserRoleType.User,
        args["sort"] as GraphqlResultSortType?,
        args["metadata"]?.let { GraphqlMetadataSearchTypeInput(it as Map<String, Any>) }
    )
  }`);
    });
    it('Should generate enums serialization correctly if option is set', async () => {
      const result = await plugin(schema, [], { serializable: true }, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result)
        .toBeSimilarStringTo(`    @kotlinx.serialization.Serializable enum class UserRole(val label: String) {
        @kotlinx.serialization.SerialName("ADMIN") Admin("ADMIN"),
        @kotlinx.serialization.SerialName("USER") User("USER"),
        @kotlinx.serialization.SerialName("EDITOR") Editor("EDITOR");
        
        companion object {
          @JvmStatic
          fun valueOfLabel(label: String): UserRole? {
            return values().find { it.label == label }
          }
        }
      }`);
    });
  });

  describe('Input Types / Arguments', () => {
    it('Should generate arguments correctly when using Array', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class InputWithArrayInput(
        val f: Iterable<String>? = null,
        val g: Iterable<SearchUserInput>? = null
      ) {
        @Suppress("UNCHECKED_CAST")
        constructor(args: Map<String, Any>) : this(
          args["f"] as Iterable<String>?,
          args["g"]?.let { g -> (g as List<Map<String, Any>>).map { SearchUserInput(it) } }
        )
      }`);
    });

    it('Should generate input class per each type with field arguments', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class UserFriendsArgs(
        val skip: Int? = null,
        val limit: Int? = null
      ) {
        constructor(args: Map<String, Any>) : this(
          args["skip"] as Int?,
          args["limit"] as Int?
        )
      }`);
    });
    it('with serializable enabled input classes should be annotated', async () => {
      const result = await plugin(schema, [], { serializable: true }, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result)
        .toBeSimilarStringTo(`@kotlinx.serialization.Serializable data class UserFriendsArgs(
        val skip: Int? = null,
        val limit: Int? = null
      ) {
        constructor(args: Map<String, Any>) : this(
          args["skip"] as Int?,
          args["limit"] as Int?
        )
      }`);
    });

    it('Should generate argument defaults', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class UserHobbiesArgs(
        val skip: Int? = 0,
        val limit: Int = 10
      ) {
        constructor(args: Map<String, Any>) : this(
          args["skip"] as Int? ?: 0,
          args["limit"] as Int? ?: 10
        )
      }`);
    });

    it('Should generate input class per each query with arguments', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class QueryUserArgs(
        val id: Any
      ) {
        constructor(args: Map<String, Any>) : this(
          args["id"] as Any
        )
      }`);

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class QuerySearchUserArgs(
        val searchFields: SearchUserInput
      ) {
        @Suppress("UNCHECKED_CAST")
        constructor(args: Map<String, Any>) : this(
            SearchUserInput(args["searchFields"] as Map<String, Any>)
        )
      }`);
    });

    it('Should generate input class per each input, also with nested input types', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class MetadataSearchInput(
          val something: Int? = null
        ) {
          constructor(args: Map<String, Any>) : this(
              args["something"] as Int?
          )
        }`);

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class SearchUserInput(
          val username: String? = null,
          val email: String? = null,
          val name: String? = null,
          val role: UserRole? = UserRole.User,
          val sort: ResultSort? = null,
          val metadata: MetadataSearchInput? = null
        ) {
          @Suppress("UNCHECKED_CAST")
          constructor(args: Map<String, Any>) : this(
              args["username"] as String?,
              args["email"] as String?,
              args["name"] as String?,
              args["role"] as UserRole? ?: UserRole.User,
              args["sort"] as ResultSort?,
              args["metadata"]?.let { MetadataSearchInput(it as Map<String, Any>) }
          )
        }`);
    });

    it('Should generate nested inputs with out duplicated `Input` suffix', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class UpdateUserMetadataInput(
          val something: Int? = null
        )`);

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class UpdateUserInput(
          val id: Any,
          val username: String? = null,
          val metadata: UpdateUserMetadataInput? = null
        )`);
    });
  });

  describe('Types', () => {
    it('Should NOT generate type class per each type if withTypes is not specified', async () => {
      const result = await plugin(schema, [], {}, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).not.toBeSimilarStringTo(`data class User(
        val skip: Int? = null,
        val limit: Int? = null
      )`);

      // language=kotlin
      expect(result).not.toBeSimilarStringTo(`data class Chat(
        val skip: Int? = null,
        val limit: Int? = null
      )`);
    });

    it('Should generate type class per each type if withTypes is true', async () => {
      const result = await plugin(schema, [], { withTypes: true }, { outputFile: OUTPUT_FILE });

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class User(
        val id: Any,
        val username: String,
        val email: String,
        val name: String?,
        val friends: Iterable<User>,
        val hobbies: Iterable<String>
      )`);

      // language=kotlin
      expect(result).toBeSimilarStringTo(`data class Chat(
        val id: Any,
        val users: Iterable<User>,
        val title: String?
      )`);
    });

    it('Should generate types with serializable annotation if serializable is true', async () => {
      const result = await plugin(
        schema,
        [],
        { withTypes: true, serializable: true },
        { outputFile: OUTPUT_FILE },
      );
      // language=kotlin
      expect(result).toBeSimilarStringTo(`@kotlinx.serialization.Serializable data class User(
          val id: Any,
          val username: String,
          val email: String,
          val name: String?,
          val friends: Iterable<User>,
          val hobbies: Iterable<String>
      )`);

      // language=kotlin
      expect(result).toBeSimilarStringTo(`@kotlinx.serialization.Serializable data class Chat(
        val id: Any,
        val users: Iterable<User>,
        val title: String?
      )`);
    });
  });

  describe('Defaults and keywords', () => {
    // language=GraphQL
    const defaultsSchema = buildSchema(`
      type Query {
        items(status: Status = ACTIVE, label: String = "cost $total"): Int
      }

      input Filter {
        class: String
        when: String
        in: [Filter]
      }

      enum Status {
        ACTIVE
      }
    `);

    it('Should use the converted enum entry in default values', async () => {
      const result = (await plugin(defaultsSchema, [], {}, { outputFile: OUTPUT_FILE })) as string;

      expect(result).toContain('val status: Status? = Status.Active');
      expect(result).toContain('args["status"] as Status? ?: Status.Active');
    });

    it('Should escape string default values', async () => {
      const result = (await plugin(defaultsSchema, [], {}, { outputFile: OUTPUT_FILE })) as string;

      expect(result).toContain('val label: String? = "cost \\$total"');
    });

    it('Should escape Kotlin keywords used as field names', async () => {
      const result = (await plugin(defaultsSchema, [], {}, { outputFile: OUTPUT_FILE })) as string;

      expect(result).toContain('val `class`: String? = null');
      expect(result).toContain('val `when`: String? = null');
      expect(result).toContain('val `in`: Iterable<FilterInput>? = null');
      expect(result).toContain(
        'args["in"]?.let { `in` -> (`in` as List<Map<String, Any>>).map { FilterInput(it) } }',
      );
    });
  });
});
