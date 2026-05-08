# Active Projects

## FlowNutritionalInformation
- **Workspace:** /Users/polcc/workplace/FlowNutritionalInformation
- **Pipeline:** https://pipelines.amazon.dev/pipelines-wip/FlowNutritionalInformation
- **Recent commit:** 28654818bd66afca8b87643a4b57f1ece76108a8 (CR-267812654)
- **Design doc:** /Users/polcc/Documents/Nutritional_Info/nutritional-info-daf-integration.md
- **Goal:** Migrate Nutritional Information card to DAF with lazy loading
- **POC location:** src/ICDPExperience/packages/icdp-experience-on-flow
- **Architecture:** Card inside ProductContainer as last child (no btf slot - causes ordering issue with Pinned Action Bar)
- **Implementation status:** Dual-path rendering implemented - sync fields for WebFlow, defer() reactive for AppFlow
- **Current preview (tinkerId b4ac8239):**
  - WebFlow: https://pre-prod.amazon.com/webflow-preview/icdp-experience-on-flow?asin=B077X7K81W&tinkerId=b4ac8239
  - AppFlow: com.amazon.mobile.shopping://www.amazon.com/appflow-ingress?id=icdp-experience-on-flow&asin=B077X7K81W&tinkerId=b4ac8239&stage=preprod
- **Pattern:** CustomerReviews-style dual-path - sync flat fields + nutritionalData ReactiveViewValue, Kata checks sync first then falls back to when block
- **Known issues:**
  - WebFlow doesn't support reactive primitives (bindReactiveViewSubject, defer().asReactiveViewValue()) - stays Pending or errors
  - Kata type solver infinite loop with imported nested types - requires inline type redeclaration
  - caloriesValue extracted eagerly outside defer() to avoid Kata Integer|Decimal type inference issue
- **Reference packages:** CustomerReviews highlights-card (dual-path pattern), FlowTwister (single observe let), AmazonHeartsFlow (toObservable)
- **ICDP version resolution:** Weblab CJ_GWM_ICDP_FLOW_1307841 gates ICDP. Flow vs DPX is product-attribute based via canUseFlowVersion.
- **ATC stepper chain:** ICDPExperience → OfferDisplayLayoutFlow → FlowAddToCart (add-to-cart-button)
- **Next steps:** Confirm with CustomerReviews team (azfar@) if WebFlow reactive support status has changed, validate dual-path is recommended pattern

## VW ATC Stepper (Variable Weight Add to Cart)
- **Investigation doc:** /Users/polcc/Documents/VW_ATC_Stepper/atc-stepper-variable-weight.md
- **Workspace:** ~/workplace/FLOW_playground (FlowAddToCart + QuantitySelectorTypeScriptFactoryForAAPI checked out)
- **Goal:** Enable ATC stepper for variable weight ASINs in Flow ICDP
- **Key insight:** Flow ATC is completely custom Kata (NOT AX DOM contract). Must modify FlowAddToCart to pass VUOM data, use unitOfMeasureQuantity on cart API, and build VW quantity selector in Kata.
- **Architecture (current Flow):** ICDPExperience → OfferDisplayLayoutFlow → FlowAddToCart (custom Kata stepper with reactive state + portable functions)
- **Design recommendation:** Option D (MVP) — stepper with sellingIncrement steps, no bottom sheet. Then Option B for full parity.
- **VUOM subresource access:** ✅ APPROVED (2026-05-07) — APPFLOW-4107 and BEAT-37335 both granted
- **All investigation items resolved (2026-05-05)**
- **VUOM verification:** Deployed APEX preview (tinkerId aaa55a13) with debug text. Pending: check if 'VUOM: present' shows for VW ASIN B000P6L3K0
- **Key packages:** FlowAddToCart (add-to-cart-button), OfferDisplayLayoutFlow, ICDPExperience, @amzn/aapi-contracts, QuantitySelectorTypeScriptFactoryForAAPI, AmazonHomepageIndependentCards (reference)
- **ICC subjects in FlowAddToCart:** No quantity ICC subject exists yet. Only errorPublisher and atcSuccessEvent. New quantity publisher needed for regulatory text reactivity.

