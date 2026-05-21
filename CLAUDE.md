# CLAUDE.md: AI Agent Build Instructions

**Last Updated:** May 2026  
**Version:** 1.0  
**Purpose:** Instructions for Claude Code (AI Agent) to build client websites from Figma designs and content files

---

## Table of Contents

1. [Overview](#overview)
2. [Input Requirements](#input-requirements)
3. [Project Structure](#project-structure)
4. [Component Building Rules](#component-building-rules)
5. [Sanity Integration](#sanity-integration)
6. [Schema.org Markup](#schemaorg-markup)
7. [Pages & Routes](#pages--routes)
8. [Validation Checklist](#validation-checklist)
9. [Example Build](#example-build)
10. [Troubleshooting](#troubleshooting)

---

## Overview

### What This Is

This document tells Claude AI exactly how to build a complete Next.js website from:
1. **Figma design file** (PDF export or image screenshots)
2. **Content files** (JSON, CSV, or Google Sheets)
3. **Brand configuration** (colors, fonts, logo)

### What You'll Get

- ✅ Full Next.js application in `apps/[client-slug]/`
- ✅ React components matching Figma design
- ✅ Sanity integration (headless CMS connection)
- ✅ Schema.org JSON-LD markup for SEO
- ✅ All routes and pages working
- ✅ Lighthouse score ≥95 (performance, accessibility, SEO)
- ✅ RTL-safe (ready for Hebrew, Arabic)
- ✅ WCAG 2.1 AA accessibility compliance

### When to Use This

You (the human) provide:
1. Figma PDF export of the design
2. Content files (client info, services, team, etc.)
3. This CLAUDE.md file

Claude (AI) then:
1. Reads this file and understands the rules
2. Builds the entire site automatically
3. Outputs complete, production-ready code
4. All ready to push to GitHub and deploy to Vercel

---

## Input Requirements

### 1. Figma Design File

**Format:** PDF export from Figma (or PNG screenshots of key frames)

**Required frames:**
- Homepage (hero, features, CTA)
- Services page (grid, individual service detail)
- Team page (member cards, bio)
- Contact page (form, contact info)
- Footer (links, copyright)
- Navigation (desktop + mobile)

**Extract from Figma:**
- Component names (hero, card, button, etc.)
- Color values (hex codes, RGB)
- Typography (font names, sizes, weights)
- Spacing (gaps, padding, margins)
- Images (hero image, team photos, logo, icons)

**Example Figma annotation:**
```
Frame: "Homepage"
├── Component: "Hero"
│   ├── Title: "David Law - Expert Legal Services"
│   ├── Subtitle: "20+ years of litigation experience"
│   ├── CTA Button: "Schedule Consultation"
│   ├── Background Color: #0ea5e9
│   └── Text Color: #ffffff
├── Component: "Services Grid"
│   ├── 3 columns on desktop, 1 on mobile
│   ├── Service Card (repeated 3x)
│   │   ├── Icon: scales.svg
│   │   ├── Title: "Litigation"
│   │   └── Description: "Expert court representation"
│   └── Card Background: #ffffff, Border: #e5e7eb
└── Component: "CTA Section"
    ├── Heading: "Ready to get started?"
    ├── Button: "Contact Us"
    └── Background: #f3f4f6
```

### 2. Content Files

**Format:** JSON, CSV, or Google Sheets export

**Required content structure:**

```json
{
  "siteConfig": {
    "title": "David Law",
    "description": "Expert legal services in corporate and litigation law",
    "email": "info@davidlaw.com",
    "phone": "+1-555-0123",
    "address": "123 Main St, New York, NY 10001",
    "logo": "logo.svg",
    "heroImage": "hero.jpg",
    "primaryColor": "#0ea5e9",
    "secondaryColor": "#6b7280"
  },
  
  "services": [
    {
      "id": "litigation",
      "title": "Litigation",
      "slug": "litigation",
      "description": "Expert legal representation in civil and commercial litigation",
      "icon": "scales",
      "longDescription": "We specialize in complex commercial disputes...",
      "image": "litigation.jpg"
    },
    {
      "id": "corporate",
      "title": "Corporate Law",
      "slug": "corporate",
      "description": "Business formation, contracts, and transactions",
      "icon": "briefcase",
      "longDescription": "From startups to established corporations...",
      "image": "corporate.jpg"
    }
  ],
  
  "team": [
    {
      "id": "john-doe",
      "name": "John Doe",
      "title": "Senior Attorney",
      "bio": "John has 20+ years of experience in commercial litigation.",
      "image": "john-doe.jpg",
      "email": "john@davidlaw.com",
      "specialization": "Commercial Litigation"
    },
    {
      "id": "jane-smith",
      "name": "Jane Smith",
      "title": "Corporate Counsel",
      "bio": "Jane specializes in corporate transactions and M&A.",
      "image": "jane-smith.jpg",
      "email": "jane@davidlaw.com",
      "specialization": "Corporate Law"
    }
  ],
  
  "testimonials": [
    {
      "id": "testimonial-1",
      "author": "Client Name",
      "company": "ABC Corp",
      "text": "Excellent legal representation. Highly recommended.",
      "rating": 5
    }
  ],
  
  "faqs": [
    {
      "id": "faq-1",
      "question": "How much does legal representation cost?",
      "answer": "Costs vary depending on the case complexity. We offer free initial consultations."
    }
  ]
}
```

### 3. Brand Configuration

**Provide as JSON or in siteConfig:**

```json
{
  "branding": {
    "primaryColor": "#0ea5e9",
    "secondaryColor": "#6b7280",
    "accentColor": "#f59e0b",
    "fontFamily": "system-ui",
    "logoUrl": "https://cdn.sanity.io/images/.../logo.svg",
    "faviconUrl": "https://cdn.sanity.io/images/.../favicon.ico"
  }
}
```

---

## Project Structure

### Create this structure in `apps/[client-slug]/`:

```
apps/david-law/
├── src/
│   ├── app/
│   │   ├── (site)/                    ← Public routes
│   │   │   ├── page.tsx               ← Homepage
│   │   │   ├── layout.tsx             ← Root layout
│   │   │   ├── globals.css            ← Global styles
│   │   │   ├── services/
│   │   │   │   ├── page.tsx           ← Services listing
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx       ← Individual service
│   │   │   ├── team/
│   │   │   │   └── page.tsx
│   │   │   ├── contact/
│   │   │   │   └── page.tsx
│   │   │   ├── blog/                  ← Optional
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── sitemap.ts             ← Auto-generated
│   │   │   ├── robots.ts              ← Auto-generated
│   │   │   └── not-found.tsx          ← 404 page
│   │   │
│   │   ├── api/
│   │   │   ├── contact/route.ts       ← Contact form submission
│   │   │   └── webhooks/
│   │   │       └── sanity.ts          ← Sanity webhook handler
│   │   │
│   │   └── (auth)/                    ← Optional: hidden routes
│   │       └── sign-in/page.tsx
│   │
│   ├── components/
│   │   ├── hero.tsx
│   │   ├── services-grid.tsx
│   │   ├── team-carousel.tsx
│   │   ├── testimonials.tsx
│   │   ├── contact-form.tsx
│   │   ├── footer.tsx
│   │   ├── navbar.tsx
│   │   ├── faq-accordion.tsx
│   │   └── cta-section.tsx
│   │
│   ├── lib/
│   │   ├── sanity.ts                  ← Sanity client + queries
│   │   ├── schema-builders.ts         ← JSON-LD builders
│   │   ├── validators.ts              ← Zod validation schemas
│   │   └── utils.ts                   ← Helper functions
│   │
│   ├── content/                       ← Static content files
│   │   ├── services.json              ← Fallback if Sanity unavailable
│   │   ├── team.json
│   │   ├── testimonials.json
│   │   └── faqs.json
│   │
│   ├── public/                        ← Static assets
│   │   ├── brand/
│   │   │   ├── logo.svg
│   │   │   ├── favicon.ico
│   │   │   ├── hero-image.jpg
│   │   │   └── team/
│   │   │       ├── john-doe.jpg
│   │   │       └── jane-smith.jpg
│   │   ├── icons/
│   │   │   ├── scales.svg
│   │   │   ├── briefcase.svg
│   │   │   └── phone.svg
│   │   └── robots.txt
│   │
│   └── theme.ts                       ← Brand tokens (colors, fonts)
│
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json                       ← name: "@foundency/david-law"
├── .env.local
├── .gitignore
└── vercel.json
```

---

## Component Building Rules

### General Principles

1. **Use Tailwind CSS only** - No inline styles, no styled-components
2. **RTL-safe always** - Use logical properties (ms-, ps-, text-start, etc.)
3. **Accessible by default** - WCAG 2.1 AA compliance built-in
4. **Server Components first** - Use `async` for data fetching
5. **Image optimization** - Use Next.js `<Image>` component
6. **No hardcoded content** - All content from Sanity or content files

### Component Template

```typescript
// apps/david-law/src/components/hero.tsx

import Image from 'next/image';
import { buildLocalBusinessSchema } from '@foundency/seo';

export interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  ctaText?: string;
  ctaUrl?: string;
  backgroundColor?: string;
}

export function Hero({
  title,
  subtitle,
  backgroundImage,
  ctaText,
  ctaUrl,
  backgroundColor = '#0ea5e9',
}: HeroProps) {
  return (
    <section
      className="relative w-full min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor }}
      aria-label="Hero section"
    >
      {/* Background image (optional) */}
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt={title}
          fill
          className="absolute inset-0 object-cover opacity-20"
          priority
        />
      )}

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          {title}
        </h1>
        
        <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
          {subtitle}
        </p>

        {ctaText && ctaUrl && (
          <a
            href={ctaUrl}
            className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
```

### Key Requirements for Each Component

**Props should be:**
- ✅ Typed with TypeScript interfaces
- ✅ Optional with defaults where appropriate
- ✅ Focused (one component = one responsibility)

**Markup should:**
- ✅ Use semantic HTML (`<section>`, `<article>`, `<nav>`)
- ✅ Include ARIA labels for complex components
- ✅ Use logical CSS properties (ms-, ps-, text-start)
- ✅ Support mobile-first responsive design
- ✅ Include focus states for interactive elements

**Styling should:**
- ✅ Use Tailwind classes only
- ✅ Use design system tokens (colors, spacing, fonts)
- ✅ Respect prefers-reduced-motion for animations
- ✅ Support light/dark mode if enabled

---

## Sanity Integration

### 1. Create Sanity Client

**File: `apps/david-law/src/lib/sanity.ts`**

```typescript
import { createClient } from 'sanity';
import groq from 'groq';

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn: false, // Disable CDN for fresh data
});

// ===== QUERIES =====

export const getServices = groq`
  *[_type == "service"] | order(_createdAt desc)
`;

export const getServiceBySlug = groq`
  *[_type == "service" && slug.current == $slug][0]
`;

export const getTeamMembers = groq`
  *[_type == "teamMember"] | order(order asc)
`;

export const getSiteConfig = groq`
  *[_type == "siteConfig"][0]
`;

export const getTestimonials = groq`
  *[_type == "testimonial"] | order(_createdAt desc)
`;

export const getFaqs = groq`
  *[_type == "faq"] | order(order asc)
`;

// ===== FETCHERS =====

export async function fetchServices() {
  return client.fetch(getServices);
}

export async function fetchServiceBySlug(slug: string) {
  return client.fetch(getServiceBySlug, { slug });
}

export async function fetchTeamMembers() {
  return client.fetch(getTeamMembers);
}

export async function fetchSiteConfig() {
  return client.fetch(getSiteConfig);
}

export async function fetchTestimonials() {
  return client.fetch(getTestimonials);
}

export async function fetchFaqs() {
  return client.fetch(getFaqs);
}
```

### 2. Environment Variables

**File: `.env.local`**

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=xxxx
NEXT_PUBLIC_SANITY_DATASET=david-law
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=sk_...xxx  # Read-only token

# For forms
RESEND_API_KEY=re_...xxx
LEAD_EMAIL_TO=info@davidlaw.com

# For tracking
NEXT_PUBLIC_SITE_URL=https://david-law.com
NEXT_PUBLIC_GA_ID=G-xxxxx
```

### 3. Use in Pages/Components

```typescript
// apps/david-law/src/app/(site)/services/page.tsx

import { fetchServices, fetchSiteConfig } from '@/lib/sanity';
import { ServicesGrid } from '@/components/services-grid';

export default async function ServicesPage() {
  const [services, config] = await Promise.all([
    fetchServices(),
    fetchSiteConfig(),
  ]);

  return (
    <main>
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-12">Our Services</h1>
          <ServicesGrid services={services} />
        </div>
      </section>
    </main>
  );
}
```

---

## Schema.org Markup

### 1. Create Schema Builders

**File: `apps/david-law/src/lib/schema-builders.ts`**

```typescript
// Build LocalBusiness schema
export function buildLocalBusinessSchema(config: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: config.title,
    description: config.description,
    url: process.env.NEXT_PUBLIC_SITE_URL,
    telephone: config.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.address?.street || '',
      addressLocality: config.address?.city || '',
      addressRegion: config.address?.state || '',
      postalCode: config.address?.zip || '',
      addressCountry: 'US',
    },
    image: config.logo?.url || '',
    sameAs: [
      config.socialMedia?.facebook || '',
      config.socialMedia?.linkedin || '',
    ].filter(Boolean),
  };
}

// Build LegalService schema
export function buildLegalServiceSchema(service: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: service.title,
    description: service.description,
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/services/${service.slug?.current}`,
    image: service.image?.url || '',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'New York, NY',
    },
  };
}

// Build Person schema (for team members)
export function buildPersonSchema(member: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: member.name,
    jobTitle: member.title,
    description: member.bio,
    image: member.image?.url || '',
    email: member.email || '',
    url: process.env.NEXT_PUBLIC_SITE_URL,
  };
}

// Build FAQPage schema
export function buildFaqSchema(faqs: any[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// Build Article schema (for blog posts)
export function buildArticleSchema(article: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    image: article.image?.url || '',
    datePublished: article._createdAt,
    dateModified: article._updatedAt,
    author: {
      '@type': 'Person',
      name: article.author?.name || 'Admin',
    },
    articleBody: article.body || '',
  };
}
```

### 2. Inject into HTML Head

**File: `apps/david-law/src/app/(site)/layout.tsx`**

```typescript
import { fetchSiteConfig } from '@/lib/sanity';
import { buildLocalBusinessSchema } from '@/lib/schema-builders';

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = await fetchSiteConfig();
  const schema = buildLocalBusinessSchema(config);

  return (
    <html lang="en">
      <head>
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />

        {/* Meta tags */}
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{config.title}</title>
        <meta name="description" content={config.description} />
        <meta property="og:title" content={config.title} />
        <meta property="og:description" content={config.description} />
        <meta property="og:image" content={config.logo?.url} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={process.env.NEXT_PUBLIC_SITE_URL} />

        {/* Favicon */}
        <link rel="icon" href="/brand/favicon.ico" />

        {/* Font preload */}
        <link
          rel="preload"
          href="/fonts/system.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <Navbar config={config} />
        {children}
        <Footer config={config} />
      </body>
    </html>
  );
}
```

### 3. Validate Schema.org

**Before deploying, validate:**

1. Run locally:
   ```bash
   pnpm validate:schema
   ```

2. Or use online validator:
   - https://validator.schema.org/
   - https://search.google.com/test/rich-results

---

## Pages & Routes

### Route Structure

**Create these pages matching Figma:**

#### Homepage

**File: `apps/david-law/src/app/(site)/page.tsx`**

```typescript
import { Hero } from '@/components/hero';
import { ServicesGrid } from '@/components/services-grid';
import { TestimonialSection } from '@/components/testimonials';
import { CtaSection } from '@/components/cta-section';
import { fetchServices, fetchSiteConfig, fetchTestimonials } from '@/lib/sanity';

export default async function HomePage() {
  const [services, config, testimonials] = await Promise.all([
    fetchServices(),
    fetchSiteConfig(),
    fetchTestimonials(),
  ]);

  return (
    <main>
      <Hero
        title={config.title}
        subtitle={config.description}
        backgroundImage={config.heroImage?.url}
        ctaText="Get Started"
        ctaUrl="/contact"
      />
      
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12">Our Services</h2>
          <ServicesGrid services={services.slice(0, 3)} />
        </div>
      </section>

      {testimonials.length > 0 && (
        <TestimonialSection testimonials={testimonials} />
      )}

      <CtaSection />
    </main>
  );
}
```

#### Services Listing

**File: `apps/david-law/src/app/(site)/services/page.tsx`**

```typescript
import { fetchServices, fetchSiteConfig } from '@/lib/sanity';
import { ServicesGrid } from '@/components/services-grid';

export default async function ServicesPage() {
  const [services, config] = await Promise.all([
    fetchServices(),
    fetchSiteConfig(),
  ]);

  return (
    <main>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Services</h1>
          <p className="text-lg text-gray-600 mb-12">
            We offer comprehensive legal services for individuals and businesses.
          </p>
          <ServicesGrid services={services} />
        </div>
      </section>
    </main>
  );
}
```

#### Service Detail

**File: `apps/david-law/src/app/(site)/services/[slug]/page.tsx`**

```typescript
import { fetchServices, fetchServiceBySlug } from '@/lib/sanity';
import { buildLegalServiceSchema } from '@/lib/schema-builders';
import Image from 'next/image';

export async function generateStaticParams() {
  const services = await fetchServices();
  return services.map((service: any) => ({
    slug: service.slug?.current,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = await fetchServiceBySlug(params.slug);
  const schema = buildLegalServiceSchema(service);

  if (!service) {
    return <div>Service not found</div>;
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
          <p className="text-lg text-gray-600 mb-8">{service.description}</p>

          {service.image && (
            <Image
              src={service.image.url}
              alt={service.title}
              width={800}
              height={400}
              className="rounded-lg mb-8"
            />
          )}

          <div className="prose prose-lg max-w-none">
            {service.longDescription}
          </div>
        </div>
      </section>
    </main>
  );
}
```

#### Team Page

**File: `apps/david-law/src/app/(site)/team/page.tsx`**

```typescript
import { fetchTeamMembers } from '@/lib/sanity';
import { buildPersonSchema } from '@/lib/schema-builders';
import Image from 'next/image';

export default async function TeamPage() {
  const team = await fetchTeamMembers();

  return (
    <main>
      {/* Inject Person schemas */}
      {team.map((member: any) => (
        <script
          key={member._id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildPersonSchema(member)),
          }}
        />
      ))}

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-12">Our Team</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member: any) => (
              <div key={member._id} className="rounded-lg shadow-md overflow-hidden">
                {member.image && (
                  <Image
                    src={member.image.url}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-primary-600 font-medium">{member.title}</p>
                  <p className="text-gray-600 text-sm mt-2">{member.bio}</p>
                  {member.email && (
                    <a href={`mailto:${member.email}`} className="text-primary-600 hover:underline mt-4 inline-block">
                      {member.email}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
```

#### Contact Page

**File: `apps/david-law/src/app/(site)/contact/page.tsx`**

```typescript
import { ContactForm } from '@/components/contact-form';
import { fetchSiteConfig } from '@/lib/sanity';

export default async function ContactPage() {
  const config = await fetchSiteConfig();

  return (
    <main>
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 mb-12">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Contact info cards */}
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-2">Email</h3>
              <a href={`mailto:${config.email}`} className="text-primary-600">
                {config.email}
              </a>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-2">Phone</h3>
              <a href={`tel:${config.phone}`} className="text-primary-600">
                {config.phone}
              </a>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-2">Address</h3>
              <p className="text-gray-600">{config.address}</p>
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm recipientEmail={config.email} />
        </div>
      </section>
    </main>
  );
}
```

---

## Validation Checklist

### Before Committing Code

#### 1. Build & Run Locally

```bash
cd apps/david-law
pnpm install
pnpm dev
# Visit http://localhost:3000
```

#### 2. Visual Validation

- [ ] Homepage renders correctly
- [ ] All services page displays grid
- [ ] Service detail pages work (click on service)
- [ ] Team page shows members with photos
- [ ] Contact form visible and clickable
- [ ] Footer appears on all pages
- [ ] Navigation bar works (desktop + mobile)
- [ ] Mobile menu opens/closes (if applicable)
- [ ] All images load (no broken images)
- [ ] Colors match Figma design

#### 3. Functionality Validation

- [ ] Links work (navigation, CTAs, footer links)
- [ ] Contact form submits (no errors in console)
- [ ] All routes accessible (hit each page URL)
- [ ] 404 page appears for non-existent routes
- [ ] No console errors or warnings

#### 4. Performance Validation

```bash
pnpm build
# Check build size
```

- [ ] Build completes without errors
- [ ] No warnings in build output
- [ ] Bundle size reasonable (<500KB)

#### 5. Lighthouse Audit

```bash
pnpm dlx lighthouse http://localhost:3000 --view
```

**Target scores (all ≥95):**
- [ ] Performance: ≥95
- [ ] Accessibility: ≥95
- [ ] Best Practices: ≥95
- [ ] SEO: ≥95

#### 6. Accessibility Audit

```bash
pnpm dlx axe-core http://localhost:3000
```

- [ ] No critical violations
- [ ] No serious violations
- [ ] Color contrast: ≥4.5:1 for text
- [ ] All buttons/forms keyboard accessible (Tab key)
- [ ] All images have alt text
- [ ] Links have descriptive text (not "click here")

#### 7. Schema.org Validation

**Run validator locally:**

```typescript
// scripts/validate-schema.ts
import { buildLegalServiceSchema } from '@/lib/schema-builders';
import { validateLegalService } from '@foundency/validators';

const schema = buildLegalServiceSchema(mockService);
const result = validateLegalService(schema);
console.log(result); // { valid: true } or { valid: false, errors: [...] }
```

**Or use online:**
- [ ] Go to https://validator.schema.org/
- [ ] Copy page source HTML (right-click → View Page Source)
- [ ] Paste into validator
- [ ] Verify: No errors, all required fields present

#### 8. RTL Testing (if applicable)

```typescript
// In browser console:
document.documentElement.dir = 'rtl';
document.documentElement.lang = 'he';
```

- [ ] Layout flips correctly
- [ ] Text aligns to right
- [ ] Padding/margins on correct side
- [ ] Images still visible
- [ ] Forms work in RTL

#### 9. Mobile Responsiveness

**Test at breakpoints:**
- [ ] 375px (mobile)
- [ ] 768px (tablet)
- [ ] 1024px (desktop)
- [ ] 1440px (large desktop)

**Check:**
- [ ] Text readable (no overflow)
- [ ] Buttons/forms easy to click
- [ ] Images scale appropriately
- [ ] Navigation works on mobile
- [ ] No horizontal scroll

#### 10. SEO Validation

- [ ] Meta description present
- [ ] Open Graph tags present
- [ ] Sitemap.xml exists and valid
- [ ] Robots.txt present
- [ ] Canonical URLs correct
- [ ] Mobile-friendly (responsive design)
- [ ] Fast page load (<3 seconds)

#### 11. Code Quality

```bash
pnpm lint
pnpm typecheck
```

- [ ] No ESLint errors
- [ ] No TypeScript errors
- [ ] No console.log() in production code
- [ ] No commented-out code
- [ ] Components exported correctly

#### 12. Git & Version Control

```bash
git add .
git commit -m "feat: add david-law site"
git push origin main
```

- [ ] All files tracked in Git
- [ ] No node_modules/ in repo
- [ ] No .env.local committed
- [ ] Clear commit message

#### 13. Deployment Ready

- [ ] `.env.example` created (with placeholder values)
- [ ] Vercel configuration ready (vercel.json or package.json scripts)
- [ ] All environment variables documented
- [ ] Build command works: `pnpm build`
- [ ] Start command works: `pnpm start`

### Final Checklist (Sign-off)

```typescript
// ✅ ALL CHECKS PASSED?

// Then you're ready to:
// 1. Push to GitHub main branch
// 2. GitHub Actions runs CI/CD (lint, build, schema validation)
// 3. If all pass → Vercel auto-deploys
// 4. Site live! 🚀
```

---

## Example Build

### Step-by-Step Example: Building David Law Site

#### Step 1: You Provide

**Input files:**

```
figma-design.pdf                    ← 10 screenshots of homepage, services, team, contact
content.json                        ← All text, images, services, team info
```

#### Step 2: Claude Reads CLAUDE.md

Claude reads this file and understands:
- Create structure in `apps/david-law/`
- Build components from Figma
- Connect to Sanity
- Generate schema.org markup
- Run validation

#### Step 3: Claude Builds

Claude generates:

```
apps/david-law/
├── src/app/(site)/page.tsx         ← Homepage
├── src/app/(site)/services/page.tsx ← Services list
├── src/app/(site)/services/[slug]/page.tsx ← Service detail
├── src/app/(site)/team/page.tsx    ← Team page
├── src/app/(site)/contact/page.tsx ← Contact page
├── src/components/hero.tsx
├── src/components/services-grid.tsx
├── src/components/team-carousel.tsx
├── src/components/contact-form.tsx
├── src/components/footer.tsx
├── src/components/navbar.tsx
├── src/lib/sanity.ts
├── src/lib/schema-builders.ts
├── src/app/(site)/layout.tsx       ← Includes schema.org
├── next.config.ts
├── tailwind.config.ts
├── package.json
├── .env.local
└── vercel.json
```

#### Step 4: Output Ready

All files ready to:

```bash
# Push to GitHub
git push origin main

# CI/CD runs (GitHub Actions validates)
# If pass → Vercel auto-deploys
# Site live! 🚀
```

---

## Troubleshooting

### Common Issues & Solutions

#### Issue: Sanity data not loading

**Symptoms:** Pages show "undefined" instead of content

**Solutions:**
1. Verify `.env.local` has correct values
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxx  # Check if empty
   NEXT_PUBLIC_SANITY_DATASET=david-law  # Check spelling
   ```

2. Check Sanity API token is valid
   ```bash
   curl -H "Authorization: Bearer $SANITY_API_TOKEN" \
     "https://api.sanity.io/v1/data/query/xxxx?query=*[_type==%22service%22]"
   ```

3. Verify dataset exists in Sanity
   ```bash
   sanity dataset list
   ```

#### Issue: Images not showing

**Symptoms:** Broken image icons instead of photos

**Solutions:**
1. Check image URLs in content file
   ```json
   {
     "service": {
       "image": {
         "url": "https://cdn.sanity.io/images/..."  ← Must be full URL
       }
     }
   }
   ```

2. Add Sanity CDN to Next.js config
   ```typescript
   // next.config.ts
   module.exports = {
     images: {
       remotePatterns: [
         { protocol: 'https', hostname: 'cdn.sanity.io' },
       ],
     },
   };
   ```

3. Use Next.js Image component (not `<img>`)
   ```typescript
   import Image from 'next/image';
   <Image src={url} alt={title} width={800} height={600} />
   ```

#### Issue: Lighthouse score low

**Symptoms:** Lighthouse shows <90 on performance or accessibility

**Solutions:**

**Performance issues:**
- Use Next.js Image optimization
- Add `priority` to above-the-fold images
- Enable compression in build
- Check bundle size: `pnpm build`

**Accessibility issues:**
- Ensure 4.5:1 color contrast
- Add alt text to all images
- Ensure keyboard navigation works
- Run axe DevTools browser extension

**SEO issues:**
- Verify meta tags in layout.tsx
- Check schema.org with validator
- Ensure robots.txt allows crawling
- Test with Google's Rich Results tester

#### Issue: Build fails

**Symptoms:** `pnpm build` shows errors

**Solutions:**

1. **TypeScript errors:**
   ```bash
   pnpm typecheck
   # Fix type mismatches in src/
   ```

2. **Eslint errors:**
   ```bash
   pnpm lint
   # Fix lint violations
   ```

3. **Sanity queries failing:**
   - Verify GROQ query syntax
   - Test in Sanity Vision tool
   - Check _type names match schema

#### Issue: Schema.org validation fails

**Symptoms:** validator.schema.org shows errors

**Solutions:**
1. Check required fields present
   ```typescript
   // REQUIRED fields for LocalBusiness:
   - name ✅
   - description ✅
   - url ✅
   - address ✅
   ```

2. Verify data types correct
   ```json
   // WRONG: string instead of object
   "address": "123 Main St"
   
   // RIGHT: proper object
   "address": {
     "@type": "PostalAddress",
     "streetAddress": "123 Main St"
   }
   ```

3. Check date formats (ISO 8601)
   ```json
   // WRONG: "Jan 15, 2024"
   // RIGHT: "2024-01-15"
   ```

---

## Quick Reference

### Commands

```bash
# Local development
pnpm dev
# Visit http://localhost:3000

# Quality checks
pnpm lint          # ESLint
pnpm typecheck     # TypeScript
pnpm build         # Build for production
pnpm validate:schema  # Schema.org validation

# Testing
pnpm test          # Jest tests
pnpm test:a11y     # Accessibility tests

# Deployment
git push origin main
# GitHub Actions → Vercel auto-deploys
```

### Environment Variables

```env
# Required
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
NEXT_PUBLIC_SITE_URL=

# Optional
SANITY_API_TOKEN=
RESEND_API_KEY=
LEAD_EMAIL_TO=
NEXT_PUBLIC_GA_ID=
```

### Key Files

- `src/app/(site)/layout.tsx` - Root layout (includes schema.org)
- `src/app/(site)/page.tsx` - Homepage
- `src/lib/sanity.ts` - Sanity client & queries
- `src/lib/schema-builders.ts` - JSON-LD builders
- `next.config.ts` - Next.js configuration
- `tailwind.config.ts` - Tailwind configuration
- `.env.local` - Environment variables

---

## Final Checklist (For Human Running Build)

- [ ] Have Figma PDF ready
- [ ] Have content JSON ready
- [ ] Sent this CLAUDE.md to Claude Code
- [ ] Claude has built the site
- [ ] You've run the validation checklist
- [ ] All checks passed ✅
- [ ] Ready to push to GitHub
- [ ] Ready for Vercel deployment
- [ ] Site goes live! 🚀

---

**Document Version:** 1.0  
**Last Updated:** May 2026  
**Next Review:** When adding new component types or changing tech stack

Questions? Check the Troubleshooting section or refer to inline examples.
