# Release and Versioning

## Versioning Strategy

This package follows [Semantic Versioning 2.0.0](https://semver.org/):

- **MAJOR** (x.0.0): Breaking changes to component APIs, removed exports, or design token restructuring
- **MINOR** (0.x.0): New components, new variants, new hooks — backward compatible
- **PATCH** (0.0.x): Bug fixes, style adjustments, accessibility improvements

## Release Process

### 1. Prepare the Release

```bash
# Ensure clean working directory
git status

# Run all checks
npm run typecheck
npm run lint
npm run build
```

### 2. Update Version

```bash
# Patch release
npm version patch

# Minor release
npm version minor

# Major release
npm version major
```

### 3. Build and Verify

```bash
npm run clean
npm run build

# Inspect dist output
ls -la dist/
```

### 4. Publish

```bash
# To npm registry
npm publish

# To private registry
npm publish --registry https://your-registry.example.com
```

### 5. Notify Consumers

After publishing, consuming applications should update:

```bash
cd app-one
npm update @micro-fe/shared-ui

cd app-two
npm update @micro-fe/shared-ui
```

## Local Development Workflow

During development, consuming apps use `file:` references:

```json
{
  "dependencies": {
    "@micro-fe/shared-ui": "file:../shared-design-system"
  }
}
```

After making changes to the shared package:

```bash
cd shared-design-system
npm run build

# In the consuming app
cd ../app-one
npm install  # re-links the local package
```

## Breaking Changes Checklist

Before releasing a major version:

- [ ] Document all breaking changes in a CHANGELOG
- [ ] Provide migration guide for consuming applications
- [ ] Test both app-one and app-two against the new version
- [ ] Verify theme compatibility
- [ ] Verify TypeScript declarations compile correctly
