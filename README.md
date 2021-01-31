# Console Painter

> A simple painter to draw on the console.

## Interviewee

- [Tim Wong](https://github.com/cytim)

## Prerequisite

- [Install Node.js v12+](https://nodejs.org/)
- [Install npx](https://www.npmjs.com/package/npx) (usually installed with Node.js)

## Getting Started

1. Resize the console to **full screen**.

2. Install the node modules.

   ```sh
   npm i
   ```

3. Start the program.

   ```sh
   # Run in Typescript directly using ts-node
   npm start

   # OR, build and run in Javascript
   npm run build
   chmod +x dist/cli.js
   ./dist/cli.js
   ```

4. Follow the program's instructions to draw on the console.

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
