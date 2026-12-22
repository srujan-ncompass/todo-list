# Commit Message Conventions

## Format

[Conventional Commits](https://www.conventionalcommits.org/):

```text
type(scope): subject
```

## Types

| Type | Use for |
|---|---|
| `feat` | add new functionality |
| `fix` | correct a bug |
| `docs` | update documentation |
| `refactor` | restructure code without changing behavior |
| `test` | add or update tests |
| `chore` | maintenance or tooling changes |

## Scope

- Use a meaningful scope when applicable.
- No relevant scope: omit it (`type: subject`). Don't invent one.

## Subject

- Imperative present tense.

  | Good | Bad |
  |---|---|
  | add validation | added validation |
  | add validation | adds validation |

- Keep the first line under 72 characters.
- Be concise, specific and meaningful.
- Lowercase, unless proper capitalization is required.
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
