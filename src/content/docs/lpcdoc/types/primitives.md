---
title: Primitives
description: The primitive LPC types — int, float, string, object, mapping, and others — and how to document them using LPCDoc annotations.
---

This section describes the primitive types available in LPC and how to document
them using LPCDoc annotations.

## Integer (`int`)

An integer is a whole number, either positive or negative.

### Annotation Usage

```lpc
/**
 * @param {int} count - The number of items.
 * @returns {int} The total value.
 */
int calculate_total(int count) {
  return count * 10;
}
```

**NB**: It should be mentioned that if a value could be undefined, while it is
`0` in all senses of the definition, it does merit specific annotation as
`undefined`.

```lpc
/**
 * @param {mapping} registry - A mapping of player names to their ages.
 * @param {string} name - The name of the player.
 * @returns {int | undefined} The age of the player, or undefined if not found.
 */
int player_age(mapping registry, string name) {
  return registry[name];
}
```

## Floating-Point Number (`float`)

A floating-point number represents real numbers with decimal precision.

### Annotation Usage

```lpc
/**
 * @param {float} rate - The interest rate.
 * @returns {float} The computed value.
 */
float compute_interest(float rate) {
  return rate * 1.05;
}
```

## String (`string`)

A string is a sequence of characters.

### Annotation Usage

```lpc
/**
 * @param {string} name - The name of the user.
 * @returns {string} A greeting message.
 */
string greet(string name) {
  return "Hello, " + name + "!";
}
```

## Array (`array`)

An array is an ordered collection of values, which can be of any type.

### Annotation Usage

```lpc
/**
 * @param {string*} names - An array of strings containing names.
 * @returns {int} The number of names.
 */
int count_names(string *names) {
  return sizeof(names);
}

/**
 * @returns {mixed*} An array containing various types of values.
 */
mixed *get_mixed_data() {
  return ({ "text", 42, this_object() });
}
```

## Object (`object`)

An object refers to an instance of an LPC file. It can be annoted as simply `{object}`.

A _named object_ reference can be documented with the full path to the expected
object or blueprint file. This can be done by enclosing the path in quotes
(e.g. `{"/path/to/object.c"}`), or by using LD's named object syntax (e.g.
`{object "/path/to/object.c"}`).

The file extensions (`.c`) are optional, but can be included for clarity.

### Annotation Usage

```lpc
/**
 * @returns {object} A reference to the player's object.
 */
object get_player() {
  return this_player();
}
```

Or, you can provide more information about what kind of object it is, by
instead putting the full path to the object enclosed in quotes.

```lpc
/**
 * @returns {"/std/player.c"} A reference to the player's object.
 */
object get_player() {
  return this_player();
}
```

If your project defines macros for common object paths (e.g.
`#define STD_USER "/std/user.c"`), you can use the macro name directly as a
type annotation. The language server will resolve the macro to the underlying
object path.

Type keywords are never expanded as macros inside a doc type. A mudlib that
defines `#define undefined ([])[0]` can still write `{mixed | undefined}`, and
`undefined` keeps its LPCDoc meaning.

```lpc
/**
 * @param {STD_USER} caller - The player calling this function.
 * @returns {int} 1 if successful, otherwise 0.
 */
int do_action(object caller) {
  return 1;
}
```

To document an array of named objects, append `*` to any of these spellings,
such as `{"/std/player.c"*}`, `{object "/std/player.c"*}`, or
`{object STD_USER*}`.

```lpc
/**
 * @returns {object STD_USER*} Every user in the room.
 */
object *present_users() {
  return filter(all_inventory(), (: userp :));
}
```

## Mapping (`mapping`)

A key-value data structure.

### Annotation Usage

```lpc
/**
 * @returns {mapping} A mapping of configuration settings.
 */
mapping get_config() {
  return ([ "max_hp": 100, "regen_rate": 5 ]);
}
```

