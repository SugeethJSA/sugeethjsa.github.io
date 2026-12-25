# Sugeeth Jayaraj S A — Documentation (16 pages)

## HSAG Ingeniousity (`hsag-ingeniousity/index.md`)
*URL: https://sugeeth.dev/docs/hsag-ingeniousity*

> The story and technical overview of HSAG Ingeniousity, the defunct company that created Spring Lock and other iOS shortcuts.

**HSAG Ingeniousity** was one of my earliest ventures — a company built during the COVID-19 lockdown that aimed to create iOS shortcuts, software tools, and digital content. Like most first attempts, it eventually disbanded, but its legacy lives on in projects like [Spring Lock](/docs/spring-lock).

> [!NOTE]
> This page serves as an archival reference. Many of the external links (Craft docs, services) may no longer be active.

---

## What Was HSAG Ingeniousity?

HSAG Ingeniousity was the last company in my series of defunct ventures. It followed the same architecture as **AGNBOC** (my first company) and was run with a small team of around two people. The focus was on:

- **iOS Shortcut Development** — creating utility and security shortcuts for the Apple ecosystem.
- **HSAG Software Services** — a sub-brand offering technical solutions.
- **YouTube Content** — the **Techneeka** YouTube channel.

Its most significant product was **HSAG AppLock**, which later evolved into **Spring Lock** (the current flagship shortcut).

---

## Products & Projects

### Spring Lock (formerly HSAG AppLock)

The flagship product. Originally released under the HSAG brand as **HSAG AppLock**, it was later rebranded to **Spring Lock** in Version 5.2. The shortcut provides app-locking functionality using system automations and CryptoKit-based encryption.

See the [Spring Lock](/docs/spring-lock) documentation for full details.

### HSAG UI

A custom UI framework designed for Apple Shortcuts that prioritises aesthetic consistency. It evolved through several versions:

- **HSAG UI 3** — introduced in Spring Lock v5.0
- **HSAG UI 4** — current iteration, used in Spring Lock v5.3+

### HSAG Ultimate Updater

An in-shortcut update mechanism that replaced the earlier **Swing Updater**. It checks for new versions and applies updates seamlessly. Used by Spring Lock.

---

## The People

- **Sugeeth Jayaraj S.A.** — Founder, developer, and maintainer.
- **1–2 collaborators** — Worked on the company alongside the founder.

> [!IMPORTANT]
> HSAG Ingeniousity is no longer active. All maintenance and development has moved to individual projects under the **Spring Series** umbrella.

---

## External References

