# @ldo/cli

The `@ldo/cli` is a command line interface for initializing LDO and building ShapeTypes.

## Setup

### Automatic Setup

To setup LDO, `cd` into your typescript project and run `npx @ldo/cli init`.

```bash
cd my-typescript-project
npx @ldo/cli init
```

<details>
<summary>
Manual Setup
</summary>
The following is handled by the __automatic setup__:

Install the LDO dependencies.

```bash
npm install @ldo/ldo
npm install @ldo/cli --save-dev
```

Create a folder to store your SHACL shapes:

```bash
mkdir shapes
```

Create a script to build shapes and convert them into Linked Data Objects. You can put this script in `package.json`

```json
{
  ...
  scripts: {
    ...
    "build:ldo": "ldo build --input ./shapes --output ./ldo"
    ...
  }
  ...
}
```

</details>

## Generating a ShapeType

@ldo/cli generates shape types using the SHACL shapes in the "input" folder. Shapes can be written in any RDF serialization (`.ttl`, `.jsonld`, `.nt`, ...) and are imported into LinkML with the ohi LinkML SDK's SHACL importer; LinkML schemas (`.yaml`) are accepted as well. If you followed the instructions above, run the following command:

```bash
npm run build:ldo
```

This will generate three files:

- `./_ldo/foafProfile.shapeTypes.ts` <-- This is the important file
- `./_ldo/foafProfile.typings.ts`
- `./_ldo/foafProfile.context.ts`

Add `--linkml ./_linkml` to the `build` command to also write the LinkML schema that the shapes were converted into. That intermediate schema can be edited by hand and passed to `build` in place of the SHACL shapes.

## Generating a JSON-LD Context

SHACL shapes and LinkML schemas can be turned into a standalone JSON-LD context:

```bash
ldo context --schema ./shapes/person.linkml.yaml --output ./person.context.json
```

The context is the same one that `build` generates, with the IRIs expanded and the `type` term mapped to `@type` so that it can be used directly with LDO (or any JSON-LD processor).

## Creating a new project to distribure shapes

Sometimes, you might want to distribute shapes to others. The easiest way to do that is to deploy them to NPM. The LDO CLI has an easy-to-use command for generating a standalone project just for your shapes.

```bash
npx @ldo/cli create ./my-project
```

This script will generate a project with a place to put your shapes. Running `npm publish` will build the shapes and push to project to NPM for you.

## API Details

- [`init` command](https://ldo.js.org/latest/api/cli/init/)
- [`build` command](https://ldo.js.org/latest/api/cli/build/)
- [`context` command](https://ldo.js.org/latest/api/cli/context/)
- [`create` command](https://ldo.js.org/latest/api/cli/create/)

## Sponsorship

This project was made possible by a grant from NGI Zero Entrust via nlnet. Learn more on the [NLnet project page](https://nlnet.nl/project/SolidUsableApps/).

[<img src="https://nlnet.nl/logo/banner.png" alt="nlnet foundation logo" width="300" />](https://nlnet.nl/)
[<img src="https://nlnet.nl/image/logos/NGI0Entrust_tag.svg" alt="NGI Zero Entrust Logo" width="300" />](https://nlnet.nl/)

## License

MIT
