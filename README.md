![hn-mcp-server](https://socialify.git.ci/wei/hn-mcp-server/image?custom_description=%F0%9F%93%B0+MCP+Server+for+HackerNews+using+Algolia+HackerNews+API&description=1&font=Bitter&language=1&logo=https%3A%2F%2Fraw.githubusercontent.com%2Fhomarr-labs%2Fdashboard-icons%2Frefs%2Fheads%2Fmain%2Fsvg%2Fhacker-news.svg&name=1&owner=1&theme=Light)

[![npm version](https://img.shields.io/npm/v/hn-mcp-server.svg)](https://www.npmjs.com/package/hn-mcp-server)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![Coverage](https://img.shields.io/badge/coverage-80%25+-brightgreen.svg)](./coverage/index.html)
[![MCP](https://img.shields.io/badge/MCP-1.0-purple.svg)](https://modelcontextprotocol.io)

A [Model Context Protocol](https://modelcontextprotocol.io) server that provides AI assistants with structured access to HackerNews content via the Algolia API.

## Features

✅ **Search Posts** - Search HackerNews for stories, comments, and discussions by keyword  
✅ **Front Page** - Get currently trending HackerNews posts  
✅ **Latest Posts** - Monitor newest content sorted by date  
✅ **Item Details** - Retrieve complete posts with nested comment trees  
✅ **User Profiles** - View author information, karma, and bios

## Prerequisites

- **Node.js** 18.0.0 or higher
- **npm** 9.0.0 or higher
- **MCP Client** - Claude Desktop, Continue.dev, or any MCP-compatible client

## Installation

### From npm (Coming Soon)

```bash
npm install -g hn-mcp-server
```

### From Source

```bash
# Clone the repository
git clone https://github.com/yourusername/hn-mcp-server.git
cd hn-mcp-server

# Install dependencies
npm install

# Build the project
npm run build

# Link globally (optional)
npm link
```

## Configuration

### For Claude Desktop

Add to your Claude Desktop configuration file:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`  
**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "hackernews": {
      "command": "node",
      "args": ["/path/to/hn-mcp-server/dist/index.js"]
    }
  }
}
```

Or if installed globally:

```json
{
  "mcpServers": {
    "hackernews": {
      "command": "hn-mcp-server"
    }
  }
}
```

## Available Tools

### 1. search-posts

Search HackerNews by keyword with optional filters.

```typescript
{
  query: "AI",
  tags: ["story"],
  numericFilters: ["points>=100"],
  page: 0,
  hitsPerPage: 20
}
```

### 2. get-front-page

Get current HackerNews front page posts.

```typescript
{
  page: 0,
  hitsPerPage: 30
}
```

### 3. get-latest-posts

Get most recent posts sorted by date.

```typescript
{
  tags: ["story"],
  page: 0,
  hitsPerPage: 20
}
```

### 4. get-item

Retrieve complete item details with nested comments.

```typescript
{
  itemId: "38456789"
}
```

### 5. get-user

Get user profile information.

```typescript
{
  username: "pg"
}
```

## Development

### Install Dependencies

```bash
npm install
```

### Build

```bash
npm run build        # Build once
npm run build:watch  # Build and watch for changes
npm run clean        # Clean build output
```

### Testing

```bash
npm test                # Run tests
npm run test:coverage   # Run tests with coverage
npm run test:ui         # Run tests with UI
```

### Linting & Formatting

```bash
npm run lint          # Check code quality
npm run lint:fix      # Fix linting issues
npm run format        # Format code
npm run format:check  # Check formatting
```

## Documentation

- [API Reference](./docs/API.md) - Detailed API documentation
- [Architecture](./docs/ARCHITECTURE.md) - System design and architecture
- [Contributing](./docs/CONTRIBUTING.md) - How to contribute
- [Quick Start](./specs/001-hackernews-mcp-server/quickstart.md) - Quick start guide

## Examples

See the [Quick Start Guide](./specs/001-hackernews-mcp-server/quickstart.md) for comprehensive usage examples.

## License

MIT License - See [LICENSE](./LICENSE) for details

## Resources

- **HackerNews API**: https://hn.algolia.com/api
- **MCP Documentation**: https://modelcontextprotocol.io
- **GitHub Repository**: https://github.com/yourusername/hn-mcp-server
- **Report Issues**: https://github.com/yourusername/hn-mcp-server/issues
