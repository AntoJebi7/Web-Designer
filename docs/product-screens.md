# Product screens: phone, tablet, computer and website

How to show an app or any software on a website so it looks real, stays readable and never gets cut off. The live example is [every-screen.html](../showcase/effects/every-screen.html): one booking tool that rearranges itself for six screens.

## Pick the screen the customer really uses

| Product | Lead with | Add |
|---|---|---|
| iPhone app | iPhone | Android if both exist |
| Android app | Android | iPhone if both exist |
| App for phone and computer | The one with more daily use | The other, showing the same moment |
| Web app or dashboard | Browser window | Phone version if it exists |
| Windows software, tills, billing, front desk | Windows window | The paper, screen or till it talks to |
| Mac software | Mac window | Windows if both exist |
| Website | Browser window with its real address | Phone version |

Never show a screen the product does not have. No Android version means no Android frame.

## What makes each one right

| Screen | Must have | Common mistake |
|---|---|---|
| iPhone | Island at the top, rounded corners, home bar, back arrow without a shaft | A square old phone with a round button |
| Android | One camera hole, smaller corners, Roboto text, back arrow with a shaft, three-shape share icon | An iPhone keyboard inside an Android phone |
| Tablet | Two columns, an even dark rim | A stretched phone layout |
| Windows | Minimise, maximise and close on the right, small corners | Coloured dots on the left |
| Mac | Three dots on the left, title in the middle | Windows buttons |
| Website | Address bar with the real address, lock, no fake address | A page with no browser around it that looks like an app |

## Build rules

- **The layout follows the frame, not the browser.** Give the screen `container-type: inline-size` and use `@container`. The same markup then becomes the phone, tablet and computer version.
- **Scale the whole device down, never squeeze it.** Set its real size, then `scale` it to the smaller of the free width and height. Nothing inside can overflow.
- **Leave the system bars empty.** Content starts under the status bar and ends above the home bar.
- **Text stays readable.** Under about 11px on the visitor's screen a full window is only a shape. On phones show the phone version first or zoom into the part that matters.
- **Real content.** Made-up names, sensible numbers and one finished action. No empty screens.
- **Use real captures when the product exists.** A drawn screen must match the product and may not show a feature it does not have.

## Safe areas on real phones

The website itself also has to stay clear of the phone's hardware. Rules are in [browsers.md](browsers.md). Test every page:

```bash
node scripts/check-safe-area.mjs http://localhost:3000 / /contact
```

It acts like an iPhone upright, an iPhone turned sideways and an Android phone with content edge to edge. It lists each link, button, field and line of text that would sit under the notch, the camera hole or the home bar.
