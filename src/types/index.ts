/**
 * TypeScript Type Definitions for HackerNews MCP Server
 * 
 * These types define the contract between the MCP server and consumers.
 * All types are based on the HackerNews Algolia API schema and MCP protocol requirements.
 * 
 * @version 1.0.0
 * @see https://hn.algolia.com/api
 */

// ============================================================================
// Core HackerNews Types
// ============================================================================

/**
 * Base item type representing any HackerNews entity (story, comment, poll, etc.)
 * 
 * All items share these common fields. Specialized types extend this base.
 */
export interface HNItem {
  /** Unique identifier for the item */
  objectID: string;
  
  /** ISO 8601 timestamp of creation */
  created_at: string;
  
  /** Unix timestamp (seconds since epoch) */
  created_at_i: number;
  
  /** Username of the item creator */
  author: string;
  
  /** Title of the story or poll (null for comments) */
  title: string | null;
  
  /** URL of linked content (null for text posts and comments) */
  url: string | null;
  
  /** Text content (for Ask HN, comments, and text posts) */
  text: string | null;
  
  /** Number of upvotes (null for some item types) */
  points: number | null;
  
  /** ID of parent item (for comments, null for top-level items) */
  parent_id: number | null;
  
  /** ID of the root story (for comments, null for stories) */
  story_id: number | null;
  
  /** Array of nested child items (comments, replies) */
  children: HNItem[];
  
  /** Total number of comments on this item */
  num_comments: number | null;
  
  /** Array of tags (story, comment, poll, front_page, etc.) */
  _tags: string[];
  
  /** Search result highlighting information (from Algolia) */
  _highlightResult?: Record<string, any> | null;
}

/**
 * Story item type
 * 
 * Represents a submitted story (link or text post).
 */
export interface HNStory extends HNItem {
  /** Stories always have titles */
  title: string;
  
  /** Stories always have points */
  points: number;
  
  /** Stories always have comment count */
  num_comments: number;
  
  /** Tags always include 'story' */
  _tags: string[] & { includes: 'story' };
  
  /** Stories don't have parent_id (they're top-level) */
  parent_id: null;
  
  /** Stories don't have story_id (they are the story) */
  story_id: null;
}

/**
 * Comment item type
 * 
 * Represents a comment or reply on a story or another comment.
 */
export interface HNComment extends HNItem {
  /** Comments always have text content */
  text: string;
  
  /** Comments always have a parent (story or another comment) */
  parent_id: number;
  
  /** Comments always belong to a story */
  story_id: number;
  
  /** Tags always include 'comment' */
  _tags: string[] & { includes: 'comment' };
  
  /** Comments don't have titles */
  title: null;
  
  /** Comments typically don't have URLs */
  url: null;
}

/**
 * HackerNews user profile
 * 
 * Contains public information about a HackerNews user.
 */
export interface HNUser {
  /** Unique username (alphanumeric + underscore) */
  username: string;
  
  /** User's karma score */
  karma: number;
  
  /** User's bio/about text (HTML may be present, optional) */
  about?: string | null;
}

/**
 * Search result response
 * 
 * Returned by search and search_by_date endpoints.
 */
export interface SearchResult {
  /** Array of matching items */
  hits: HNItem[];
  
  /** Total number of matching items across all pages */
  nbHits: number;
  
  /** Current page number (0-indexed) */
  page: number;
  
  /** Total number of pages available */
  nbPages: number;
  
  /** Number of items per page */
  hitsPerPage: number;
  
  /** Query processing time in milliseconds */
  processingTimeMS: number;
  
  /** The search query that was executed */
  query: string;
  
  /** URL-encoded query parameters */
  params: string;
}

/**
 * Single item result with nested children
 * 
 * Returned by the items/:id endpoint.
 */
export interface ItemResult {
  /** Item ID (number from API, converted to string by client) */
  id: string;
  
  /** ISO 8601 timestamp */
  created_at: string;
  
  /** Unix timestamp */
  created_at_i: number;
  
  /** Item type (story, comment, poll, pollopt) */
  type: 'story' | 'comment' | 'poll' | 'pollopt';
  
  /** Author username */
  author: string;
  
  /** Item title (for stories, null for comments) */
  title: string | null;
  
  /** URL (for link stories, null otherwise) */
  url: string | null;
  
  /** Text content (for comments and text posts, null otherwise) */
  text: string | null;
  
  /** Upvote count (null for some item types) */
  points: number | null;
  
  /** Parent item ID (for comments, null for top-level items) */
  parent_id: number | null;
  
