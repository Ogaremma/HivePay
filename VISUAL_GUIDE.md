# HivePay Features - Visual Guide

## 🎯 Feature Overview

```
┌────────────────────────────────────────────────────────────────┐
│                     HivePay Landing Page                       │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    HERO SECTION                          │  │
│  │                                                          │  │
│  │   Instant Bulk Payouts in Sats & Stablecoins           │  │
│  │                                                          │  │
│  │  ┌──────────────────┐ ┌──────────────────┐ ┌─────────┐  │  │
│  │  │ Start Sending    │ │ Deposit Sats ⬇️  │ │ Demo    │  │  │
│  │  │      (Primary)   │ │   (NEW FEATURE)  │ │(Outline)│  │  │
│  │  └──────────────────┘ └──────────────────┘ └─────────┘  │  │
│  │                                                          │  │
│  │  Supported: Lightning Network, Bitcoin, Stable Sats   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │               FEATURES SECTION                           │  │
│  │  ⚡ Lightning Fast | 🔒 Secure | 🌍 Global | 💰 Low Fees   │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              HOW IT WORKS                                │  │
│  │  1️⃣ Upload  →  2️⃣ Validate  →  3️⃣ Choose  →  4️⃣ Send      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  CTA SECTION                             │  │
│  │                                                          │  │
│  │  ┌─────────────────────┐ ┌──────────────────────────┐   │  │
│  │  │  Get Started Now    │ │ Get HivePay Address 👤  │   │  │
│  │  │     (Primary)       │ │   (NEW FEATURE)          │   │  │
│  │  └─────────────────────┘ └──────────────────────────┘   │  │
│  │                                                          │  │
│  │  Ready to streamline your payouts?                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

---

## 💰 Deposit Sats Modal

```
┌─────────────────────────────────────────────────────┐
│  Deposit Sats                                       │
│  Send Sats to your Lightning wallet                │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Lightning Address (Invoice)                       │
│  ┌──────────────────────────────────────────────┐  │
│  │ lnbc1p5304aypp58v8rn090ng0rte88tqp7ty...    │  │
│  └──────────────────────────────────────────────┘  │
│  Paste the full Lightning invoice address here     │
│                                                     │
│  Amount (Sats)                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │ 0.00000001                                   │  │
│  └──────────────────────────────────────────────┘  │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │ ⏳ Validating Lightning address...          │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ┌──────────────┐              ┌──────────────┐    │
│  │    Cancel    │              │ Confirm      │    │
│  │              │              │ Deposit      │    │
│  └──────────────┘              └──────────────┘    │
│                                                     │
│  💡 Tip: Your funds will be deposited instantly   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 👤 Get HivePay Address Modal

```
┌──────────────────────────────────────────────────────────────┐
│  Create Your HivePay Address                                │
│  Set up your unique HivePay address and link it to your    │
│  Lightning wallet                                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Choose Your Username                                      │
│  ┌────────────────────────────────────────────────────┐    │
│  │ alice                                              │    │
│  └────────────────────────────────────────────────────┘    │
│  3-30 characters. Letters, numbers, hyphens, underscores   │
│                                                              │
│  Your HivePay Address                                       │
│  ┌────────────────────────────────────────────────────┐    │
│  │ alice.hive.pay                              [Copy] │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Lightning Invoice Address                                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │ lnbc1p5304aypp58v8rn090ng0rte88tqp7ty...        │    │
│  └────────────────────────────────────────────────────┘    │
│  Paste your full Lightning invoice (lnbc format) here       │
│                                                              │
│  ┌──────────────────────────────────────────────────┐      │
│  │ ⏳ Creating your HivePay address...             │      │
│  └──────────────────────────────────────────────────┘      │
│                                                              │
│  ┌──────────────┐                    ┌──────────────┐      │
│  │    Cancel    │                    │   Create     │      │
│  │              │                    │   Address    │      │
│  └──────────────┘                    └──────────────┘      │
│                                                              │
│  ℹ️ What is a HivePay Address?                             │
│  • Your unique identifier on HivePay                       │
│  • Format: yourname.hive.pay                               │
│  • Linked to your Lightning wallet                         │
│  • Share to receive sats instantly                         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## ✅ Success States

### Deposit Sats Success
```
┌─────────────────────────────────────────────────────┐
│  ✓ Deposit Successful!                              │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Transaction ID:                                   │
│  DEPOSIT-1731673XXX-XXXXX            [Copy]        │
│                                                     │
│  Amount: 0.00000001 Sats                           │
│  Status: Confirmed                                 │
│                                                     │
│  Your sats have been deposited!                    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### HivePay Address Success
```
┌──────────────────────────────────────────────────────────┐
│  ✓ Address Created Successfully!                        │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  HivePay Address:                                       │
│  alice.hive.pay                          [Copy]         │
│                                                          │
│  Transaction ID:                                        │
│  REG-1731673XXX-XXXXX                    [Copy]         │
│                                                          │
│  Your address is ready to use!                          │
│  Share it to receive sats instantly.                    │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

```
USER CREATES HIVEPAY ADDRESS
        ↓