- [HSAG Terms of Use and Service](https://www.craft.me/s/WhCjCReHCTSJfQ) *(archival — may not load)*
- [HSAG Privacy Policy](https://www.craft.me/s/UCuglUHhH4pOVW) *(archival — may not load)*

---

## Lessons Learned

HSAG Ingeniousity taught me invaluable lessons about product development, team dynamics, and the realities of running a company. While the company is defunct, the experience directly shaped the quality and design philosophy of the shortcuts I build today.

---

## Quick Start Guide (`quick-start-guide.md`)
*URL: https://sugeeth.dev/docs/quick-start-guide*

> Overview of the documentation hub and how to navigate the guides.

Welcome to the documentation hub. This site contains in-depth guides and API references for the tools and projects I've built over the years.

## Available Docs

<cardgrid>
  <card title="Spring Lock" href="/docs/spring-lock" icon="Shield">
    Comprehensive guide to the iOS app-locking shortcut with CryptoKit encryption, 2FA, intruder alerts, and more.
  </card>
  <card title="Spring PDF Tools" href="/docs/spring-pdf-tools" icon="FileText">
    Offline PDF manipulation — PNG extraction, readable/unreadable conversion, Master ZIP assembly, and custom naming.
  </card>
  <card title="Naming Scheme API" href="/docs/spring-pdf-tools/naming-scheme" icon="Tag">
    API reference for the modular file-naming engine used inside Spring PDF Tools.
  </card>
  <card title="HSAG Ingeniousity" href="/docs/hsag-ingeniousity" icon="Building2">
    Archival overview of the defunct company behind HSAG AppLock (the predecessor to Spring Lock).
  </card>
</cardgrid>

## How to Use These Docs

- The **sidebar** on the left lists all available documentation. Click any entry to jump straight to it.
- Each page includes a **table of contents** on the right for quick navigation within the article.
- Use the **search** feature (if available) to find specific topics across all docs.
- Documentation is organised linearly, but you can start anywhere.

Choose a topic above or use the sidebar to begin exploring.

---

## Spring Lock (`spring-lock/index.md`)
*URL: https://sugeeth.dev/docs/spring-lock*

> Comprehensive documentation for Spring Lock, the ultimate app security tool for iOS, iPadOS, and macOS.

**Spring Lock** is the evolved successor to **HSAG AppLock**, offering a robust, secure, and user-friendly experience to lock apps and protect sensitive data across the Apple ecosystem. With its integration of state-of-the-art encryption tools and system automations, this tool guarantees unmatched security and flexibility for power users and administrators alike.

<cardgrid>
  <card title="Version History" href="/docs/spring-lock/version-history" icon="Clock">
    Full changelog from v1 through v5.3
  </card>
</cardgrid>

---

## Overview

Compatible with **iOS 15+, iPadOS 15+, and macOS Monterey+**.

Spring Lock employs system automation to lock applications securely. Passwords are encrypted with **CryptoKit**, ensuring they cannot be easily accessed from configuration files. This shortcut even allows users to lock the Shortcuts app itself, catering to those concerned about unauthorized access or deletion of automations. It combines ease of use with a sophisticated framework to deliver a smooth and hassle-free experience.

---

## Privacy Access

The developer, Sugeeth Jayaraj Samala Augustine, has declared that the shortcut Spring Lock requires access to the following features.

<cardgrid>
  <card title="Shortcuts Data Folder" icon="FolderLock">
    To store encrypted configuration data locally on your device.
  </card>
  <card title="Google Drive (WebKit)" icon="CloudDownload">
    Anonymous download access to fetch the guidance video for set-up (optional).
  </card>
  <card title="Front Camera Access" icon="Camera">
    To take photos of unauthorised people trying to login to the protected app, but entered the wrong password.
  </card>
  <card title="Shortcuts App Launch" icon="Zap">
    To protect the app upon launch, otherwise the shortcut won't work.
  </card>
  <card title="Delete Files" icon="Trash2">
    To delete configuration data upon request from the Admin User.
  </card>
  <card title="Notifications" icon="Bell">
    To keep users informed of relevant updates during execution, avoiding intrusive alerts.
  </card>
</cardgrid>

> [!NOTE]
> You can safely ignore other requests for access. If you feel this declaration is outdated, leave feedback and the developer will notice it.

---

## Key Features

<cardgrid>
  <card title="Security" icon="Shield">
    **Encryption**: Passwords and sensitive data are secured using CryptoEngine, integrated with CryptoKit.
    **2FA**: Requires both a PIN and password for access.
    **Tamper Detection**: Uses MD5 hashing to ensure config files are intact.
    **Intruder Alerts**: Captures a photo of unauthorized users.
  </card>

  <card title="User Interface" icon="Layout">
    **Intuitive UI**: Designed with usability in mind, leveraging HSAG UI 4 for an aesthetically pleasing experience.
  </card>

  <card title="Flexibility" icon="Settings">
    **Reset Capability**: Options to reset settings and start fresh.
    **Guest Accounts**: Pre-configured with encrypted passwords for unused accounts.
    **Offline Functionality**: Operates without internet access.
  </card>

  <card title="Maintenance" icon="Wrench">
    **Cleanup Functionality**: Users can delete files generated by the shortcut safely.
    **Built-in Updater**: Employs HSAG Ultimate Updater to apply updates.
  </card>
</cardgrid>

---

## Setup Process

The setup process is strictly required. If setup is skipped, the shortcut becomes unusable to prevent security vulnerabilities, ensuring that users must complete the process for optimal performance.

<step step="1" title="Initial Installation">
  The initial installation setup configures core security features. You will need to grant the required permissions (Shortcuts Data folder, Notifications, Camera).
</step>

<step step="2" title="Activation">
  Activation of the login credentials system finalizes the setup for secure access. You will set up your Master Admin PIN and Password here.
</step>

---

## Feedback and Acknowledgments

Your feedback is invaluable in improving Spring Lock. Over the years, we have reduced unnecessary actions and enhanced usability. However, there's still room for optimization.

**Special thanks to:**
- `@Schl3ck` for CryptoKit, a cornerstone of Spring Lock's encryption.
- `@SpaceNeb` for identifying critical vulnerabilities in Version 3, enabling us to improve security features.
- **HSAG** for the Icon Pack UI 4.

> Whether you're looking for robust protection or seamless usability, Spring Lock is your go-to solution for app-locking needs.

---

## Spring Lock — Version History (`spring-lock/version-history.md`)
*URL: https://sugeeth.dev/docs/spring-lock/version-history*

> Complete version history of Spring Lock from inception to current.

Here is the journey of Spring Lock from its inception to the current version.

### Version 5.3 (Current)
> [!SUCCESS]
> **Status:** Stable Release (Oct 2023)

- Icons have been updated throughout the shortcut.
- **Bug fix**: The "updater" has been updated to mitigate the multiple decimal points error (supports two decimal points now).
- **Bug fix**: A setup screen was missing, it has now been fixed.

### Version 5.2.1
- **Critical Bug fix**: Fixes a bug where config files might not save to iCloud as a file on iOS 15.
- Fixes a bug in the CryptoEngine where an attacker might be able to bypass the OAuth screen using a specially crafted malicious password.

### Version 5.2
- **Unstable**
- HSAG AppLock was officially rebranded to **Spring Lock**.
- Code refresh: 102 actions were purged.

### Version 5.0
- **Feature Update**
- Rewritten User Interface - The new improved HSAG UI 3 took effect!
- Profile Pics for each user.
- The Swing Updater was replaced with HSAG Ultimate Updater.
- Redesigned Security Alert System.

### Version 4.2
- **Stable**
- Rewritten Security System - The HSAG Crypto Engine took effect.
- The shortcut became RISC-based, with only necessary components loading upon startup. Faster Load times!

### Version 3
- **Vulnerable**
- Rewritten Security System - The HSAG Core Security Feature Engine.
- This version ended up as a failure when a bug was discovered and exploited by `@SpaceNeb`, leading to unauthorized discovery of passwords. Fixed in v4.

### Version 1
- **Vulnerable**
- The first version of this shortcut, which was buggy due to an infinite loop strategy. Solved in version 2.1.

---

## Spring PDF Tools (`spring-pdf-tools/index.md`)
*URL: https://sugeeth.dev/docs/spring-pdf-tools*

> Documentation for the ultimate offline PDF manipulation shortcut for iOS, iPadOS, and macOS.

**Spring PDF Tools** is an all-in-one offline PDF manipulation shortcut for the Apple ecosystem. It combines four powerful tools into a single modular interface.

> [!NOTE]
> This shortcut processes everything on-device. No data is uploaded to any server.

<cardgrid>
  <card title="Naming Scheme API" href="/docs/spring-pdf-tools/naming-scheme" icon="Tag">
    API reference for the custom file-naming engine
  </card>
  <card title="Make PNG Images from PDF" href="/docs/spring-pdf-tools/make-png" icon="Image">
    Split PDFs into PNGs with resolution control
  </card>
  <card title="Make PDF — Readable or Unreadable" href="/docs/spring-pdf-tools/make-pdf" icon="FileText">
    Preserve or remove selectable text
  </card>
  <card title="Version History" href="/docs/spring-pdf-tools/version-history" icon="Clock">
    Changelog for all releases
  </card>
</cardgrid>

## Tools

- [Naming Scheme](/docs/spring-pdf-tools/naming-scheme) — custom file-naming engine with a verbose API
- [Make PNG Images from PDF](/docs/spring-pdf-tools/make-png) — split PDFs into PNG images with resolution control
- [Make PDF — Readable or Unreadable](/docs/spring-pdf-tools/make-pdf) — preserve or remove selectable text
- [Create PDF from Master ZIP](/docs/spring-pdf-tools/make-pdf#create-pdf-from-master-zip) — automated multi-level PDF assembly

---

## Limitations

| Constraint | Limit |
|---|---|
| Images / objects per session | ~100 |
| Maximum PDF size | ~400 MB |

> [!CAUTION]
> As with all Apple Shortcuts, Spring PDF Tools loads everything into memory. Large files may cause the shortcut to crash.

---

## Update Mechanism

Spring PDF Tools can check for updates via **Swing Updater**. An update option is available directly in the main menu.

If you use a different shortcut updater, register this shortcut manually:

- **Module**: RoutineHub
- **RH ID**: `21134`

---

## Feedback

Found a bug or have a feature request? Reach out on [RoutineHub](https://routinehub.co/user/sugeethjsa) or open an issue on the project repository.

---

## Make PDF — Readable or Unreadable (`spring-pdf-tools/make-pdf.md`)
*URL: https://sugeeth.dev/docs/spring-pdf-tools/make-pdf*

> Create readable PDFs with selectable text or unreadable PDFs with rasterised pages.

This is not your normal PDF creator tool — it contains two distinct modules.

## Make Readable PDF

This module creates a PDF from the given input while ensuring that selectable text remains selectable in the output. Ideal for document archiving and sharing where text extraction matters.

## Make Unreadable PDF

This module creates a PDF by turning each page into an image before assembling them back into a single PDF. The result has non-selectable text.

You can set the quality of each page individually.

---

## Create PDF from Master ZIP

> [!WARNING]
> Create a zip file containing other zip files before passing it to the shortcut. Only then this option will work.

This is a niche automation tool. The process:

1. Unzips the master ZIP file
2. Unzips each inner ZIP
3. Combines the contents of each inner ZIP into individual PDFs
4. Merges all PDFs into a single document

The tool maintains the order of objects alphabetically by name. For example, a ZIP starting with `A` will be processed first, and within that, objects starting with `A` come first.

Pretty useful for automating the creation of a single PDF from a combination of ZIP archives.

---

## Make PNG Images from PDF (`spring-pdf-tools/make-png.md`)
*URL: https://sugeeth.dev/docs/spring-pdf-tools/make-png*

> How to split PDF pages into PNG images with configurable resolution and share options.

This tool splits any PDF into individual PNG images with user-configurable options.

## Why PNG?

PNG images conserve as much raw data as possible, support transparent backgrounds and is generally a much less daunting task to accomplish.

Though we could force the image to render in JPEG, the result will be a lossy file which would have undergone huge processing in the CPU.

## Configuration Options

### Optimise File Size

You can choose to reduce the size of the PDF before it gets passed on to the renderer, so that splitting the PDF into COM Object Pages will not hog CPU space.

### Output Image Size (Downsize PDF)

Generally, when PDF pages are converted into PNG images, the renderer renders the images at the highest possible image resolution that the CPU can support. However, that would slow down shortcut execution.

Users can select their image height from a given list of resolutions or render at native resolution.

> [!NOTE]
> Stability is key while creating shortcuts. This is one of the double-edged sword decisions a creator has to make.

### Share List

After image generation, a share list provides well-thought-out options:

- **Add them to Photos Library** — save every image to the Photos app.
- **Select and Add them to Photos** — pick specific pages to save.
- **Save to Files** — save to a folder in the Files app.
- **Zip the photos into a file** — great for portability and easy transfer.
- **Share** — share on social media or send to other apps.

---

## Naming Scheme API (`spring-pdf-tools/naming-scheme.md`)
*URL: https://sugeeth.dev/docs/spring-pdf-tools/naming-scheme*

> API documentation for the custom naming scheme module in Spring PDF Tools.

**Naming Scheme** is a modular sub-system of [Spring PDF Tools](/docs/spring-pdf-tools) that constructs file names from configurable parts. Each part can be a pre-configured list or a free-text prompt, set up once and reused across sessions.

> [!NOTE]
> The API is verbose and aligns with the **Spring API philosophy**. The full philosophy will be published once finalised.

## Setup / Reset API

Pass this dictionary to the shortcut to invoke Naming Scheme setup:

```json
{
  "Target Name": "Spring PDF Tools",
  "Invoke": "Naming Scheme",
  "Run": "Setup"
}
```

The setup walks through list configuration and text-prompt configuration in order. Once set, the order cannot be changed. Configuration is saved only after all input is complete — if cancelled mid-way, original settings remain intact.

## General Run API

```json
{
  "Target Name": "Spring PDF Tools",
  "Invoke": "Naming Scheme",
  "Run": "General"
}
```

The general run requests user input and returns a name when **"Set File Name"** is selected. The output dictionary targets `"Spring UI"`.

## Version History

### Version 1.1
**Hotfix for Version 1** — Reference: `SID 2024-01-0201`

Fixed a dictionary-saving bug caused by an iOS 18 parser change in the `Set Dictionary Value` action. The `"."` separator for sub-dictionary keys was no longer interpreted as regex, breaking the setup loop. The list-loop and text-prompt-loop modules were rewritten to accommodate the change.

### Version 1.0
**Initial Release** — January 02, 2025

First public release of the Naming Scheme module.

---

## Spring PDF Tools — Version History (`spring-pdf-tools/version-history.md`)
*URL: https://sugeeth.dev/docs/spring-pdf-tools/version-history*

> Version history of Spring PDF Tools.

### Version 1.1 (Hotfix)
**Released January 02, 2025** — Reference: `SID 2024-01-0201`

- Fixed a bug in the Naming Scheme module where dictionaries could not be saved in the intended format.
- **Root cause**: iOS 18 changed how the `Set Dictionary Value` action parses the `"."` separator in keys. The regex-based `"xxx.yyy"` sub-dictionary notation was no longer recognised, breaking the setup loop.
- **Fix**: Overhauled the list-loop and text-prompt-loop in the setup module to work around the parser change.

### Version 1.0 (Initial Release)
**Released January 02, 2025**

- Initial release with all four tools.

---

## Apple Shortcuts Tips (`tips/apple-shortcuts-tips.md`)
*URL: https://sugeeth.dev/docs/tips/apple-shortcuts-tips*

> Tips, tricks, and essential references for Apple Shortcuts power users.

A collection of tips and external references for getting the most out of the Apple Shortcuts app.

## Getting Started

- **Think modular** — break complex automations into smaller sub-shortcuts
- **Use dictionaries** — pass structured data between shortcuts instead of multiple separate variables
- **Name your variables** — clear naming saves hours of debugging later
- **Test incrementally** — build one action at a time and test before adding the next

## Essential External References

- [Action Directory](https://matthewcassinelli.com/actions) by Matthew Cassinelli — searchable database of every Shortcuts action
- [Siri Shortcuts Field Guide](https://matthewcassinelli.com/siri-shortcuts-field-guide/) — comprehensive video course
- [Variable types used in Shortcuts on iPhone or iPad](https://support.apple.com/en-in/guide/shortcuts/apd21791e7f7/ios) — Apple's official documentation

## Common Pitfalls

| Issue | Solution |
|---|---|
| Shortcut crashes on large files | Apple Shortcuts loads everything into memory. Keep file sizes reasonable. |
| Dictionary not saving correctly | iOS 18 changed how `Set Dictionary Value` parses the `"."` separator. Use explicit keys instead. |
| Automation doesn't trigger | Check that the automation trigger has permission to run without confirmation. |

## Publishing on RoutineHub

When publishing shortcuts on RoutineHub, follow these best practices:

- Add clear screenshots showing the shortcut's interface
- Write a detailed description covering each feature
- Include version history in the description
- Use the **Swing Updater** or **HSAG Ultimate Updater** for built-in update checks

---

## Tips & Guides (`tips/index.md`)
*URL: https://sugeeth.dev/docs/tips*

> Practical tips, guides, and reference material for Windows, Apple Shortcuts, debating, and more.

A collection of practical how-to guides, tips, and reference materials I've put together from personal experience.

<cardgrid>
  <card title="Windows 11 Setup Guide" href="/docs/tips/windows-11-setup" icon="Monitor">
    Step-by-step guide to installing Windows 11 from scratch.
  </card>
  <card title="Shipwreck — Debate Tips" href="/docs/tips/shipwreck" icon="MessageSquare">
    Types, criteria, and winning strategies for the Shipwreck argumentation event.
  </card>
  <card title="Apple Shortcuts Tips" href="/docs/tips/apple-shortcuts-tips" icon="Zap">
    Tips, tricks, and essential references for Apple Shortcuts power users.
  </card>
  <card title="Winget Package Codes" href="/docs/tips/winget-codes" icon="Terminal">
    Quick-reference list of winget IDs for common Windows apps.
  </card>
  <card title="Python File Sorting Script" href="/docs/tips/python-sort-script" icon="FileCode">
    Script to automatically sort school subject files into directories.
  </card>
  <card title="Lawyer's Up — Debate Tips" href="/docs/tips/lawyers-up" icon="Scale">
    18 argumentation rules and practice cases for mock trial events.
  </card>
</cardgrid>

---

## Lawyer's Up — Debate & Argumentation Tips (`tips/lawyers-up.md`)
*URL: https://sugeeth.dev/docs/tips/lawyers-up*

> Master the art of argumentation with 18 essential tips for mock trial and debate events, plus practice cases to sharpen your skills.

**Lawyer's Up** is a mock trial / debate event where participants argue a case before a judge, alternating between prosecution and defense. Unlike Shipwreck (which is about self-preservation), Lawyer's Up is about building a watertight legal argument.

> Some of these points were shared by Shashank anna, a senior with extensive Shipwreck and Lawyer's Up experience.

## The 18 Golden Rules

### Delivery & Presence

1. **Master Body Language** — Move around with energy and confidence. Your body language plays a crucial role in conveying your message effectively.

2. **Clarity is Key** — Clearly articulate your points to ensure your message is easily understood and leaves a lasting impact.

3. **Strategic Tone** — Use a confident and assertive tone, rather than being outright aggressive. Passive-aggressive tones undermine your professionalism.

4. **Charismatic Delivery** — Engage the audience through charismatic voice modulation, capturing their attention and reinforcing your argument's impact.

5. **Light-hearted Humor** — Inject tasteful humor to lighten the mood without detracting from the gravity of your argument.

### Argument Structure

6. **Structured Content** — Organize your content logically and coherently. A well-structured argument boosts your confidence and makes it easier for the audience to follow.

7. **Logical Precision** — Avoid overcomplicating your arguments with unnecessary complexity. Focus on clear, concise logic to make your case more compelling.

8. **Exploit Mistakes** — Capitalize on your opponent's errors, especially logical fallacies, to strengthen your position.

9. **Swift Rebuttal** — Prevent your opponent from gaining ground by responding promptly and thoughtfully to their points.

10. **Fluidity and Creativity** — If you face a mental block, weave engaging stories that relate to the topic to maintain the flow.

### Emotional & Ethical Appeal

11. **Emotional Connection** — Introduce emotions like empathy or urgency strategically to evoke a relatable connection with the audience.

12. **Empathy and Sympathy** — Elicit sympathy when applicable, highlighting the human aspect to foster a stronger connection.

13. **Quoting Authority** — Incorporate relevant quotes from experts or authoritative sources to lend weight to your argument.

14. **Showcase Your Perspective** — Subtly highlight your strengths and expertise without overshadowing the case. Do not aggressively aim to defame the opponent.

### Integrity & Professionalism

15. **Factual Integrity** — Base your arguments on accurate, provable facts. Misrepresentation or falsehoods severely damage your credibility.

16. **Precision in Language** — Exercise caution with your words, ensuring they align precisely with your intended message. Avoid irrelevant information.

17. **Consider Audience Comfort** — If uncomfortable with the topic, communicate your concerns to the judges professionally.

18. **Global Copyright Awareness** — Display a thorough understanding of international copyright laws (US, UK, India) when handling intellectual property matters.

> The goal of effective lawyering is to present a compelling, well-supported case while maintaining professionalism and integrity throughout the process.

## Practice Cases

### MacBook Gate

Mr. Whitman, a long-time Apple user, bought a MacBook Pro 2017 (Touch Bar) in 2018. The machine suffered from DisplayGate and Butterfly Keyboard issues. After the 'e' key failed, he sent an important email to his manager without noticing the missing character, was perceived as "offensive," and was terminated. He sues Apple for loss of trust, financial loss, and defamation.

**Prosecution** — Apple is liable for faulty design and inadequate public notice of the repair program.

**Defense** — Mr. Whitman should have checked Apple's website for the free repair program.

### AC Fire

Mr. Stario Matramak bought an O General AC. After a few years, the AC caught fire, causing property damage.

**Prosecution** — The AC was defective and the company is liable.
**Defense** — Lack of maintenance or improper usage caused the fire.

### Background Score Recreation

Mr. Kureshi, a YouTuber, recreated the background score of "Ennadi Maayavi Nee" for his videos.

**Prosecution** — Copyright infringement.
**Defense** — Fair use / transformative work.

### Publishing Books

Mr. Jayaraj published a book on Google Books. Google reviewed and removed it.

**Prosecution** — Google arbitrarily removed the book without proper justification.
**Defense** — Google has the right to enforce its content policies.

## Reference Material

For copyright-related cases, familiarize yourself with:

- **Indian Copyright Act, 1957** and **Copyright Rules, 2013**
- **The Berne Convention** for international copyright protection
- **Creative Commons** licenses and open-source licensing
- **Consumer Protection Laws** — relevant for product liability cases

Understanding these legal foundations makes your arguments more credible and grounded.

---

## Python File Sorting Script (`tips/python-sort-script.md`)
*URL: https://sugeeth.dev/docs/tips/python-sort-script*

> Script to automatically sort school subject files into directories by keyword matching.

A Python script that scans files in a directory and sorts them into subject-specific folders based on keyword matching.

## How It Works

The script reads filenames and checks for subject keywords (Biology, Chemistry, Physics, Maths, etc.). It then moves each file into the corresponding folder.

## Script

```python
import os
import shutil

# Define subject folders and their keywords
subject_map = {
    "Biology": ["bio", "biology"],
    "Catechism": ["catechism", "cate"],
    "Chemistry": ["chem", "chemistry"],
    "Computer Science": ["computer", "cs", "comp"],
    "English": ["english", "eng"],
    "General": ["general"],
    "Maths": ["maths", "math", "mathematics"],
    "Physics": ["physics", "phy"],
}

source_dir = "."  # change to your target folder

for filename in os.listdir(source_dir):
    if os.path.isfile(os.path.join(source_dir, filename)):
        name_lower = filename.lower()
        for subject, keywords in subject_map.items():
            if any(kw in name_lower for kw in keywords):
                dest_dir = os.path.join(source_dir, subject)
                os.makedirs(dest_dir, exist_ok=True)
                shutil.move(
                    os.path.join(source_dir, filename),
                    os.path.join(dest_dir, filename)
                )
                print(f"Moved {filename} -> {subject}/")
                break
```

## Usage

1. Save the script as `sort_files.py` in the folder containing your unsorted files
2. Update the `subject_map` with your own subjects and keywords
3. Run `python sort_files.py`

---

## Shipwreck — Debate Tips (`tips/shipwreck.md`)
*URL: https://sugeeth.dev/docs/tips/shipwreck*

> Types, criteria, and winning strategies for the Shipwreck argumentation event.

**Shipwreck** is a persuasion / debate event where participants argue why they (or their assigned character) deserves the last life jacket on a sinking ship. The judge decides who is most convincing.

## Types of Shipwreck

### Normal Shipwreck
Plead for yourself. Convince the judge why you, as yourself, deserve to survive.

### Anti-Shipwreck
Plead for your opponent. Argue why the other person deserves the life jacket more than you. Requires deflecting attention away from yourself.

### Situational Shipwreck
You are assigned a specific character and scenario. Argue from that character's perspective. Examples: celebrity on a sinking yacht, scientist with a vital discovery, etc.

## Judging Criteria

| Criterion | Description |
|---|---|
| **Spontaneity** | How natural and unrehearsed your argument feels |
| **Originality** | Creative and unexpected angles |
| **Language & Expression** | Clarity, vocabulary, and delivery |
| **Body Language** | Gestures, posture, eye contact |
| **Content** | Substance, logic, and emotional appeal |

> [!TIP]
> Humour is accepted and often rewarded when used appropriately.

## Winning Tips

1. **Body language matters** — stand tall, maintain eye contact, use purposeful gestures
2. **Speak clearly** — pace yourself, vary your tone, project your voice
3. **Avoid logical fallacies** — ad hominem, straw man, and false dilemmas weaken your case
4. **Use humour strategically** — a well-timed joke can win the crowd
5. **Charisma counts** — be likable, be genuine, connect with the judge
6. **Mix emotion with facts** — pure logic feels cold; pure emotion feels manipulative
7. **Quote authority** — reference a book, a leader, or a proverb to add weight
8. **Adapt on the fly** — respond to what your opponent says; don't read from a script

## Sample Scenarios

- **Normal**: You are a single mother with a young child visiting a sick relative
- **Anti**: A young off-duty lifeguard vs. an elderly woman who raised five children
- **Situational**: A controversial celebrity on a sinking yacht with their assistant

---

## Windows 11 Setup Guide (`tips/windows-11-setup.md`)
*URL: https://sugeeth.dev/docs/tips/windows-11-setup*

> Step-by-step guide to installing Windows 11 from scratch.

## Step 1 — PC Health Check

Before installing, verify your PC meets the minimum requirements using Microsoft's **PC Health Check** tool. Pay special attention to:

- **TPM 2.0** — must be enabled in BIOS/UEFI
- **Secure Boot** — must be enabled
- **CPU** — 8th gen Intel / Ryzen 2000 or newer
- **RAM** — 4 GB minimum (8 GB+ recommended)
- **Storage** — 64 GB minimum

If your PC isn't officially supported, you can still install via the ISO + Registry bypass method described below.

## Step 2 — Download Windows 11 ISO + Ventoy

1. Download the **Windows 11 ISO** from Microsoft's official website.
2. Download **Ventoy** — a free open-source tool that creates a bootable USB drive. Unlike Rufus, Ventoy lets you copy the ISO file directly to the USB without reformatting each time.

## Step 3 — Installation

1. **Boot from USB**: Press `Shift + Restart` from Windows, or enter the BIOS boot menu and select your USB drive.
2. **Partition Management**: During installation, you can delete, format, or create partitions as needed. If upgrading, keep your existing partition structure.
3. Follow the on-screen prompts.

## Step 4 — OOBE Setup

After installation completes, walk through the Out-of-Box Experience:

- Sign in with a Microsoft account (or use a local account — requires disconnecting from Wi-Fi)
- Configure privacy settings
- Set up Windows Hello (PIN / fingerprint / face)

> [!TIP]
> After setup, run Windows Update immediately to install the latest drivers and security patches.

---

## Winget Package Codes (`tips/winget-codes.md`)
*URL: https://sugeeth.dev/docs/tips/winget-codes*

> Quick-reference list of winget IDs for common Windows applications.

Use `winget install <ID>` to batch-install applications from the command line.

## Apps

| App | Winget ID |
|---|---|
| WhatsApp Beta | `9NKSQGP7F2NH` |
| Python 3.11 | `Python.Python.3.11` |
| DevToys | `DevToys.DevToys` |
| DropBox | `Dropbox.Dropbox` |
| Craft | `Craft.Craft` |
| iCloud | `Apple.iCloud` |
| Outlook Preview | `Microsoft.Outlook` |
| Wintoys | `Microsoft.Wintoys` |
| Adobe Creative Cloud | `Adobe.CreativeCloud` |
| Spotify | `Spotify.Spotify` |
| FluentCast | `FluentCast.FluentCast` |
| WhiteBoard | `Microsoft.WhiteBoard` |
| OneNote | `Microsoft.OneNote` |
| PowerShell 7 | `Microsoft.PowerShell` |
| Microsoft To Do | `Microsoft.Todo` |
| VS Code | `Microsoft.VisualStudioCode` |
| Diagnostic Data Viewer | `Microsoft.DiagnosticDataViewer` |
| Adobe Express | `Adobe.AdobeExpress` |

> [!TIP]
> Run `winget upgrade --all` periodically to keep everything up to date.

---
