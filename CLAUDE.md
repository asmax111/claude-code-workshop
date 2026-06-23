# CLAUDE.md
<!-- Workshop test comment -->

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Factory Inventory Management System Demo - Full-stack application with Vue 3 frontend, Python FastAPI backend, and in-memory mock data (no database).

## Critical Tool Usage Rules

### Subagents
- **vue-expert**: MANDATORY for creating or significantly modifying `.vue` files. Use for Vue 3 frontend features, UI components, styling, reactivity issues, and complex state management.
- **code-reviewer**: Use after writing significant code to review quality and best practices
- **Explore**: Use for understanding codebase structure, searching for patterns, or answering "where is X defined"
- **general-purpose**: Use for complex multi-step tasks or when other agents don't fit

### Skills
- **backend-api-test**: Use when writing or modifying tests in `tests/backend/` with pytest and FastAPI TestClient
- **start**: Starts both backend and frontend servers
- **stop**: Stops both servers
- **test**: Runs full test suite with reporting

### MCP Tools
- **GitHub MCP tools** (`mcp__github__*`): ALWAYS use for ALL GitHub operations (issues, PRs, comments)
  - Exception: Local branches only - use `git checkout -b` instead of `mcp__github__create_branch`
- **Playwright MCP tools** (`mcp__playwright__*`): ALWAYS use for browser testing
  - Frontend: `http://localhost:3000`
  - API docs: `http://localhost:8001/docs`

## Quick Start

**One-command startup:**
```bash
./scripts/start.sh
# Backend: http://localhost:8001
# Frontend: http://localhost:3000
# API Docs: http://localhost:8001/docs
```

**Manual startup:**
```bash
# Backend (from server/)
uv run python main.py

# Frontend (from client/)
npm install && npm run dev
```

## Stack & Architecture

**Frontend (Vue 3 + Vite):**
- Composition API pattern throughout
- Single-file components in `client/src/views/` (Dashboard, Inventory, Orders, Demand, Spending, Reports)
- Reusable components in `client/src/components/` (modals, FilterBar)
- Centralized API client: `client/src/api.js`
- Router: `client/src/main.js` with vue-router
- Global styles: `client/src/App.vue`

**Backend (FastAPI):**
- Entry point: `server/main.py`
- Data loading: `server/mock_data.py` loads from `server/data/*.json`
- In-memory filtering with Pydantic validation
- CORS enabled for development (all origins)
- Quarter mapping: Q1-2025 → Jan/Feb/Mar, etc.

**Data Flow:**
```
Vue filters (refs) → client/src/api.js → FastAPI endpoints → 
In-memory filtering → Pydantic models → Response → 
Computed properties (derived state)
```

## Testing

**Run all tests:**
```bash
cd tests
uv run pytest -v
```

**Run specific test file:**
```bash
cd tests
uv run pytest backend/test_inventory.py -v
```

**Run with coverage:**
```bash
cd tests
uv run pytest --cov=../server --cov-report=html
```

**Test structure:**
- 51 total tests covering all endpoints
- Fixtures in `tests/backend/conftest.py`
- Uses FastAPI TestClient (no database needed)
- Tests run in ~0.13 seconds

## Key Patterns

### Filter System
4 global filters apply to data via query params:
- **Time Period**: Month (2025-01) or Quarter (Q1-2025) - applies to orders only
- **Warehouse**: San Francisco, London, Tokyo
- **Category**: Circuit Boards, Sensors, Actuators, Controllers, Power Supplies
- **Order Status**: Delivered, Shipped, Processing, Backordered

**Backend filter pattern:**
```python
def get_data(warehouse: Optional[str] = None, category: Optional[str] = None):
    results = all_data
    if warehouse and warehouse != 'all':
        results = [r for r in results if r['warehouse'] == warehouse]
    if category and category != 'all':
        results = [r for r in results if r['category'].lower() == category.lower()]
    return results
```

**Frontend filter pattern:**
- Raw data in `ref()` (e.g., `allOrders`, `inventoryItems`)
- Derived data in `computed()` (cached until dependencies change)
- Watch filters → reload data via `api.js`

### Vue 3 Reactivity Rules
1. **Always use unique keys in v-for** - use `sku`, `order_id`, `month`, NOT array index
2. **Validate dates before parsing**: Check `!isNaN(new Date(date).getTime())` before `.getMonth()`
3. **Never mutate props** - emit events to parent instead
4. **Use `.value` in `<script>`** - refs auto-unwrap in `<template>`

### API Endpoints
- `GET /api/inventory` - Filters: warehouse, category (no time dimension)
- `GET /api/inventory/{item_id}` - Get single item
- `GET /api/orders` - Filters: warehouse, category, status, month
- `GET /api/orders/{order_id}` - Get single order
- `GET /api/dashboard/summary` - All filters apply
- `GET /api/demand` - No filters (forecast data)
- `GET /api/backlog` - No filters
- `GET /api/spending/summary` - Spending overview
- `GET /api/spending/monthly` - Monthly breakdown
- `GET /api/spending/categories` - Category breakdown
- `GET /api/spending/transactions` - Recent transactions
- `GET /api/reports/quarterly` - Quarterly reports
- `GET /api/reports/monthly-trends` - Monthly trends

## Common Pitfalls

**Frontend:**
- ❌ Using array index as v-for key → ✅ Use unique ID/SKU
- ❌ Mutating props directly → ✅ Emit events to parent
- ❌ Forgetting date validation → ✅ Check `isNaN()` before parsing
- ❌ Heavy computations in methods → ✅ Use computed properties
- ❌ Missing loading/error states → ✅ Show all states in UI

**Backend:**
- ❌ Forgetting to update Pydantic models when JSON changes → ✅ Keep models in sync
- ❌ Inconsistent filter parameter names → ✅ Use standard params (warehouse, category, status, month)
- ❌ Returning raw dict → ✅ Use `response_model` with Pydantic
- ❌ Mutating global data → ✅ Filter on copies

**General:**
- Always document non-obvious logic changes with comments

## Adding Features

**New API endpoint:**
1. Define Pydantic model in `server/main.py`
2. Add route with `@app.get()` decorator
3. Implement filtering logic (use standard pattern)
4. Handle errors with `HTTPException(status_code=404, detail="...")`
5. Write tests in `tests/backend/test_*.py`
6. Verify at http://localhost:8001/docs

**New Vue component:**
1. Create `.vue` file (or delegate to **vue-expert** subagent)
2. Use Composition API pattern
3. Keep raw data in `ref()`, derived data in `computed()`
4. Add route to `client/src/main.js` if needed
5. Import and use in parent component

**Modifying data:**
1. Update JSON file in `server/data/`
2. Update corresponding Pydantic model if structure changed
3. Restart backend server
4. Update tests if needed

## Design System
- **Colors**: Slate/gray palette (#0f172a, #64748b, #e2e8f0)
- **Status colors**: green (success), blue (info), yellow (warning), red (danger)
- **Charts**: Custom SVG with CSS Grid layouts
- **Typography**: No emojis in UI
- **Spacing**: Consistent padding/margins using Tailwind-inspired scale

## Business Logic Notes
- Revenue goal: $800K/month (single month), $9.6M YTD (all months)
- Inventory has no time dimension (no month filter)
- Orders support month and quarter filtering
- Quarter filtering: Q1-2025 includes Jan/Feb/Mar 2025
- Low stock threshold defined per item as `reorder_point`