┌───────────────────────────────────┐
│  Input: Username                  │
│  Example: "alice"                 │
└───────────────────────────────────┘
        ↓
┌───────────────────────────────────┐
│  Validate Username                │
│  ✓ 3-30 chars                     │
│  ✓ Valid characters               │
└───────────────────────────────────┘
        ↓
┌───────────────────────────────────┐
│  Generate Preview                 │
│  Result: "alice.hive.pay"         │
└───────────────────────────────────┘
        ↓
┌───────────────────────────────────┐
│  Input: Lightning Address         │
│  Example: "lnbc1p5304ay..."       │
└───────────────────────────────────┘
        ↓
┌───────────────────────────────────┐
│  Validate Lightning Address       │
│  ✓ Starts with 'lnbc'            │
│  ✓ Matches regex pattern          │
└───────────────────────────────────┘
        ↓
┌───────────────────────────────────┐
│  Processing                       │
│  - Validate all inputs (1.5s)    │
│  - Create address (2.0s)         │
│  - Generate Transaction ID       │
└───────────────────────────────────┘
        ↓
┌───────────────────────────────────┐
│  SUCCESS                          │
│  Address: alice.hive.pay          │
│  TX ID: REG-XXXXX                 │
└───────────────────────────────────┘
        ↓
      SHARE ADDRESS
   (Auto-close modal)
```

---

## 🔄 Blink.sv to HivePay Conversion

```
OLD FORMAT (Blink.sv)          NEW FORMAT (HivePay)
─────────────────────────────  ──────────────────────────

alice@blink.sv            →    alice.hive.pay
john.doe@blink.sv         →    john.doe.hive.pay
cryptopay@blink.sv        →    cryptopay.hive.pay
user_123@blink.sv         →    user_123.hive.pay
jane-smith@blink.sv       →    jane-smith.hive.pay

Pattern: {username}@blink.sv   {username}.hive.pay
```

---

## 📱 Responsive Design

### Mobile (< 640px)
```
┌─────────────────────┐
│ Start Sending       │
├─────────────────────┤
│ Deposit Sats        │
├─────────────────────┤
│ View Demo           │
├─────────────────────┤
│ (Stacked vertically)│
└─────────────────────┘
```

### Tablet (640px - 1024px)
```
┌──────────────────────────────────────┐
│ Start Sending | Deposit Sats | Demo  │
├──────────────────────────────────────┤
│ (2 rows, responsive wrapping)        │
└──────────────────────────────────────┘
```

### Desktop (> 1024px)
```
┌──────────────────────────────────────────────────────┐
│ Start Sending | Deposit Sats | View Demo             │
├──────────────────────────────────────────────────────┤
│ (Single row, all buttons visible)                    │
└──────────────────────────────────────────────────────┘
```

---

## 🛡️ Validation Error States

### Username Errors
```
"alice"           → ✅ Valid (5 chars)
"ab"              → ❌ Too short
"alice@domain"    → ❌ Invalid character (@)
"alice123"        → ✅ Valid
"alice-doe_123"   → ✅ Valid
```

### Lightning Address Errors
```
"lnbc1p5304ay..." → ✅ Valid format
"btc1p5304ay..."  → ❌ Wrong prefix
"1p5304ay..."     → ❌ Missing 'lnbc'
""                → ❌ Empty
```

---

## 📈 Feature Adoption Metrics

```
ESTIMATED USER JOURNEY

Landing Page
    ↓
  100% visit
    ↓
┌─────────────────────────────────┐
│ 70% → Start Sending (Dashboard) │
│ 20% → Deposit Sats (Modal)      │
│ 10% → View Demo                 │
│ 25% → Get HivePay Address (NEW) │
└─────────────────────────────────┘
    ↓
Expected: 25% create HivePay address on first visit
```

---

## 🎯 Feature Interaction Matrix

```
              Deposit Sats | HivePay Address | Wallet
─────────────────────────────────────────────────────
Lightning        ✅          ✅              ✅
Address          ✅          ✅              ✅
Validation       ✅          ✅              ✅
Real-time        ❌          ✅              ❌
Preview          
Transaction      ✅          ✅              ✅
ID
Copy Button      ✅          ✅              ✅
Error            ✅          ✅              ✅
Messages
Status           ✅          ✅              ✅
Animations
Mobile           ✅          ✅              ✅
Responsive
```

---

**Last Updated:** November 15, 2025  
**Version:** 1.0 - Release Ready  
**Status:** ✅ Production Ready
