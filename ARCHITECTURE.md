# System Architecture

Factory Inventory Management System - A full-stack demo application for inventory tracking, order management, and demand forecasting.

---

## Tech Stack

### Frontend
- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite 5.2
- **Router**: Vue Router 4.3
- **HTTP Client**: Axios 1.6.7
- **Dev Server**: Port 3000

### Backend
- **Framework**: FastAPI 0.110+
- **Server**: Uvicorn 0.24+
- **Validation**: Pydantic 2.5+
- **API Server**: Port 8001

### Data Layer
- **Storage**: In-memory (JSON files)
- **Location**: `server/data/*.json`
- **Loading**: Python module (`mock_data.py`)

### Testing
- **Backend**: pytest 8.0+, pytest-asyncio, httpx
- **Test Count**: 51 tests covering all endpoints
- **Test Client**: FastAPI TestClient

---

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Port 3000)                       │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Vue 3 Application                                         │ │
│  │                                                            │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │ │
│  │  │   Views      │  │  Components  │  │  FilterBar   │   │ │
│  │  │              │  │              │  │              │   │ │
│  │  │ • Dashboard  │  │ • Modals     │  │ • Warehouse  │   │ │
│  │  │ • Inventory  │  │ • Details    │  │ • Category   │   │ │
│  │  │ • Orders     │  │ • Profile    │  │ • Status     │   │ │
│  │  │ • Demand     │  │ • Tasks      │  │ • Month      │   │ │
│  │  │ • Spending   │  │              │  │              │   │ │
│  │  │ • Reports    │  │              │  │              │   │ │
│  │  └──────┬───────┘  └──────────────┘  └──────────────┘   │ │
│  │         │                                                 │ │
│  │         │  Vue Router                                     │ │
│  │         │                                                 │ │
│  │  ┌──────▼─────────────────────────────────────────────┐  │ │
│  │  │  API Client (client/src/api.js)                    │  │ │
│  │  │  • Centralized HTTP requests via Axios             │  │ │
│  │  │  • Query parameter building                        │  │ │
│  │  │  • Error handling                                  │  │ │
│  │  └────────────────────────┬───────────────────────────┘  │ │
│  └───────────────────────────┼──────────────────────────────┘ │
└────────────────────────────────┼───────────────────────────────┘
                                 │
                                 │ HTTP/REST
                   Vite Proxy    │ (/api → :8001)
                                 │
