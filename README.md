<img
  align="left"
  height="130"
  width="130"
  src="images/logo.gif"
  alt="Color Names Logo"
/>


# SwatchRenamer

[![GitHub stars](https://img.shields.io/github/stars/creold/SwatchRenamer.svg)](https://github.com/creold/SwatchRenamer) [![Telegram](https://img.shields.io/badge/Telegram%20Channel-%40aiscripts-0088CC.svg)](https://t.me/aiscripts) [![Yotube](https://img.shields.io/badge/Youtube-%40SergOsokinArt-FF0000.svg)](https://www.youtube.com/c/SergOsokinArt/videos)

![Cover](images/cover.jpg)

*Instructions in other languages: [Русский](README.ru.md)*


## Description

In Adobe Illustrator, native swatch renaming is limited to one item at a time and requires manual naming. SwatchRenamer streamlines this process by allowing you to easily rename document swatches using an online database containing over 32,000 color names.   

The extension automatically converts selected color data into HEX format and matches them with the most appropriate names from the database.   

In the Color Finder tab, you can search for colors by name, find the closest name match to a picked color, copy values, and add one or more of the found colors to the Swatches panel.

## Key Features

* **Automatic Naming:**  Connects to a public database to suggest the closest matching names for selected colors in the Swatches panel based on their HEX values.
* **Batch Renaming:**  Apply prefixes, suffixes, and auto-numbering, or perform Find & Replace operations on multiple swatches simultaneously.
* **Local Cache:** Supports offline functionality by utilizing a local copy of the database when no internet connection is available.
* **Filtering:** Filter the list via the search field or by using Regular Expressions (Regex).
* **Color Search:** The Color Finder tab lets you search names by partial match or regular expression and finds the closest name match to the color selected in the color picker.
* **Bulk Add Colors:** Lets you select multiple found colors and add them to Swatches as regular, global, or spot colors.
* **Copy Info:** Copies the name, HEX, RGB, and CMYK for one or more colors selected in the search results as a single list.

> [!NOTE]   
> To support offline functionality, a local copy of the name database (`colornames.json`) is stored in the user's Documents folder:   
> **Windows:** `C:\Users\<username>\Documents\SwatchRenamer`   
> **macOS:** `/Users/<username>/Documents/SwatchRenamer`
>
> When you restart Illustrator or click the Reload panel icon at the bottom, the extension checks the online database version. If a new version is available, it is automatically downloaded to this folder.

## System Requirements

* Adobe Illustrator CC 2018 (v22) or later.
* OS: Windows or macOS.
* Internet connection is optional, though an active connection ensures the use of the most up-to-date online database.

## Installation

There are two ways to install this extension:

**1. ZXP File Installation:**

1. Download and install [Anastasiy’s Extension Manager](https://install.anastasiy.com/)
2. Download the latest version of SwatchRenamer from [the Releases section](https://github.com/creold/SwatchRenamer/releases).
2. Locate the `.zxp` file.
3. Double-click the `.zxp` file to launch the installation, or drag and drop it into Anastasiy’s Extension Manager window.
4. Restart Illustrator and go to `Window > Extensions > Swatch Renamer`.

**2. Manual Installation (ZIP):**

1. Download the latest version of SwatchRenamer from [the Releases section](https://github.com/creold/SwatchRenamer/releases).
2. Unzip the `SwatchRenamer_v1.0.0.zip` archive.
3. Copy the extracted folder into the Illustrator extensions directory. The path depends on your operating system:
    * **Windows (x86):** `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions`
    * **Windows (x64):** `C:\Program Files\Common Files\Adobe\CEP\extensions`
    * **Windows (per user):** `C:\Users\<username>\AppData\Roaming\Adobe\CEP\extensions`
    * **macOS:** `/Library/Application Support/Adobe/CEP/extensions`
4. Restart Illustrator and go to `Window > Extensions > Swatch Renamer`.

## Interface Issues (Blank Panel)

If the extension panel appears blank after installation, you may need to enable Debug Mode.

**Windows:**

1. Download `ZXP_PlayerDebugMode_Windows.reg` from the repository.
2. Double-click the file to run it.
3. Confirm the prompt to add the keys to the registry.
4. Restart Illustrator.

**macOS:**

1. Download `ZXP_PlayerDebugMode_macOS` from the repository.
2. Double-click the file to run it.
3. Restart Illustrator.

Or manually

1. Open the Terminal app.
2. Paste the following commands and press Enter. The CEP version depends on the Illustrator version:
```bash
defaults write com.adobe.CSXS.5 PlayerDebugMode 1
defaults write com.adobe.CSXS.6 PlayerDebugMode 1
defaults write com.adobe.CSXS.7 PlayerDebugMode 1
defaults write com.adobe.CSXS.8 PlayerDebugMode 1
defaults write com.adobe.CSXS.9 PlayerDebugMode 1
defaults write com.adobe.CSXS.10 PlayerDebugMode 1
defaults write com.adobe.CSXS.11 PlayerDebugMode 1
defaults write com.adobe.CSXS.12 PlayerDebugMode 1
defaults write com.adobe.CSXS.13 PlayerDebugMode 1
```
3. Restart Illustrator.

## Usage

**Automatic Naming**

1. Select color swatches in the Swatches panel and click Get. If nothing is selected, the full list of the document's swatches will load.
2. Click Suggest to automatically match names from the database, or manually enter your own names.
3. Click Rename to apply the new names to the swatches.

> [!WARNING]   
> Do not deselect swatches in the Swatches panel before clicking Rename. Additionally, if you intend to continue working on the same items, keep them selected even after renaming. The extension always applies names to the currently selected swatches.

![Get-swatches](images/get-suggest.gif)

**Filtering**

If you have selected a large list of colors, finding specific items can be difficult. You can filter the list by their original names. Please note that while Batch Tools operations are applied only to the filtered (visible) items, clicking Rename will process the entire list.

1. Type text into the top field to filter the Current Name list.
2. Check RegEx to enable search using Regular Expressions.

![Filter](images/filter.gif)

**Batch Renaming**

This feature allows you to simultaneously apply prefixes, suffixes, auto-numbering (using the `{n}` placeholder), perform Find & Replace operations, and change text case.

![Affix](images/prefix-suffix.gif)

Tip: You can rename all swatches to a single common name by using the RegEx `.+`.

![Numbers](images/replace-autonumbers.gif)

Batch Tools operations are executed sequentially. You can revert changes using the Undo Last Action button, which stores the last 20 steps. Once you click Rename, the final names are applied to the document, and the action history is cleared.

![Replace](images/find-replace.gif)

**Color Finder**

The Color Finder tab lets you look up colors from the database by name and add them to your document.  

To match a name to your own color, click the color swatch to the left of the search field and pick a color in the picker. The extension will suggest the closest name from the database.

![Find](images/color-finder.gif)

Copy Info copies each color as a separate block with Name / HEX / RGB / CMYK, in list order.

![Info](images/copy-info.gif)

Add to Swatches adds all selected colors using the type set in the toggle: Normal Color, Global, or Spot. If a name is already taken, the extension appends a numeric suffix.

![Swatch](images/add-swatch.gif)

> [!NOTE]   
> A simple click selects a single color. Ctrl/Cmd + click adds or removes a color from the selection, Shift + click selects a range. The counter to the right of RegEx shows the number of selected colors.

## Technologies and Data

* Database [meodai/color-names](https://github.com/meodai/color-names/)
* JavaScript
* ExtendScript
* CEP

## Donate
Many of my Illustrator tools are free to download thanks to the support of users like you. Please consider helping to keep development going by donating any amount via [Buymeacoffee] `USD`, [CloudTips] `RUB`, [ЮMoney] `RUB`, [T-Bank] `RUB`, [Donatty] `RUB`, or [DonatePay] `RUB`. Thank you.   

[Buymeacoffee]: https://www.buymeacoffee.com/aiscripts
[ЮMoney]: https://yoomoney.ru/to/410011149615582
[CloudTips]: https://pay.cloudtips.ru/p/b81d370e
[T-Bank]: https://www.tinkoff.ru/rm/osokin.sergey127/SN67U9405
[Donatty]: https://donatty.com/sergosokin
[DonatePay]: https://new.donatepay.ru/@osokin

<a href="https://www.buymeacoffee.com/aiscripts">
  <img width="111" height="40" src="https://i.ibb.co/0ssTJQ1/bmc-badge.png">
</a>

<a href="https://pay.cloudtips.ru/p/b81d370e">
  <img width="111" height="40" src="https://i.ibb.co/qLznXkNG/cloudtips-badge.png">
</a>

<a href="https://www.tinkoff.ru/rm/osokin.sergey127/SN67U9405">
  <img width="111" height="40" src="https://i.ibb.co/hRsbYnM/tinkoff-badge.png">
</a>

<a href="https://yoomoney.ru/to/410011149615582">
  <img width="111" height="40" src="https://i.ibb.co/wwrYWJ5/yoomoney-badge.png">
</a>

<a href="https://donatty.com/sergosokin">
  <img width="111" height="40" src="https://i.ibb.co/s61FGCn/donatty-badge.png">
</a>

<a href="https://new.donatepay.ru/@osokin">
  <img width="111" height="40" src="https://i.ibb.co/0KJ94ND/donatepay-badge.png">
</a>

## Bug Reports & Feedback

Found a bug? Please [open an issue](https://github.com/creold/SwatchRenamer/issues) on GitHub or send me an email.

## Contact
Email: <hi@sergosokin.ru>  
Telegram: [@sergosokin](https://t.me/sergosokin)

## License

SwatchRenamer is distributed under the [**MIT License**](./LICENSE).   

You are free to use, modify, and distribute this software, including for commercial purposes, provided that the copyright notice and license are preserved.

## Changelog

#### 1.0.0 (2026-12-01)

* Initial release.