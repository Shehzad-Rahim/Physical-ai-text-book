# Data Model: Navigation Fixes and GitHub Push

**Feature**: Navigation Fixes and GitHub Push
**Date**: 2025-12-28
**Branch**: 009-navigation-fixes

## Overview

This feature involves configuration and routing changes to the Docusaurus documentation site. The changes are primarily structural and navigational, with minimal data model requirements.

## Entities

### 1. Locale Configuration
**Description**: Configuration that defines supported languages and their routing behavior

**Fields**:
- `defaultLocale`: String value for the default language (en)
- `locales`: Array of supported locale codes (en, ur)
- `localeConfigs`: Configuration object for each locale
  - `label`: Display label for the locale
  - `direction`: Text direction (ltr for English, rtl for Urdu)
  - `path`: URL path for the locale
  - `htmlLang`: HTML language attribute

**Validation**:
- Locales must be valid IETF language tags
- Default locale must be in the locales array
- Locale configurations must include required fields

### 2. Homepage CTA Configuration
**Description**: Configuration for the primary call-to-action button on the homepage

**Fields**:
- `buttonText`: Display text for the button ("Start Reading")
- `navigationPath`: Destination path for navigation (`/Physical-ai-text-book/docs/intro`)
- `buttonStyle`: CSS classes for styling (preserved from existing)

**Validation**:
- Navigation path must be a valid internal route
- Button text must remain unchanged
- Styling must match existing configuration

### 3. Navigation Routing Configuration
**Description**: Configuration that defines how navigation links are handled across locales

**Fields**:
- `baseUrl`: Base URL for the site (`/Physical-ai-text-book/`)
- `fallbackLocale`: Locale to use when content is not available in the selected language (en)
- `localeRoutePatterns`: Patterns for locale-specific routing

**Validation**:
- Base URL must match the deployed site configuration
- Fallback locale must be a valid supported locale
- Route patterns must be consistent across all locales

## Relationships

- `Locale Configuration` affects language switching behavior and content display
- `Homepage CTA Configuration` affects user navigation from the homepage
- `Navigation Routing Configuration` affects all navigation behavior across the site

## State Transitions

- Locale state: Changes based on user selection in language switcher
- Navigation state: Changes based on user clicks and routing
- Content state: Changes based on selected locale and available translations

## Constraints

- UI styling must remain unchanged
- Content files must remain unmodified
- Sidebar structure must remain unchanged
- Only navigation and routing behavior can be modified