┌────────────────────────────────▼───────────────────────────────┐
│                       SERVER (Port 8001)                        │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  FastAPI Application (server/main.py)                    │  │
│  │                                                           │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │  REST API Endpoints                                 │ │  │
│  │  │                                                     │ │  │
│  │  │  • GET  /api/inventory             (+ filters)     │ │  │
│  │  │  • GET  /api/inventory/{item_id}                   │ │  │
│  │  │  • GET  /api/orders                (+ filters)     │ │  │
│  │  │  • GET  /api/orders/{order_id}                     │ │  │
│  │  │  • GET  /api/dashboard/summary     (+ filters)     │ │  │
│  │  │  • GET  /api/demand                                │ │  │
│  │  │  • GET  /api/backlog                               │ │  │
│  │  │  • GET  /api/spending/*                            │ │  │
│  │  │  • GET  /api/reports/*                             │ │  │
│  │  │  • POST /api/tasks                                 │ │  │
│  │  │  • POST /api/purchase-orders                       │ │  │
│  │  └─────────────────────┬───────────────────────────────┘ │  │
│  │                        │                                  │  │
│  │  ┌─────────────────────▼───────────────────────────────┐ │  │
│  │  │  Pydantic Models (Validation Layer)                │ │  │
│  │  │  • InventoryItem  • Order  • DemandForecast       │ │  │
│  │  │  • BacklogItem    • Task   • PurchaseOrder        │ │  │
│  │  └─────────────────────┬───────────────────────────────┘ │  │
│  │                        │                                  │  │
│  │  ┌─────────────────────▼───────────────────────────────┐ │  │
│  │  │  Filter Functions                                   │ │  │
│  │  │  • apply_filters() - warehouse, category, status   │ │  │
│  │  │  • filter_by_month() - month/quarter filtering     │ │  │
│  │  └─────────────────────┬───────────────────────────────┘ │  │
│  └────────────────────────┼─────────────────────────────────┘  │
│                           │                                     │
│  ┌────────────────────────▼─────────────────────────────────┐  │
│  │  Data Loader (server/mock_data.py)                       │  │
│  │  • load_json_file() - JSON parsing                       │  │
│  │  • In-memory data storage                                │  │
│  └────────────────────────┬─────────────────────────────────┘  │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                              │ File I/O (on startup)
                              │
┌─────────────────────────────▼───────────────────────────────────┐
│                    DATA LAYER (server/data/)                     │
│                                                                  │
│  • inventory.json           - Inventory items (5 categories)    │
│  • orders.json              - Customer orders (250 items)       │
│  • demand_forecasts.json    - Demand predictions                │
│  • backlog_items.json       - Shortage tracking                 │
│  • spending.json            - Financial data                    │
│  • transactions.json        - Transaction history               │
│  • purchase_orders.json     - PO tracking                       │
└──────────────────────────────────────────────────────────────────┘
```

---

## Data Flow

### 1. User Interaction Flow
```
User Action (UI)
    ↓
Filter Selection / Navigation
    ↓
Vue Component (ref/computed)
    ↓
API Client (api.js)
    ↓
HTTP Request with Query Params
```

### 2. Request Processing Flow
```
Vite Dev Server Proxy
    ↓
FastAPI Endpoint Handler
    ↓
Pydantic Validation
    ↓
Filter Functions Applied
    ↓
In-Memory Data Query
    ↓
Response Serialization
```

### 3. Response Flow
```
JSON Response
    ↓
Axios Promise Resolution
    ↓
Vue Reactive State Update (ref)
    ↓
Computed Properties Recalculate
    ↓
Template Re-render (Virtual DOM)
    ↓
DOM Update
```

---

## Key Components

### Frontend Structure
```
client/src/
├── views/              # Page-level components (7 routes)
│   ├── Dashboard.vue   # Overview with KPIs
│   ├── Inventory.vue   # Stock management
│   ├── Orders.vue      # Order tracking
│   ├── Demand.vue      # Forecasting
│   ├── Spending.vue    # Financial analytics
│   ├── Reports.vue     # Quarterly reports
│   └── Backlog.vue     # Shortage tracking
├── components/         # Reusable UI components
│   ├── FilterBar.vue   # Global filter controls
│   ├── *Modal.vue      # Detail modals
│   └── Profile*.vue    # User interface
├── api.js             # Centralized API client
├── main.js            # App entry + router
└── App.vue            # Root component + layout
```

### Backend Structure
```
server/
├── main.py            # FastAPI app + endpoints + models
├── mock_data.py       # JSON data loader
└── data/              # JSON data files (7 files)
```

### Filter System
The application uses a unified filter system across all views:

| Filter        | Values                                              | Applies To              |
|---------------|-----------------------------------------------------|-------------------------|
| Warehouse     | San Francisco, London, Tokyo                        | Inventory, Orders       |
| Category      | Circuit Boards, Sensors, Actuators, Controllers, Power Supplies | Inventory, Orders |
| Order Status  | Delivered, Shipped, Processing, Backordered         | Orders only             |
| Time Period   | Month (2025-01) or Quarter (Q1-2025)                | Orders only             |

**Filter Flow:**
- Frontend: User selects filters → stored in reactive refs
- API: Filters sent as URL query parameters
- Backend: `apply_filters()` and `filter_by_month()` process data
- Response: Filtered dataset returned to frontend

---

## API Design

### Endpoint Pattern
```
GET /api/{resource}?warehouse={w}&category={c}&status={s}&month={m}
```

### Common Filters (Query Parameters)
- `warehouse` - Filter by warehouse location
- `category` - Filter by product category
- `status` - Filter by order status
- `month` - Filter by time period (month or quarter)

### Response Format
All endpoints return JSON with Pydantic-validated models:
```json
[
  {
    "id": "string",
    "field1": "value",
    "field2": 123,
    ...
  }
]
```

---

## State Management

### Frontend Reactivity Pattern
```javascript
// Raw data storage (mutable)
const allOrders = ref([])
const loading = ref(false)

// Derived/computed data (cached, read-only)
const filteredOrders = computed(() => {
  return allOrders.value.filter(/* logic */)
})

// Data loading
async function loadData() {
  loading.value = true
  allOrders.value = await api.getOrders(filters)
  loading.value = false
}
```

**Key Principles:**
- Raw data in `ref()` - directly mutable
- Derived data in `computed()` - cached until dependencies change
- Never mutate computed properties
- Always use unique keys in v-for (SKU, ID, not array index)

---

## Development Workflow

### Starting the Application
```bash
# Option 1: One-command startup
./scripts/start.sh