## VW Regulatory Text (Flow Card)
- **Investigation doc:** /Users/polcc/Documents/VW_ATC_Stepper/regulatory-text-flow-investigation.md
- **POC:** /Volumes/workplace/FlowVWRegulatoryText/src/OfferDisplayLayoutFlow/packages/variable-weight-regulatory-text
- **Goal:** Display variable weight regulatory text (e.g. "About $5.99") in ICDP pinned action bar, above ATC button
- **Example ASIN:** B0C8F149F3 (VW SWPW)
- **Package:** New standalone Flow package (created via https://console.harmony.a2z.com/flow-docs/tutorials/create_package)
- **Pipeline:** FlowOfferDisplayLayout
- **Consumed by:** OfferDisplayLayoutFlow's defaultPinnedActionBar.tsx
- **ICC design:** Option C — AAPI VUOM data as mapper input + quantity ICC subscription from ATC stepper
- **ICC constraint:** Subjects only hold strings — publish String(qty), parse with Number(value), defaults to Pending
- **ICC subject ID:** Configurable via input prop, default 'atcQuantityEvent'
- **Eligibility:** buyingOptionType==NEW shows always; ALM shows with weblab WWGS_GSX_DP_AX_ATC_1265623 T1
- **Positioning:** Above ATC button in pinned action bar (NamedMultiSlot system, TSX composition)
- **Cross-card dependency:** New ICC quantity publisher needed in add-to-cart-button (FlowAddToCart)
- **Weblab:** New weblab (not reusing existing)
- **DPX reference:** VariableWeightRegulatoryTextViewModelFactory requests buyingOptions.variableUnitOfMeasure + buyingOptions.quantity from AAPI, computes text via getRegulatoryText(). Client-side PortableVariableWeightAssets JS updates on qty change via pvw-replace hook.
- **DPX disclaimer (NOT in scope):** Static "Final price based on weight at fulfillment" for ALM/Pickup, disabled when AX ATC weblab T1
- **Reference card pattern:** add-to-cart-error-message (declarativeCardV1 + mapper + bindReactiveViewSubject)
- **Pinned action bar:** packages/offer-display-layout-v0/src/medium/BOBuilder/defaultBO/defaultPinnedActionBar.tsx
- **Product types producing text:** SWPW + SUPW (different formulas)
- **VUOM verification:** Deployed debug preview (tinkerId aaa55a13) via APEXPriceExperience/apex-item-price. Shows 'VUOM: present' or 'VUOM: empty' based on isVariableWeight boolean. Pending result check.
- **Verification workspace:** /Users/polcc/workplace/APEX_test/src/APEXPriceExperience
- **Verification ASIN:** B000P6L3K0 (VW, used in apex-price fix-input-with-ppu-vw preview)
- **Verification preview:** https://pre-prod.amazon.com/webflow-preview/apex-item-price-preview-experience-fix-input-with-ppu-vw?tinkerId=aaa55a13
- **Open questions:**
  - Does ICDPExperience or OfferDisplayLayoutFlow request buyingOptions.variableUnitOfMeasure?
  - How to pass VUOM fields from experience to card InputModel?
  - VW stepper in ATC — prerequisite or ship with static quantity first?
  - New weblab name/ID

## Quantity Stepper Bug (D444555984) — .eg Marketplace
- **Issue:** minOrderQuantity > maxOrderQuantity (stock) causes empty dropdown on .eg
- **Root cause:** Capping logic from QuantitySourceDataFactory.java lost during 2021 AAPI migration (CR-52165915)
- **Owner:** DPOffers team (QuantityDatapathViews package)
- **Proposed fix:** Cap minOrderQuantity at maxOrderQuantity (when max > 0) in minOrderQuantity.dp
- **Status:** Fix drafted, needs CR submission to DPOffers team

## Accessibility — AUI Swatch Focus Indicator
- **Ticket:** V2135191527
- **Issue:** Focus indicator contrast 1.9:1 on a-button-toggle swatch (CCR 55 requires 3:1)
- **Status:** Redirecting to AUI team — SIM to be filed at https://aui.amazon.com/support/file_a_sim
- **Rationale:** Offer Display team uses standard AUI swatch component without custom focus styling; fix belongs in AUI CSS

## Sev2 D446950711 — Size Attribute Normalization Bug
- **Ticket:** https://t.corp.amazon.com/D446950711
- **Issue:** data-augmenter-dns incorrectly normalizing Size attribute (iPhone→Iphone, PCS→pcs) on 70+ seller listings
- **Root cause:** DNS (Data Normalization Services) system applying normalization to product types outside scope
- **Owner:** DNS team (ASCS/CSS/AVES/DCS org, POSIX: iop-diss)
- **Status:** Mis-routed to offersx-od, drafted concise redirect response to DNS team
- **DNS SIM link:** https://issues.amazon.com/issues/create?assignedFolder=1ac92a32-48a5-4db3-960e-d8c8e97bb3f1
- **Related:** V2204070768, Size Normalization Scope: https://quip-amazon.com/xoQNAKJxK0rK

## UIFact Preflight Blocker (D447348174) — RESOLVED
- **Ticket:** https://t.corp.amazon.com/D447348174
- **ToD run:** https://tod.amazon.com/test_runs/654654242014-us-east-1-3e241071-1e63-4e5e-912a-3fb95bfc607a-1778089871
- **Issue:** UIFact test failures in DPX-MASTER P0_Automation — 19/39 ASINs failed in PInfo_UIFACT_US_mApp
- **Resolution:** Tests passed in Preprod after manually retrying 5 times. Transient Luminos grid flakiness, not a real regression.
- **Team owns:** OffersXLuminosLambda package
- **Failure types (mixed):** Session Not Found, Action Failed (zip code), OtherException — all caused by transient grid resource pressure
- **Potential improvements:**
  - Early-exit in LuminosComparisonHelper.compare() on SESSION_EXCEPTION
  - Bump ZIPCODE_CHANGE_RETRY_POLICY from 1 to 2-3 retries
  - Investigate Luminos grid resource allocation

## Hackathon Results Website (Learning Project)
- **Vanilla version:** /Users/polcc/.meshclaw/workspace/ (index.html + data.json)
- **React version:** /Users/polcc/.meshclaw/workspace/fishflow-react/
- **GitHub repo:** https://github.com/PolCaveroCarreras/fishflow-hackathon
- **Live site:** https://polcaverocarreras.github.io/fishflow-hackathon/
- **React stack:** Vite 5 + React + react-chartjs-2 + Chart.js
- **Components:** Header, MetricsGrid, ProblemCard, SolutionCard, Charts, ComparisonTable, Architecture, TeamGrid, ThemeToggle
- **Features:** Dark/light theme toggle (useState + CSS data-theme attribute + CSS variables)
- **Learning completed:** JS fundamentals → component thinking → React (useState, useEffect, props, JSX) → interactivity (theme toggle with state-driven UI)
- **Next options:** Persist theme in localStorage, deploy React to GitHub Pages, add API + DB
