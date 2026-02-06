# Specification

## Summary
**Goal:** Build a responsive marketing website for “Om Steel Fabrication and Facade” that showcases services, provides clear contact details, and includes an owner-managed work photo gallery with secure uploads.

**Planned changes:**
- Create a responsive homepage with the business name, tagline “Since 1985”, and an overview stating specialization in exterior designing and architectural works.
- Add a Services section listing: ACP Cladding, HPL Cladding, Exterior Elevation Designing, Pergola Designing & Fabrication, and Steel & MS fabrication work (Gates, Grills, Railings, Rolling Shutters, Metro Sheets, Fiber Sheds, PVD coating, CNC design, Deco coating).
- Add a Contact section/page with: Shashi Gupta, clickable phone (8810306329), and the provided New Delhi address.
- Implement a public Portfolio/Gallery that loads uploaded photos from the backend, displays them in a responsive grid, supports larger image view, and shows an empty state when no photos exist.
- Implement an admin-only upload interface using Internet Identity; restrict upload/delete to a configurable backend allowlist of principals.
- Add Motoko backend storage for photos with basic metadata (id, contentType, createdAt), plus methods to list and fetch images; enforce a maximum upload size; persist data across canister upgrades.
- Apply a coherent premium theme suitable for steel fabrication/exterior design (not primarily blue/purple) with a distinct hero section and CTA.
- Generate and include required brand assets (logo + hero banner) in frontend assets and reference them in the UI.

**User-visible outcome:** Visitors can view a polished business site with services, contact info, and a portfolio gallery; the owner can sign in with Internet Identity to upload work photos that appear publicly without redeploying.
