# INDRADHONU ART ACADEMY - FRONTEND ARCHITECTURE & AI CONTEXT

> **For the AI:** This outlines the frontend architecture for "Indradhonu Art Academy", a hybrid website functioning as both an informative portal for an art school and a B2C e-commerce gallery selling crafts and designs created by its students.

## Business Context & Contact Information
- **Entity Name:** Indradhonu Art Academy
- **Owner/Principal:** Sudeshna Chakraborty
- **Contact Number:** +91 9674195051
- **Business Address:** 8, South Purbachal Road, near Ramlal Bazar, Amra sabai club, Haltu, Kolkata -700078
- **Social Media:** [Facebook Page](https://www.facebook.com/share/1JVppRjrAr/)
- **Dual Purpose:** 
  1. **The Institute:** Showcase academy courses, faculty, student life, drawing classes, and enrollment details.
  2. **The Store:** Operate a digital storefront ("Student Gallery") selling physical crafts, paintings, and designs created by the students.

## Asset & Image Instructions (CRITICAL)
- **The Banners:** The user will upload promotional banners to the chat prompt. **Read these banners carefully to understand the business** (e.g., the types of art, drawing classes, and courses offered). However, **DO NOT use these banners in the actual website UI.** They are for your context only. For the website design, you must generate premium, high-quality placeholder images that fit a modern art gallery aesthetic.
- **The Logo:** Use the provided `logo.png` file for the website's main header and footer branding.

## Design System Rules
- **Theme Vibe:** "Modern Gallery". Use warm canvas whites (`bg-background`) and elegant charcoal text. The design must be clean, premium, and spacious so the colorful student artwork naturally draws the eye. 
- **Typography:** Major headings should use a sophisticated serif font to evoke tradition and artistry, while body text remains clean sans-serif.
- **UI Elements:** Use delicate borders, subtle hover lifts (`hover:-translate-y-1`), and expressive Indigo (`bg-primary`) or Terracotta (`bg-secondary`) for main calls to action (Enroll / Add to Cart).
- **Footer Branding:** Must include the address, phone number, standard payment integrations, and a 'Designed & Developed by SJ Digital Studio' credit.

## Key Architecture Requirements
1. **Hybrid Navigation:** The header must cleanly divide the user's intent. Links for 'Courses' and 'Admissions' alongside 'Student Shop' and a Cart icon.
2. **Dynamic Hero:** A split-intent hero section welcoming users to the academy while highlighting a "Featured Student Masterpiece" available for purchase.
3. **Product Display (E-commerce):** Product cards in the shop section must resemble framed art or gallery pedestals—minimalist cards focusing entirely on the craft's image, title, student artist name, and price.