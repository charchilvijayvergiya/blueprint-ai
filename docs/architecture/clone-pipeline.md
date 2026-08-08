# Blueprint AI — Clone Mode Pipeline

**Version:** 0.1
**Status:** Draft
**Mode:** Clone Mode

---

## 1. Objective

Clone Mode converts a website URL or user-provided screenshots into an
original, componentized Next.js frontend.

The goal is not to copy the original website's source code.

The system analyzes the visible interface and reconstructs its structure,
layout, visual language, and interaction patterns using newly generated code.

---

## 2. Supported Inputs

Clone Mode accepts two input types.

### 2.1 Screenshot Input

The user may upload one or more screenshots.

Examples:

- Desktop screenshot
- Mobile screenshot
- Multiple page screenshots
- Multiple viewport screenshots

Pipeline:

```text
Screenshot
    ↓
Image validation
    ↓
Vision analysis
    ↓
UI representation