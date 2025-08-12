
# Katjing
A React Native app built with Expo, React, and React Native.

## Tech stack
-  **Expo** 53
-  **React** 19
-  **React Native** 0.79

## Requirements

-  **Node.js** ≥ 18 (LTS 20 recommended)
-  **npm** ≥ 9 (ships with Node)
-  **Git**

## Getting started (using Expo Go)

```bash

# 1) Install dependencies
npm  install

# 2) Start the dev server (Expo)
npm  start

# Type "S" to select "Switch to Expo Go" if not set
```

After this you can do one of the following:

 1. Scan the QR-code with an Expo Go app on a device
 2. Start a simulator using "i" for iOS or "a" for Android (requires a local simulator)

## Project structure

```
App.js				 # Entry
AppConstants.js		 # Constants used throughout the app
AppProviders.js		 # Context providers for the app
translations.csv	 # All text and translations for the app
src/                 # Main source code
src/assets/          # Support files like images, fonts, sounds
src/components/		 # Reusable components
src/context/		 # Context definitions
src/layout/			 # Screen folders with layouts
src/services/		 # Service functions and handlers
src/services/lang/	 # Language files (generated)
```
## Nomenclature
Here is a list of commonly used words for different purposes in the app. When selecting variable names always try and use the correct word from this list.
|Word|Description  |
|--|--|
| Item | Item that is part of the sales list. |
| Cart | A list of items but also includes amount. Can also include "one time" items. |

## Theme
The theme is built in multiple steps to allow future modifications and individual theming.

In the future it is designed so that ThemeContext could be updated by the SettingsContext and thereby have individual settings.

Theme hierarchy:
 1. AppConstants.js: THEME_CONSTANTS.
 2. ThemeContext.js: Theme context setup. Defaults to using above constants.
 3. ThemeService.js: Has a default setup of stylesheet data called commonStyles which can be reused by all views. Consumes ThemeContext to apply values to these styles.
 4. Layout page: Includes ThemeContext and ThemeService and uses this to combine all the default data with local modifications.

### What goes where?

 - Colors: Always defined in THEME_CONSTANTS
 - Fonts: Always defined in THEME_CONSTANTS
 - Margin/Padding: Base values defined in THEME_CONSTANTS
 - Layout/Flow: defined in Layout page (local style)

DO: 
- reuse as many of the variables in ThemeContext (inherited from THEME_CONSTANTS) when defining local style.
- use flex layout
- if really needed use multiplication of fontSize or smallPadding for setting local values
- use descriptive variable names, "generic" names are encouraged in AppConstants and ThemeSettings and "local names" in local style (ie: "`fontSize`" is a good name in AppConstants or ThemeSettings but discouraged in local style since it is too generic).
- as often as possible use an attribute of the `context` object in local style.

AVOID: 
- set fixed values for width or height, use flex! 
- set local sizes/padding/margins with hard coded numbers
- avoid generic names in local styles (for example `paymentTextFontSize` would be a better name than `fontSize` in a local style)


Example of loading the theme:
```
# in the imports
import  ThemeService  from  "../../../services/ThemeService";
import { ThemeContext } from  "../../../context/ThemeContext";

...
# in the component
const localStyle = (context) => ({ 
	example{
		flex: 1,
		fontFamily: context.fontFamily
	},
})
const { themeSettings } = useContext(ThemeContext);
const  styles = ThemeService.getStyle(localStyle, themeSettings);
```

## Git Branches
```
master				# main branch with stable released version
master-ios			# main branch for ios builds
master-android		# main branch for android builds
develop				# current stable development
feature/*			# one branch for each development issue
hotfix/*			# used if ever a hotfix is required
```
The setup is loosely based on [https://nvie.com/posts/a-successful-git-branching-model/.](https://nvie.com/posts/a-successful-git-branching-model/)

The master branch should always contain the latest stable published version of the app. Since there might be a difference between releases on iOS and Android we have a special case with two additional master branches.

The branches master-ios and master-android SHOULD always reflect the latest built and deployed version of the app for the platforms.