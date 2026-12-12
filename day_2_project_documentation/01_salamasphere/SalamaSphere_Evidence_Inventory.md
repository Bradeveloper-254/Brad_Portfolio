# SalamaSphere — Evidence Inventory

Replace each TODO with the evidence filename, capture date, test outcome and short explanation. Use synthetic/test data only.

| Evidence | Suggested file | Status |
|---|---|---|
| ESP32-S3 wearable overview | wearable/01_wearable_overview.jpg | TODO |
| SOS activation test | wearable/02_sos_activation.mp4 | Previously passed in development |
| INMP441 and microSD setup | wearable/03_audio_hardware.jpg | TODO |
| WAV recording and playback | wearable/04_wav_recording.mp4 | Previously passed in development |
| Flutter app screens | mobile_app/01_app_screenshots/ | TODO |
| Android BLE connection | ble/01_ble_connection.mp4 | Previously passed in development |
| SOS JSON and recording metadata | ble/02_sos_event_metadata.png | Previously passed in development |
| Audio file transfer | ble/03_audio_transfer_test.mp4 | Retest required; earlier ACK failure observed |
| Backend API response | backend/01_incident_api.png | TODO |
| Evidence integrity result | backend/02_evidence_integrity.png | TODO |
| End-to-end demonstration | demonstrations/01_end_to_end_demo.mp4 | TODO |

## Repositories
- Backend and wearable: https://github.com/Bradeveloper-254/SalamaSphere
- Flutter app: https://github.com/Bradeveloper-254/SalamaSphere_Flutter

## Evidence handling
Never commit API keys, tokens, private keys, environment files, real survivor records or unredacted personal information. Record firmware/app versions and exact test outcomes.
