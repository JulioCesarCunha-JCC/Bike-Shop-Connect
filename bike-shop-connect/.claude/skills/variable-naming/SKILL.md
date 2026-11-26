---
name: variable-naming
description: Team naming standard for variables. Use whenever creating, renaming or reviewing variables, constants, parameters or state in any language, so names are clear, lowercase, English and snake_case.
---

# Variable Naming

## Rules

1. Names are written in **English**.
2. Names are **all lowercase**.
3. Words are separated by **underscores** (`snake_case`). Never use camelCase, PascalCase, hyphens or ALL_CAPS.
4. Names must be **extremely clear**: someone reading only the name should know what the value is, and its unit when relevant.
5. Avoid abbreviations and one-letter names (except a loop counter such as `i` in a very short loop).

## Examples

| Avoid | Use |
|---|---|
| `d` | `distance_in_kilometers` |
| `tmp` | `temporary_trail_list` |
| `userName` | `user_name` |
| `MAX_RETRIES` | `max_retries` |
| `lista_trilhas` | `trail_list` |
| `isOk` | `is_request_successful` |

```javascript
const max_login_attempts = 5;
let selected_trail_name = '';
const is_user_logged_in = false;
```

## Exceptions

Names that a language, library or framework **requires** keep the required form. Examples: React component names in PascalCase, hooks starting with `use`, CSS properties, HTML attributes, environment variable names in the `.env` file. Everything the team names itself follows the rules above.

## Checklist before answering

- Is every new variable English, lowercase and snake_case?
- Would a new teammate understand each name without reading the surrounding code?
