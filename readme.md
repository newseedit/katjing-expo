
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
assets/				 # Support files for deployment (like icons etc)
src/                 # Main source code
src/assets/          # Support files like images, fonts, sounds
src/components/		 # Reusable components
src/context/		 # Context definitions
src/layout/			 # Screen folders with layouts
src/services/		 # Service functions and handlers
src/services/lang/	 # Language files (generated)
```
## Coding style
- Use 4 space indent (preferably using tab)
- Divide large imports or definitions into multiple lines (to avoid conflicts when edited)
- Use descriptive variable names, preferably include view name or similar
- Avoid new packages as much as possible
- Prefer React, React Native and Expo packages if available
- If needed write comments WHY the code is written, not what it does
- Delete unused code! If you really want to keep it place a comment of WHY it is kept.
- Generally functions contain verbs and classes do not contain verbs.
- Generally file names should match the class names they contain.
- Components with only one attribute can be single line. Components with multiple attributes should be multiline.

When writing this there are many deviations. The ambition is to remove them during continued development.

## Nomenclature
Here is a list of commonly used words for different purposes in the app. When selecting variable names always try and use the correct word from this list.
|Word|Description  |
|--|--|
| cart | A list of items but also includes amount. Can also include "one time" items. |
| context | Only use the word "context" for applied ThemeSettings in stylesheet data. |
| item | Item that is part of the sales list. |
| payment | A cart can be registered as bought and then a payment has occured. |
| settings | Usually referes to the SettingsContext object with all the settings for the app. |

|Suffix|Description  |
|--|--|
| _State | A variable with the suffix state is often used for a local state bound copy of for example a context variable. |
| _List | Avoid plural variables since they can decieve, for example item and items a too similar. Use item and itemList. |

Constants are in UPPER CASE.
Variables and functions are in camelCase widh leading lower case.
Class names are in CamelCase with leading upper case.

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

## Translation
All translations are written in the `translation.csv` file. To add a new translation to the app do the following steps:

 1. Write a new line in translation.csv containing the key and translations of the new text.
 2. Run `npm run translate` in the command line
 3. The files in src/services/lang/ are now updated with the latest language files however it is generally not detected by the auto reload.
 4. Caveat: Manually reload the app in the simulator/development environment.

The translation will ignore any keys that are not present in the `src`-folder. This is to avoid having unused translations included in the app.

Regarding the need to reload the app: This is due to performance issues with loading the i18n library multiple times. Since it is pretty rare to add translations it's a small caveat.

TODO: The reload of the app could possibly be triggered by either the run translate command or by detecting the change in the lang-folder but is as of writing not a priority.

## Version numbers

We use a tree part version number for this project, for example 1.7.22. Both major and minor version number increases
should be planned and set up as milestones in the project. Do not increase these values without such a milestone set.
For smaller releases (minor features or bugfixes) only increase the build version number.

| Type | Description  | Example |
|--|--|--|
| Major version number | A big release number with major new features. | 1 |
| Minor version number | A milestone release that we collect new features into. | 7 |
| Build version number | A build number that steadily increase for each deployment. | 22 |

*** Major version number ***
The major version number is only increased if major changes are done in the project. Such major changes
could be redesign, refactor or a significant new feature (or multiple or combination of these).

*** Minor version number ***
Between major versions there are minor versions deployed. These contain new features and updates. The minor
version number is reset to zero when a new major version is released.

*** Build version number ***
Each time a new build is made and deployed the build number must be increased. This number therefore steadily
increase over time during the same major/minor version. The build version number is set to zero when a
new major or minor version is released.

*** Settings version number (internal) ***
In addition to the version number for the project there is an internal version number for the settings data.
This version number should only be changed if the stored settings structure change and an update is needed
in order to make older versions compatible with newer versions.

## Git Branches
```
main				# main branch with stable released version
main-ios			# main branch for ios builds
main-android		# main branch for android builds
release				# a branch currently being tested before release
develop				# current stable development
feature/*			# one branch for each development issue
hotfix/*			# used if ever a hotfix is required
```
The setup is loosely based on [https://nvie.com/posts/a-successful-git-branching-model/.](https://nvie.com/posts/a-successful-git-branching-model/)

The master branch should always contain the latest stable published version of the app. Since there might be a difference between releases on iOS and Android we have a special case with two additional master branches.

The branches master-ios and master-android SHOULD always reflect the latest built and deployed version of the app for the platforms.

***Branch flow:***
 1. Create a new branch to work in `feature/123_issue_github`, always branch out from `develop`.
 2. When ready merge `feature`-branch back into `develop`.
 3. When ready for `release`, merge develop into `release`. The release branch should now update version numbers wherever needed.
 4. When `release` is done being tested and it builds it should be merge to `main-ios` and/or `main-android`.
 5. When either of the platform branches got released merge that branch into `main`.
 6. After release merge `main` into `develop`.

 To create a hotfix do the same flow as above only branch out from `main` instead. Also a hotfix can go straight to `release` without passing through `develop`.

***Caveat:***
 - if the build for some reason fails in `main-ios` or `main-android` you should either not push the change to the repository and do a local reset on the branch or if that is too late do a revert. These branches MUST reflect what the current latest version is.
 - main can get merge conflicts from ios/android but try and keep conflicting settings separate to avoid repeated conflicts due to this.

## Testing

This app is used as a method of payment for our users.

EACH RELEASE MUST BE THOROUGHLY TESTED!

 1. Test locally and click through all functions in the app.
 2. Build and deploy to beta-testing through for example Test Flight.
 3. Download and install the app through Test Flight - preferably both using a clean device and a device with a previous installtion.
 4. Get end users to test the new version through Test Flight.
 5. If all tests are accepted then proceed to deploy to live.

Things to test in the app:

 1. Clean start - setup from clean device.
 2. Add at least three items with values.
 3. Re-arrange the items in the list.
 4. Add a new item to the list.
 5. Set payment method
 6. Set recipient number
 7. Set recipient name
 8. Set recipient message
 9. Go to cash view
 10. Place at least three orders. Also do reset on some.
 11. Scan the QR code and verify that it works.
 12. Add a "one time" item.
 13. Go to settings.
 14. Check round up function.
 15. Remove one item from the list.
 16. Click to activate child lock.
 16. Set the code 111111.
 17. You are transported to the cash view.
 18. Buy an item with an odd amount (not dividable by 10)
 19. Click to show payment.
 20. Click add tip.
 21. Register the payment.
 22. Go to report view.
 23. Verify that the contents of the view is correct.
 24. Go to settings view.
 25. Give the wrong code for child lock. Get an error messge.
 26. Give the right code for the child lock.
 27. Disable the child lock.
 28. Click the button to log into Google.
 29. Upload a spreadsheet.
 30. Click open spreadsheet.
 31. Verify that the content of the spreadsheet matches the report.
 32. Upload another spreadsheet.
 33. Verify that it was uploaded as a new file to Google Drive.
 34. Click to log out from Google.
 35. Switch language. Once for each language.
 36. Click to activate danger zone in settings.
 37. Click to reset payment data.
 38. Verify that report view is empty.
 39. Click to reset all settings.
 40. Verify that all settings were removed.

 This should activate most of the functions in the app.
