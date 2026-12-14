# SalamaSphere — Evidence Inventory

Actual recovered evidence files (45-file evidence set, commit `664e323`). Paths are relative to
`day_2_project_evidence/01_salamasphere/`. Use synthetic/test data only; never commit secrets or
real survivor records.

## Demonstrations

| File | Description | Status |
|---|---|---|
| `demonstrations/Full_demo.mp4` | Full SalamaSphere demonstration | Present — linked from portfolio |
| `ble/ble_connection&audiotransfer.mp4` | BLE connection / audio-transfer recording (URL-encode `&` as `%26`) | **Flagged:** byte-identical to `Full_demo.mp4` (same SHA-256) — owner to confirm replaces/distinct recording needed |

## Wearable (`wearable/`)

| File | Description | Status |
|---|---|---|
| `wearable/full_wiring.jpg`, `wearable/full_wiring1.jpg` | ESP32-S3 wearable wiring/overview | Present — `full_wiring.jpg` shown on portfolio |
| `wearable/microphone_module.jpg` | INMP441 microphone module | Present — shown on portfolio |
| `wearable/sd_module.jpg`, `wearable/resistor.jpg`, `wearable/side_board.jpg` | microSD module, resistor, board side views | Present |

## Mobile application (`mobile_app/`)

| File | Description | Status |
|---|---|---|
| `mobile_app/Homepage.jpg` | Flutter app home screen | Present — main project-card image |
| `mobile_app/evidence.jpg` | Evidence screen | Present — shown on portfolio |
| `mobile_app/Account_management.jpg`, `mobile_app/Admin_dashboard.jpg`, `mobile_app/Assign_case.jpg`, `mobile_app/Authority_dashboard.jpg`, `mobile_app/Authority_dashboard1.jpg`, `mobile_app/Authorityincident_dashboard.jpg`, `mobile_app/Trusted_contacts.jpg`, `mobile_app/add_contact.jpg`, `mobile_app/admin_dashboard1.jpg`, `mobile_app/admin_incidentdashboard.jpg`, `mobile_app/document_verification.jpg`, `mobile_app/incident_details.jpg`, `mobile_app/log_out.jpg`, `mobile_app/notification_list.jpg`, `mobile_app/notifications_page.jpg`, `mobile_app/profile.jpg`, `mobile_app/sms.jpg`, `mobile_app/upload_evidence.jpg` | Additional Flutter app screens | Present |

## Test outcomes recorded in case study

- SOS activation, microphone recording, microSD WAV save/playback, Android BLE connection, SOS JSON event and recording metadata: **previously passed in development**.
- Flutter ↔ Django ↔ database communication: **reported successful by developer**.
- BLE audio-file transfer: **implemented and tested successfully** — audio recorded on the wearable transfers over BLE to the mobile application, incidents are created in the app and backend, trusted contacts consent to notifications, and automated calls/SMS with location links are sent. (An earlier acknowledgement failure during development was resolved and is no longer the project status.)
- No dedicated backend screenshots exist yet (`backend/` holds guidance only).

## Repositories

- Backend and wearable: https://github.com/Bradeveloper-254/SalamaSphere
- Flutter app: https://github.com/Bradeveloper-254/SalamaSphere_Flutter