# Option 2: Manual startup
# Terminal 1 - Backend
cd server && uv run python main.py

# Terminal 2 - Frontend
cd client && npm run dev
```

### Running Tests
```bash
cd tests
uv run pytest -v                              # All tests
uv run pytest backend/test_inventory.py -v    # Specific file
uv run pytest --cov=../server                 # With coverage
```

### Adding New Features

**New API Endpoint:**
1. Define Pydantic model in `server/main.py`
2. Add endpoint handler with `@app.get()` decorator
3. Implement filtering logic
4. Write tests in `tests/backend/`
5. Verify at http://localhost:8001/docs

**New Frontend View:**
1. Create `.vue` file in `client/src/views/`
2. Add route to `client/src/main.js`
3. Add API methods to `client/src/api.js`
4. Use Composition API pattern with ref/computed

---

## Deployment Architecture

### Current (Development)
- Frontend: Vite dev server (HMR enabled)
- Backend: Uvicorn with auto-reload
- Data: In-memory JSON files
- CORS: Development origins allowed

### Production Considerations
```
┌─────────────────┐
│  Load Balancer  │
└────────┬────────┘
         │
    ┌────▼─────┐
    │   CDN    │ (Static assets)
    └──────────┘
         │
┌────────▼─────────────┐
│  Frontend (Static)   │ (Built with 'npm run build')
│  - client/dist/      │
└──────────────────────┘
         │
┌────────▼─────────────┐
│  Backend (FastAPI)   │
│  - Gunicorn/Uvicorn  │
│  - Multiple workers  │
└──────────────────────┘
         │
┌────────▼─────────────┐
│  Database            │ (Replace JSON files)
│  - PostgreSQL/MySQL  │
└──────────────────────┘
```

**Production Requirements:**
- Replace in-memory data with proper database
- Add authentication/authorization
- Configure CORS for production domains
- Enable HTTPS
- Add rate limiting
- Implement caching (Redis)
- Add logging and monitoring
- Environment-based configuration

---

## Security Notes

**Current State (Demo Only):**
- ❌ No authentication
- ❌ No authorization
- ❌ CORS allows all origins
- ❌ No rate limiting
- ❌ No input sanitization beyond type validation

**Production Requirements:**
- ✅ JWT or OAuth2 authentication
- ✅ Role-based access control (RBAC)
- ✅ Restricted CORS origins
- ✅ API rate limiting
- ✅ Input validation and sanitization
- ✅ HTTPS only
- ✅ Secrets management (environment variables)
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS protection

---

## Performance Characteristics

### Current System
- **Data Size**: ~250 orders, ~50 inventory items
- **Response Time**: <50ms (in-memory)
- **Test Speed**: 51 tests in ~0.13 seconds
- **Bundle Size**: Frontend ~100KB (gzipped)

### Scalability Limits
- In-memory storage: Not suitable for >10K records
- No pagination: All data returned in single request
- No caching: Every request hits data layer
- Single process: No horizontal scaling

### Optimization Paths
1. Add database with proper indexing
2. Implement pagination (limit/offset)
3. Add Redis caching layer
4. Enable HTTP caching headers
5. Implement lazy loading for large datasets
6. Use database connection pooling
7. Add CDN for static assets

---

## Technology Choices Rationale

| Technology | Reason |
|------------|--------|
| **Vue 3** | Composition API for better code organization, excellent reactivity system |
| **Vite** | Fast dev server with HMR, optimized production builds |
| **FastAPI** | Automatic OpenAPI docs, Pydantic validation, async support |
| **Pydantic** | Type safety, automatic validation, clear error messages |
| **In-Memory Data** | Demo simplicity, no database setup required, fast responses |
| **Axios** | Mature HTTP client, good error handling, interceptor support |
| **pytest** | Excellent test discovery, fixtures, async support |

---

## Monitoring & Observability (Production)

### Recommended Tools
- **Application Monitoring**: Sentry, Datadog
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Metrics**: Prometheus + Grafana
- **Tracing**: Jaeger, OpenTelemetry

### Key Metrics to Track
- API response times (p50, p95, p99)
- Error rates by endpoint
- Database query performance
- Frontend bundle size
- Time to First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)

---

## Additional Resources

- **API Documentation**: http://localhost:8001/docs (Swagger UI)
- **Frontend Dev Server**: http://localhost:3000
- **Test Suite**: `tests/` directory (51 tests)
- **Architecture Guide**: This document
- **Development Guide**: `CLAUDE.md`
