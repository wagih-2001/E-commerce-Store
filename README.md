# E-Commerce Store — Frontend

A modern e-commerce storefront built with **Next.js, React, TypeScript, and Tailwind CSS**. This repository contains the customer-facing frontend for the E-Commerce platform and is designed to work with the dedicated NestJS backend in the companion repository.

> **Backend integration:** This frontend is built to consume the REST API provided by [wagih-2001/E-commerce-nest](https://github.com/wagih-2001/E-commerce-nest). It is not a standalone full-stack application: product, category, brand, authentication, cart, reviews, coupons, and order data are supplied by that backend.

## Related repositories

| Repository | Responsibility | Technologies |
| --- | --- | --- |
| [E-commerce-Store](https://github.com/wagih-2001/E-commerce-Store) | Customer-facing storefront | Next.js, React, TypeScript, Tailwind CSS |
| [E-commerce-nest](https://github.com/wagih-2001/E-commerce-nest) | REST API and business logic | NestJS, TypeScript, MongoDB, Mongoose |

The backend repository includes its own [API reference](https://github.com/wagih-2001/E-commerce-nest/blob/main/docs/API.md), which documents routes, request payloads, authentication rules, response envelopes, and operational notes.

## Frontend technology stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Server state and API data | TanStack Query v5 |
| HTTP client | Axios |
| Client state | Zustand |
| Forms | React Hook Form |
| Validation | Zod |
| Icons | Lucide React |
| Theme support | next-themes |
| Testing tools | Vitest, Testing Library |

Exact package versions are maintained in [package.json](./package.json).

## Backend integration

The frontend communicates with the NestJS backend over HTTP using the shared Axios API client. The backend is responsible for data persistence, validation, authentication, authorization, inventory checks, pricing, and business rules. The frontend is responsible for presenting the storefront experience and coordinating API requests and UI state.

### Backend capabilities consumed by the storefront

- **Authentication and accounts:** signup, email verification, login, Google sign-in, refresh-token flow, logout, profile, and session endpoints.
- **Catalog:** product listing and details, categories, and brands.
- **Shopping cart:** fetch cart, add an item, update item quantity, and remove an item.
- **Reviews:** product reviews, review summaries, and authenticated review creation/management.
- **Coupons:** coupon validation and application flows.
- **Orders:** order creation, customer order history, and order details.

The backend also has admin-protected management endpoints. This repository is the storefront frontend; it does not represent the separate backend administration application.

### API route examples

The backend currently exposes the following route families (there is no global route prefix):

| Feature | Example endpoint | Purpose |
| --- | --- | --- |
| Products | `GET /product` | List/filter products |
| Product details | `GET /product/:id` | Fetch one product |
| Categories | `GET /category` | List categories |
| Brands | `GET /brand` | List brands |
| Cart | `GET /cart` | Fetch the authenticated user's cart |
| Cart | `POST /cart/add-to-cart` | Add a product |
| Cart | `PATCH /cart/update-cart/:productId` | Update quantity |
| Cart | `DELETE /cart/remove-item/:productId` | Remove an item |
| Reviews | `GET /review/product/:productId` | List product reviews |
| Review summary | `GET /review/product/:productId/summary` | Fetch rating summary |
| Orders | `POST /order/create-order` | Create an order |

For the complete and authoritative endpoint list, DTO requirements, and response examples, refer to the backend's [API.md](https://github.com/wagih-2001/E-commerce-nest/blob/main/docs/API.md).

### API response handling

The backend uses a global response interceptor. Typical successful responses include `success`, `statusCode`, and `data`, and paginated endpoints may also include `pagination`. The exact nesting can vary by endpoint, so frontend services should follow the documented contract for each route rather than assuming every response has an identical shape.

### Authentication and cookies

The backend issues short-lived access tokens and stores refresh tokens in an **HttpOnly cookie**. Browser requests that need the refresh-token cookie must send credentials. The frontend API client is configured for credentialed requests; the backend must allow the frontend origin through its `CORS_ORIGIN` configuration.

For local development, run the frontend and backend on their configured local ports and allow the frontend origin in the backend CORS settings. For deployed environments, configure the frontend API URL and backend CORS origin to match the deployed domains. Cross-site cookie settings must also be compatible with HTTPS and the backend's `COOKIE_SAME_SITE` configuration.

## Features

The storefront is being developed in cohesive feature modules. Current implementation and progress should be checked in the source code; the roadmap includes:

- Product listing with search, sorting, pagination, and catalog filters.
- Product details with image gallery, pricing, stock availability, and reviews.
- Shopping cart with quantity management and item removal.
- Authentication and customer account flows.
- Coupon and checkout workflows.
- Customer order history and order details.

Feature availability may evolve as the frontend implementation progresses. The backend's capability does not imply that every corresponding frontend screen is already complete.

## Getting started

### Prerequisites

- Node.js 22 or a compatible supported Node.js release.
- npm.
- Access to a running instance of the [NestJS backend](https://github.com/wagih-2001/E-commerce-nest).
- Backend dependencies and environment variables configured as described in its README.

### 1. Clone the frontend

```bash
git clone https://github.com/wagih-2001/E-commerce-Store.git
cd E-commerce-Store
npm install
```

### 2. Configure the backend URL

Create a local `.env.local` file in the frontend project root and set the API base URL to the backend origin:

```env
NEXT_PUBLIC_API_URL=http://localhost:3040
```

Use the actual URL of your deployed backend when deploying the frontend. Do not add a trailing slash unless the shared API client explicitly expects one.

> **Configuration note:** `NEXT_PUBLIC_API_URL` is the recommended variable name for the public API origin. Confirm that it matches the environment variable read by `src/shared/api` (or the project's API client configuration) in your current checkout. Do not commit real secrets or private environment files.

### 3. Run the frontend

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm run start
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest test suite once |
| `npm run test:watch` | Run Vitest in watch mode |

## Project organization

The application follows a feature-oriented structure, separating reusable application infrastructure from domain features. The exact tree may change as features are added; the main areas include:

- `src/app` — Next.js App Router routes and layouts.
- `src/features` — domain features such as products, cart, reviews, authentication, and checkout.
- `src/shared` — shared API client, query keys, types, and reusable utilities.
- `src/providers` — application-level providers such as TanStack Query and theme providers.

Keep API calls in feature services and expose server state through feature hooks. This keeps UI components focused on rendering and user interactions while API and query behavior remains consistent.

## Backend repository and documentation

- **Backend source:** https://github.com/wagih-2001/E-commerce-nest
- **Backend API reference:** https://github.com/wagih-2001/E-commerce-nest/blob/main/docs/API.md
- **Backend setup and environment configuration:** https://github.com/wagih-2001/E-commerce-nest#readme

The backend README documents required services and configuration, including MongoDB, Redis, Cloudinary, SMTP, JWT secrets, and optional Google OAuth settings. Follow that documentation to run the API locally.

## Security notes

- Never commit `.env`, `.env.local`, API secrets, database credentials, JWT secrets, or Cloudinary credentials.
- Do not expose refresh tokens to frontend JavaScript; the backend sets them as HttpOnly cookies.
- Configure backend CORS to allow only the frontend origins that should access the API.
- Keep authorization and business-rule enforcement on the backend. Hiding a button in the frontend is not an access-control mechanism.

## Author

**Wagih Ahmed**

- GitHub: [@wagih-2001](https://github.com/wagih-2001)
- Portfolio: https://portfolio-flax-mu-65.vercel.app/
- LinkedIn: https://www.linkedin.com/in/wagih-ahmed12/

---

**Project relationship:** E-commerce Store is the frontend client for the [E-commerce NestJS Backend](https://github.com/wagih-2001/E-commerce-nest). Both repositories form the frontend and backend parts of the same e-commerce system.
