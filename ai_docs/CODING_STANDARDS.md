# Coding Standards

Rules every team member and every AI agent must follow in this repository.

Skill files for AI agents live in `.claude/skills/` (`code-indentation`, `variable-naming`, `file-header`). `AGENTS.md` at the repository root points other agents to this file.

## 1. Indentation

Count columns from the left edge. Column 1 has no spaces before the character.

| Line | Spaces before it |
|---|---|
| Opener of a block (`<html>`, `function ... {`) | `n` |
| Content inside the block | `n + 2` |
| Closer of the block (`</html>`, `}`) | `n + 1` |

- The top-level opener is at column 1, its content starts at column 3 and its closer sits at column 2.
- Use spaces only, never tabs.
- Every block opener and closer is on its own line. A leaf element with only text may stay on one line.
- The opening brace `{` stays at the end of the line that opens the block.
- The same pattern applies to HTML, CSS and JavaScript.

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <title>Autobiografia</title>
   </head>
  <body>
    <main>
      <h1>Trilhas</h1>
     </main>
   </body>
 </html>
```

```javascript
function calculate_trail_distance(trail_points) {
  let total_distance_in_kilometers = 0;
  for (const trail_point of trail_points) {
    if (trail_point.is_valid) {
      total_distance_in_kilometers += trail_point.distance_in_kilometers;
     }
   }
  return total_distance_in_kilometers;
 }
```

## 2. Variable naming

- English, all lowercase, words separated by underscores (`snake_case`).
- Extremely clear names: include the unit when relevant (`distance_in_kilometers`).
- No camelCase, no ALL_CAPS, no cryptic abbreviations.
- Exception: names required by a language or framework (React components in PascalCase, hooks starting with `use`, CSS properties, HTML attributes, `.env` keys).

| Avoid | Use |
|---|---|
| `d` | `distance_in_kilometers` |
| `userName` | `user_name` |
| `MAX_RETRIES` | `max_retries` |
| `lista_trilhas` | `trail_list` |

## 3. File header

Every source file starts with the standard header (Equipe Mentes Do Futuro model). Add a new entry to the version history every time the file changes.

```cpp
/* [File title]
 -------------------------------------------------------------------------------
  Autor: [Author full name]
  Manutenção: [Maintainer name, or ---]
  Email para contato: [email]
 -------------------------------------------------------------------------------
  Temporada 2026-2027
  Equipe Mentes Do Futuro
  Olimpiada Brasileira De Robotica
  Modalidade Pratica Nivel 2
 -------------------------------------------------------------------------------
  [What this file does.]
  Esperado: [What should happen.]
  Status: [Current status.]
  Resultado: [Result.]
 -------------------------------------------------------------------------------
  Dicionario de Versionamento
  V. = Versão
  0. = Primeira versão
  0.0.X = Implementação no versionamento
  -----------------------------------------------------------------------------
  Historico de versionamento
  _____________________________________________________________________________
  Versão: [1.0.0]
  Data: [DD/MM/YYYY]
  Descrição:
  [What changed in this version.]

 */
```

- HTML files use `<!-- ... -->`; Python and shell files prefix each line with `# `.
- Header text stays in Portuguese; code and identifiers stay in English.
- Never delete old version entries.

## 4. Review checklist

- [ ] Closers line up with their openers, 2 spaces per level.
- [ ] Every new variable is English, lowercase and snake_case.
- [ ] New files have the header; changed files have a new version entry.
