# @graphql-codegen/python-generic-sdk

## 0.1.0

### Minor Changes

- [#1713](https://github.com/dotansimha/graphql-code-generator-community/pull/1713)
  [`4408d87`](https://github.com/dotansimha/graphql-code-generator-community/commit/4408d87c55fd503bb9e68379fdf5585728785e52)
  Thanks [@ariellyrycs](https://github.com/ariellyrycs)! - Add
  `@graphql-codegen/python-generic-sdk`, the Python counterpart of `typescript-generic-sdk`.

  For each named operation it emits a `<NAME>_DOCUMENT` constant, a `Requester` protocol and a
  `get_sdk(requester)` factory with one typed method per operation that returns the
  `@graphql-codegen/python-operations` result model. Use it after the `python` and
  `python-operations` plugins in the same output file. Set `asyncMethods: false` for synchronous
  methods.
