export interface UmlDiagramSpec {
  id: 'use_case' | 'class' | 'sequence' | 'activity' | 'state';
  title: string;
  subtitle: string;
  umlType: string;
  srsMapping: string;
  description: string;
  keyElements: string[];
  mermaidCode: string;
  plantUmlCode: string;
}

export const UML_DIAGRAMS: UmlDiagramSpec[] = [
  {
    id: 'use_case',
    title: '1. Use Case Diagram',
    subtitle: 'Actors, System Boundary & Core Functional Interactions',
    umlType: 'Structural / Behavioral Scope Diagram',
    srsMapping: 'FR-01 to FR-12',
    description:
      'Models the BhashaKit system boundary and interactions among five key actors: Shopper, Translator, Localization Reviewer, Release Manager, and MT Engine across storefront shopping, localization workflow, and SEPM governance.',
    keyElements: [
      'Actors: Shopper, Translator, Localization Reviewer, Release Manager, MT Engine (External System)',
      'Storefront Use Cases: Select Language (8), Browse & Search Catalog, Manage Cart & Checkout',
      'Studio Use Cases: Translate UI Strings (14k×6), Post-Edit MT Descriptions (20k×6), Review & Approve/Reject, Publish Language Pack',
      'Governance Use Cases: Track KPIs & Checkout Parity, Run BVA/ECT/DRE Tests, Manage CPM & Risks',
    ],
    mermaidCode: `flowchart LR
  Shopper(["👤 Shopper"])
  Translator(["👤 Translator"])
  Reviewer(["👤 Localization Reviewer"])
  Manager(["👤 Release Manager"])
  MTEngine(["⚙️ MT Engine"])

  subgraph BhashaKit["BhashaKit Localization & E-Commerce Platform"]
    UC1(["UC-01: Switch Among 8 Languages"])
    UC2(["UC-02: Browse & Search Localized Catalog"])
    UC3(["UC-03: Cart & Localized Checkout"])
    UC4(["UC-04: Translate 14,000 UI Strings"])
    UC5(["UC-05: Generate MT Product Drafts"])
    UC6(["UC-06: Review / Approve / Reject Copy"])
    UC7(["UC-07: Validate String Length & Layout"])
    UC8(["UC-08: Publish Language Pack"])
    UC9(["UC-09: Monitor Checkout Parity & KPIs"])
    UC10(["UC-10: Plan CPM Schedule & RMMM Risks"])
  end

  Shopper --> UC1
  Shopper --> UC2
  Shopper --> UC3
  UC1 -.->|includes| UC2
  Translator --> UC4
  Translator -.->|triggers| UC7
  MTEngine --> UC5
  Reviewer --> UC5
  Reviewer --> UC6
  UC6 -.->|extends on fail| UC4
  UC6 -.->|includes| UC7
  Manager --> UC8
  Manager --> UC9
  Manager --> UC10`,
    plantUmlCode: `@startuml
left to right direction
actor "Shopper" as S
actor "Translator" as T
actor "Localization Reviewer" as R
actor "Release Manager" as M
actor "MT Engine" as MT

rectangle "BhashaKit Platform" {
  usecase "UC-01: Switch Among 8 Languages" as UC1
  usecase "UC-02: Browse & Search Catalog" as UC2
  usecase "UC-03: Cart & Localized Checkout" as UC3
  usecase "UC-04: Translate 14,000 UI Strings" as UC4
  usecase "UC-05: Post-Edit 20k Product MT" as UC5
  usecase "UC-06: Review / Approve / Reject" as UC6
  usecase "UC-07: Layout & Length Guard" as UC7
  usecase "UC-08: Publish Language Pack" as UC8
  usecase "UC-09: Monitor Checkout Parity" as UC9
  usecase "UC-10: CPM Schedule & RMMM" as UC10
}

S --> UC1
S --> UC2
S --> UC3
T --> UC4
MT --> UC5
R --> UC5
R --> UC6
UC6 ..> UC7 : <<include>>
M --> UC8
M --> UC9
M --> UC10
@enduml`,
  },
  {
    id: 'class',
    title: '2. Class Diagram',
    subtitle: 'Domain Entities, Attributes, Methods & Relationships',
    umlType: 'Structural UML Diagram',
    srsMapping: 'FR-02, FR-04, FR-05, FR-06, NFR-08',
    description:
      'Represents the object-oriented domain architecture of BhashaKit: LanguagePack aggregates TranslationString entries, Product composes ProductLocalization records, ShopperSession manages CartItems and CheckoutOrder, and ReleaseCycle tracks QualityGate metrics.',
    keyElements: [
      'LanguagePack (code, nativeName, script, publishedCount, checkoutRatePct)',
      'TranslationString (key, module, maxLength, status, translatedText, reviewNote)',
      'Product & ProductLocalization (sku, priceINR, mtStatus, localizedTitle, localizedDescription)',
      'FallbackResolver (resolveKey(key, targetLang) : string)',
      'CartSession & CheckoutOrder (items, paymentMethod, placeOrder())',
    ],
    mermaidCode: `classDiagram
  class LanguagePack {
    +LanguageCode code
    +string nativeName
    +string script
    +number uiStringsPublished
    +number productsReviewed
    +number checkoutRatePct
    +getCoveragePct() number
  }

  class TranslationString {
    +string key
    +string module
    +number maxLength
    +string sourceEn
    +string fallbackHi
    +TranslationStatus status
    +string translatedText
    +submitForReview() void
    +approve() void
    +reject(note: string) void
    +publish() void
  }

  class FallbackResolver {
    +resolve(key: string, lang: LanguageCode) ResolvedText
    +checkLengthBoundary(text: string, max: number) boolean
  }

  class Product {
    +string id
    +string sku
    +string category
    +number priceINR
    +number rating
    +boolean inStock
  }

  class ProductLocalization {
    +LanguageCode lang
    +string title
    +string description
    +string[] highlights
    +string mtStatus
  }

  class CheckoutOrder {
    +string orderId
    +LanguageCode checkoutLang
    +number totalINR
    +string paymentMethod
    +confirmOrder() string
  }

  LanguagePack "1" *-- "1..*" TranslationString : contains
  Product "1" *-- "8" ProductLocalization : localized in
  FallbackResolver ..> LanguagePack : queries
  FallbackResolver ..> TranslationString : resolves
  CheckoutOrder "1" o-- "1..*" Product : orders
  CheckoutOrder --> LanguagePack : uses active`,
    plantUmlCode: `@startuml
class LanguagePack {
  +code: LanguageCode
  +nativeName: string
  +script: string
  +uiStringsPublished: int
  +checkoutRatePct: float
  +getCoveragePct(): float
}
class TranslationString {
  +key: string
  +maxLength: int
  +status: TranslationStatus
  +translatedText: string
  +submitForReview(): void
  +approve(): void
  +reject(note): void
  +publish(): void
}
class FallbackResolver {
  +resolve(key, lang): ResolvedText
  +checkLengthBoundary(text, max): bool
}
class Product {
  +id: string
  +sku: string
  +priceINR: float
}
class ProductLocalization {
  +lang: LanguageCode
  +title: string
  +description: string
  +mtStatus: string
}
class CheckoutOrder {
  +orderId: string
  +checkoutLang: LanguageCode
  +totalINR: float
  +confirmOrder(): string
}
LanguagePack "1" *-- "1..*" TranslationString
Product "1" *-- "8" ProductLocalization
FallbackResolver ..> LanguagePack
CheckoutOrder "1" o-- "1..*" Product
@enduml`,
  },
  {
    id: 'sequence',
    title: '3. Sequence Diagram',
    subtitle: 'Runtime Language Switch, Fallback Resolution & Localized Checkout',
    umlType: 'Behavioral Interaction Diagram',
    srsMapping: 'FR-01, FR-04, FR-05, NFR-01, NFR-02',
    description:
      'Illustrates the chronological message flow when a Shopper selects a regional language (e.g., Tamil), how the Storefront queries the FallbackResolver and LanguagePack, renders localized products, and logs checkout completion telemetry against the Hindi baseline.',
    keyElements: [
      'Lifelines: Shopper, StorefrontUI, FallbackResolver, LanguagePackStore, CheckoutService, TelemetryTracker',
      'Alt fragment: Published target text found vs Hindi fallback vs English fallback',
      'Checkout confirmation updates completion rate telemetry for NFR-01 monitoring',
    ],
    mermaidCode: `sequenceDiagram
  actor Shopper
  participant UI as StorefrontUI
  participant Resolver as FallbackResolver
  participant Pack as LanguagePackStore
  participant Checkout as CheckoutService
  participant Telemetry as TelemetryTracker

  Shopper->>UI: Select Language ("ta" - Tamil)
  UI->>Pack: loadLanguageMeta("ta")
  Pack-->>UI: LanguageMeta (script="Tamil", expansion=1.28)
  UI->>Resolver: resolveKeys(uiKeys, "ta")
  alt Target String is Published
    Resolver-->>UI: Return Tamil string (<=300ms)
  else Target Missing / Pending
    Resolver->>Pack: fetchHindiFallback(key)
    Pack-->>Resolver: Return Hindi or English fallback
    Resolver-->>UI: Return Fallback + MissingKeyAlert
  end
  UI-->>Shopper: Render Catalog & Product Details in Tamil
  Shopper->>UI: Add to Cart & Submit Checkout Form
  UI->>Checkout: placeOrder(cartItems, "ta", paymentMethod)
  Checkout->>Telemetry: recordCompletion("ta", vsHindiBaseline)
  Telemetry-->>Checkout: Variance within 5% gate
  Checkout-->>Shopper: Display Localized Order Confirmation`,
    plantUmlCode: `@startuml
actor Shopper
participant "StorefrontUI" as UI
participant "FallbackResolver" as R
participant "LanguagePackStore" as P
participant "CheckoutService" as C
participant "TelemetryTracker" as T

Shopper -> UI : selectLanguage("ta")
UI -> P : loadLanguageMeta("ta")
P --> UI : LanguageMeta(script="Tamil")
UI -> R : resolveKeys(uiKeys, "ta")
alt Published in target language
  R --> UI : Return Tamil string
else Not Published
  R -> P : fetchFallback("hi", "en")
  P --> R : Fallback string
  R --> UI : Return fallback + QA flag
end
UI --> Shopper : Render localized storefront
Shopper -> UI : Submit Checkout
UI -> C : placeOrder(cart, "ta")
C -> T : logCheckout("ta")
C --> Shopper : Localized Order Confirmation
@enduml`,
  },
  {
    id: 'activity',
    title: '4. Activity Diagram',
    subtitle: 'End-to-End Localization, Automated QA & Publishing Pipeline',
    umlType: 'Behavioral Workflow Diagram',
    srsMapping: 'FR-06, FR-07, FR-08, NFR-04',
    description:
      'Captures the parallel and decision-driven workflow for both the 14,000 UI strings (human translation + 30% review) and 20,000 product descriptions (MT generation + 150/day human review), passing through automated length/layout checks before release packaging.',
    keyElements: [
      'Fork node splitting UI String Stream (1,500/day) and Product MT Stream (150/day review)',
      'Automated Boundary & Layout Check (maxLength & 120–320px width)',
      'Decision node: Reviewer Approved? -> Yes (Merge & Publish) / No (Rework Loop)',
    ],
    mermaidCode: `flowchart TD
  Start([Start Release Cycle]) --> Extract[Extract 14,000 UI Strings & 20,000 Top SKUs]
  Extract --> Fork{Parallel Localization Streams}
  Fork -->|UI Stream| TransUI[Translate UI Strings @ 1,500/translator-day]
  Fork -->|Catalog Stream| RunMT[Run Machine Translation for 6 Languages]
  RunMT --> PostEdit[Human Post-Edit Review @ 150/reviewer-day]
  TransUI --> AutoGuard[Automated BVA Length & Layout Overflow Check]
  PostEdit --> AutoGuard
  AutoGuard --> LengthOK{Passes Width & Length Guard?}
  LengthOK -->|No| Rework[Return to Translator with Overflow Note]
  Rework --> TransUI
  LengthOK -->|Yes| HumanReview[Reviewer Verification - 30% UI / 100% Product]
  HumanReview --> Approved{Reviewer Approves?}
  Approved -->|No - Rejected| Rework
  Approved -->|Yes| Publish[Publish to Production Language Pack]
  Publish --> Gate[Verify DRE >= 90% & Checkout Variance <= 5%]
  Gate --> End([Two-Week Release Sign-Off])`,
    plantUmlCode: `@startuml
start
:Extract 14,000 UI Strings & 20,000 Top SKUs;
fork
  :Translate UI Strings (1,500/day);
fork again
  :Run MT Engine on 20,000 Products;
  :Human Review (150/day);
end fork
:Run Automated Length & Layout Guard;
while (Passes Layout & Reviewer QA?) is (No)
  :Reject & Return for Rework;
  :Fix Regional Script / Length;
endwhile (Yes)
:Publish Language Pack;
:Verify DRE & Checkout Telemetry Gate;
stop
@enduml`,
  },
  {
    id: 'state',
    title: '5. State Diagram',
    subtitle: 'Translation String & Product Copy Lifecycle State Machine',
    umlType: 'Behavioral State Machine Diagram',
    srsMapping: 'FR-06, FR-07',
    description:
      'Matches the exact lifecycle implemented in the Translation Management Studio: Pending → In Translation → In Review → Approved → Published, including the Rejected rework transition back to In Translation and guard conditions.',
    keyElements: [
      'States: Pending, In Translation, In Review, Approved, Rejected, Published',
      'Guards: [charLength <= maxLength], [reviewerSignOff == true]',
      'Rework loop: In Review --[reject(note)]--> Rejected --> In Translation',
    ],
    mermaidCode: `stateDiagram-v2
  [*] --> Pending : Key Extracted (14,000 baseline)
  Pending --> InTranslation : assignTranslator()
  InTranslation --> InReview : submitTranslation() [length <= maxLength]
  InReview --> Approved : approve() [layout & script verified]
  InReview --> Rejected : reject(reviewNote) [overflow or mistranslation]
  Rejected --> InTranslation : reopenForRework()
  Approved --> Published : releaseToPack() [2-week release gate]
  Published --> [*]
  Published --> InReview : flagPostReleaseDefect()`,
    plantUmlCode: `@startuml
[*] --> Pending : Key Extracted
Pending --> InTranslation : assignTranslator()
InTranslation --> InReview : submit() [length <= maxLength]
InReview --> Approved : approve() [layoutOK]
InReview --> Rejected : reject(note)
Rejected --> InTranslation : rework()
Approved --> Published : publishToRelease()
Published --> [*]
@enduml`,
  },
];
