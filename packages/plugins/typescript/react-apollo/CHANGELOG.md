# @graphql-codegen/typescript-react-apollo

## 6.0.2

### Patch Changes

- [#1752](https://github.com/dotansimha/graphql-code-generator-community/pull/1752)
  [`77b2900`](https://github.com/dotansimha/graphql-code-generator-community/commit/77b29008b375248f9d9523d348d651df0802e658)
  Thanks [@eddeee888](https://github.com/eddeee888)! - The README now carries a deprecation note
  pointing to `client-preset` and Apollo Client's own hooks.

## 6.0.1

### Patch Changes

- [#1717](https://github.com/dotansimha/graphql-code-generator-community/pull/1717)
  [`828f1de`](https://github.com/dotansimha/graphql-code-generator-community/commit/828f1dea3fabc1a5e660f87c8781854ceb5b8563)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Support GraphQL v17, where AST nodes leave
  `variableDefinitions`, `directives` and `arguments` undefined instead of an empty array.

## 6.0.0

### Major Changes

- [#1706](https://github.com/dotansimha/graphql-code-generator-community/pull/1706)
  [`54de5c2`](https://github.com/dotansimha/graphql-code-generator-community/commit/54de5c2360ccfd7572442e2065fa206df6e73fd2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Update `@graphql-codegen/plugin-helpers` and
  `@graphql-codegen/visitor-plugin-common` to v8. `validate` now reads `outputFile` from the `info`
  object passed as its fourth argument, so it requires `@graphql-codegen/cli` v8.

  The `graphql` peer dependency range is now `^16.0.0 || ^17.0.0`, and `engines.node` is now
  `>=22.18.0`.

### Patch Changes

- [#1706](https://github.com/dotansimha/graphql-code-generator-community/pull/1706)
  [`54de5c2`](https://github.com/dotansimha/graphql-code-generator-community/commit/54de5c2360ccfd7572442e2065fa206df6e73fd2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/plugin-helpers@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-codegen/plugin-helpers/v/8.0.0)
    (from `^6.3.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-codegen/visitor-plugin-common@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-codegen/visitor-plugin-common/v/8.0.0)
    (from `^7.2.2`, in `dependencies`)
  - Updated dependency
    [`graphql@^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.0.0) (from
    `^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0 || ^0.12.0 || ^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0`,
    in `peerDependencies`)

## 5.0.0

### Major Changes

- [#1530](https://github.com/dotansimha/graphql-code-generator-community/pull/1530)
  [`73ecb79`](https://github.com/dotansimha/graphql-code-generator-community/commit/73ecb79a33655624caef4351d6b06e2339872832)
  Thanks [@wassim-k](https://github.com/wassim-k)! - Update GraphQL Codegen common packages to
  latest (`@graphql-codegen/visitor-plugin-common` v7).

  This changes the shape of generated documents: a fragment's `*Doc` no longer interpolates the
  fragments it spreads, and each operation document instead interpolates every fragment it
  transitively spreads. Generated output is equivalent, but any code or snapshot asserting on the
  previous interpolation layout needs updating.

## 4.4.2

### Patch Changes

- [#1444](https://github.com/dotansimha/graphql-code-generator-community/pull/1444)
  [`6af41aa`](https://github.com/dotansimha/graphql-code-generator-community/commit/6af41aa62f5664d32603157733f5a5af280a0c8d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/plugin-helpers@^6.3.0` ↗︎](https://www.npmjs.com/package/@graphql-codegen/plugin-helpers/v/6.3.0)
    (from `^6.1.1`, in `dependencies`)
  - Updated dependency
    [`@graphql-codegen/visitor-plugin-common@^6.3.0` ↗︎](https://www.npmjs.com/package/@graphql-codegen/visitor-plugin-common/v/6.3.0)
    (from `^6.2.4`, in `dependencies`)

- [#1444](https://github.com/dotansimha/graphql-code-generator-community/pull/1444)
  [`6af41aa`](https://github.com/dotansimha/graphql-code-generator-community/commit/6af41aa62f5664d32603157733f5a5af280a0c8d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Bump official codegen package deps

## 4.4.1

### Patch Changes

- [#1387](https://github.com/dotansimha/graphql-code-generator-community/pull/1387)
  [`0717cb7`](https://github.com/dotansimha/graphql-code-generator-community/commit/0717cb7f25f8ea33f54756119d01f072a3fb716c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/plugin-helpers@^6.1.1` ↗︎](https://www.npmjs.com/package/@graphql-codegen/plugin-helpers/v/6.1.1)
    (from `^3.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-codegen/visitor-plugin-common@^6.2.4` ↗︎](https://www.npmjs.com/package/@graphql-codegen/visitor-plugin-common/v/6.2.4)
    (from `2.13.8`, in `dependencies`)

- [#1387](https://github.com/dotansimha/graphql-code-generator-community/pull/1387)
  [`0717cb7`](https://github.com/dotansimha/graphql-code-generator-community/commit/0717cb7f25f8ea33f54756119d01f072a3fb716c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Update GraphQL Codegen common packages to
  latest.

  Note1: This is only a patch because this intends to solve security issues. Note2: This package
  will be deprecated soon.

## 4.4.0

### Minor Changes

- [#1282](https://github.com/dotansimha/graphql-code-generator-community/pull/1282)
  [`0007cc0`](https://github.com/dotansimha/graphql-code-generator-community/commit/0007cc0833acbae8b9be16e13f1e38b5f33d2c87)
  Thanks [@gibson042](https://github.com/gibson042)! - Represent operation descriptions as JSDoc
  comments

## 4.3.4

### Patch Changes

- [#878](https://github.com/dotansimha/graphql-code-generator-community/pull/878)
  [`78ff366`](https://github.com/dotansimha/graphql-code-generator-community/commit/78ff366cfda124b8e519d44d619bfceb5f44c31b)
  Thanks [@nekocode](https://github.com/nekocode)! - fix return type of useSuspenseQuery

## 4.3.3

### Patch Changes

- [#355](https://github.com/dotansimha/graphql-code-generator-community/pull/355)
  [`ca72b89`](https://github.com/dotansimha/graphql-code-generator-community/commit/ca72b89a601979799d0c10087535ff2acc4378f0)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/visitor-plugin-common@2.13.8` ↗︎](https://www.npmjs.com/package/@graphql-codegen/visitor-plugin-common/v/2.13.8)
    (from `2.13.1`, in `dependencies`)

- [#612](https://github.com/dotansimha/graphql-code-generator-community/pull/612)
  [`5af565e`](https://github.com/dotansimha/graphql-code-generator-community/commit/5af565e6dada98e2341968ea37f343c5c348414a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`tslib@^2.8.1` ↗︎](https://www.npmjs.com/package/tslib/v/2.8.1) (from
    `~2.8.0`, in `dependencies`)

- [#828](https://github.com/dotansimha/graphql-code-generator-community/pull/828)
  [`0c551ba`](https://github.com/dotansimha/graphql-code-generator-community/commit/0c551baf81b9d146a644a88e78bfc714894a9ab2)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`tslib@~2.8.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.8.0) (from
    `~2.6.0`, in `dependencies`)

## 4.3.2

### Patch Changes

- [#835](https://github.com/dotansimha/graphql-code-generator-community/pull/835)
  [`ea83cf4`](https://github.com/dotansimha/graphql-code-generator-community/commit/ea83cf4b3207d4afe642e68148d7ed145446e3ab)
  Thanks [@jefrydco](https://github.com/jefrydco)! - feat: support skip token for useSuspenseQuery

## 4.3.1

### Patch Changes

- [#805](https://github.com/dotansimha/graphql-code-generator-community/pull/805)
  [`7df8028`](https://github.com/dotansimha/graphql-code-generator-community/commit/7df8028191c4b956ef3801816ad56a127221e658)
  Thanks [@scottopherson](https://github.com/scottopherson)! - Move `graphql-tag` to
  `devDependencies` from `peerDependencies`.

## 4.3.0

### Minor Changes

- [#620](https://github.com/dotansimha/graphql-code-generator-community/pull/620)
  [`3e2c8de`](https://github.com/dotansimha/graphql-code-generator-community/commit/3e2c8de259d2fcb5330c4427a2404375aeb7cec1)
  Thanks [@tomaskukk](https://github.com/tomaskukk)! - Improved type-safety: when a query contains
  required variables, passing the variables object to the useQuery hook is enforced

## 4.2.0

### Minor Changes

- [#483](https://github.com/dotansimha/graphql-code-generator-community/pull/483)
  [`ba7e551`](https://github.com/dotansimha/graphql-code-generator-community/commit/ba7e551bd1b9827ceefa05b4b11a900200f3668d)
  Thanks [@rickdunkin](https://github.com/rickdunkin)! - Apollo Client `useFragment` hook

### Patch Changes

- [#464](https://github.com/dotansimha/graphql-code-generator-community/pull/464)
  [`fa53f8f`](https://github.com/dotansimha/graphql-code-generator-community/commit/fa53f8f63dea02912fdf4153f32c7f2ae28dae83)
  Thanks [@namoscato](https://github.com/namoscato)! - fix: loosen defaultBaseOptions type

## 4.1.0

### Minor Changes

- [#392](https://github.com/dotansimha/graphql-code-generator-community/pull/392)
  [`d86d2052a`](https://github.com/dotansimha/graphql-code-generator-community/commit/d86d2052a00ac5ca63a3a1140cb1419236c85236)
  Thanks [@Hal-ang](https://github.com/Hal-ang)! - feat: support useSuspenseQuery

## 4.0.0

### Major Changes

- [#411](https://github.com/dotansimha/graphql-code-generator-community/pull/411)
  [`218778010`](https://github.com/dotansimha/graphql-code-generator-community/commit/2187780109269543d9024a9ee929dca215c5f406)
  Thanks [@saihaj](https://github.com/saihaj)! - Drop support for Node.js 12 and 14. Require Node.js
  `>= 16`

### Patch Changes

- [#422](https://github.com/dotansimha/graphql-code-generator-community/pull/422)
  [`ef0adf8c2`](https://github.com/dotansimha/graphql-code-generator-community/commit/ef0adf8c2124e4b40d23c52966486a887f122b9b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`tslib@~2.6.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.0) (from
    `~2.4.0`, in `dependencies`)

## 3.3.7

### Patch Changes

- [#21](https://github.com/dotansimha/graphql-code-generator-community/pull/21)
  [`8a0359623`](https://github.com/dotansimha/graphql-code-generator-community/commit/8a0359623f03aecfad4a4e59d8677805f72d2ab6)
  Thanks [@charlypoly](https://github.com/charlypoly)! - doc API examples fix

## 3.3.6

### Patch Changes

- Updated dependencies
  [[`63dc8f205`](https://github.com/dotansimha/graphql-code-generator/commit/63dc8f2054e27b944f7d8dc59db8afa85760a127)]:
  - @graphql-codegen/visitor-plugin-common@2.13.1
  - @graphql-codegen/plugin-helpers@2.7.2

## 3.3.5

### Patch Changes

- Updated dependencies
  [[`a46b8d99c`](https://github.com/dotansimha/graphql-code-generator/commit/a46b8d99c797283d773ec14163c62be9c84d4c2b)]:
  - @graphql-codegen/visitor-plugin-common@2.13.0

## 3.3.4

### Patch Changes

- Updated dependencies
  [[`1bd7f771c`](https://github.com/dotansimha/graphql-code-generator/commit/1bd7f771ccb949a5a37395c7c57cb41c19340714)]:
  - @graphql-codegen/visitor-plugin-common@2.12.2

## 3.3.3

### Patch Changes

- [#8189](https://github.com/dotansimha/graphql-code-generator/pull/8189)
  [`b408f8238`](https://github.com/dotansimha/graphql-code-generator/commit/b408f8238c00bbb4cd448501093856c06cfde50f)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

- Updated dependencies
  [[`b408f8238`](https://github.com/dotansimha/graphql-code-generator/commit/b408f8238c00bbb4cd448501093856c06cfde50f),
  [`47d0a57e2`](https://github.com/dotansimha/graphql-code-generator/commit/47d0a57e27dd0d2334670bfc6c81c45e00ff4e74)]:
  - @graphql-codegen/visitor-plugin-common@2.12.1
  - @graphql-codegen/plugin-helpers@2.6.2

## 3.3.2

### Patch Changes

- Updated dependencies [2cbcbb371]
  - @graphql-codegen/visitor-plugin-common@2.12.0
  - @graphql-codegen/plugin-helpers@2.6.0

## 3.3.1

### Patch Changes

- Updated dependencies [525ad580b]
  - @graphql-codegen/visitor-plugin-common@2.11.1

## 3.3.0

### Minor Changes

- d84afec09: Support TypeScript ESM modules (`"module": "node16"` and
  `"moduleResolution": "node16"`).

  [More information on the TypeScript Release Notes.](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#ecmascript-module-support-in-node-js)

### Patch Changes

- Updated dependencies [68bb30e19]
- Updated dependencies [d84afec09]
- Updated dependencies [a4fe5006b]
- Updated dependencies [8e44df58b]
  - @graphql-codegen/visitor-plugin-common@2.11.0
  - @graphql-codegen/plugin-helpers@2.5.0

## 3.2.17

### Patch Changes

- Updated dependencies [aa1e6eafd]
- Updated dependencies [a42fcbfe4]
- Updated dependencies [8b10f22be]
  - @graphql-codegen/visitor-plugin-common@2.10.0

## 3.2.16

### Patch Changes

- Updated dependencies [d16bebacb]
  - @graphql-codegen/visitor-plugin-common@2.9.1

## 3.2.15

### Patch Changes

- Updated dependencies [c3d7b7226]
  - @graphql-codegen/visitor-plugin-common@2.9.0

## 3.2.14

### Patch Changes

- Updated dependencies [f1fb77bd4]
  - @graphql-codegen/visitor-plugin-common@2.8.0

## 3.2.13

### Patch Changes

- Updated dependencies [9a5f31cb6]
  - @graphql-codegen/visitor-plugin-common@2.7.6

## 3.2.12

### Patch Changes

- Updated dependencies [2966686e9]
  - @graphql-codegen/visitor-plugin-common@2.7.5

## 3.2.11

### Patch Changes

- Updated dependencies [337fd4f77]
  - @graphql-codegen/visitor-plugin-common@2.7.4

## 3.2.10

### Patch Changes

- Updated dependencies [54718c039]
  - @graphql-codegen/visitor-plugin-common@2.7.3

## 3.2.9

### Patch Changes

- Updated dependencies [11d05e361]
  - @graphql-codegen/visitor-plugin-common@2.7.2

## 3.2.8

### Patch Changes

- Updated dependencies [fd55e2039]
  - @graphql-codegen/visitor-plugin-common@2.7.1

## 3.2.7

### Patch Changes

- Updated dependencies [1479233df]
  - @graphql-codegen/visitor-plugin-common@2.7.0

## 3.2.6

### Patch Changes

- dfd798daa: chore(react-apollo): add hook suffix to lazy query

## 3.2.5

### Patch Changes

- Updated dependencies [c8ef37ae0]
- Updated dependencies [754a33715]
- Updated dependencies [bef4376d5]
- Updated dependencies [be7cb3a82]
  - @graphql-codegen/visitor-plugin-common@2.6.0
  - @graphql-codegen/plugin-helpers@2.4.0

## 3.2.4

### Patch Changes

- c9386e87a: Generate "defaultOptions" as const object

## 3.2.3

### Patch Changes

- 6002feb3d: Fix exports in package.json files for react-native projects
- Updated dependencies [6002feb3d]
  - @graphql-codegen/visitor-plugin-common@2.5.2
  - @graphql-codegen/plugin-helpers@2.3.2

## 3.2.2

### Patch Changes

- Updated dependencies [a9f1f1594]
- Updated dependencies [9ea6621ec]
  - @graphql-codegen/visitor-plugin-common@2.5.1

## 3.2.1

### Patch Changes

- e2841eb94: require non-null non-default variables in react-apollo refetchFn

## 3.2.0

### Minor Changes

- 97ddb487a: feat: GraphQL v16 compatibility

### Patch Changes

- Updated dependencies [97ddb487a]
  - @graphql-codegen/visitor-plugin-common@2.5.0
  - @graphql-codegen/plugin-helpers@2.3.0

## 3.1.6

### Patch Changes

- Updated dependencies [ad02cb9b8]
  - @graphql-codegen/visitor-plugin-common@2.4.0

## 3.1.5

### Patch Changes

- Updated dependencies [b9e85adae]
- Updated dependencies [7c60e5acc]
- Updated dependencies [3c2c847be]
  - @graphql-codegen/visitor-plugin-common@2.3.0
  - @graphql-codegen/plugin-helpers@2.2.0

## 3.1.4

### Patch Changes

- Updated dependencies [0b090e31a]
  - @graphql-codegen/visitor-plugin-common@2.2.1

## 3.1.3

### Patch Changes

- Updated dependencies [d6c2d4c09]
- Updated dependencies [feeae1c66]
- Updated dependencies [5086791ac]
  - @graphql-codegen/visitor-plugin-common@2.2.0

## 3.1.2

### Patch Changes

- Updated dependencies [6470e6cc9]
- Updated dependencies [263570e50]
- Updated dependencies [35199dedf]
  - @graphql-codegen/visitor-plugin-common@2.1.2
  - @graphql-codegen/plugin-helpers@2.1.1

## 3.1.1

### Patch Changes

- Updated dependencies [aabeff181]
  - @graphql-codegen/visitor-plugin-common@2.1.1

## 3.1.0

### Minor Changes

- 440172cfe: support ESM

### Patch Changes

- Updated dependencies [290170262]
- Updated dependencies [24185985a]
- Updated dependencies [39773f59b]
- Updated dependencies [440172cfe]
  - @graphql-codegen/visitor-plugin-common@2.1.0
  - @graphql-codegen/plugin-helpers@2.1.0

## 3.0.0

### Major Changes

- b0cb13df4: Update to latest `graphql-tools` and `graphql-config` version.

  ‼️ ‼️ ‼️ Please note ‼️ ‼️ ‼️:

  This is a breaking change since Node 10 is no longer supported in `graphql-tools`, and also no
  longer supported for Codegen packages.

### Patch Changes

- Updated dependencies [d80efdec4]
- Updated dependencies [d80efdec4]
- Updated dependencies [b0cb13df4]
  - @graphql-codegen/visitor-plugin-common@2.0.0
  - @graphql-codegen/plugin-helpers@2.0.0

## 2.3.1

### Patch Changes

- Updated dependencies [df19a4ed]
- Updated dependencies [470336a1]
- Updated dependencies [9005cc17]
  - @graphql-codegen/visitor-plugin-common@1.22.0
  - @graphql-codegen/plugin-helpers@1.18.8

## 2.3.0

### Minor Changes

- 0538923f: feat(react-apollo): add hooksSuffix option

## 2.2.8

### Patch Changes

- Updated dependencies [6762aff5]
  - @graphql-codegen/visitor-plugin-common@1.21.3

## 2.2.7

### Patch Changes

- Updated dependencies [6aaecf1c]
  - @graphql-codegen/visitor-plugin-common@1.21.2

## 2.2.6

### Patch Changes

- 0c989a9a: Fix missing use of type import when using custom apollo hooks import
- 34c37992: No longer use TypesSuffix on function names.
- Updated dependencies [cf1e5abc]
  - @graphql-codegen/visitor-plugin-common@1.21.1

## 2.2.5

### Patch Changes

- Updated dependencies [dfd25caf]
- Updated dependencies [8da7dff6]
  - @graphql-codegen/visitor-plugin-common@1.21.0
  - @graphql-codegen/plugin-helpers@1.18.7

## 2.2.4

### Patch Changes

- d9212aa0: fix(visitor-plugin-common): guard for a runtime type error
- Updated dependencies [d9212aa0]
- Updated dependencies [f0b5ea53]
- Updated dependencies [097bea2f]
  - @graphql-codegen/visitor-plugin-common@1.20.0
  - @graphql-codegen/plugin-helpers@1.18.5

## 2.2.3

### Patch Changes

- 23862e7e: fix(naming-convention): revert and pin change-case-all dependency for workaround #3256
- Updated dependencies [23862e7e]
  - @graphql-codegen/visitor-plugin-common@1.19.1
  - @graphql-codegen/plugin-helpers@1.18.4

## 2.2.2

### Patch Changes

- 29b75b1e: enhance(namingConvention): use change-case-all instead of individual packages for naming
  convention
- Updated dependencies [e947f8e3]
- Updated dependencies [29b75b1e]
- Updated dependencies [d4942d04]
- Updated dependencies [1f6f3db6]
- Updated dependencies [29b75b1e]
  - @graphql-codegen/visitor-plugin-common@1.19.0
  - @graphql-codegen/plugin-helpers@1.18.3

## 2.2.1

### Patch Changes

- 1183d173: Bump all packages to resolve issues with shared dependencies
- Updated dependencies [1183d173]
  - @graphql-codegen/visitor-plugin-common@1.17.20
  - @graphql-codegen/plugin-helpers@1.18.2

## 2.2.0

### Minor Changes

- bd3bd296: Improve DocumentNode optimizations, to reduce bundle size when consumed as pre-compiled

### Patch Changes

- Updated dependencies [99819bf1]
- Updated dependencies [c3b59e81]
  - @graphql-codegen/visitor-plugin-common@1.17.19

## 2.1.1

### Patch Changes

- b31ce77e: prevent baseOptions from being required when Mutation is used

## 2.1.0

### Minor Changes

- 9f2a4e2f: Improved type-safety: in generated React Hooks, `baseOptions` will be non-optional in
  case there when there is a required variables with no default value

### Patch Changes

- Updated dependencies [612e5e52]
- Updated dependencies [9f2a4e2f]
- Updated dependencies [0f35e775]
- Updated dependencies [eaf45d1f]
  - @graphql-codegen/visitor-plugin-common@1.17.17
  - @graphql-codegen/plugin-helpers@1.18.1

## 2.0.7

### Patch Changes

- f603b8f8: Support unnamed queries in operation visitors
- Updated dependencies [d2cde3d5]
- Updated dependencies [89a6aa80]
- Updated dependencies [f603b8f8]
- Updated dependencies [da8bdd17]
  - @graphql-codegen/visitor-plugin-common@1.17.15
  - @graphql-codegen/plugin-helpers@1.17.9

## 2.0.6

### Patch Changes

- 1d7c6432: Bump all packages to allow "^" in deps and fix compatibility issues
- 1d7c6432: Bump versions of @graphql-tools/ packages to fix issues with loading schemas and SDL
  comments
- ac067ea0: Improve output reliability by using separate import for gql tag, ensuring it will be
  there also for fragments when presets are used. This will bring back the separate import for gql
  tag (and remove the aliased one)
- Updated dependencies [1d7c6432]
- Updated dependencies [1d7c6432]
  - @graphql-codegen/visitor-plugin-common@1.17.13
  - @graphql-codegen/plugin-helpers@1.17.8

## 2.0.5

### Patch Changes

- 2c3f0728: prevent adding aliased gql tag when documentMode is set to "external"
- Updated dependencies [4266a15f]
  - @graphql-codegen/visitor-plugin-common@1.17.12

## 2.0.4

### Patch Changes

- ee2b01a3: Fixes for issues with publish command
- Updated dependencies [ee2b01a3]
  - @graphql-codegen/visitor-plugin-common@1.17.11

## 2.0.3

### Patch Changes

- 6cb9c96d: Fixes issues with previous release
- Updated dependencies [6cb9c96d]
  - @graphql-codegen/visitor-plugin-common@1.17.10

## 2.0.2

### Patch Changes

- bccfd28c: Enforce `.tsx` extension only when withComponent: true is set
- e6ad5398: apollo v3 should not use type import
- bccfd28c: Use gql as-is instead of Apollo.gql for the generated graphql-tag, to make sure it's
  compatible with IDEs and prettier
- Updated dependencies [bccfd28c]
  - @graphql-codegen/visitor-plugin-common@1.17.9

## 2.0.1

### Patch Changes

- ce3a5798: Publish minor version to include fixes for client-side-base-visitor, required to v2 of
  ts-react-apollo plugin (for unified apollo import)
- Updated dependencies [ce3a5798]
  - @graphql-codegen/visitor-plugin-common@1.17.8

## 2.0.0

### Major Changes

- 091dfeae: Support Apollo-Client v3 by default (instead of v2), and generate React Hooks be
  default. HOC and Components are now disabled by default.

  Apollo Client v3 has React support integrated as part of the core package now, so that means that
  some imports, identifiers and usage should be updated.
  [You can read more about migrating to Apollo-Client v3 here](https://www.apollographql.com/docs/react/migrating/apollo-client-3-migration/)

  That means that imports are now generated from `@apollo/client` package, including `gql` tag.
  React Hooks are generated by default, and HOC and Components are not generated.

  ## Migration Notes

  If you are still using the [deprecated](https://github.com/apollographql/react-apollo)
  `react-apollo` package, please set this configuration:

  ```yaml
  config:
    reactApolloVersion: 2
  ```

  If you are still using the generated React HOC, please set this additional configuration:

  ```yaml
  config:
    reactApolloVersion: 2
    withHOC: true
  ```

  If you are still using the generated React Components, please set this additional configuration:

  ```yaml
  config:
    reactApolloVersion: 2
    withComponent: true
  ```

  If you don't need the generated React Hooks (turned on by default now), please also set:

  ```yaml
  config:
    withHooks: false
  ```
