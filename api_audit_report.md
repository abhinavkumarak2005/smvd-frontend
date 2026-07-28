# API Implementation Audit Report (Backend vs Frontend)

This report details every API endpoint that exists in the FastAPI backend and checks if it is actively being called by the Next.js frontend UI.

## Summary
Currently, the frontend is mostly functioning as a **static UI prototype**. Almost all API calls are yet to be wired up. This is by design, as the UI was built using placeholder data (mock variables) to finalize the design before integrating the real data in Phases 2 and 3.

**Total Backend Endpoints**: ~45
**Endpoints Wired in Frontend**: 1

---

## 🟢 Authentication (1/6 wired)
| Endpoint | Method | Frontend Implementation |
|---|---|---|
| `/api/v1/auth/login` | `POST` | **✅ Implemented** (in `auth-store.ts` for Admin login) |
| `/api/v1/auth/refresh` | `POST` | ❌ Not implemented |
| `/api/v1/auth/otp/send` | `POST` | ❌ Not implemented (Skipped for now per instructions) |
| `/api/v1/auth/otp/verify` | `POST` | ❌ Not implemented (Skipped for now per instructions) |
| `/api/v1/auth/admin/login` | `POST` | ❌ Not implemented (2FA flow not active) |
| `/api/v1/auth/admin/verify-2fa` | `POST` | ❌ Not implemented (2FA flow not active) |

## 🔴 Public Temple Site (0/7 wired)
| Endpoint | Method | Frontend Implementation |
|---|---|---|
| `/api/v1/services` | `GET` | ❌ UI uses hardcoded services (`MOCK_SERVICES`) |
| `/api/v1/services/{id}` | `GET` | ❌ UI uses hardcoded data |
| `/api/v1/notices` | `GET` | ❌ UI uses hardcoded notices |
| `/api/v1/availability` | `GET` | ❌ Booking modal uses dummy availability |
| `/api/v1/e-undiyal/initiate` | `POST` | ❌ UI uses a dummy Razorpay flow |
| `/api/v1/e-undiyal/{id}` | `GET` | ❌ Not implemented |
| `/api/v1/e-undiyal` | `GET` | ❌ Not implemented |

## 🔴 Admin Dashboard (0/32 wired)

All admin pages currently display placeholder arrays defined at the top of their respective React component files. The real `api.get()` calls are written as comments waiting to be uncommented.

### Dashboard & Reports
| Endpoint | Method | Frontend Implementation |
|---|---|---|
| `/api/v1/admin/reports/dashboard` | `GET` | ❌ Uses `MOCK_KPIS` |
| `/api/v1/admin/reports/daily` | `GET` | ❌ Not implemented |
| `/api/v1/admin/reports/weekly` | `GET` | ❌ Not implemented |
| `/api/v1/admin/reports/monthly` | `GET` | ❌ Not implemented |
| `/api/v1/admin/reports/occupancy` | `GET` | ❌ Not implemented |
| `/api/v1/admin/reports/certificates` | `GET` | ❌ Not implemented |
| `/api/v1/admin/reports/audit-log` | `GET` | ❌ Not implemented |

### Bookings
| Endpoint | Method | Frontend Implementation |
|---|---|---|
| `/api/v1/admin/bookings` | `GET` | ❌ Uses `MOCK_BOOKINGS` array |
| `/api/v1/admin/bookings/pending-approvals`| `GET` | ❌ Not implemented |
| `/api/v1/admin/bookings/{id}` | `GET` | ❌ Uses mock booking detail object |
| `/api/v1/admin/bookings/{id}/approve` | `POST` | ❌ Button does nothing |
| `/api/v1/admin/bookings/{id}/reject` | `POST` | ❌ Button does nothing |
| `/api/v1/admin/bookings/{id}/cancel` | `POST` | ❌ Button does nothing |

### Calendar & Inventory
| Endpoint | Method | Frontend Implementation |
|---|---|---|
| `/api/v1/admin/calendar` (CRUD) | `GET`/`POST`/`DELETE` | ❌ Uses `MOCK_CALENDAR` state |
| `/api/v1/admin/inventory` | `GET` | ❌ Uses `MOCK_INVENTORY` |
| `/api/v1/admin/inventory/{id}/block` | `PATCH` | ❌ Button does nothing |
| `/api/v1/admin/inventory/{id}/capacity` | `PATCH` | ❌ Not implemented |

### Notices & Services (Admin CRUD)
| Endpoint | Method | Frontend Implementation |
|---|---|---|
| `/api/v1/admin/notices` (CRUD) | `GET`/`POST`/`PUT`/`DELETE` | ❌ Uses `MOCK_NOTICES` |
| `/api/v1/admin/notices/{id}/activate` | `PATCH` | ❌ Modifies local state only |
| `/api/v1/admin/services` (CRUD) | `GET`/`POST`/`PUT` | ❌ Uses `MOCK_SERVICES` |

### Certificates & E-Undiyal
| Endpoint | Method | Frontend Implementation |
|---|---|---|
| `/api/v1/admin/e-undiyal` | `GET` | ❌ Uses `MOCK_DONATIONS` |
| `/api/v1/admin/e-undiyal/{id}` | `GET` | ❌ Not implemented |
| `/api/v1/admin/certificates` (CRUD) | `GET`/`POST` | ❌ Not implemented |

---

## Conclusion
Phase 1 (Auth UI and Admin structural layout) and Phase 4 (Admin Design System) are complete on the frontend.
**Phase 2 and 3 (Wiring it all up) are exactly what need to happen next.** All the beautiful UI elements you see are waiting to be hooked up to the robust FastAPI architecture you have already built.
