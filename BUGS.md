# Bug and verification notes

## Changes in this update
- Removed accidental Markdown code-fence text from the CSS file, which would prevent the browser from parsing the stylesheet correctly.
- Added a cart section to the page so cart contents can be viewed.
- Added quantity increase/decrease and remove controls.
- Updated cart count, item subtotal and overall subtotal together.
- Added defensive handling for invalid/corrupt localStorage data.
- Added working product search and category filtering for the product cards present in the HTML.
- Improved accessible labels for cart controls and the cart summary link.

## Manual checks to perform in the browser
1. Add the sample product; count should become 1 and subtotal ₹120.00.
2. Add it again; quantity should become 2 and subtotal ₹240.00.
3. Decrease quantity; it should return to 1 and ₹120.00.
4. Decrease from 1; the item should be removed and the cart empty message shown.
5. Add again, then use Remove; cart should become empty.
6. Refresh the page; cart contents should persist.
7. Search for `millet`; product should remain visible. Search for a non-matching term; no products message should appear.
8. Select Oils, Spices or Snacks; with the current one-product sample catalogue, zero products should be shown.
9. Test at 360px width and verify no horizontal scrolling.

Do not report these manual checks as passed until you have performed them in your browser.
