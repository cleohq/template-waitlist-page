// Cleo install manifest — auto-generated. Spec §8.
//
// Records every Cleo module installed into this repo, including the
// version, the components materialised, the routes added, the env
// vars required at deploy time, and the database migrations applied.
//
// Future Cleo workers READ this file to avoid re-installing a module
// that's already present, to surface missing env vars before deploy,
// and to skip overlapping component work.
//
// Edit by hand only when you know what you're doing — re-running the
// module installer is the supported way to update this file.

export interface InstalledModuleEntry {
  id: string
  version: string
  installedAt: string
  installedByTaskId?: string
  components: string[]
  routes: string[]
  envVars: string[]
  migrations: string[]
}

export const installedModules: InstalledModuleEntry[] = [
  {
    "id": "marketing-page",
    "version": "1.0.0",
    "installedAt": "2026-07-13T06:04:03.846Z",
    "components": [
      "marketing-header",
      "mobile-nav-drawer",
      "hero-product",
      "feature-grid",
      "social-proof-strip",
      "pricing-table",
      "faq-accordion",
      "final-cta",
      "footer",
      "button-styles",
      "section-header"
    ],
    "routes": [
      "/"
    ],
    "envVars": [],
    "migrations": []
  },
  {
    "id": "testimonials-social-proof",
    "version": "1.0.0",
    "installedAt": "2026-07-13T06:04:03.859Z",
    "components": [
      "social-proof-strip"
    ],
    "routes": [],
    "envVars": [],
    "migrations": []
  },
  {
    "id": "pricing-page",
    "version": "1.0.0",
    "installedAt": "2026-07-13T06:04:03.866Z",
    "components": [
      "pricing-table",
      "subscription-plan-selector",
      "checkout-button",
      "faq-accordion",
      "final-cta",
      "button-styles",
      "section-header"
    ],
    "routes": [
      "/pricing"
    ],
    "envVars": [],
    "migrations": []
  },
  {
    "id": "notifications-toasts",
    "version": "1.0.0",
    "installedAt": "2026-07-13T06:04:03.878Z",
    "components": [
      "toast-provider",
      "confirm-dialog"
    ],
    "routes": [],
    "envVars": [],
    "migrations": []
  },
  {
    "id": "contact-lead-capture",
    "version": "1.0.0",
    "installedAt": "2026-07-13T06:04:03.878Z",
    "components": [
      "enquiry-form",
      "validation-message",
      "toast-provider"
    ],
    "routes": [
      "/contact"
    ],
    "envVars": [],
    "migrations": []
  }
]