  /** Story ID (for comments, same as id for stories) */
  story_id: number;
  
  /** Options array (for polls, empty array otherwise) */
  options: number[];
  
  /** Nested children (full recursive tree with same structure) */
  children: ItemResult[];
}

// ============================================================================
// MCP Tool Input/Output Types
// ============================================================================

/**
 * Input for search-posts tool
 * 
 * Searches HackerNews content by query and filters.
 */
export interface SearchPostsInput {
  /** Search query text (minimum 1 character) */
  query: string;
  
  /** Optional array of tags to filter by (e.g., ['story', 'front_page']) */
  tags?: string[];
  
  /** Optional numeric filters (e.g., ['points>=100', 'created_at_i>1234567890']) */
  numericFilters?: string[];
  
  /** Page number (0-indexed, default: 0) */
  page?: number;
  
  /** Results per page (1-1000, default: 20) */
  hitsPerPage?: number;
}

/**
 * Output for search-posts tool
 */
export type SearchPostsOutput = SearchResult;

/**
 * Input for get-front-page tool
 * 
 * Retrieves current front page posts.
 */
export interface GetFrontPageInput {
  /** Page number (0-indexed, default: 0) */
  page?: number;
  
  /** Results per page (1-1000, default: 30) */
  hitsPerPage?: number;
}

/**
 * Output for get-front-page tool
 */
export type GetFrontPageOutput = SearchResult;

/**
 * Input for get-latest-posts tool
 * 
 * Retrieves most recent posts sorted by date.
 */
export interface GetLatestPostsInput {
  /** Optional tags to filter by (e.g., ['story', 'comment']) */
  tags?: string[];
  
  /** Page number (0-indexed, default: 0) */
  page?: number;
  
  /** Results per page (1-1000, default: 20) */
  hitsPerPage?: number;
}

/**
 * Output for get-latest-posts tool
 */
export type GetLatestPostsOutput = SearchResult;

/**
 * Input for get-item tool
 * 
 * Retrieves a single item by ID with full nested comment tree.
 */
export interface GetItemInput {
  /** HackerNews item ID */
  itemId: string;
}

/**
 * Output for get-item tool
 */
export type GetItemOutput = ItemResult;

/**
 * Input for get-user tool
 * 
 * Retrieves a user profile by username.
 */
export interface GetUserInput {
  /** HackerNews username (alphanumeric + underscore) */
  username: string;
}

/**
 * Output for get-user tool
 */
export type GetUserOutput = HNUser;

// ============================================================================
// MCP Protocol Types
// ============================================================================

/**
 * Standard MCP tool result content
 */
export interface ToolResultContent {
	/** Content type (always 'text' for this server) */
	type: "text";

	/** JSON-stringified result or error message */
	text: string;
}

/**
 * Standard MCP tool result (matches MCP SDK CallToolResult)
 */
export interface ToolResult {
	/** Array of content items (typically one text item) */
	content: ToolResultContent[];

	/** Whether this result represents an error */
	isError?: boolean;

	/** Structured data (parsed result for programmatic access) - optional */
	structuredContent?: any;
}// ============================================================================
// Error Types
// ============================================================================

/**
 * Validation error details
 */
export interface ValidationError {
  /** Field that failed validation */
  field: string;
  
  /** Error message */
  message: string;
  
  /** Received value */
  received: any;
}

/**
 * API error response
 */
export interface APIError {
  /** Error type */
  type: 'validation' | 'api' | 'network' | 'not_found' | 'rate_limit';
  
  /** Human-readable error message */
  message: string;
  
  /** Optional error details */
  details?: ValidationError[] | Record<string, any>;
  
  /** HTTP status code (if applicable) */
  statusCode?: number;
}

// ============================================================================
// Configuration Types
// ============================================================================

/**
 * Server configuration
 */
export interface ServerConfig {
  /** Server name */
  name: string;
  
  /** Server version (semver) */
  version: string;
  
  /** HackerNews API base URL */
  apiBaseUrl: string;
  
  /** Request timeout in milliseconds */
  requestTimeout: number;
  
  /** Enable debug logging */
  debug: boolean;
}

/**
 * Tool metadata for registration
 */
export interface ToolMetadata {
  /** Tool name (kebab-case) */
  name: string;
  
  /** Display title */
  title: string;
  
  /** Description for LLM understanding */
  description: string;
  
  /** Zod input schema */
  inputSchema: any;
  
  /** Zod output schema */
  outputSchema: any;
}
