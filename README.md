# rest-api-express-mongo-jwt

Sample REST API built with Express and MongoDB demonstrating:
- JWT authentication
- Role-based access control (user/admin)
- CRUD endpoints for a `Product` resource
- Basic project scaffold

## Quick start

1. Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run (development):
   ```bash
   npm run dev
   ```
4. API endpoints:
   - `POST /api/auth/register` - register user (role defaults to "user")
   - `POST /api/auth/login` - login -> returns JWT
   - `GET /api/products` - list products (public)
   - `GET /api/products/:id` - get product (public)
   - `POST /api/products` - create product (protected: admin)
   - `PUT /api/products/:id` - update product (protected: admin)
   - `DELETE /api/products/:id` - delete product (protected: admin)

## Notes
- This is a minimal scaffold for learning and freelancing practice. Extend as needed.
