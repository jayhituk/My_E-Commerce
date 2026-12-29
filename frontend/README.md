# JK Gift Store API

React/Vite storefront with an Express and MongoDB API for gift products, carts,
orders, payments, OTP-based accounts, Google OAuth, and admin management.

## Run locally

From the repository root, configure the backend environment in
`backend/.env`, then run each app in its own terminal:

```bash
cd backend
npm install
npm start
```

```bash
cd frontend
npm install
npm run dev
```

In Windows PowerShell, use `npm.cmd` if script execution blocks `npm`.

| Variable | Required for | Purpose |
| --- | --- | --- |
| `PORT` | No | Backend HTTP port; defaults to `4000`. |
| `DB_CONNECT` | Yes | MongoDB connection string; the app selects database `chat_app`. |
| `JWT_SECRET` | Yes | Signs and verifies user/admin access tokens. |
| `EMAIL_USER`, `EMAIL_PASS` | Email/OTP | Gmail SMTP credentials used for account and password OTPs. |
| `FRONTEND_URL` | Google OAuth | Frontend URL used by OAuth callback redirects. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` | Google OAuth | Passport Google OAuth configuration. |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Media uploads | Cloudinary image/video uploads for products, categories, and custom cart images. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Online payments | Creates Razorpay orders and verifies payment signatures. |

Keep secrets in `../backend/.env` (relative to this README) and do not commit
them. The frontend's API base URL is currently hard-coded as
`http://localhost:4000` in
`src/api/axios.js`.

## Frontend page routes

Routes are declared in `src/App.jsx`.

| Page path | Purpose |
| --- | --- |
| `/` | Store home |
| `/oauth-success` | OAuth login completion |
| `/login` | Unified user/admin login |
| `/admin/login` | Compatibility alias for the unified login page |
| `/register` | User registration |
| `/forgot-password` | Password recovery |
| `/reset-password` | Password recovery/reset UI |
| `/profile` | User profile |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Checkout |
| `/orders` | User orders |
| `/order-tracking/:id` | Order tracking |
| `/order-bill/:id` | Order bill |
| `/admin/products/new` | Create product |
| `/admin/products/edit/:id` | Edit product |
| `/admin/orders` | Admin order management |
| `/admin/users` | Customer/admin management |

## Backend API

Base URL: `http://localhost:4000`. Route prefixes are mounted in
`../backend/server.js`. Protected requests use
`Authorization: Bearer <token>`; the frontend stores user and admin tokens
separately as `userToken` and `adminToken`.
There is currently no backend `/` or `/health` route.

## Endpoint index

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | No | Unified user/admin login |
| `GET` | `/api/auth/google` | No | Start Google OAuth |
| `GET` | `/api/auth/google/callback` | OAuth callback | Finish Google OAuth and redirect |
| `POST` | `/users/register` | No | Register a user |
| `POST` | `/users/login` | No | Legacy user-only login |
| `POST` | `/users/verify-otp` | No | Verify user email/phone OTP |
| `POST` | `/users/send-otp` | No | Send phone OTP |
| `POST` | `/users/forgot-password` | No | Send password-reset OTP |
| `POST` | `/users/reset-password` | No | Reset a user password |
| `GET` | `/users/profile` | User token | Get user profile |
| `PUT` | `/users/profile` | User token | Update user profile |
| `GET` | `/users/products` | User token | Get products through the user router |
| `POST` | `/users/addresses` | User token | Add embedded user address |
| `PUT` | `/users/addresses/:addressId` | User token | Update embedded user address |
| `DELETE` | `/users/addresses/:addressId` | User token | Delete embedded user address |
| `POST` | `/admin/login` | No | Legacy admin-only login |
| `POST` | `/admin/verify-otp` | No | Verify admin OTP |
| `GET` | `/admin/profile` | Admin token | Get admin profile |
| `GET` | `/admin/customers` | Admin token | List/search customers |
| `GET` | `/admin/customers/:id` | Admin token | Get customer |
| `PUT` | `/admin/customers/:id` | Admin token | Update customer |
| `PATCH` | `/admin/customers/:id/block` | Admin token | Toggle customer block |
| `DELETE` | `/admin/customers/:id` | Admin token | Delete customer |
| `GET` | `/admin/admins` | Admin token | List/search admins |
| `GET` | `/admin/admins/:id` | Admin token | Get admin |
| `PUT` | `/admin/admins/:id` | Superadmin token | Update admin |
| `PATCH` | `/admin/admins/:id/block` | Superadmin token | Toggle admin block |
| `DELETE` | `/admin/admins/:id` | Superadmin token | Delete admin |
| `GET` | `/products` | No | List products |
| `GET` | `/products/:id` | No | Get product |
| `POST` | `/products` | Admin token | Create product |
| `PUT` | `/products/:id` | Admin token | Update product |
| `DELETE` | `/products/:id` | Admin token | Delete product |
| `GET` | `/categories` | No | List active categories |
| `POST` | `/categories` | Admin token | Create category |
| `PUT` | `/categories/:id` | Admin token | Update category |
| `DELETE` | `/categories/:id` | Admin token | Deactivate category |
| `GET` | `/cart` | User token | Get cart |
| `POST` | `/cart/add` | User token | Add cart item |
| `PUT` | `/cart/item/:itemId` | User token | Change item quantity |
| `DELETE` | `/cart/item/:itemId` | User token | Remove cart item |
| `DELETE` | `/cart/clear` | User token | Empty cart |
| `POST` | `/orders/place` | User token | Place a COD/cart order |
| `GET` | `/orders/my` | User token | List current user's orders |
| `GET` | `/orders/:id` | User token | Get current user's order |
| `GET` | `/orders/admin/all` | Admin token | List/filter all orders |
| `PUT` | `/orders/admin/:id/status` | Admin token | Update order status/tracking |
| `POST` | `/address` | User token | Create standalone address |
| `GET` | `/address` | User token | List standalone addresses |
| `PUT` | `/address/:id` | User token | Update standalone address |
| `DELETE` | `/address/:id` | User token | Delete standalone address |
| `POST` | `/payment/create-order` | User token | Create Razorpay order |
| `POST` | `/payment/verify` | User token | Verify Razorpay signature |