A bare `mapping` says nothing about its keys or values. To describe them, use
a [typed mapping](../composites/#mappings-with-specific-key-value-types) or a
[mapping shape](../composites/#mapping-shapes):

```lpc
/**
 * @returns {([ string: int ])} Setting names mapped to their values.
 */
mapping get_config() {
  return ([ "max_hp": 100, "regen_rate": 5 ]);
}
```

## Function (`function`) <span class="pill pill--fluffos">FluffOS</span>

Represents a callable function reference. See also [`closure`](#closure-closure-ldmud)
for LDMud's equivalent.

### Annotation Usage

```lpc
/**
 * @returns {function} A function reference for callbacks.
 */
function get_callback() {
  return (: write, "Callback executed!" :);
}
```

## Buffer (`buffer`) <span class="pill pill--fluffos">FluffOS</span>

A binary data buffer for efficient byte manipulation. See also
[`bytes`](#bytes-bytes-ldmud) for a similar type available in LDMud.

### Annotation Usage

```lpc
/**
 * @param {int} size - The size of the buffer to create.
 * @returns {buffer} A new buffer of the specified size.
 */
buffer create_buffer(int size) {
  return allocate_buffer(size);
}
```

## Promise (`promise`) <span class="pill pill--fluffos">FluffOS</span>

The pending result of a FluffOS coroutine. Write the type of the value the
promise resolves to (its **payload**) in angle brackets: `promise<int>`. A bare
`promise` is `promise<mixed>`.

Calling an `async` function gives a promise whose payload is the function's
declared return type. For example, calling `async int work()` gives
`promise<int>`. Using `await` on that promise gives back the payload, `int`.

### Annotation Usage

```lpc
/**
 * @param {promise<string>} pending - A read that has not finished yet.
 * @returns {int} The number of lines read.
 */
async int count_lines(promise<string> pending) {
  string text = await pending;
  return sizeof(explode(text, "\n"));
}
```

The `*` array marker applies to the type it follows:

- `promise<int*>` - A promise of an array of integers. `await` gives `int*`.
- `promise<int>*` - An array of promises. The array isn't a promise, so
  `await` on it has no effect.

### Documenting `async` functions

An `async` function's `@returns` documents the **payload**, the same type its
`return` statements use. It doesn't document the promise the caller receives.
The language server wraps the payload in a promise for callers automatically.

```lpc
/**
 * @returns {int} The number of records saved.
 */
async int save_all() {
  // ...
}
```

Don't write `@returns {promise<int>}` for an `async int` function. Callers
would see the same type either way: the language server doesn't wrap a promise
in a second promise, so a call still gives `promise<int>` and `await` still
gives `int`. The function body is different. `@returns` overrides the declared
return type, and `return` statements are checked against that type without
unwrapping it. With `@returns {promise<int>}`, `return 1;` is reported as
`Type 'int' is not assignable to type 'promise<int>'`.

A promise also can't hold `void` or another promise, so `promise<void>` and
`promise<promise<int>>` are errors.

## Class/Struct (`class`/`struct`)

`class` is a FluffOS-only keyword <span class="pill pill--fluffos">FluffOS</span>, while `struct` is available in
both drivers. They are structured data types that group related values together.
When documenting a class/struct, include a **description** at the top and define
all of its properties using the `@property` tag.

### Annotation Usage

For class definitions:

```lpc
/**
 * The info file contains detailed item descriptions, special features,
 * and any usage instructions. These files are stored in the shop's
 * info directory structure.
 *
 * @property {string} short - Display name shown in shop menus
 * @property {string} file - Full path to the item's source file
 * @property {int} cost - Purchase price in ThreshCredits
 * @property {int} stock - Current quantity available for purchase
 * @property {string} info - Reference to additional item description file
 *
 */
class ShopItem {
  string short;
  string file;
  int cost;
  int stock;
  string info;
}
```

For variables or returns that use the class:

```lpc
/**
 * @returns {class ShopItem} A new shop item instance
 */
class ShopItem create_item() {
  return new(class ShopItem,
    short: "Magic Sword",
    file: "/items/weapon/sword.c",
    cost: 100,
    stock: 5,
    info: "magic_sword.txt"
  );
}
```

For arrays of class instances:

```lpc
/**
 * @returns {class ShopItem*} An array of available shop items
 */
class ShopItem *get_available_items() {
  return filter(all_items, (: $1->stock > 0 :));
}
```

## Closure (`closure`) <span class="pill pill--ldmud">LDMud</span>

Represents a closure value in LDMud. Closures are LDMud's equivalent of
FluffOS's [`function`](#function-function-fluffos) type, representing callable
references including lfun closures, lambda closures, and efun closures.

### Annotation Usage

```lpc
/**
 * @param {closure} cl - A closure to evaluate.
 * @returns {mixed} The result of the closure evaluation.
 */
mixed eval_closure(closure cl) {
  return funcall(cl);
}
```

## Symbol (`symbol`) <span class="pill pill--ldmud">LDMud</span>

A symbol is a quoted identifier, created with a single quote (e.g. `'foo`).
Symbols are used primarily with lambda closures in LDMud.

### Annotation Usage

```lpc
/**
 * @param {symbol} sym - A symbol representing a variable name.
 * @returns {string} The name of the symbol.
 */
string symbol_name(symbol sym) {
  return sprintf("%Q", sym);
}
```

## Lightweight Object (`lwobject`) <span class="pill pill--ldmud">LDMud</span>

A lightweight object is an object without a persistent identity in the object
table. Lightweight objects are created from blueprints but do not have a unique
object name and are garbage-collected when no longer referenced.

### Annotation Usage

```lpc
/**
 * @param {lwobject} iter - A lightweight iterator object.
 * @returns {mixed} The next value from the iterator.
 */
mixed next_value(lwobject iter) {
  return iter->next();
}
```

## Coroutine (`coroutine`) <span class="pill pill--ldmud">LDMud</span>

A suspended LDMud coroutine (LDMud 3.6.5 and later). Calling an `async`
function gives a `coroutine`, whether the call is direct or goes through
`call_other`. An `async` inline closure is also a `coroutine`.

Unlike FluffOS's [`promise`](#promise-promise-fluffos), `coroutine` takes no
payload type. The values passed through `await()`, `yield()`, and
`call_coroutine()` aren't typed by the coroutine, and neither are the values a
`foreach` over a coroutine produces.

### Annotation Usage

```lpc
/**
 * @param {coroutine} worker - A coroutine to resume.
 * @returns {mixed} The value the coroutine yields or returns next.
 */
mixed resume(coroutine worker) {
  return call_coroutine(worker);
}
```

### Documenting `async` functions

An `async` function's `@returns` documents its declared return type, the type
its `return` statements are checked against. Callers get a `coroutine`
regardless.

```lpc
/**
 * @returns {int} The number of records saved.
 */
async int save_all() {
  // ...
}
```

## Bytes (`bytes`) <span class="pill pill--ldmud">LDMud</span>

A byte sequence type for handling raw binary data in LDMud. Similar in purpose
to FluffOS's [`buffer`](#buffer-buffer-fluffos) type.

### Annotation Usage

```lpc
/**
 * @param {string} text - The text to convert.
 * @returns {bytes} The UTF-8 encoded byte sequence.
 */
bytes encode_text(string text) {
  return to_bytes(text, "UTF-8");
}
```

## Status (`status`) <span class="pill pill--ldmud">LDMud</span>

An alias for `int` in LDMud, retained for historical compatibility. It
represents a boolean-like integer value (0 or 1).

### Annotation Usage

```lpc
/**
 * @param {object} ob - The object to check.
 * @returns {status} 1 if the object is alive, 0 otherwise.
 */
status is_alive(object ob) {
  return living(ob);
}
```

## Mixed (`mixed`)

Indicates a variable may contain **any** type.

### Annotation Usage

```lpc
/**
 * @returns {mixed} A value that could be any type.
 */
mixed get_value() {
  return random(2) ? "text" : 42;
}
```
