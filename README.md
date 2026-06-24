# Pakistan Property Tax Calculator 2026

Static property sale and purchase tax calculator for Pakistan Tax Year 2026.

Developed by Rai Ali.

## What it calculates

- Seller advance tax on sale / transfer of immovable property under section 236C using updated Tax Year 2026 rates
- Buyer advance tax on purchase of immovable property under section 236K using updated Tax Year 2026 rates
- Optional capital gain tax estimate on disposal of immovable property

## Source basis

- ICMA International Tax Rate Card for Tax Year 2025-26
- Finance Act 2025 rates
- Income Tax Ordinance, 2001 references:
  - Section 236C
  - Section 236K
  - Section 37(1A)

## Updated Tax Year 2026 rates used

- 236C sale / transfer for ATL filers: 4.5%, 5%, 5.5%
- 236C sale / transfer for late filers: 7.5%, 8.5%, 9.5%
- 236C sale / transfer for persons not appearing in ATL: 11.5%
- 236K purchase for ATL filers: 1.5%, 2%, 2.5%
- 236K purchase for late filers: 4.5%, 5.5%, 6.5%
- 236K purchase for persons not appearing in ATL: 10.5%, 14.5%, 18.5%

## Files

- `index.html` - page structure
- `styles.css` - visual design
- `script.js` - tax calculation logic

## Publish on GitHub Pages

1. Create a new public GitHub repository, for example `property-tax-calculator-2026`.
2. Upload these files to the repository root.
3. Open repository `Settings`.
4. Go to `Pages`.
5. Under `Build and deployment`, select `Deploy from a branch`.
6. Select branch `main` and folder `/root`.
7. Click `Save`.
8. Your calculator will be available at:
   `https://YOUR-GITHUB-USERNAME.github.io/property-tax-calculator-2026/`

## Disclaimer

This calculator is for quick estimation only. It does not include stamp duty,
CVT, registration fee, provincial levies, society charges, exemptions, or
special case treatments.
