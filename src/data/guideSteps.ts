import { GuideStep, Phase } from '../types/guide';

export const PHASES: Phase[] = [
  {
    id: 'phase-1',
    phaseNumber: 1,
    title: 'Developer Account & Identity Verification',
    shortTitle: 'Account & Verification',
    description: 'Set up your Google Play Developer account, complete DUNS or personal identity verification, and configure payment profiles.',
    iconName: 'UserCheck',
    stepCount: 3,
  },
  {
    id: 'phase-2',
    phaseNumber: 2,
    title: 'Technical Requirements & App Build (2026)',
    shortTitle: 'Technical & Build',
    description: 'Prepare your App Bundle (.aab), target Android 15 (API 35+), ensure 16 KB memory page size alignment, and set up Play App Signing.',
    iconName: 'Code2',
    stepCount: 4,
  },
  {
    id: 'phase-3',
    phaseNumber: 3,
    title: 'Play Console App Creation & General Setup',
    shortTitle: 'Console Setup',
    description: 'Initialize your application in Google Play Console, choose app category, pricing structure, and primary localization.',
    iconName: 'LayoutGrid',
    stepCount: 3,
  },
  {
    id: 'phase-4',
    phaseNumber: 4,
    title: 'Policy Declarations & Data Safety Form',
    shortTitle: 'Policy & Data Safety',
    description: 'Complete the Data Safety questionnaire, account deletion policy, IARC content ratings, and sensitive permission declarations.',
    iconName: 'ShieldCheck',
    stepCount: 4,
  },
  {
    id: 'phase-5',
    phaseNumber: 5,
    title: 'Store Listing Assets & App Store Optimization',
    shortTitle: 'Store Listing & ASO',
    description: 'Upload high-resolution app icons, feature graphics, phone/tablet screenshots, video previews, and optimized descriptions.',
    iconName: 'Image',
    stepCount: 3,
  },
  {
    id: 'phase-6',
    phaseNumber: 6,
    title: 'Closed Testing & 14-Day 20-Tester Rule',
    shortTitle: '14-Day Closed Test',
    description: 'Execute mandatory 14-day continuous closed testing with 20+ opted-in testers (required for personal developer accounts created after Nov 2023).',
    iconName: 'FlaskConical',
    stepCount: 3,
  },
  {
    id: 'phase-7',
    phaseNumber: 7,
    title: 'Production Release & Staged Rollout',
    shortTitle: 'Production Release',
    description: 'Submit your production release, configure Managed Publishing, and deploy via safe percentage staged rollouts.',
    iconName: 'Rocket',
    stepCount: 3,
  },
  {
    id: 'phase-8',
    phaseNumber: 8,
    title: 'Post-Launch Vitals, Updates & Compliance',
    shortTitle: 'Vitals & Maintenance',
    description: 'Monitor Android Vitals (Crash < 1.09%, ANR < 0.47%), reply to user reviews, manage In-App Updates, and handle annual policy refreshes.',
    iconName: 'Activity',
    stepCount: 3,
  },
];

