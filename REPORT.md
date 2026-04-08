# Refactoring Summary Report

## 1) What Was Changed and Why

### Iteration 0: Baseline (Messy)
- Used abbreviated and unclear names (`n`, `p`, `q`, `t`), making logic hard to understand.
- Included long methods with multiple responsibilities (cart updates, discounting, tax, checkout output).
- Mixed business rules directly inside loops.
- Had tight coupling between product storage, cart behavior, and discount logic.

Purpose: establish a realistic poor starting point to improve gradually.

### Iteration 1: Core Refactor
Refactorings applied:
- Introduced `Product`, `CartItem`, and `ShoppingCart` classes for clearer responsibilities.
- Renamed variables and methods for readability (`calculateSubtotal`, `applyCouponDiscount`, etc.).
- Extracted complex logic into focused methods.
- Added guard clauses and basic error handling for stock checks.

Why: improves maintainability and testability by making each method focused and intention-revealing.

### Iteration 2: Strategy Pattern
Refactorings applied:
- Added `DiscountStrategy` interface-like base class.
- Added concrete strategies:
  - `PremiumCustomerDiscountStrategy`
  - `CouponDiscountStrategy`
  - `HighValueOrderDiscountStrategy`
- Added `CompositeDiscountStrategy` to combine discount rules in order.
- `ShoppingCart` now delegates discount decisions to strategy objects.

Why: new discount types can be added without modifying checkout internals (Open/Closed Principle).

### Iteration 3: Observer + Builder + Strategy Integration
Refactorings applied:
- Added `ProductBuilder` for fluent and safe product construction.
- Added observer workflow:
  - `PriceDropSubject`
  - `UserPriceAlertObserver`
  - `ProductCatalog` as a concrete subject notifying subscribers on price drops.
- Kept Strategy pattern for checkout discounts.
- Preserved separated concerns between catalog events and checkout pricing.

Why:
- Builder avoids complex constructors and supports optional product metadata cleanly.
- Observer decouples notification behavior from product catalog updates.
- Strategy keeps discount logic modular and configurable.

## 2) Clean Code Principles Followed

- Single Responsibility: each class now has one clear reason to change.
- Meaningful Names: methods and variables communicate intent directly.
- Small Methods: checkout workflow is decomposed into readable steps.
- Encapsulation: pricing, catalog, and notification concerns are separated.
- Open/Closed: new discount rules and observers can be added with minimal code changes.
- Reduced Duplication: discount and tax logic are centralized and reusable.

## 3) How Patterns Improved Design

- Strategy:
  - Replaced conditional-heavy discount logic with pluggable algorithms.
  - Enabled runtime composition of business rules.

- Observer:
  - Enabled multiple user notifications on price drops without hardcoding recipients.
  - Improved extensibility for future channels (email, SMS, push).

- Builder:
  - Simplified creation of complex product objects.
  - Added a fluent API with validation before object creation.

## 4) Agile-like Refactor/Test Cycle

At each iteration:
1. Refactor in small increments.
2. Keep behavior runnable.
3. Introduce one pattern at a time.
4. Re-run demos to verify expected behavior.

This minimized risk and made each architecture improvement measurable.
