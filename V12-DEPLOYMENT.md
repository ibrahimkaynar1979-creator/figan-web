# 22 Yayınevi — Zümrüt V12 (20.12.2026)
Independent preview branch; original production and earlier deployments are not promoted or modified.
- Fontsource packages provide local fonts, eliminating the production build Google Fonts fetch.
- Application route: /basvuru; private management: /panel/basvurular.
- Requires DATABASE_URL, AUDIOBOOK_ADMIN_PIN and PUBLISHING_APPLICATION_SECRET_V12 (64 hex; branch-specific, sensitive). Never log or commit these values. Preserve the encryption key and migrate encrypted records before changing it. 
- Isolated tables: publishing_applications_v12, publishing_rate_v12. Does not modify existing reader/audio tables.
- Optional PDF/DOCX/TXT upload max 2 MiB; app-level AES-256-GCM encryption; attachment download only in authenticated admin. No malware scanning or rendering of submitted files: treat attachments as untrusted. 
- Review and manual payment tracking only; this is not a payment gateway. Merchant onboarding, real payment provider credentials, legal review, retention/deletion and security testing are necessary before public commercial rollout.