export const GUIDE_STEPS: GuideStep[] = [
  // PHASE 1
  {
    id: 'step-1-1',
    phaseId: 'phase-1',
    phaseTitle: 'Developer Account & Identity Verification',
    stepNumber: 1,
    title: 'Register Google Play Developer Account',
    summary: 'Pay the $25 one-time registration fee and select account type (Personal vs Organization).',
    estimatedMinutes: 20,
    difficulty: 'Beginner',
    isRequired: true,
    badgeText: 'Mandatory',
    description: `To publish apps on Google Play, you must create a Google Play Developer Account. Google charges a one-time registration fee of $25 USD. You must choose between a **Personal Account** or an **Organization Account** (Company/Enterprise). 

Key differences in 2026:
- **Personal Accounts**: Require official government ID verification, phone number, physical address, and a mandatory 14-day closed test with 20 testers before applying for production access.
- **Organization Accounts**: Require a valid **D-U-N-S Number** (Dun & Bradstreet), official business registration documents, corporate email address, and verified organization website.`,
    keyRequirements: [
      'Active Google Account with 2-Step Verification enabled.',
      'Valid credit or debit card for the $25 registration fee.',
      'Proof of identity (Passport, Driver License, or National ID).',
      'For Organizations: D-U-N-S Number matching official business legal name and address.'
    ],
    bestPractices: [
      'Use a dedicated workspace Google account (e.g. developer@yourdomain.com) rather than a personal Gmail address.',
      'Ensure the contact email on Play Console is monitored daily for urgent policy policy compliance notifications.',
      'Enable hardware security key or Google Authenticator for 2FA.'
    ],
    commonMistakes: [
      'Creating an Organization account using a personal name instead of the registered legal business name on DUNS records.',
      'Attempting to register using temporary virtual phone numbers or non-matching payment cards.',
      'Failing to enable 2-Factor Authentication prior to registration.'
    ],
    proTips: [
      'Verify your D-U-N-S listing with Dun & Bradstreet at least 1-2 weeks in advance if creating an Organization account.'
    ],
    officialLinks: [
      { title: 'Google Play Console Sign-up', url: 'https://play.google.com/console/signup', description: 'Official developer portal registration page' },
      { title: 'Developer Account Verification Requirements', url: 'https://support.google.com/googleplay/android-developer/answer/13812239', description: 'Detailed account verification policy' }
    ]
  },
  {
    id: 'step-1-2',
    phaseId: 'phase-1',
    phaseTitle: 'Developer Account & Identity Verification',
    stepNumber: 2,
    title: 'Complete Developer Identity & DUNS Verification',
    summary: 'Submit government ID and business verification documents to pass Play Console verification.',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: '2026 Rule',
    description: `Google Play requires all developers to undergo identity verification. Personal accounts must submit a high-resolution photo of a government-issued photo ID. Organization accounts must provide verified corporate details that match the Dun & Bradstreet (DUNS) database.

Verification deadlines are strictly enforced by Google Play. Failure to verify within your assigned timeline will result in your developer profile and published apps being hidden from search or removed.`,
    keyRequirements: [
      'Government-issued ID (Passport, Driver License, National Identity Card).',
      'DUNS Number (9-digit identifier) matching exact company legal entity name for Organizations.',
      'Official document showing business address (Utility bill, bank statement, or tax certificate within 90 days).'
    ],
    bestPractices: [
      'Take photos of physical ID cards under bright natural lighting without flash reflection or glare.',
      'Ensure all 4 corners of the ID document are fully visible in the upload image.',
      'Match street addresses character-for-character with official tax and DUNS filings.'
    ],
    commonMistakes: [
      'Submitting expired IDs or scanned black-and-white photocopies.',
      'Mismatched company name punctuation between DUNS registration and Play Console inputs.'
    ],
    proTips: [
      'If your DUNS address was updated recently, wait 24-48 hours for Dun & Bradstreet systems to sync before initiating Google verification.'
    ],
    officialLinks: [
      { title: 'Google DUNS Verification Help', url: 'https://support.google.com/googleplay/android-developer/answer/13601402', description: 'Guide on DUNS numbers for developer accounts' }
    ]
  },
  {
    id: 'step-1-3',
    phaseId: 'phase-1',
    phaseTitle: 'Developer Account & Identity Verification',
    stepNumber: 3,
    title: 'Set Up Payment Profile & Merchant Account',
    summary: 'Configure Google Payments account for paid apps, subscriptions, and in-app products.',
    estimatedMinutes: 15,
    difficulty: 'Beginner',
    isRequired: false,
    badgeText: 'Optional for Free Apps',
    description: `If your app includes paid downloads, in-app purchases (IAP), or recurring digital subscriptions, you must link a **Google Payments Merchant Profile** to your Play Console account.

Google Play handles sales tax, VAT, and currency conversion globally in supported regions. Standard service fee is 15% for the first $1M USD earned each year upon enrolling in the 15% Service Fee Tier.`,
    keyRequirements: [
      'Official business or personal bank account capable of receiving ACH/Wire deposits in your registered country.',
      'Tax information (W-8BEN / W-9 for US tax withholding compliance).',
      'Merchant legal business entity details.'
    ],
    bestPractices: [
      'Enroll in the Google Play 15% Service Fee Tier immediately after setting up your merchant profile to reduce service fee from 30% to 15%.',
      'Set up bank deposit threshold and payout notifications.'
    ],
    commonMistakes: [
      'Linking a bank account under a different name than the verified developer account holder.',
      'Forgetting to submit US Tax forms, resulting in maximum default 24%-30% tax withholding.'
    ],
    proTips: [
      'Free apps can never be converted to paid apps after release! If you want to charge later, use In-App Billing or set up a separate package ID.'
    ],
    officialLinks: [
      { title: 'Google Merchant Center Setup', url: 'https://support.google.com/googleplay/android-developer/answer/7161426', description: 'Setting up merchant profile for digital sales' },
      { title: '15% Service Fee Enrollment', url: 'https://play.google.com/console/about/service-fee/', description: 'Reduce Play Console fee from 30% to 15%' }
    ]
  },

  // PHASE 2
  {
    id: 'step-2-1',
    phaseId: 'phase-2',
    phaseTitle: 'Technical Requirements & App Build (2026)',
    stepNumber: 4,
    title: 'Target Android 15 (API Level 35) & Modern SDKs',
    summary: 'Ensure your app targets API Level 35+ to comply with 2025/2026 Play Store requirements.',
    estimatedMinutes: 45,
    difficulty: 'Intermediate',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: 'Mandatory API 35',
    description: `Google Play requires new apps and app updates to target **API Level 35 (Android 15)**. Target SDK requirements ensure that your application leverages latest security patches, edge-to-edge layout defaults, improved background execution rules, and updated notification permission models.

In Android 15 (API 35):
- Edge-to-edge layouts are enabled by default for apps targeting API 35.
- Strict rules apply to foreground service types (\`mediaProjection\`, \`dataSync\`, \`health\`).
- 16 KB memory page size alignment becomes mandatory for native C/C++ libraries.`,
    keyRequirements: [
      'Set `targetSdkVersion 35` and `compileSdkVersion 35` in `build.gradle` or `build.gradle.kts`.',
      'Update dependencies (AndroidX, Kotlin, Gradle Wrapper 8.7+ or AGP 8.5+).',
      'Test behavior changes on Android 15 emulators or physical devices.'
    ],
    bestPractices: [
      'Audit deprecated APIs and replace with modern Jetpack equivalents.',
      'Check system bar padding for edge-to-edge rendering using `WindowInsetsCompat`.'
    ],
    commonMistakes: [
      'Leaving targetSdkVersion at 34 or lower, causing Play Console build rejection.',
      'Not handling edge-to-edge insets, causing UI components to overlap system navigation bars.'
    ],
    proTips: [
      'Use Android Studio Ladybug / Meerkat release with AGP 8.6+ for effortless API 35 compilation.'
    ],
    codeSnippets: [
      {
        language: 'kotlin',
        filename: 'app/build.gradle.kts',
        code: `android {
    compileSdk = 35

    defaultConfig {
        applicationId = "com.example.myapp"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"
    }
}`,
        note: 'Target API 35 specification in Gradle'
      }
    ],
    officialLinks: [
      { title: 'Google Target API Level Requirement', url: 'https://developer.android.com/google/play/requirements/target-sdk', description: 'Official Target SDK policy timeline' }
    ]
  },
  {
    id: 'step-2-2',
    phaseId: 'phase-2',
    phaseTitle: 'Technical Requirements & App Build (2026)',
    stepNumber: 5,
    title: '16 KB Page Size Alignment & Native Code (C/C++)',
    summary: 'Recompile native C/C++ shared libraries (.so) to support 16 KB memory pages required for 64-bit devices.',
    estimatedMinutes: 60,
    difficulty: 'Advanced',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: '16 KB Page Size',
    description: `Starting with Android 15 and 64-bit ARM architectures, Android supports **16 KB memory page sizes** alongside traditional 4 KB pages. Google Play requires all native code (\`.so\` binaries) bundled in Android App Bundles to be aligned to 16 KB boundaries.

If your app or third-party native SDKs (e.g., OpenCV, SQLite native, game engines, audio/video codecs) contain 4 KB aligned shared objects, the app will crash or fail to launch on devices operating with 16 KB page sizes.`,
    keyRequirements: [
      'NDK r27 or higher recommended for native C/C++ compilation.',
      'Pass linker flag `-z max-page-size=16384` during CMake / ndk-build.',
      'Verify `.so` ELF alignment using `objdump` or `llvm-readelf` tools.'
    ],
    bestPractices: [
      'Upgrade native dependencies (React Native, Flutter, Unity, NDK libraries) to versions built with 16 KB alignment support.',
      'Test your build on an Android 15 emulator configured with 16 KB page size.'
    ],
    commonMistakes: [
      'Ignoring prebuilt 3rd-party C++ libraries compiled with older NDK versions that remain 4 KB aligned.',
      'Skipping verification on native shared objects in your `.aab` file.'
    ],
    proTips: [
      'Run `llvm-readelf -l libyourlibrary.so | grep LOAD` to verify alignment shows `0x4000` (16 KB).'
    ],
    codeSnippets: [
      {
        language: 'cmake',
        filename: 'CMakeLists.txt',
        code: `target_link_libraries(
    your-native-lib
    "-Wl,-z,max-page-size=16384"
)`,
        note: 'Linker flag for 16 KB page alignment in CMake'
      }
    ],
    officialLinks: [
      { title: 'Android 16 KB Page Size Documentation', url: 'https://developer.android.com/guide/practices/page-sizes', description: 'Guide on compiling and testing 16 KB aligned native libraries' }
    ]
  },
  {
    id: 'step-2-3',
    phaseId: 'phase-2',
    phaseTitle: 'Technical Requirements & App Build (2026)',
    stepNumber: 6,
    title: 'Generate Android App Bundle (.aab) & Optimize Size',
    summary: 'Build a production Android App Bundle (.aab) with R8 shrinking and split APK generation.',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    isRequired: true,
    badgeText: 'AAB Mandatory',
    description: `APKs are no longer accepted for new app submissions on Google Play. You **must** generate an **Android App Bundle (.aab)**. 

Play Feature Delivery uses your App Bundle to generate optimized APKs tailored to each user's specific device architecture (arm64-v8a, armeabi-v7a, x86_64), screen density (hdpi, xhdpi, xx-hdpi), and language resources, reducing download size by up to 35%.`,
    keyRequirements: [
      'Export format MUST be `.aab` (Android App Bundle).',
      'Maximum initial download size: 200 MB (Use Play Asset Delivery or Feature Delivery for larger assets).',
      'Enable R8 code shrinking and resource optimization in release build.'
    ],
    bestPractices: [
      'Enable `minifyEnabled true` and `shrinkResources true` in release build type.',
      'Include custom `proguard-rules.pro` to retain reflection-based classes and serializable models.',
      'Test release build using `bundletool` or installing directly via local APK extraction.'
    ],
    commonMistakes: [
      'Uploading an APK file instead of an App Bundle (.aab).',
      'Forgetting to test R8 obfuscation, causing runtime ProGuard NullPointerExceptions.'
    ],
    proTips: [
      'Analyze your `.aab` inside Android Studio (Build > Analyze APK/Bundle) to inspect asset sizes and remove unused drawables.'
    ],
    codeSnippets: [
      {
        language: 'kotlin',
        filename: 'app/build.gradle.kts',
        code: `android {
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
}`,
        note: 'Release build configuration with R8 shrinking enabled'
      }
    ],
    officialLinks: [
      { title: 'Android App Bundle Overview', url: 'https://developer.android.com/guide/app-bundle', description: 'Official guide to Android App Bundles' }
    ]
  },
  {
    id: 'step-2-4',
    phaseId: 'phase-2',
    phaseTitle: 'Technical Requirements & App Build (2026)',
    stepNumber: 7,
    title: 'Configure Play App Signing & Upload Keys',
    summary: 'Set up Play App Signing key management with RSA 2048 or EC P-256 keys.',
    estimatedMinutes: 20,
    difficulty: 'Intermediate',
    isRequired: true,
    badgeText: 'Key Management',
    description: `Google Play App Signing secures your app signing key on Google infrastructure. You sign your release App Bundle with an **Upload Key**. Google verifies the upload key, strips it, and re-signs your app with the **App Signing Key** before distributing it to end users.

If you lose your Upload Key, Google Play Support can reset it for you. However, if you lost an unmanaged signing key prior to Play App Signing, you would never be able to update your app again!`,
    keyRequirements: [
      'Create a secure keystore file (`release.jks` or `.keystore`).',
      'Store keystore password, key alias, and key password safely in password managers or CI/CD secrets.',
      'Use Google-recommended encryption algorithms (RSA 2048+ or EC P-256).'
    ],
    bestPractices: [
      'NEVER commit `.jks` or `.keystore` files to version control repositories (Git).',
      'Add `*.jks`, `*.keystore`, and `keystore.properties` to `.gitignore`.',
      'Configure CI/CD pipelines (GitHub Actions, Bitrise) using base64 encoded keystore environment variables.'
    ],
    commonMistakes: [
      'Hardcoding keystore passwords in plain text inside `build.gradle`.',
      'Losing the keystore file without Play App Signing enabled.'
    ],
    proTips: [
      'Use `keystore.properties` combined with environment variables for local Gradle builds.'
    ],
    codeSnippets: [
      {
        language: 'bash',
        filename: 'Terminal Command',
        code: `keytool -genkey -v -keystore release-upload-key.jks \\
  -storetype PKCS12 -keyalg RSA -keysize 2048 -validity 10000 \\
  -alias upload-key-alias`,
        note: 'Generate a standard 2048-bit RSA upload keystore via Java keytool'
      }
    ],
    officialLinks: [
      { title: 'Google Play App Signing Documentation', url: 'https://support.google.com/googleplay/android-developer/answer/9842756', description: 'Official Play App Signing instructions' }
    ]
  },

  // PHASE 3
  {
    id: 'step-3-1',
    phaseId: 'phase-3',
    phaseTitle: 'Play Console App Creation & General Setup',
    stepNumber: 8,
    title: 'Create New App Entry in Play Console',
    summary: 'Enter initial app details: App Name, Language, App vs Game, Free vs Paid.',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    isRequired: true,
    badgeText: 'Console Initial',
    description: `Navigate to Google Play Console and click **Create App**. You will specify essential global settings for your application entry.

Key Parameters:
- **App Name**: Maximum 30 characters.
- **Default Language**: Primary language for store listing metadata.
- **App or Game**: Select appropriate classification.
- **Free or Paid**: Choose pricing model. Free apps CANNOT be changed to Paid later.`,
    keyRequirements: [
      'Unique App Title (30 character maximum limit).',
      'Selected primary default locale (e.g., English - US).',
      'Acceptance of Developer Program Policies and US Export Laws.'
    ],
    bestPractices: [
      'Avoid keywords like "Free", "Best", "#1", "Download Now", or store rankings in your App Title (violates ASO policy).',
      'Ensure the title is trademark compliant.'
    ],
    commonMistakes: [
      'Including special characters or emojis in the App Title.',
      'Selecting Paid for an app intended to rely on In-App Purchases.'
    ],
    proTips: [
      'You can localize your App Title into 50+ languages later under Store Presence > Custom Store Listings.'
    ],
    officialLinks: [
      { title: 'Create & Set Up Your App in Console', url: 'https://support.google.com/googleplay/android-developer/answer/9859152', description: 'Step-by-step console setup' }
    ]
  },
  {
    id: 'step-3-2',
    phaseId: 'phase-3',
    phaseTitle: 'Play Console App Creation & General Setup',
    stepNumber: 9,
    title: 'Select Category, Tags, and Contact Info',
    summary: 'Choose app category (e.g., Productivity, Health), set store tags, and provide public support details.',
    estimatedMinutes: 15,
    difficulty: 'Beginner',
    isRequired: true,
    badgeText: 'Store Presence',
    description: `Categorizing your app properly helps Google Play recommendation algorithms display your app to relevant users.

Store Tags allow up to 5 granular classifications (e.g., "Habit Tracker", "Task Management", "Offline"). You must also provide public developer contact information shown on your Play Store listing page.`,
    keyRequirements: [
      'Primary App Category selection.',
      'Up to 5 relevant Store Tags.',
      'Public Developer Support Email Address (visible to all Play Store users).'
    ],
    bestPractices: [
      'Use a customer support email address (support@yourdomain.com) rather than a personal inbox.',
      'Select tags that accurately describe core functional features.'
    ],
    commonMistakes: [
      'Choosing irrelevant high-traffic categories to manipulate discoverability.',
      'Leaving support website or phone fields blank if required by your country laws.'
    ],
    proTips: [
      'Play Store algorithms use tags for "Similar Apps" sections. Pick tags shared by top competitors in your niche.'
    ],
    officialLinks: [
      { title: 'App Category & Tags Policy', url: 'https://support.google.com/googleplay/android-developer/answer/9860980', description: 'Choosing categories and tags' }
    ]
  },
  {
    id: 'step-3-3',
    phaseId: 'phase-3',
    phaseTitle: 'Play Console App Creation & General Setup',
    stepNumber: 10,
    title: 'Configure Main Store Listing Text Metadata',
    summary: 'Draft optimized Short Description (80 chars) and Full Description (4000 chars).',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    isRequired: true,
    badgeText: 'ASO Copywriting',
    description: `Your store listing description is the primary text content evaluated by both users and Google Play Search indexing algorithms.

Limits:
- **Short Description**: Up to 80 characters. Visible on store listing cards and preview search entries.
- **Full Description**: Up to 4,000 characters. Detailed breakdown of features, benefits, and value proposition.`,
    keyRequirements: [
      'Short Description: <= 80 characters.',
      'Full Description: <= 4,000 characters.',
      'Strict adherence to Play Store Metadata Policies.'
    ],
    bestPractices: [
      'Place your primary keywords naturally in the first 2-3 lines of the Full Description.',
      'Use clean bullet points and unicode checkmarks to structure feature lists for mobile scannability.',
      'Highlight value proposition in the Short Description clearly.'
    ],
    commonMistakes: [
      'Keyword stuffing (repeating keywords endlessly or listing competitor brand names).',
      'Including user testimonials, store awards, or promotional pricing claims (e.g. "50% off today").',
      'Including links to external app stores (iOS App Store, Amazon Appstore).'
    ],
    proTips: [
      'Focus on user outcomes: "Track habits in 3 seconds" rather than "Built with SQLite database".'
    ],
    officialLinks: [
      { title: 'Google Play Metadata Policy', url: 'https://play.google.com/about/store-listing-promotional/', description: 'Rules regarding store descriptions and text' }
    ]
  },

  // PHASE 4
  {
    id: 'step-4-1',
    phaseId: 'phase-4',
    phaseTitle: 'Policy Declarations & Data Safety Form',
    stepNumber: 11,
    title: 'Complete Data Safety Section & Data Deletion Link',
    summary: 'Declare all user data collected, shared, encrypted, and provide mandatory account deletion URL.',
    estimatedMinutes: 45,
    difficulty: 'Intermediate',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: 'Data Safety & Deletion',
    description: `The **Data Safety Section** is a required disclosure shown directly on your app's Play Store page. You must declare every type of user data your app (and integrated 3rd-party SDKs like Firebase, Analytics, AdMob, Sentry) collects or shares.

**Mandatory 2026 Deletion Requirement**: If your app allows account creation, you **MUST** provide an in-app path AND an **external web link** where users can request full deletion of their account and associated data without needing to re-install the app!`,
    keyRequirements: [
      'Complete disclosures for Location, Personal Info, Financial Info, Health, Photos, Contacts, App Activity, Device IDs.',
      'Declare whether data transmission is encrypted in transit (HTTPS/TLS).',
      'Declare whether data collection is optional or mandatory for app function.',
      'Provide a working public **Account & Data Deletion Web Request URL**.'
    ],
    bestPractices: [
      'Audit all third-party SDKs (AdMob, Firebase, Google Analytics, RevenueCat) for hidden background telemetry.',
      'Test your account deletion URL to ensure it loads a valid request form or instructions page.',
      'Select "Data is encrypted in transit" if all API requests use HTTPS.'
    ],
    commonMistakes: [
      'Claiming "No data collected" while using analytics or crash reporting SDKs that collect Android Advertising IDs.',
      'Providing an invalid or broken account deletion URL, causing instant submission rejection.',
      'Listing account deletion links that require installing the app.'
    ],
    proTips: [
      'SDK providers (Firebase, Sentry) publish official Data Safety guides detailing exact data types collected by their libraries.'
    ],
    officialLinks: [
      { title: 'Data Safety Questionnaire Guide', url: 'https://support.google.com/googleplay/android-developer/answer/10787469', description: 'Official Play Console Data Safety instructions' },
      { title: 'Account Deletion Policy Requirements', url: 'https://support.google.com/googleplay/android-developer/answer/13327111', description: 'Mandatory web deletion link rules' }
    ]
  },
  {
    id: 'step-4-2',
    phaseId: 'phase-4',
    phaseTitle: 'Policy Declarations & Data Safety Form',
    stepNumber: 12,
    title: 'Provide Hosted Privacy Policy URL',
    summary: 'Link a publicly accessible HTTPS privacy policy covering data collection and user rights.',
    estimatedMinutes: 15,
    difficulty: 'Beginner',
    isRequired: true,
    badgeText: 'Legal Requirement',
    description: `All apps on Google Play must link to an active, publicly accessible **Privacy Policy URL**. The privacy policy must explicitly identify your developer entity, detail what personal data is collected, how it is used, who it is shared with, and outline user rights under GDPR, CCPA, and global privacy laws.`,
    keyRequirements: [
      'Hosted on a public HTTPS web page (not a PDF download or local file).',
      'Must not require user login or authentication to read.',
      'Must mention app name and developer entity clearly.'
    ],
    bestPractices: [
      'Host your privacy policy on GitHub Pages, Notion, or your official domain.',
      'Ensure page responds cleanly on mobile screen sizes.',
      'Include specific sections detailing 3rd-party SDK usage (Google Analytics, Firebase).'
    ],
    commonMistakes: [
      'Linking to a Google Drive doc requiring permissions or an expired web link.',
      'Using a generic privacy policy that omits mentions of mobile device identifiers or location data.'
    ],
    proTips: [
      'Use free open-source privacy policy generators tailored for Android apps (e.g. App Privacy Policy Generator).'
    ],
    officialLinks: [
      { title: 'Google Play Privacy Policy Requirement', url: 'https://support.google.com/googleplay/android-developer/answer/9859455', description: 'Privacy policy guidelines' }
    ]
  },
  {
    id: 'step-4-3',
    phaseId: 'phase-4',
    phaseTitle: 'Policy Declarations & Data Safety Form',
    stepNumber: 13,
    title: 'Complete IARC Content Rating Questionnaire',
    summary: 'Answer the International Age Rating Coalition questionnaire to receive localized ratings (ESRB, PEGI, USK).',
    estimatedMinutes: 15,
    difficulty: 'Beginner',
    isRequired: true,
    badgeText: 'Age Rating',
    description: `Before your app can be published, you must complete the **IARC (International Age Rating Coalition)** questionnaire in Play Console. 

The questionnaire asks questions regarding offensive language, violence, sexual content, controlled substances, user interaction, physical location sharing, and unrestricted web access. Upon completion, official age ratings (ESRB 3+, PEGI 3, USK, ClassInd) are automatically assigned.`,
    keyRequirements: [
      'Accurate responses matching true app functionality.',
      'Valid developer contact email for age rating authorities.'
    ],
    bestPractices: [
      'Be 100% honest regarding user-generated content (UGC), chat rooms, or web browsing features.',
      'If your app contains chat or social features, declare "Users Interact" and moderation systems.'
    ],
    commonMistakes: [
      'Misrepresenting content to lower age rating, leading to permanent app suspension or removal upon manual review.',
      'Failing to re-take the questionnaire after adding new social or gaming features.'
    ],
    proTips: [
      'The IARC rating process takes less than 5 minutes and is free of charge.'
    ],
    officialLinks: [
      { title: 'IARC Rating System on Google Play', url: 'https://support.google.com/googleplay/android-developer/answer/9882465', description: 'Content rating overview' }
    ]
  },
  {
    id: 'step-4-4',
    phaseId: 'phase-4',
    phaseTitle: 'Policy Declarations & Data Safety Form',
    stepNumber: 14,
    title: 'Declare Target Audience, News, Health & Permissions',
    summary: 'Submit disclosures for children target audience, foreground service permissions, and specialized app categories.',
    estimatedMinutes: 25,
    difficulty: 'Intermediate',
    isRequired: true,
    badgeText: 'Policy Declarations',
    description: `Complete mandatory app access declarations in Play Console:
- **Target Audience & Children**: Declare if app targets under 13s (requires COPPA compliance and Designed for Families policy).
- **App Access Credentials**: Provide test login credentials if core app features require user authentication.
- **Sensitive Permissions**: Declare usage of Foreground Services (\`FOREGROUND_SERVICE\`), Location (\`ACCESS_BACKGROUND_LOCATION\`), SMS/Call Logs, or Health Connect APIs.
- **Financial & News Declarations**: Disclose if your app is an official news organization or financial institution.`,
    keyRequirements: [
      'Test user credentials (login, password, OTP bypass if needed) for Play Store reviewers.',
      'Justification video/text for sensitive background location or foreground service permissions.'
    ],
    bestPractices: [
      'Create a dedicated demo user account for Google Play reviewers that never expires.',
      'Avoid requesting sensitive permissions unless fundamental to core app functionality.'
    ],
    commonMistakes: [
      'Failing to provide working test credentials, causing immediate app review rejection.',
      'Requesting `ACCESS_BACKGROUND_LOCATION` when foreground location is sufficient.'
    ],
    proTips: [
      'Reviewers test login accounts from automated IP ranges across the world — make sure your auth backend doesn\'t block foreign IPs!'
    ],
    officialLinks: [
      { title: 'Target Audience Policy (COPPA)', url: 'https://support.google.com/googleplay/android-developer/answer/9867159', description: 'Children and family policy' }
    ]
  },

  // PHASE 5
  {
    id: 'step-5-1',
    phaseId: 'phase-5',
    phaseTitle: 'Store Listing Assets & App Store Optimization',
    stepNumber: 15,
    title: 'Design & Upload High-Res App Icon & Feature Graphic',
    summary: 'Upload 512x512 PNG app icon (no transparency) and 1024x500 Feature Graphic banner.',
    estimatedMinutes: 30,
    difficulty: 'Beginner',
    isRequired: true,
    badgeText: 'Visual Assets',
    description: `Your visual store assets drive app conversion rates.

Specifications:
- **App Icon**: 512 x 512 pixels, 32-bit PNG or JPEG, max 1 MB. **No transparent backgrounds allowed** (Google Play automatically applies rounded squircle mask).
- **Feature Graphic**: 1024 x 500 pixels, JPG or 24-bit PNG, max 15 MB. Highlight core brand visual without clutter.`,
    keyRequirements: [
      'App Icon: 512x512 px (opaque background).',
      'Feature Graphic: 1024x500 px.',
      'No promotional badges, price tags, or ranking claims on graphics.'
    ],
    bestPractices: [
      'Keep important visual elements centered in the Feature Graphic to prevent cropping on smaller screens.',
      'Maintain strong visual contrast between app icon and dark/light Play Store themes.'
    ],
    commonMistakes: [
      'Uploading an app icon with transparent corners (results in ugly black background artifacting on Play Store).',
      'Adding text overlay on Feature Graphic that gets cut off on mobile devices.'
    ],
    proTips: [
      'Use Figma or Canva Play Store template packs to export exact asset dimensions.'
    ],
    officialLinks: [
      { title: 'Graphic Assets Specifications', url: 'https://support.google.com/googleplay/android-developer/answer/9866151', description: 'Official store listing graphic guidelines' }
    ]
  },
  {
    id: 'step-5-2',
    phaseId: 'phase-5',
    phaseTitle: 'Store Listing Assets & App Store Optimization',
    stepNumber: 16,
    title: 'Upload Phone & Tablet Screenshots',
    summary: 'Provide minimum 2 phone screenshots (up to 8) and optional 7-inch/10-inch tablet screenshots.',
    estimatedMinutes: 40,
    difficulty: 'Intermediate',
    isRequired: true,
    badgeText: 'Screenshots',
    description: `Screenshots showcase actual app user interface and features.

Requirements:
- **Phone**: Minimum 2 screenshots (Maximum 8). Aspect ratio 16:9 or 9:16. Minimum dimension: 320 px; Maximum dimension: 3840 px.
- **Tablet (7-inch & 10-inch)**: Highly recommended if your app supports tablet layouts.
- **Chromebook / Wear OS / Android TV**: Required if publishing to these specialized device tracks.`,
    keyRequirements: [
      'At least 2 phone screenshots uploaded.',
      'PNG or JPEG format.',
      'Accurate representation of real in-app user experience.'
    ],
    bestPractices: [
      'Add concise framed device mockups with high-contrast callout headlines above each screenshot.',
      'Order screenshots so core value proposition is demonstrated in the first 3 images.'
    ],
    commonMistakes: [
      'Uploading blurry, low-resolution device captures.',
      'Using iOS status bars (Wi-Fi, battery icons) in Android Play Store screenshots.'
    ],
    proTips: [
      'A/B test screenshot designs using Google Play Store Listing Experiments once published.'
    ],
    officialLinks: [
      { title: 'Screenshot Requirements & Best Practices', url: 'https://support.google.com/googleplay/android-developer/answer/9866151#screenshots', description: 'Screenshot dimensions and policy' }
    ]
  },
  {
    id: 'step-5-3',
    phaseId: 'phase-5',
    phaseTitle: 'Store Listing Assets & App Store Optimization',
    stepNumber: 17,
    title: 'Add YouTube Promo Video URL (Optional)',
    summary: 'Link a YouTube video URL to display a auto-playing promo trailer at the top of your store page.',
    estimatedMinutes: 15,
    difficulty: 'Beginner',
    isRequired: false,
    badgeText: 'Optional Trailer',
    description: `A promotional video can significantly boost installation rates. The promo video appears before screenshots on your Play Store listing page and automatically plays landscape previews.`,
    keyRequirements: [
      'Valid public YouTube Video URL (e.g. \`https://www.youtube.com/watch?v=...\`).',
      'Monetization MUST be turned OFF on the YouTube video to prevent third-party ads playing before your preview.'
    ],
    bestPractices: [
      'Keep promo videos under 30-45 seconds.',
      'Focus on real feature walkthroughs rather than cinematic splash titles.',
      'Add subtitles as video plays muted by default.'
    ],
    commonMistakes: [
      'Linking an unlisted or private YouTube video.',
      'Enabling YouTube monetization on the video.'
    ],
    proTips: [
      'Use horizontal 16:9 video orientation for optimal Play Store video player framing.'
    ],
    officialLinks: [
      { title: 'Promo Video Guidelines', url: 'https://support.google.com/googleplay/android-developer/answer/9866151#promo_video', description: 'Adding YouTube video trailers' }
    ]
  },

  // PHASE 6
  {
    id: 'step-6-1',
    phaseId: 'phase-6',
    phaseTitle: 'Closed Testing & 14-Day 20-Tester Rule',
    stepNumber: 18,
    title: 'Set Up Closed Testing Track & Add 20 Testers',
    summary: 'Recruit 20+ opted-in testers to join your Closed Testing track via email list or Google Group.',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: '20-Tester Mandatory Rule',
    description: `**Critical 2026 Rule**: For personal developer accounts created after November 13, 2023, Google Play **mandates** that you run a **Closed Test with at least 20 opted-in testers** who remain opted in continuously for **at least 14 days** before you are allowed to apply for Production access.

Testers must opt in using your Play Store web opt-in link or Android opt-in link and install the app package on physical Android devices.`,
    keyRequirements: [
      'Minimum 20 unique Google accounts added to tester email lists or Google Group.',
      'All 20 testers must actively click the opt-in link and install the test build.',
      'App build uploaded to Closed Testing track in Play Console.'
    ],
    bestPractices: [
      'Recruit 25-30 testers to ensure a safety margin in case some testers opt out mid-way.',
      'Communicate actively with testers and gather real feedback via Google Forms or in-app feedback buttons.'
    ],
    commonMistakes: [
      'Adding email addresses to Play Console without sending testers the opt-in URL link.',
      'Assuming 20 emails added = 20 opted-in testers. Testers MUST click accept and download!'
    ],
    proTips: [
      'Use platforms like Reddit r/AndroidClosedTesting or dedicated developer communities to find reciprocal testers.'
    ],
    officialLinks: [
      { title: 'Testing Requirements for Personal Accounts', url: 'https://support.google.com/googleplay/android-developer/answer/14151465', description: 'Official 14-day 20-tester rule guide' }
    ]
  },
  {
    id: 'step-6-2',
    phaseId: 'phase-6',
    phaseTitle: 'Closed Testing & 14-Day 20-Tester Rule',
    stepNumber: 19,
    title: 'Execute 14-Day Continuous Testing Period',
    summary: 'Maintain active testing for 14 continuous days and release updates to fix feedback.',
    estimatedMinutes: 20,
    difficulty: 'Intermediate',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: '14-Day Duration',
    description: `During the 14 continuous testing days, monitor tester activity and application performance in Play Console.

Google evaluates tester engagement, crash metrics, update frequency, and bug fixes during this period. Pushing regular updates to the closed testing track demonstrates active maintenance and improves approval odds when applying for production access!`,
    keyRequirements: [
      '14 full days continuous opt-in period without count drop below 20.',
      'No critical Android Vitals crashes blocking testers.'
    ],
    bestPractices: [
      'Push at least 1-2 update builds to closed testing during the 14 days showing active fixes.',
      'Encourage testers to open the app every few days.'
    ],
    commonMistakes: [
      'Promoting build to Production on Day 13 or before full 14 days complete.',
      'Ignoring crash logs reported in Pre-launch Reports.'
    ],
    proTips: [
      'Check the "Dashboard > Closed Testing Progress" counter in Play Console daily.'
    ],
    officialLinks: [
      { title: 'Closed Testing Management', url: 'https://support.google.com/googleplay/android-developer/answer/9845334', description: 'Managing tracks and releases' }
    ]
  },
  {
    id: 'step-6-3',
    phaseId: 'phase-6',
    phaseTitle: 'Closed Testing & 14-Day 20-Tester Rule',
    stepNumber: 20,
    title: 'Review Pre-Launch Report & Apply for Production Access',
    summary: 'Analyze Firebase Test Lab crawl results and submit the Production Access Application form.',
    estimatedMinutes: 30,
    difficulty: 'Advanced',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: 'Production Application',
    description: `Once the 14-day requirement is fulfilled, the **Apply for Production** button becomes active in Play Console.

You must answer a questionnaire explaining:
1. What your app does and who it is built for.
2. How you recruited your 20 testers.
3. What feedback you received and how you resolved reported issues.
4. Summary of pre-launch report fixes (Firebase Test Lab automated device tests).`,
    keyRequirements: [
      'Complete the Production Access Application form thoroughly.',
      'Ensure zero fatal crashes in Pre-launch Report across test device matrix.'
    ],
    bestPractices: [
      'Write detailed, thoughtful answers in the application form — generic 1-word answers cause instant manual review rejection!',
      'Summarize specific bugs fixed during closed testing.'
    ],
    commonMistakes: [
      'Failing to address Pre-Launch Report crashes before submitting application.',
      'Providing vague or automated responses in the production access form.'
    ],
    proTips: [
      'Production access review typically takes 3 to 7 business days.'
    ],
    officialLinks: [
      { title: 'Pre-Launch Report Overview', url: 'https://support.google.com/googleplay/android-developer/answer/7002270', description: 'Analyzing Firebase Test Lab reports' }
    ]
  },

  // PHASE 7
  {
    id: 'step-7-1',
    phaseId: 'phase-7',
    phaseTitle: 'Production Release & Staged Rollout',
    stepNumber: 21,
    title: 'Create Production Release & Add Release Notes',
    summary: 'Upload finalized .aab to Production track and draft release notes per target language.',
    estimatedMinutes: 20,
    difficulty: 'Intermediate',
    isRequired: true,
    badgeText: 'Release Creation',
    description: `Navigate to **Production > Create New Release** in Play Console. Select your verified App Bundle (.aab) from the library or drag-and-drop a new build.

Enter **Release Notes** (\`<en-US>What's new in this version...</en-US>\`) localized for all supported store languages. Release notes inform users about new features, bug fixes, and performance improvements upon updating.`,
    keyRequirements: [
      'Signed production `.aab` file targeting API 35.',
      'Release Notes provided for default locale.'
    ],
    bestPractices: [
      'Write clear, user-centric release notes rather than "Bug fixes and performance improvements".',
      'Verify version code (`versionCode`) is higher than any previous testing build.'
    ],
    commonMistakes: [
      'Re-using a versionCode already uploaded to closed testing.',
      'Leaving release notes empty or filled with developer jargon.'
    ],
    proTips: [
      'You can format release notes using simple HTML tags like \`<b>\`, \`<i>\`, and \`<br>\`.'
    ],
    codeSnippets: [
      {
        language: 'xml',
        filename: 'Release Notes Format',
        code: `<en-US>
• Added dark mode theme support
• Improved offline sync speed by 40%
• Fixed crash when saving exported PDF reports
</en-US>`,
        note: 'Localized release notes tag format'
      }
    ],
    officialLinks: [
      { title: 'Prepare & Roll Out Release', url: 'https://support.google.com/googleplay/android-developer/answer/9859348', description: 'Creating production releases' }
    ]
  },
  {
    id: 'step-7-2',
    phaseId: 'phase-7',
    phaseTitle: 'Production Release & Staged Rollout',
    stepNumber: 22,
    title: 'Configure Managed Publishing (Publishing Overview)',
    summary: 'Turn on Managed Publishing to manually control exact go-live timing after Google review passes.',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    isRequired: false,
    badgeText: 'Recommended',
    description: `By default, Google automatically publishes your app to Play Store immediately after review approval. 

Enabling **Managed Publishing** (formerly Timed Publishing) holds approved releases in a "Ready to Publish" state. This gives you complete control to trigger the live release manually, aligning launch with marketing campaigns or press releases!`,
    keyRequirements: [
      'Enable Managed Publishing flag under Publishing Overview in Play Console.'
    ],
    bestPractices: [
      'Always enable Managed Publishing for major updates or initial launches to coordinate social media announcements.'
    ],
    commonMistakes: [
      'Forgetting to click "Publish Changes" in Managed Publishing, leaving the app sitting in pending state indefinitely!'
    ],
    proTips: [
      'First-time app reviews usually take 1 to 3 days, but can take up to 7 days during peak holiday periods.'
    ],
    officialLinks: [
      { title: 'Managed Publishing Guide', url: 'https://support.google.com/googleplay/android-developer/answer/9859751', description: 'Control when changes are published' }
    ]
  },
  {
    id: 'step-7-3',
    phaseId: 'phase-7',
    phaseTitle: 'Production Release & Staged Rollout',
    stepNumber: 23,
    title: 'Deploy Staged Rollout (5% -> 20% -> 100%)',
    summary: 'Safely distribute production updates to a fraction of users before full 100% rollout.',
    estimatedMinutes: 15,
    difficulty: 'Intermediate',
    isRequired: false,
    badgeText: 'Safe Deployment',
    description: `A **Staged Rollout** releases your app update to a limited percentage of users (e.g. 5%, 10%, 20%, 50%, 100%).

If a critical crash or bug escapes QA, a staged rollout protects 95% of your userbase from experiencing the issue while you monitor Android Vitals and push a hotfix!`,
    keyRequirements: [
      'Select rollout percentage (e.g., 5% or 10% initially).',
      'Monitor Android Vitals crash rate over 24-48 hours.'
    ],
    bestPractices: [
      'Start with 5% or 10% rollout for major architecture updates.',
      'Increase percentage step-by-step: 5% -> 20% -> 50% -> 100% over 3-5 days.'
    ],
    commonMistakes: [
      'Increasing rollout to 100% immediately without checking crash logs.',
      'Halt release immediately if user-perceived crash rate spikes above 1.09%!'
    ],
    proTips: [
      'You can halt a staged rollout at any time without needing Google review approval.'
    ],
    officialLinks: [
      { title: 'Release App Updates with Staged Rollouts', url: 'https://support.google.com/googleplay/android-developer/answer/6346149', description: 'Staged rollout policy and execution' }
    ]
  },

  // PHASE 8
  {
    id: 'step-8-1',
    phaseId: 'phase-8',
    phaseTitle: 'Post-Launch Vitals, Updates & Compliance',
    stepNumber: 24,
    title: 'Monitor Android Vitals (Crash & ANR Thresholds)',
    summary: 'Ensure User-Perceived Crash Rate stays below 1.09% and ANR Rate stays below 0.47%.',
    estimatedMinutes: 30,
    difficulty: 'Advanced',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: 'Android Vitals Limits',
    description: `Google Play enforces strict quality benchmarks called **Bad Behavior Thresholds** in **Android Vitals**:

- **User-Perceived Crash Rate**: MUST remain below **1.09%** (across all devices) and **8.00%** per single device model.
- **User-Perceived ANR Rate (Application Not Responding)**: MUST remain below **0.47%** (across all devices) and **8.00%** per single device model.

If your app exceeds these thresholds, Google Play will penalize your store visibility, remove your app from curated editorial lists, and display a warning banner on your Play Store page!`,
    keyRequirements: [
      'User-perceived crash rate < 1.09%.',
      'User-perceived ANR rate < 0.47%.',
      'Integrate Firebase Crashlytics or Sentry for real-time stack traces.'
    ],
    bestPractices: [
      'Set up automated Slack/Email alert webhooks in Crashlytics when new fatal crashes occur.',
      'Fix top 3 crash clusters immediately in a hotfix patch.'
    ],
    commonMistakes: [
      'Ignoring ANRs caused by performing heavy disk I/O or network requests on main UI thread.',
      'Failing to monitor performance on low-end budget device models.'
    ],
    proTips: [
      'Play Console flags "Bad Behavior" per device model. Check Android Vitals > Core Vitals regularly.'
    ],
    officialLinks: [
      { title: 'Android Vitals Core Metrics & Bad Behavior', url: 'https://support.google.com/googleplay/android-developer/answer/9844486', description: 'Official thresholds and penalties' }
    ]
  },
  {
    id: 'step-8-2',
    phaseId: 'phase-8',
    phaseTitle: 'Post-Launch Vitals, Updates & Compliance',
    stepNumber: 25,
    title: 'Integrate In-App Updates & Play In-App Reviews API',
    summary: 'Prompt users for immediate/flexible updates and gather ratings natively without leaving the app.',
    estimatedMinutes: 45,
    difficulty: 'Intermediate',
    isRequired: false,
    badgeText: 'Growth & UX',
    description: `Enhance long-term retention and rating scores using official Play Core APIs:

1. **In-App Updates API**: Prompt active users to update to the latest app version seamlessly without sending them away to the Play Store app (Flexible vs Immediate update flows).
2. **In-App Review API**: Prompt happy users to submit a 1-5 star Play Store review and written comment directly within your app flow.`,
    keyRequirements: [
      'Integrate Google Play In-App Update SDK (`com.google.android.play:app-update`).',
      'Integrate Google Play In-App Review SDK (`com.google.android.play:review`).'
    ],
    bestPractices: [
      'Trigger In-App Review requests after a positive user accomplishment (e.g. completed habit, earned badge).',
      'Do NOT add custom confirmation dialogs before invoking the In-App Review API (violates Play policy).'
    ],
    commonMistakes: [
      'Calling In-App Review API on every app launch, hitting quota limits.',
      'Gating app access with hard immediate updates unless critical security patch.'
    ],
    proTips: [
      'Play In-App Review API enforces strict quota limits and will silently suppress the prompt if called too frequently.'
    ],
    codeSnippets: [
      {
        language: 'kotlin',
        filename: 'InAppReviewHelper.kt',
        code: `val manager = ReviewManagerFactory.create(context)
val request = manager.requestReviewFlow()
request.addOnCompleteListener { task ->
    if (task.isSuccessful) {
        val reviewInfo = task.result
        manager.launchReviewFlow(activity, reviewInfo)
    }
}`,
        note: 'In-App Review API invocation in Kotlin'
      }
    ],
    officialLinks: [
      { title: 'In-App Review API Guide', url: 'https://developer.android.com/guide/playcore/in-app-review', description: 'Prompt for reviews inside your app' },
      { title: 'In-App Updates API Guide', url: 'https://developer.android.com/guide/playcore/in-app-updates', description: 'In-app updating flows' }
    ]
  },
  {
    id: 'step-8-3',
    phaseId: 'phase-8',
    phaseTitle: 'Post-Launch Vitals, Updates & Compliance',
    stepNumber: 26,
    title: 'Manage Annual Policy Compliance & Target SDK Updates',
    summary: 'Maintain ongoing compliance with annual Play Policy updates and SDK target updates every August.',
    estimatedMinutes: 20,
    difficulty: 'Intermediate',
    isRequired: true,
    isNew2026Rule: true,
    badgeText: 'Annual Compliance',
    description: `Publishing on Google Play is an ongoing journey. Every year in August/November, Google updates Play Developer Program Policies and target SDK requirements.

Annual Checklist:
- Update Target SDK to latest Android version by August 31st each year.
- Review Policy Status tab in Play Console for warnings or policy changes.
- Ensure privacy policy and account deletion web links remain live and functional.`,
    keyRequirements: [
      'Check Play Console "Policy Status" and "App Content" pages monthly.',
      'Submit yearly target SDK updates.'
    ],
    bestPractices: [
      'Set calendar reminders for June/July to prepare annual Target SDK upgrade.',
      'Monitor developer email for official policy update announcements.'
    ],
    commonMistakes: [
      'Ignoring warning emails from Google Play, leading to sudden app removal or account strikes.'
    ],
    proTips: [
      'You can request a 2-month extension for Target SDK updates directly in Play Console if you need extra testing time.'
    ],
    officialLinks: [
      { title: 'Google Play Policy Center', url: 'https://play.google.com/about/developer-policies/', description: 'Latest developer program policies' }
    ]
  }
];
