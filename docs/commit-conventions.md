# Commit Message Conventions

## Format

[Conventional Commits](https://www.conventionalcommits.org/):

```text
type(scope): subject
```

## Types

| Type | Use for |
|---|---|
| `feat` | Add new functionality |
| `fix` | Correct a bug |
| `docs` | Update documentation |
| `refactor` | Restructure code without changing behavior |
| `test` | Add or update tests |
| `chore` | Maintenance or tooling changes |

## Scope

- Use a meaningful scope when applicable.
- Do not invent one. Without a relevant scope, use `type: subject`.

## Subject

- Imperative present tense.

  | Good | Bad |
  |---|---|
  | `add validation` | `added validation` |
  | `add validation` | `adds validation` |

- Keep the first line under 72 characters.
- Be concise, specific and meaningful.
- Use lowercase unless proper capitalization is required.
- No period at the end.
- No unnecessary explanations.

## Examples

```text
feat(datatype-checker): add schema validation
fix(chartdb): block non-readonly database access
docs(commits): document commit conventions
refactor(schema): simplify postgres introspection
test(datatype-checker): add bigint validation tests
chore(hooks): configure pre-commit validation
```
