---
name: file-header
description: Mandatory header comment for every source file the team writes (Equipe Mentes Do Futuro template). Use whenever creating a new code file or when a file is missing its header or version history entry.
---

# File Header

Every source file starts with this header comment, in this exact order. Keep the lines, the dashed separators and the section names.

## Template (C, C++, JavaScript, TypeScript, CSS)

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

## Other languages

Keep the same content and change only the comment syntax:

- HTML: wrap in `<!-- ... -->`.
- Python and shell: prefix each line with `# `.

## Rules

1. The header is **mandatory** in every new file.
2. When a file changes, **add a new entry** under "Historico de versionamento" with the new version, the date and a short description. Never delete old entries.
3. Increase the version following the dictionary: `0.0.X` for each implementation step.
4. Header text stays in Portuguese, as in the template. Code, variables and identifiers stay in English.
5. Fill every field. Use `---` when a field does not apply.
