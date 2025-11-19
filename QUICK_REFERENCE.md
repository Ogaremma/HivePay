# HivePay - Quick Feature Reference

## 🎯 New Features Available

### 1. **Deposit Sats** (Hero Section)
- Button: "Deposit Sats" 
- Opens modal to deposit sats via Lightning address
- Accepts lnbc format addresses
- Shows transaction ID on completion

### 2. **Get HivePay Address** (CTA Section)
- Button: "Get HivePay Address"
- Creates unique username-based address
- Converts to format: `username.hive.pay`
- Links to your Lightning wallet

---

## 📋 How to Use HivePay Address

### Creating Your Address
1. Click "Get HivePay Address" button
2. Choose your username (3-30 characters)
3. Paste your Lightning invoice (lnbc format)
4. Click "Create Address"
5. Share your new address: `yourname.hive.pay`

### Username Rules
✅ **Allowed:**
- Letters: a-z, A-Z
- Numbers: 0-9
- Hyphens: -
- Underscores: _
- Length: 3-30 characters

❌ **Not Allowed:**
- Special characters (@, #, $, %, etc.)
- Spaces
- Too short (<3 chars)
- Too long (>30 chars)

### Valid Examples
- `alice` → `alice.hive.pay`
- `john-doe` → `john-doe.hive.pay`
- `user_123` → `user_123.hive.pay`
- `crypto-payments` → `crypto-payments.hive.pay`

---

## ⚡ Lightning Address Format

Your Lightning address should start with `lnbc` and contain the full invoice:

```
lnbc1p5304aypp58v8rn090ng0rte88tqp7tykzknwf7gu3kvdnv7msr293rwunvd7sdp82pshjgr5dusyymrfde4jq4mpd3kx2apq24ek2uscqzpuxqzfvsp568eh4vu5k50eq4pkay6pv6742lt4alz0jclq9lsean8kwn27cxpq9qxpqysgqg5weqfd5csnptql0nwxxjsxx32hmse2lpc95c8y7zfnlwal034x46t3k3vjm3w0fv22h37ujckaau8fwmkz37av28w892s6d8rvj3gcpnps3j8
```

---

## 🛡️ Validation & Error Messages

### Username Validation
| Issue | Message |
|-------|---------|
| Left empty | "Username is required" |
| Too short | "Username must be at least 3 characters" |
| Too long | "Username must be 30 characters or less" |
| Bad characters | "Username can only contain letters, numbers, hyphens, and underscores" |

### Lightning Address Validation
| Issue | Message |
|-------|---------|
| Left empty | "Lightning address is required" |
| Wrong format | "Must start with 'lnbc'" |
| Invalid | "Invalid Lightning address format" |

---

## 💰 Wallet Features

### Available Wallets
- **Lightning** (Sats) - Instant payments via Lightning Network
- **Bitcoin** (BTC) - On-chain Bitcoin payments

### Wallet Actions
- **Deposit** - Add sats via Lightning address
- **Send** - Send sats to others

### Removed
- USDT wallet (was showing before)
- USDC wallet (was showing before)

---

## 📱 Landing Page Buttons

### Hero Section (Top)
1. **Start Sending** - Go to dashboard to create batch payments
2. **Deposit Sats** - Deposit sats via Lightning address
3. **View Demo** - See a demo of the platform

### CTA Section (Bottom)
1. **Get Started Now** - Create batch payments
2. **Get HivePay Address** - Create your personal address (NEW)

---

## 🔄 Conversion: Blink.sv → HivePay

| Old Format | New Format |
|-----------|-----------|
| alice@blink.sv | alice.hive.pay |
| john.doe@blink.sv | john.doe.hive.pay |
| cryptopay@blink.sv | cryptopay.hive.pay |

---

## ✅ What Works

- ✅ Lightning address (lnbc) validation
- ✅ Username to HivePay address conversion
- ✅ Real-time address preview
- ✅ Deposit modal for sats
- ✅ Transaction tracking
- ✅ Copy-to-clipboard for addresses
- ✅ Error messages & validation
- ✅ Success notifications
- ✅ Responsive design
- ✅ All devices (mobile, tablet, desktop)

---

## 🚀 Live Features Summary

| Feature | Location | Status |
|---------|----------|--------|
| Deposit Sats | Hero Section | ✅ Live |
| Get HivePay Address | CTA Section | ✅ Live |
| Lightning Validation | Both Modals | ✅ Live |
| Username Conversion | HivePay Modal | ✅ Live |
| Wallet Pages | /wallet | ✅ Updated |
| Transaction History | /wallet | ✅ Updated |

---

## 📞 Support

### Common Issues

**Q: Can I change my HivePay address later?**
A: Current version creates a new address. In the future, you'll be able to manage multiple addresses.

**Q: What if my username is taken?**
A: The system will show an availability check in a future update.

**Q: Can I use special characters in my username?**
A: No, only letters, numbers, hyphens, and underscores are allowed.

**Q: What happens to my blink.sv address?**
A: You now use the new HivePay address format. Old addresses will have redirects set up.

---

## 🎨 Feature Appearance

### Deposit Sats Modal
- Opens from "Deposit Sats" button
- Fields: Lightning Address, Amount
- Shows validation status
- Displays transaction ID on success

### HivePay Address Modal
- Opens from "Get HivePay Address" button
- Fields: Username, Lightning Address
- Live preview of final address
- Shows transaction ID on success

---

**Last Updated:** November 15, 2025
**Status:** ✅ All features working and tested
