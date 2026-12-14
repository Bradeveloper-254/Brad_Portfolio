# SalamaSphere — Project Case Study

**Project type:** Offline-first safety and digital-evidence prototype  
**Developer:** Bradley Minyata (solo developer)  
**Repositories:** [Backend and wearable](https://github.com/Bradeveloper-254/SalamaSphere) · [Flutter client](https://github.com/Bradeveloper-254/SalamaSphere_Flutter)

## 1. Background
SalamaSphere (internally named AI-GBVT in the backend repository) explores ways to help people affected by technology-facilitated gender-based violence (TFGBV) document incidents and preserve supporting digital evidence. The prototype combines a wearable SOS device, Android application and server-side evidence services.

## 2. Problem
During a threatening situation, a person may be unable to safely reach or operate a phone. Incident details and supporting audio can be difficult to capture, preserve, transfer and review, especially when network connectivity is unreliable.

## 3. Proposed solution
An ESP32-S3 wearable provides a long-press SOS trigger and records audio to microSD. It communicates with a Flutter Android client over Bluetooth Low Energy (BLE). The mobile client can queue incident details and audio locally, capture phone location when an SOS is received, and synchronize with the Django backend over HTTPS. The backend provides incident/evidence APIs, encrypted evidence storage, SHA-256 integrity verification, transcript retrieval/review and trusted-contact notification workflows.

## 4. System architecture
- **Wearable:** ESP32-S3, SOS button, INMP441 I2S microphone, microSD and BLE firmware.
- **Mobile:** Flutter/Dart Android application for BLE communication, local queuing and backend synchronization.
- **Backend:** Python, Django, Django REST Framework and PostgreSQL.
- **Evidence/security:** Repositories document AES-256-GCM encryption for local mobile evidence and encrypted backend evidence storage, plus SHA-256 integrity verification.
- **Notifications:** Configurable SMS/voice providers for authorized trusted contacts. Provider acceptance is not proof of delivery.

## 5. Technologies
ESP32-S3, Arduino/C++, NimBLE-Arduino, BLE, INMP441, microSD, WAV, Flutter, Dart, Android, Python, Django, Django REST Framework, PostgreSQL, SQLite-backed local queue, Android secure storage, GPS, AES-256-GCM, SHA-256, CRC-32 and HTTPS.

## 6. Features and implementation status
- Backend README lists incident/evidence APIs, encrypted evidence storage, SHA-256 verification, transcript retrieval/review, SOS notification workflows, backend tests and ESP32 firmware as implemented in that repository.
- Previously completed development tests include wearable long-press SOS activation, event/timestamp generation, microphone recording, microSD WAV save/playback, Android BLE connection, SOS JSON event and recording metadata.
- The Flutter repository documents BLE SOS/audio reception, LIST/GET file operations, framed chunks, cumulative ACKs, CRC-32 checks, local encryption, offline retry, GPS capture and HTTPS synchronization.
- **Current verified status:** the wearable prototype is fully working end-to-end — SOS activation, audio recording and local storage, successful BLE audio-file transfer to the mobile application, incident creation in the application and backend, trusted-contact addition and consent, and automated phone calls and SMS (with a location link) to consenting trusted contacts. An earlier BLE acknowledgement issue was resolved during development and is no longer the project status.
- The Kiswahili offensive-language classifier is a separate research prototype, not a TFGBV detector and not integrated into the application.
- The mobile README states BLE reception requires the app to be running and connected; no Android foreground service monitors the wearable after app termination.
- The prototype is not a guaranteed emergency-response service.

## 7. Individual contribution
Bradley Minyata developed the project independently, including wearable firmware/hardware integration, Flutter mobile client, Django backend integration, testing, debugging and documentation.

## 8. Challenges
Key engineering challenges include integrating embedded firmware with Android BLE, transferring audio reliably with chunking and acknowledgements, managing offline queues and synchronization, protecting sensitive evidence, and distinguishing provider submission from confirmed notification delivery.

## 9. Evidence and links
Capture sanitized evidence of the wearable, SOS activation, microphone/microSD test, Flutter screens, BLE connection, backend API responses, evidence-integrity checks and an end-to-end demonstration. Use synthetic data only.

- [Backend and wearable repository](https://github.com/Bradeveloper-254/SalamaSphere)
- [Flutter Android repository](https://github.com/Bradeveloper-254/SalamaSphere_Flutter)

## 10. Status and next steps
The wearable-to-mobile system is fully working: SOS activation, recording, local storage, BLE audio transfer, incident creation in the app and backend, trusted-contact consent, and automated calls/SMS with location links have all been implemented and tested. The developer reports successful Flutter–Django–database communication. Future work includes reliability testing, background BLE strategy, security/privacy review, deployment hardening and ethically governed research before making any TFGBV-specific AI claims.
