# Console Painter

> A simple painter to draw on the console.

## Interviewee

- [Tim Wong](https://github.com/cytim)

## Prerequisite

- [Install Node.js v12+](https://nodejs.org/)
- [Install npx](https://www.npmjs.com/package/npx) (usually installed with Node.js)

## Getting Started

> Please visit the `screenshots` directory for the example run.

### Method 1: Run from the pre-built release

1. Install the pre-built release globally.

   ```sh
   npm i -g file:releases/console-painter-1.0.0.tgz
   ```

2. Start the program.

   ```sh
   console-painter
   ```

### Method 2: Run directly from Typescript using ts-node

1. Install the node modules.

   ```sh
   npm i
   ```

2. Start the program.

   ```sh
   npm start
   ```

   The command **might** ask whether you want to install `ts-node`. Please input `y` to proceed.

### Method 3: Build into Javascript and run using Node.js

1. Install the node modules.

   ```sh
   npm i
   ```

2. Build into Javascript.

   ```sh
   npm run build
   ```

3. Grant the executation permission to `./dist/cli.js`.

   ```sh
   chmod +x ./dist/cli.js
   ```

4. Start the program.

   ```sh
   ./dist/cli.js
   ```

## Usage

### Command: `C <w> <h>`

Create a new canvas of width `w` and height `h`.

### Command: `L <x1> <y1> <x2> <y2>`

Create a new line from `(x1, y1)` to `(x2, y2)`. Only horizontal and vertical lines are supported. The line will be
drawn using the `'x'` character.

### Command: `R <x1> <y1> <x2> <y2>`

Create a new rectangle from `(x1, y1)` to the opposite corner `(x2, y2)`. The borders will be drawn using the `'x'`
character.

### Command: `B <x> <y> [c]`

Fill the entire area connected to `(x, y)` with "color" `c` which should be a single character. `c` defaults to be the
white-space character.

If `(x, y)` is positioned on a line, the line will be painted with color `c`.

### Command: `Q`

Quit the program.

### Remarks

1. The console is cleared every time when the user enter a new commands. This provides a better visual effect of
   "drawing" on the console because the canvas position is kept unchanged.

2. The horizontal lines could draw from both left to right, and right to left. The vertical lines could draw from both
   top to bottom, and bottom to top.

3. Rectangles could be draw between any opposite corners.

4. In case of an invalid command, the console will print a warning with the corresponding information.

   - Submitting unknown commands
   - Drawing outside the canvas
   - etc.

## Debugging

This tool is installed with the [debug](https://github.com/visionmedia/debug) module. You can set the `DEBUG`
environment variable to print debug logs when running the program.

```sh
DEBUG=console-painter:* npm start
```

## Testing

Run the following command to execute the unit tests.

```sh
npm test
```

## Build

Run the following command to compile the Typescript files into Javascript.

```sh
npm run build
```

The compiled JS files can be found under the `dist` directory.