## Authentication

Protected API calls require an `Authorization: Bearer <JWT>` header. User and
admin JWTs are signed with `JWT_SECRET` and expire after 24 hours. Admin tokens
include an admin token type; admin routes reject user tokens. Blocked users and
blocked/deactivated admins cannot access protected routes.

The unified login endpoint checks the admin collection first, then the user
collection. A successful response includes `type` (`admin` or `user`), `role`,
`token`, and the corresponding `admin` or `user` object. An unverified account
returns HTTP `403` with `needsVerification`, `type`, and `role`.

## Register a user

`POST /users/register` accepts JSON and creates an account before sending an
email OTP. Required model fields include `fullName.firstname`, `email`,
`password`, and `PhoneNumber`; the first name must be at least three characters
and the phone number at least ten characters.

```json
{
  "fullName": {
    "firstname": "Asha",
    "lastname": "Shah"
  },
  "email": "asha@example.com",
  "password": "examplePassword123",
  "PhoneNumber": "9876543210"
}
```

`201 Created` returns a message, token, and user object. Password, OTP, and OTP
expiry fields are removed from the returned object. Duplicate email returns
`409`; model or email workflow failures may return `500`.

## Verify OTP and log in

User OTP verification uses `POST /users/verify-otp`:

```json
{
  "email": "asha@example.com",
  "otp": "123456"
}
```

The endpoint also accepts `{ "phone": "...", "otp": "..." }`. A successful
verification returns a user token. OTPs expire after ten minutes.

The frontend login form uses `POST /api/auth/login`:

```json
{
  "email": "asha@example.com",
  "password": "examplePassword123"
}
```

Successful responses identify the account type, for example:

```json
{
  "success": true,
  "type": "user",
  "role": "user",
  "token": "<JWT>",
  "user": {}
}
```

Admin login returns `type: "admin"` and an `admin` object instead. Invalid
credentials return `401`; an unverified account returns `403` and triggers
the role-specific OTP flow. `POST /users/login` and `POST /admin/login` remain
available as legacy login endpoints.

## Password recovery

1. Send `POST /users/forgot-password` with `{ "email": "asha@example.com" }`.
2. Send `POST /users/reset-password` with the email, emailed OTP, and new
   password:

```json
{
  "email": "asha@example.com",
  "otp": "123456",
  "newPassword": "aDifferentPassword123"
}
```

The reset OTP expires after ten minutes. Successful reset returns a message;
invalid or expired OTP returns `400`.

## Products and categories

Product listing and detail are public. Product create/update/delete and all
category mutations require an admin token. Product create/update use multipart
form data with up to five `images` and two `videos`; nested fields such as
`occasions`, `recipients`, `tags`, `variants`, `giftOptions`, and
`customizationOptions` may be sent as JSON strings. Product records require a
name, description, slug, price, stock, and category.

Category create/update accepts `name`, optional `description`, and an optional
multipart `image`. Category deletion is a soft delete (`isActive: false`).

## Cart and orders

Add a cart item with `POST /cart/add`:

```json
{
  "productId": "<product-id>",
  "quantity": 1,
  "variantLabel": null,
  "customizationData": {
    "customText": "",
    "giftMessage": "",
    "includeGiftWrap": false
  }
}
```

`customImages` may be uploaded as multipart files (up to five). Cart prices are
calculated by the backend from product price, variant, customization, and gift
wrap options.

`POST /orders/place` creates a COD order from the authenticated user's cart.
Provide `shippingAddress` with `recipientName`, `recipientPhone`, `street`,
`city`, `state`, and `pincode`; `paymentMethod` defaults to `COD`. The server
checks stock, creates the order, decrements stock, and clears the cart.

Online checkout uses `POST /payment/create-order` with `items`,
`shippingAddress`, and optional `deliveryCharge`. The server recalculates
prices from product records and returns Razorpay order data. After checkout,
send `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature` to
`POST /payment/verify`.

Admin order status updates accept any supplied fields from `orderStatus`,
`paymentStatus`, `currentLocation`, and `note`. Supported order statuses are
`Placed`, `Customizing`, `Packed`, `Shipped`, `Delivered`, and `Cancelled`.

## Addresses

Two authenticated address APIs currently exist:

- `/users/addresses` stores addresses inside the user document and is used by
  the frontend profile and checkout.
- `/address` stores standalone address documents through `AddressModel`.

Both accept recipient name/phone, street, city, state, and pincode. The
standalone address API also accepts `label` and `isDefault`. These APIs are
separate storage paths; an address created through one is not automatically
visible through the other.

## Admin customer management

All `/admin/customers` and `/admin/admins` routes require an admin JWT.
Customer operations support listing/search, reading, updating, blocking, and
deleting. Admin update/block/delete operations additionally require a
`superadmin` role. Admin creation is not exposed by the current router.

## Frontend integration

Frontend routes are declared in `src/App.jsx`. `/login` and `/admin/login`
render the same unified login page. Successful user login goes to `/`; admin
login goes to `/admin/orders`. `GET /api/auth/google` begins Google OAuth and
the callback redirects to `/oauth-success`.