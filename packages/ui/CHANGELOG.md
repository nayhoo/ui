# @nayhoo/ui

## 0.35.0

### Minor Changes

- 6e38ac3: Added styles for linkable Card elements

## 0.34.1

### Patch Changes

- cd419ee: Removed visited colour style on links

## 0.34.0

### Minor Changes

- 7cbf15b: Added left and right slots to the TextField component

## 0.33.0

### Minor Changes

- 23ddee8: Added underline to links always

## 0.32.1

### Patch Changes

- 3b89ec5: Fixed skeleton wrapping
- f9d3890: better toast style and animation; toast title is now optional instead of description; added more flexibility with ToastAction

## 0.32.0

### Minor Changes

- 557b3b3: Added RadioGroup component

### Patch Changes

- 7174ae5: updated brand colour to brown :)
- 7ef6ea0: removed error variant on TextField for data-invalid. added data-invalid to checkbox

## 0.31.0

### Minor Changes

- 88bdcf5: Added size "3" for NavigationMenu; updated vertical NavigationMenu to span container

## 0.30.1

### Patch Changes

- 3db8b54: Pin to text default color for `NavigationMenu.Link`

## 0.30.0

### Minor Changes

- b1d9324: Added `NavigationMenu` component
- 1493152: Added `fullWidth` prop to `TextField`

### Patch Changes

- b873409: removed 'default' cursor variant from textfield; removed hover and active styles from textfield
- 4febe1d: removed hover styles from checkbox
- 08f9fdc: Better styles for button triggers; removed `inactive` and `interaction` props from `Avatar` in favour of using buttons as triggers
- ffe1bce: Prevented accordion chervon shrinking; updated accordion transition speeds
- 0c35cfb: Updated accordion width to fill
- 1c2e8ab: Removed `width: 100%` from `TextField`
- 2636360: Updated DialogContent default width to 100% and default size variant; removed cursor pointer from accordion
- 8077875: added aria label to `Dialog` close; added `Dialog` blur overlay
- 3d9bb2a: Removed `nav` from base components
- 3d9bb2a: Updated to dot notation for components with sub components (e.g. Dialog, Select)

## 0.29.0

### Minor Changes

- ab74069: Added `inverse` background and text color tokens; Improved dark mode for tooltips

### Patch Changes

- 0777926: Removed brand colour from menu items
- 6e2c28f: Removed cursor pointer on buttons
- 1a6a9cc: Updated `Card` padding
- 593e258: Added more padding to popover content

## 0.28.0

### Minor Changes

- d7a5456: Exported NavProps; Added default grid style to forms
- 689302d: Added onOverlay prop for tooltips
- ace13b4: exported Accordion, AspectRatio props; deprecated Badge label for children; fixed TextField size prop; Image loading prop is overrideable (defaulted to lazy); default width is set to 100% for Container
- a2c3d58: added onOverlay prop to DropdownMenu, Popover and Select; added size to dropdown menu and select, and variant to select trigger

## 0.27.1

### Patch Changes

- 7f51f2d: fixed dark mode toasts and is now more aligned with the themes

## 0.27.0

### Minor Changes

- fcadee1: added `styleAs` prop to links for button and icon button variants

### Patch Changes

- ca56d4f: updated card and dialog spacing

## 0.26.0

### Minor Changes

- d3ea91e: added background color tokens. updated color palette
- 1453891: added border tokens
- d11dd88: added text color tokens

### Patch Changes

- d4923ee: updated button colors and re-added round prop
- d602e18: added color tokens; revamped color usage
- 7f8e9b9: Removed `sizes` tokens in place of `space` tokens. Updated button sizes and loading states
- 4b8d3b7: Added letter spacing and line heights to `Text` and `Heading`
- 66901a0: Updated theme token naming

## 0.25.4

### Patch Changes

- 6c33506: Updated providers and theme .css export path
- ca8b913: updated import paths. fixed Link font issues

## 0.25.3

### Patch Changes

- 3e9552a: css build output has been cut down to what's important. using vanilla extract global themes with [data-theme] attribute

## 0.25.2

### Patch Changes

- 505fcad: Removed transparent nav background

## 0.25.1

### Patch Changes

- 849dce5: Added missing box.css.ts export

## 0.25.0

### Minor Changes

- 462805f: Added wrap variant to `Box`

## 0.24.0

### Minor Changes

- 7d80fb7: added flex and grid responsive variants to `Box`; deprecated `Flex` and `Grid`
- 4b902b3: Added display responsive variant to `Box`

## 0.23.0

### Minor Changes

- 2dc6000: Removed sprinkles in favour of homemade-recipes; Updated Nav `variant` prop to `fixed`
- e9e86fd: Removed `Paragraph` for `Text`. Added new recipe for `Heading`
- 32f5f76: Removed `Label` in favour of the radix form label

### Patch Changes

- 17eb0ee: Updated tooltip component z-indexing
- 0de6323: Added `link` role attribute to `Link`
- d976cfe: Removed `sm` responsive variant for `Button`
- 96fdf92: Made alt and src required for `Image`. Lazy loading images

## 0.22.0

### Minor Changes

- 2429b42: revamped `zIndices` theme options and updated usage
- 2429b42: removed the dialog overlay blur effect

## 0.21.0

### Minor Changes

- 7b4feee: added `leftIcon` and `rightIcon` props to the `Button` component
