---
title: IDE Integration
description: How LPCDoc comments enhance IDE features — IntelliSense, hover docs, signature help, and type checking via the LPC Language Services extension for VS Code.
---

LPCDoc is designed to work with modern development tools and IDEs. This section
explains how LPCDoc comments can enhance your development experience through
integration with code editors.

## VS Code Extension

The VS Code extension [LPC Language Services](https://marketplace.visualstudio.com/items?itemName=jlchmura.lpc)
provides rich language support for LPC, including integration with LPCDoc
comments. For VSCodium, Cursor, Windsurf, and other editors that use Open VSX,
install it from [Open VSX](https://open-vsx.org/extension/jlchmura/lpc).

The compiler behind the extension is also published on npm as
[`@lpc-lang/core`](https://www.npmjs.com/package/@lpc-lang/core), for tools
that want to parse or check LPC outside the editor.

### Features

When using LPCDoc comments with the LPC Language Services extension, you gain
access to:

- **IntelliSense and Code Completion** - Type information from LPCDoc comments
  is used to provide better suggestions
- **Hover Information** - See documentation when hovering over functions and
  variables, including the types written in each tag (`@param`, `@returns`,
  `@throws`, `@property`) and the tags of each `@overload`
- **Signature Help** - Parameter information appears as you type function calls
- **Type Checking** - The extension uses type annotations to validate your code

### Checking a Whole Project

The editor only reports problems for files that are open. To check every file
in the project, run **LPC: Check Project for Problems** from the Command
Palette. It checks the project described by your `lpc-config.json` and puts
the results in the Problems panel. That includes errors in doc comments, such
as a malformed type annotation, which are reported in the file that contains
the comment.

## Type Annotations

Type annotations in LPCDoc comments provide additional context to language
servers and IDEs. While these annotations are optional, they significantly
enhance code intelligence features.

### Basic Syntax

The basic syntax for type annotations is:

```lpc
/**
 * @param {type} name - Description of the parameter
 * @returns {type} Description of the return value
 */
```

### Practical Examples

Here are some practical examples of LPCDoc comments with type annotations that
work with the LPC Language Services extension:

```lpc
/**
 * Attempts to run a command
 * @param {string} cmd - The command to run
 * @returns {int} 1 if successful, otherwise 0
 */
int doCommand(string cmd) {
    return 1;
}
```

For specifying object types:

```lpc
/**
 * @param {"/std/player.c"} player - The player to welcome
 */
void welcomePlayer(object player) {
    write("Hi " + player->query_name());
}
```

For variable annotations:

```lpc
/** @type {"/std/weapon.c"} */
object weapon;
```

For return type annotations:

```lpc
/**
 * @returns {"/std/player.c"} The current player object
 */
object getPlayer() {
    return lookupPlayer();
}
```

## Special Directives

The LPC Language Services extension also supports special directives that
interact with the type checking system:

### @lpc-ignore

Instructs the checker to ignore errors on a single line:

```lpc
// @lpc-ignore - ignore int to string assignment error
string foo = 123;
```

### @lpc-nocheck

Disables diagnostics for an entire file:

```lpc
// @lpc-nocheck
... statements
```

### @lpc-check

Re-enables diagnostics for a file — the inverse of `@lpc-nocheck`. Use it to
turn checking back on for files that would otherwise be skipped:

```lpc
// @lpc-check
... statements
```

### @lpc-expect-error

Indicates that the next line is expected to return an error:

```lpc
// @lpc-expect-error: method does not exist
o->foo();
```

### @this_object

Overrides the object type of `this_object()`:

```lpc
// @this_object /std/living
```

## Setting Up IDE Integration

To fully utilize LPCDoc in your IDE, refer to the [documentation](https://github.com/jlchmura/lpc-language-server)
for the LPC Language Services extension. In general, you'll need to:

1. Install the extension from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=jlchmura.lpc)
   or [Open VSX](https://open-vsx.org/extension/jlchmura/lpc)
2. Create an `lpc-config.json` file in your workspace root
3. Configure include paths and other settings
4. Enable diagnostics to benefit from type checking

Properly configured, your LPCDoc comments will provide rich contextual
information throughout your development workflow.
