---
name: code-indentation
description: Team indentation standard for front-end code (HTML, CSS, JavaScript, TypeScript, React). Use whenever writing, editing or reviewing code so every block follows the team's column pattern: opener, content 2 columns deeper, closer 1 column deeper.
---

# Code Indentation

Apply this layout to every file you write or edit.

## The column pattern

Count columns from the left edge. Column 1 has no spaces before the character.

| Line | Spaces before it |
|---|---|
| Opener of a block (`<html>`, `function ... {`) | `n` |
| Content inside the block | `n + 2` |
| Closer of the block (`</html>`, `}`) | `n + 1` |

So the top-level opener is at column 1, its content starts at column 3, and its closer sits at column 2.

## Rules

1. Use **spaces only**, never tabs, so the layout looks the same in any editor.
2. Follow the pattern above at every nesting level.
3. Every block opener and every block closer goes **on its own line**.
4. A leaf element that holds only text (`<h1>Trails</h1>`) may stay on one line.
5. Keep the opening brace `{` at the end of the line that opens the block.
6. The same pattern applies to HTML, CSS and JavaScript.

## Example: HTML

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

## Example: CSS

```css
.trail_card {
  display: flex;
  gap: 8px;
 }
```

## Example: JavaScript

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

## Checklist before answering

- Is every closer exactly 1 space deeper than its opener?
- Is every line inside a block exactly 2 spaces deeper than its opener?
- Are there tabs, or openers and closers sharing a line with other blocks?
