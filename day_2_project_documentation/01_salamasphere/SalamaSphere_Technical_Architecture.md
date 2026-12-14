# SalamaSphere — Technical Architecture

## System summary
SalamaSphere (internally named AI-GBVT in the backend repository) is an offline-first incident logging and digital-evidence prototype for survivors of technology-facilitated gender-based violence (TFGBV).

## High-level architecture
1. **Wearable:** ESP32-S3 firmware, SOS button, INMP441 I2S microphone, microSD storage, WAV recording and BLE communication.
2. **Mobile:** Flutter/Dart Android client receives wearable events, queues incident details/audio locally, captures phone GPS when an SOS is received, and synchronizes with the backend.
3. **Backend:** Python, Django, Django REST Framework and PostgreSQL provide authenticated incident/evidence APIs.
4. **Evidence protection:** Repositories document AES-256-GCM encryption for local mobile evidence and encrypted backend evidence storage, plus SHA-256 integrity verification. Configuration and threat model require review before production.
5. **Notifications:** Configurable SMS/voice providers for authorized trusted contacts. Provider acceptance does not prove delivery.

## Main data flow
SOS long press → ESP32 creates event and records audio → BLE sends event/metadata to Flutter → Flutter queues incident/audio locally → authenticated HTTPS request to Django API → backend stores incident/evidence and verifies integrity → configured notification workflow processes eligible trusted contacts.

## BLE and audio transfer
The backend README identifies SalamaSphere_device/firmware/production/salamasphere_wearable.ino (firmware v1.4.2, NimBLE-Arduino 2.5.1) as canonical firmware and says the Flutter repository contains a mirror. The documented protocol supports LIST/GET, framed chunks, cumulative ACKs and whole-file CRC-32 verification. The older ble_communication sketch is a legacy protocol and is not compatible with the current Flutter BLE client.

BLE audio-file transfer from the wearable to the Flutter application has been implemented and tested successfully, completing the wearable-to-mobile flow together with incident creation, trusted-contact consent and automated call/SMS alerts with location links.

## Technologies
- ESP32-S3, Arduino/C++, NimBLE-Arduino, BLE
- INMP441 microphone, microSD, WAV
- Flutter, Dart, Android
- Python, Django, Django REST Framework, PostgreSQL
- SQLite-backed local queue, Android secure storage, GPS
- AES-256-GCM, SHA-256, CRC-32, HTTPS

## Repositories
- Backend and wearable: https://github.com/Bradeveloper-254/SalamaSphere
- Flutter client: https://github.com/Bradeveloper-254/SalamaSphere_Flutter

## Limitations
- BLE reception requires the Flutter app to be running and connected; the client README says there is no Android foreground service for monitoring after app termination.
- SMS/voice delivery depends on the configured notification provider and network coverage.
- This prototype is not a guaranteed emergency-response service.
- The Kiswahili offensive-language classifier is a separate research prototype, not a TFGBV detector and not integrated into the app.
