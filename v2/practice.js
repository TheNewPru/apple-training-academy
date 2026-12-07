window.ACADEMY.activities = [
  {
    "id": "dispatch-24",
    "module": "sup040",
    "kind": "ticket",
    "title": "Accessibility desk · Read the setup screen",
    "prompt": "A user with low vision needs a larger view of an iPhone screen without changing the setup for everyone in the office.",
    "objectives": [],
    "stages": [
      {
        "prompt": "What should you establish first?",
        "options": [
          "Which task and on-screen content are difficult to see",
          "Whether the display passed Diagnostics last year",
          "Whether increasing text size in one app solves every screen"
        ],
        "answer": 0,
        "explanations": [
          "Ask the user what they want to read and how they prefer to interact. Magnification, spoken feedback and text size serve different needs.",
          "A hardware test is more relevant to a display defect. The user is asking for an adjustment that fits their vision and task.",
          "Text size can help, but some content will need magnification. Establish which content is difficult first."
        ]
      },
      {
        "prompt": "Text enlargement helps in supported apps, but the user also needs to magnify an image. Which setting is worth trying with them?",
        "options": [
          "A larger Dynamic Type setting alone",
          "Zoom in Accessibility",
          "Turning on spoken feedback without asking the user"
        ],
        "answer": 1,
        "explanations": [
          "Text scaling can enlarge supported type, but does not magnify the image in this case.",
          "Accessibility Zoom can magnify the screen. Practice turning it on and off with the user and verify the actual task.",
          "Spoken feedback may suit a different goal. The user asked specifically to magnify visual content."
        ]
      }
    ],
    "refs": [
      "source-3646133f2c3709",
      "platform-support-sup78ef20450"
    ],
    "rationale": "Choose an accessibility feature with the user, then check that they can read the content and return to their preferred view."
  },
  {
    "id": "lab-sup040",
    "module": "sup040",
    "kind": "lab",
    "title": "Build a useful iPhone handoff",
    "objectives": [],
    "refs": [
      "iphone-iph079e1fe9d",
      "iphone-iph3dd5fc7e",
      "iphone-iph83bfec492"
    ],
    "prompt": "1. On an iPhone or iPad, find Settings → General → About. Note the model name and software version. Leave identifiers such as serial numbers out of your notes.\n2. Use Settings search to find device storage. Record the available space, rounded to the nearest GB.\n3. Draft a two-sentence ticket for an app that closes during launch. Add one question that would let the next technician reproduce it.",
    "rationale": "A useful handoff gives the exact symptom, model, OS version, approximate free space, and what triggers the problem. “Maps closes immediately after I tap a saved place” gives the next technician a repeatable action.",
    "memory": "Capture the device, the action, and the result.",
    "topics": [
      "sup040-t03",
      "sup040-t04"
    ]
  },
  {
    "id": "check-sup040",
    "module": "sup040",
    "kind": "choice",
    "title": "A missing icon after Home Screen cleanup",
    "objectives": [],
    "refs": [
      "iphone-iph248b543ca",
      "iphone-iph83bfec492"
    ],
    "prompt": "An iPhone user removed an app from the Home Screen. It still opens from App Library and their documents appear. What most directly explains the result?",
    "options": [
      "The app was offloaded",
      "The app was fully deleted",
      "The Home Screen shortcut was removed",
      "The user force-quit the app"
    ],
    "answer": 2,
    "explanations": [
      "An offloaded app must be downloaded again before it can open.",
      "A fully deleted app cannot still launch directly from App Library.",
      "The installed app remains available through App Library or Search.",
      "Force-quitting stops the current app session and leaves Home Screen placement alone."
    ],
    "rationale": "Use launch behavior and data presence to distinguish removing a shortcut from removing the installed app.",
    "topics": [
      "sup040-t04"
    ],
    "memory": "Capture the device, the action, and the result."
  },
  {
    "id": "card-foundations-01",
    "module": "sup040",
    "kind": "flashcard",
    "title": "App Library and the Home Screen",
    "prompt": "An icon disappeared, yet the app still opens in Search. How can you put it back without reinstalling it?",
    "rationale": "Removing an app from the Home Screen can leave it installed in App Library. Find the app there, then use its menu or drag it back to a Home Screen page.",
    "memory": "A page icon and an installed app are separate.",
    "objectives": [],
    "refs": [
      "iphone-iph248b543ca",
      "iphone-iph822ece7dd"
    ]
  },
  {
    "id": "card-foundations-02",
    "module": "sup040",
    "kind": "flashcard",
    "title": "Resetting preferences",
    "prompt": "What is the practical difference between Reset All Settings and Erase All Content and Settings?",
    "rationale": "Reset All Settings resets device preferences while retaining personal data and media. Erase All Content and Settings removes user data and settings. Read the specific operation aloud before authorizing it.",
    "memory": "Settings reset affects preferences. Erase affects personal content.",
    "objectives": [],
    "refs": [
      "iphone-iphea1c2fe48",
      "iphone-iph7a2a9399b"
    ]
  },
  {
    "id": "card-foundations-03",
    "module": "sup040",
    "kind": "flashcard",
    "title": "Two SIM lines",
    "prompt": "On a dual-SIM iPhone, can the line used for voice calls differ from the line chosen for cellular data?",
    "rationale": "Yes. Default voice and cellular data lines can be selected separately. Check both when only one service is failing. Cellular data switching may affect which line carries data during a call.",
    "memory": "Voice choice and data choice are separate settings.",
    "objectives": [],
    "refs": [
      "iphone-iph3f11fba92",
      "iphone-iph9c5776d3c"
    ]
  },
  {
    "id": "card-foundations-04",
    "module": "sup040",
    "kind": "flashcard",
    "title": "Captive Wi-Fi",
    "prompt": "An iPhone looks connected to Wi-Fi, but one network opens a sign-in page. What is that additional step?",
    "rationale": "A captive network may require agreement, sign-in, or payment after joining its Wi-Fi. Complete the authorized access flow before testing an internet service.",
    "memory": "Joining Wi-Fi can precede authorization to use it.",
    "objectives": [],
    "refs": [
      "iphone-iphd1cf4268"
    ]
  },
  {
    "id": "card-foundations-05",
    "module": "sup040",
    "kind": "flashcard",
    "title": "Selected photo access",
    "prompt": "A photo editor needs only two images. What can the user examine before giving it their entire photo library?",
    "rationale": "Review the app’s Photos access in Privacy & Security. Where offered, choose limited access and select the relevant photos. The system photo picker can also allow intentional selection without broad library access.",
    "memory": "Grant access to the smallest set needed.",
    "objectives": [],
    "refs": [
      "iphone-iph6e7d349d1",
      "iphone-iph251e92810"
    ]
  },
  {
    "id": "card-foundations-06",
    "module": "sup040",
    "kind": "flashcard",
    "title": "Battery usage and health",
    "prompt": "The iPhone battery panel shows one app used a large share overnight. Does that percentage establish a defective battery?",
    "rationale": "No. Examine the time window and the app’s on-screen or background activity, then inspect battery health separately. An app’s share of energy use and the battery’s capacity measure different things.",
    "memory": "Usage describes demand. Health describes the battery.",
    "objectives": [],
    "refs": [
      "iphone-iphd453d043a",
      "iphone-iph63eecc618"
    ]
  },
  {
    "id": "card-foundations-07",
    "module": "sup040",
    "kind": "flashcard",
    "title": "Account-specific services",
    "prompt": "A mailbox arrives on iPad but calendars from the same account do not. Where would you investigate first?",
    "rationale": "Inspect that internet account’s enabled services and whether its provider supports calendars. Mail and Calendars can be switched independently for a single account.",
    "memory": "One account can provide several separately enabled services.",
    "objectives": [],
    "refs": [
      "ipad-ipadee835d39"
    ]
  },
  {
    "id": "card-foundations-08",
    "module": "sup040",
    "kind": "flashcard",
    "title": "App tracking consent",
    "prompt": "What does denying an app’s tracking request control, and which permissions require a separate check?",
    "rationale": "It denies permission for cross-app and cross-website tracking as defined by Apple. Access to contacts, photos, microphone, or device location is controlled separately in the relevant privacy categories.",
    "memory": "Tracking permission is one category of consent.",
    "objectives": [],
    "refs": [
      "iphone-iph6e7d349d1",
      "iphone-iph4f4cbd242",
      "iphone-iph251e92810"
    ]
  },
  {
    "id": "card-foundations-09",
    "module": "sup040",
    "kind": "flashcard",
    "title": "Find a setting",
    "prompt": "A technician cannot find a setting by browsing menus. What is a faster first move on iPhone?",
    "rationale": "Use search in Settings and enter the feature name. Open the matching result and confirm the account or app it applies to before changing anything.",
    "memory": "Search the setting by its task name.",
    "objectives": [],
    "refs": [
      "iphone-iph079e1fe9d"
    ]
  },
  {
    "id": "dispatch-25",
    "module": "sup050",
    "kind": "ticket",
    "title": "Accessibility desk · Input without a mouse",
    "prompt": "A Mac user can operate the keyboard more reliably than a pointing device and wants to move through interface controls.",
    "objectives": [],
    "stages": [
      {
        "prompt": "What do you establish first?",
        "options": [
          "Whether the keyboard’s repeat rate is slower than the Mac default",
          "Whether the user already knows the standard Finder shortcuts",
          "The specific task, preferred input and controls they need to reach"
        ],
        "answer": 2,
        "explanations": [
          "Repeat rate matters if repeated keystrokes cause the difficulty. First identify the controls and task the user needs to complete.",
          "Shortcut familiarity may help within Finder. The task may involve other apps or dialogs, so establish the specific navigation goal first.",
          "A concrete task lets you compare input options meaningfully."
        ]
      },
      {
        "prompt": "The user wants to navigate controls by keyboard. Which test fits?",
        "options": [
          "Try Full Keyboard Access with the user and verify the complete task",
          "Increase key-repeat speed and have the user type a paragraph",
          "Enable larger pointer size and test a mouse-driven dialog"
        ],
        "answer": 0,
        "explanations": [
          "Use a reversible accessibility adjustment and a user-led task test.",
          "Typing rate tests text entry, whereas the user needs to reach and activate interface controls.",
          "A larger pointer can help someone locate it visually. This user specifically wants to operate controls using the keyboard."
        ]
      }
    ],
    "refs": [
      "source-7af7785f108a7a",
      "platform-support-sup2f2d00706"
    ],
    "rationale": "A concrete task lets you compare input options meaningfully. Use a reversible accessibility adjustment and a user-led task test."
  },
  {
    "id": "lab-sup050",
    "module": "sup050",
    "kind": "lab",
    "title": "Identify a Mac and an attached accessory",
    "objectives": [],
    "refs": [
      "mac-help-syspr35536",
      "mac-help-mchlp1774",
      "mac-help-mchlf779ae93"
    ],
    "prompt": "1. On a Mac, open About This Mac. Record the model, chip or processor, and macOS version.\n2. Open System Information using Spotlight. Inspect Hardware and one bus such as USB or Thunderbolt/USB4. Use a connected accessory if available.\n3. Explain which detail you would give a technician choosing a startup procedure, and which would help trace an accessory issue.",
    "rationale": "Chip or processor identifies the startup procedure. A bus listing is evidence that the Mac enumerated a device. That evidence narrows a connection problem even if the accessory’s app still cannot use it.",
    "memory": "First identify the Mac, then identify what it can see.",
    "topics": [
      "sup050-t03",
      "sup050-t04"
    ]
  },
  {
    "id": "check-sup050",
    "module": "sup050",
    "kind": "choice",
    "title": "A Finder folder refuses edits",
    "objectives": [],
    "refs": [
      "mac-help-mchlp1774",
      "mac-help-mchlp1203",
      "mac-help-mchld5a35146"
    ],
    "prompt": "A standard user can open a project folder but cannot save edits in it. Other folders work. Which observation should you collect first?",
    "options": [
      "The Sharing & Permissions entries in Finder’s Get Info for that folder",
      "The active Wi-Fi network’s private address",
      "The serial number of the Mac",
      "The user’s Time Machine schedule"
    ],
    "answer": 0,
    "explanations": [
      "These entries describe the specific item’s access rights.",
      "A local folder permission problem does not require network identity information.",
      "This identifies hardware and provides little evidence about file access.",
      "A backup schedule cannot establish the user’s effective access to that folder."
    ],
    "rationale": "Inspect the affected item and compare its permissions with those of a working folder before changing access.",
    "topics": [
      "sup050-t04"
    ],
    "memory": "First identify the Mac, then identify what it can see."
  },
  {
    "id": "card-foundations-10",
    "module": "sup050",
    "kind": "flashcard",
    "title": "Connect to a file server",
    "prompt": "Which Finder shortcut opens a location such as a network file server when you know its address?",
    "rationale": "Command-K opens Connect to Server. Enter the approved server address, such as an SMB address, and authenticate with the appropriate account.",
    "memory": "K opens the connection dialog.",
    "objectives": [],
    "refs": [
      "mac-help-mchlp1140",
      "mac-help-mchlp2262"
    ]
  },
  {
    "id": "card-foundations-11",
    "module": "sup050",
    "kind": "flashcard",
    "title": "Inspect a Finder item",
    "prompt": "What does Command-I tell you about a selected file before you move or share it?",
    "rationale": "Get Info shows details such as the item’s kind, size, location, and sharing permissions. It helps distinguish two similarly named files or diagnose an access issue.",
    "memory": "Get Info describes the selected item.",
    "objectives": [],
    "refs": [
      "mac-help-mchlp1774",
      "mac-help-mchlp1203"
    ]
  },
  {
    "id": "card-foundations-12",
    "module": "sup050",
    "kind": "flashcard",
    "title": "Install from a disk image",
    "prompt": "An app came in a disk image. Why can the app appear to vanish after the disk image is ejected?",
    "rationale": "Opening the app on the mounted image does not install a permanent copy. Follow the developer’s verified installation instructions, often copying the app to Applications before ejecting the image.",
    "memory": "An open disk image is a mounted source.",
    "objectives": [],
    "refs": [
      "mac-help-mh35835",
      "support-102445"
    ]
  },
  {
    "id": "card-foundations-13",
    "module": "sup050",
    "kind": "flashcard",
    "title": "Migration Assistant",
    "prompt": "A user wants their accounts, apps, and files on a new Mac. Which tool does more than copying a Documents folder?",
    "rationale": "Migration Assistant can transfer selected accounts, applications, files, and settings from a supported source. Review the proposed transfers and verify the new profile before retiring the old Mac.",
    "memory": "Migration moves a working environment, not just a folder.",
    "objectives": [],
    "refs": [
      "support-102565",
      "support-102613"
    ]
  },
  {
    "id": "card-foundations-14",
    "module": "sup050",
    "kind": "flashcard",
    "title": "App and file permissions",
    "prompt": "How does an app’s access to your Documents folder differ from your Finder account’s permission to open that folder?",
    "rationale": "macOS privacy controls can restrict an application’s access to protected user folders independently of filesystem permissions. Check which app is requesting access and the user’s effective permission.",
    "memory": "App consent and filesystem access are separate checks.",
    "objectives": [],
    "refs": [
      "mac-help-mchlp1203",
      "mac-help-mchld5a35146"
    ]
  },
  {
    "id": "card-foundations-15",
    "module": "sup050",
    "kind": "flashcard",
    "title": "USB accessory approval",
    "prompt": "On a supported Mac laptop, why might a new USB accessory charge but still fail to exchange data?",
    "rationale": "Accessory-security settings can require approval for a data connection when a new accessory is connected. Unlock the Mac, inspect the approval request, and verify the accessory belongs to the user.",
    "memory": "Power on a cable establishes neither data access nor approval.",
    "objectives": [],
    "refs": [
      "mac-help-mchlf779ae93",
      "support-102282"
    ]
  },
  {
    "id": "card-foundations-16",
    "module": "sup050",
    "kind": "flashcard",
    "title": "Close or quit",
    "prompt": "A Mac application’s red close button closed the document. What shortcut requests that the application itself quit?",
    "rationale": "Command-Q asks the foreground app to quit. Command-W normally closes the current window or document. Saving prompts can still appear.",
    "memory": "W closes a window. Q quits the app.",
    "objectives": [],
    "refs": [
      "mac-help-mchlp2262",
      "mac-help-mchlp1014"
    ]
  },
  {
    "id": "card-foundations-17",
    "module": "sup050",
    "kind": "flashcard",
    "title": "Recover one file",
    "prompt": "How can Time Machine help when a single edited document must be returned to its earlier contents?",
    "rationale": "Open the relevant folder and browse Time Machine at a known earlier date, then select the desired item to restore. Check the restored copy; a full Mac restore is unnecessary for a single recoverable file.",
    "memory": "Restore the item at the date you need.",
    "objectives": [],
    "refs": [
      "mac-help-mh35860",
      "support-102551"
    ]
  },
  {
    "id": "lab-sup060",
    "module": "sup060",
    "kind": "lab",
    "title": "Trace a synced change and a device backup",
    "objectives": [],
    "refs": [
      "icloud-mm203ae070a2",
      "icloud-mm085db3a8d6",
      "icloud-mm79e57c3594",
      "icloud-mm19ef899373"
    ],
    "prompt": "1. On iPhone or iPad, open your Apple Account in Settings and inspect iCloud. Note whether Contacts or iCloud Drive is enabled.\n2. Inspect iCloud Backup and record the status or last backup time. Leave all switches as you found them.\n3. Imagine a contact changes at noon and the last successful backup was yesterday. Explain how an iPad on the same account could show the updated contact today.",
    "rationale": "With iCloud Contacts enabled on both devices, edits travel through the sync service. A device backup provides a separate restore point for eligible data. The backup timestamp does not determine when the other device receives a synced contact.",
    "memory": "Sync follows edits. Backup records a restorable point.",
    "topics": [
      "sup060-t02",
      "sup060-t03"
    ]
  },
  {
    "id": "check-sup060",
    "module": "sup060",
    "kind": "choice",
    "title": "Recover the right type of data",
    "objectives": [],
    "refs": [
      "icloud-mm203ae070a2",
      "icloud-mm085db3a8d6",
      "icloud-mm79e57c3594"
    ],
    "prompt": "An iPhone was replaced. The user’s contacts were syncing with iCloud before the replacement. Which first check targets those contacts most directly?",
    "options": [
      "Start a Finder restore immediately",
      "Confirm the same Apple Account is in use and iCloud Contacts is enabled",
      "Inspect the SIM’s carrier settings",
      "Disable iCloud Backup"
    ],
    "answer": 1,
    "explanations": [
      "A full restore is a broad intervention for data that can return through sync.",
      "The replacement needs access to the correct sync service and account.",
      "A carrier configuration does not control the user’s iCloud Contacts.",
      "Changing the backup setting does not turn on contact synchronization."
    ],
    "rationale": "For synced records, identify the service and the signed-in account before considering a device-level restore.",
    "topics": [
      "sup060-t02",
      "sup060-t03"
    ],
    "memory": "Sync follows edits. Backup records a restorable point."
  },
  {
    "id": "card-foundations-18",
    "module": "sup060",
    "kind": "flashcard",
    "title": "Contact lists and accounts",
    "prompt": "Why should a technician ask which account stores a missing contact before troubleshooting iCloud?",
    "rationale": "A device can display contacts from multiple accounts or lists. Confirm the contact’s account and whether Contacts is enabled for it. Changing iCloud settings cannot fix a different provider’s sync.",
    "memory": "Visible on the device does not identify the source account.",
    "objectives": [],
    "refs": [
      "icloud-mm79e57c3594"
    ]
  },
  {
    "id": "card-foundations-19",
    "module": "sup060",
    "kind": "flashcard",
    "title": "Trusted phone numbers",
    "prompt": "Which account-recovery detail should be checked before a user gives up their old telephone number?",
    "rationale": "Confirm the Apple Account has an accessible trusted phone number and a trusted device. Add and verify the replacement trusted number while the existing recovery paths still work.",
    "memory": "Keep a reachable verification path during a number change.",
    "objectives": [],
    "refs": [
      "support-105023",
      "support-102660"
    ]
  },
  {
    "id": "card-foundations-20",
    "module": "sup060",
    "kind": "flashcard",
    "title": "iCloud Photos and Backup",
    "prompt": "Why might items in iCloud Photos be missing from the size of an iCloud device backup?",
    "rationale": "When iCloud Photos is enabled, the library syncs separately through iCloud and is not duplicated in the device’s iCloud Backup. Inspect Photos synchronization and the device backup separately.",
    "memory": "Sync stores the shared collection. Backup covers eligible device data.",
    "objectives": [],
    "refs": [
      "icloud-mm085db3a8d6",
      "icloud-mm8b32f3ae27"
    ]
  },
  {
    "id": "card-foundations-21",
    "module": "sup060",
    "kind": "flashcard",
    "title": "Password synchronization",
    "prompt": "What would you check first if a newly saved Wi-Fi password appears on an iPhone but not another personal Apple device?",
    "rationale": "Verify the two devices use the same Apple Account and have iCloud Passwords & Keychain enabled and approved. A working iCloud Drive connection alone does not prove password synchronization is on.",
    "memory": "Check the switch for the particular iCloud service.",
    "objectives": [],
    "refs": [
      "icloud-mmfc0f1e2a",
      "icloud-mm65f84b8b06"
    ]
  },
  {
    "id": "card-foundations-22",
    "module": "sup060",
    "kind": "flashcard",
    "title": "Shared browser sign-in",
    "prompt": "A user is already signed into iCloud.com on a borrowed computer. Why should they still sign out explicitly when finished?",
    "rationale": "The browser holds its own authenticated session. Signing out of the website and declining to trust a shared browser helps keep other users from returning to that account.",
    "memory": "A web session belongs to that browser.",
    "objectives": [],
    "refs": [
      "icloud-mm281e3e7d"
    ]
  },
  {
    "id": "card-foundations-23",
    "module": "sup060",
    "kind": "flashcard",
    "title": "Calendar sharing",
    "prompt": "What is the difference between sharing a calendar and inviting someone to a single event?",
    "rationale": "Sharing a calendar can expose multiple events according to the granted permissions. An event invitation concerns that event. Check which result the user wants before selecting recipients.",
    "memory": "One event has invitees. A calendar has sharing permissions.",
    "objectives": [],
    "refs": [
      "icloud-mm15eb200ab4"
    ]
  },
  {
    "id": "card-foundations-24",
    "module": "sup060",
    "kind": "flashcard",
    "title": "Find an iCloud Drive file",
    "prompt": "A user sees a file reach iCloud Drive in the browser but cannot see it in Files on an iPad. Which comparison narrows the issue?",
    "rationale": "Confirm that the same account is active, that iCloud Drive is enabled, and that Files is browsing iCloud Drive instead of On My iPad or another provider. A matching browser copy narrows the fault to client location or synchronization.",
    "memory": "Match account, service, and location.",
    "objectives": [],
    "refs": [
      "icloud-mm281e3e7d",
      "support-118443",
      "icloud-mm19ef899373"
    ]
  },
  {
    "id": "dispatch-01",
    "module": "sup110",
    "kind": "ticket",
    "title": "Orchard dispatch · The sealed Mac",
    "prompt": "A remote hire opens a company Mac purchased through the organization's Apple purchasing account. IT cannot touch the machine. The serial appears in purchasing inventory, but there is no management record.",
    "objectives": [
      "sup110-01",
      "sup110-03"
    ],
    "stages": [
      {
        "prompt": "Which evidence would you inspect before shipping a replacement?",
        "options": [
          "The serial's assignment to the correct management service",
          "The assigned work apps shown in the management console",
          "The last check-in for a different Mac in the same order"
        ],
        "answer": 0,
        "explanations": [
          "Assignment connects the purchased Mac to its intended service.",
          "App scope becomes relevant once a device is enrolled. It cannot establish whether Apple will direct this serial to the intended service during setup.",
          "A working peer can reveal a service-wide issue, but cannot confirm how this particular serial is assigned."
        ]
      },
      {
        "prompt": "The serial is assigned properly. The service synchronized it, but shows no enrollment configuration. What needs attention?",
        "options": [
          "The configuration profile for staff Wi-Fi after enrollment",
          "The Automated Device Enrollment configuration for this Mac",
          "The device group that receives the first required app"
        ],
        "answer": 1,
        "explanations": [
          "A managed Wi-Fi profile supplies network settings to an enrolled device. The service still needs instructions for this Mac’s initial enrollment.",
          "Assign the correct enrollment configuration and verify required enrollment and removal settings.",
          "The group controls later app delivery. It does not supply the missing setup-time enrollment configuration."
        ]
      },
      {
        "prompt": "On the next authorized setup, what demonstrates successful deployment?",
        "options": [
          "The Mac appears in the organization’s purchase history",
          "The management console shows a synchronized serial awaiting enrollment",
          "The expected enrollment appeared and the device checked in with the intended service"
        ],
        "answer": 2,
        "explanations": [
          "Purchase history establishes the asset’s origin. It can still appear there without completing enrollment.",
          "Synchronization shows that IT can assign a configuration. It does not show the Mac has contacted the service after setup.",
          "Pair the user's setup observation with the service-side device record."
        ]
      }
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ],
    "rationale": "Assignment connects the purchased Mac to its intended service. Assign the correct enrollment configuration and verify required enrollment and removal settings. Pair the user's setup observation with the service-side device record."
  },
  {
    "id": "dispatch-02",
    "module": "sup110",
    "kind": "ticket",
    "title": "Orchard dispatch · Personal phone, missing work mail",
    "prompt": "A user enrolled a personal phone for work. This morning personal mail works and work mail has disappeared.",
    "objectives": [
      "sup110-02",
      "sup110-04"
    ],
    "stages": [
      {
        "prompt": "What is the highest-value first question?",
        "options": [
          "Can you open the work mail server’s web sign-in page?",
          "What changed in the work account or device-management settings?",
          "Did your employer recently change its mail server certificate?"
        ],
        "answer": 1,
        "explanations": [
          "That can distinguish a service outage from a mail-client issue once you know whether the work account is still configured.",
          "Changes to enrollment can remove the configuration that provided work mail.",
          "A certificate problem can prevent an existing account from connecting. First establish why the work account itself disappeared."
        ]
      },
      {
        "prompt": "The user removed the work enrollment yesterday. What do you do?",
        "options": [
          "Follow the approved reenrollment process and verify mail access",
          "Add the work mailbox manually using its server address",
          "Ask the mail administrator to rebuild the server-side mailbox"
        ],
        "answer": 0,
        "explanations": [
          "Reenrollment can redeliver work settings after identity checks.",
          "Manual setup may be appropriate for a personal mail service. This mailbox depended on managed credentials and settings.",
          "A missing server mailbox needs server evidence. Removing enrollment already explains why its device configuration disappeared."
        ]
      }
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ],
    "rationale": "Changes to enrollment can remove the configuration that provided work mail. Reenrollment can redeliver work settings after identity checks."
  },
  {
    "id": "dispatch-03",
    "module": "sup110",
    "kind": "ticket",
    "title": "Orchard dispatch · App pending",
    "prompt": "A manager assigned a required app to a group. It installs on four of five comparable Macs.",
    "objectives": [
      "sup110-02"
    ],
    "stages": [
      {
        "prompt": "Which test best distinguishes an assignment issue from a deployment failure?",
        "options": [
          "Compare the app’s hardware requirements with this Mac’s configuration",
          "Compare free disk space on the five Macs",
          "Check this Mac's group membership, assignment and reported install status"
        ],
        "answer": 2,
        "explanations": [
          "Compatibility helps explain a failed installation after delivery. It cannot show whether the service assigned the app to this Mac.",
          "Storage can explain an installation failure. Assignment and install status first distinguish a failed install from a missing assignment.",
          "The four working peers provide a useful baseline for scope, license and device status."
        ]
      },
      {
        "prompt": "The affected Mac never received the assignment. Its inventory shows a different department tag. Next action?",
        "options": [
          "Retry the installer from the service’s deployment history",
          "Correct the verified scope and confirm a new install status",
          "Review the app’s package signature and installer logs"
        ],
        "answer": 1,
        "explanations": [
          "A retry is useful after an assigned installation fails. The device has no assignment to retry.",
          "Correct the authoritative assignment and confirm both delivery status and the user's launch test.",
          "A bad package can fail on a recipient. This Mac has not been selected to receive it."
        ]
      }
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ],
    "rationale": "The four working peers provide a useful baseline for scope, license and device status. Correct the authoritative assignment and confirm both delivery status and the user's launch test."
  },
  {
    "id": "practicum-110-01",
    "module": "sup110",
    "kind": "ticket",
    "title": "A managed setting with no menu",
    "prompt": "A supervised iPad has AirDrop turned off. A coworker can use AirDrop on an otherwise identical supervised iPad. Tell the first-line technician what supervision establishes, what it leaves open, and which record to request.",
    "rationale": "Supervision makes certain restrictions available to IT. It does not tell you which restrictions were applied to a particular device. Compare the devices’ actual management configurations and assignments and look for the AirDrop restriction. Verify device identifiers before changing any policy.",
    "memory": "Supervision permits controls. Assignment selects them.",
    "objectives": [
      "sup110-01",
      "sup110-02"
    ],
    "refs": [
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09"
    ]
  },
  {
    "id": "lab-sup110",
    "module": "sup110",
    "kind": "lab",
    "title": "Read a simulated configuration profile",
    "objectives": [
      "sup110-01",
      "sup110-02",
      "sup110-04"
    ],
    "refs": [
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09"
    ],
    "prompt": "1. On iPhone or iPad, look under Settings → General → VPN & Device Management for installed profiles. A personal device can have none.\n2. Simulate a personally owned iPhone with User Enrollment. Its profile lists a work Wi-Fi network, a managed mail account, and work certificates.\n3. Predict the impact of unenrollment on work connectivity and private photos. Write one check a technician could use to confirm the cause of a new mail problem.",
    "rationale": "The work profile and associated managed settings and credentials are removed on unenrollment. Personal photos remain. Confirm the enrollment/profile is present and whether the work account or certificate is still installed before resetting a network password.",
    "memory": "Map each work service to the profile that supplied it."
  },
  {
    "id": "5",
    "module": "sup110",
    "kind": "lab",
    "title": "Inspect Mac enrollment",
    "prompt": "On your Mac, open Terminal and run profiles status -type enrollment. Record the result. Do not change enrollment.",
    "options": [],
    "answer": null,
    "rationale": "This command reports enrollment status, including whether enrollment is via automated enrollment and whether MDM enrollment exists. Output varies by system.",
    "objectives": [
      "sup110-01"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "check-sup110",
    "module": "sup110",
    "kind": "choice",
    "title": "The profile disappeared",
    "objectives": [
      "sup110-01",
      "sup110-02",
      "sup110-04"
    ],
    "refs": [
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09"
    ],
    "prompt": "After unenrolling a personally owned iPhone, work mail and certificate-based Wi-Fi no longer work. Personal photos are intact. Which explanation best fits all three observations?",
    "options": [
      "The device was remotely erased",
      "The radio failed",
      "The personal Apple Account was disabled",
      "The managed configuration and credentials were removed"
    ],
    "answer": 3,
    "explanations": [
      "A successful full erase would also remove the local personal content.",
      "A radio failure does not explain loss of a managed account and certificate.",
      "This does not specifically explain the missing organization configuration.",
      "Unenrollment can remove work accounts and credentials while personal data remains on a user-enrolled device."
    ],
    "rationale": "A change that affects several work-only services can have one common cause: the enrollment that delivered their configuration.",
    "memory": "Map each work service to the profile that supplied it."
  },
  {
    "id": "0",
    "module": "sup110",
    "kind": "choice",
    "title": "Orchard Technologies: enrollment",
    "prompt": "A company-owned Mac must enroll during Setup Assistant, with nonremovable management and no hands-on IT setup. Which method?",
    "options": [
      "User Enrollment",
      "Account-driven Device Enrollment",
      "Automated Device Enrollment",
      "Profile-based Device Enrollment"
    ],
    "answer": 2,
    "rationale": "Automated Device Enrollment supports this workflow when the device is assigned to the MDM service and enrollment settings require management. Memory: automated = organization-owned, assigned, setup-time.",
    "objectives": [
      "sup110-03"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "1",
    "module": "sup110",
    "kind": "choice",
    "title": "Device assignment",
    "prompt": "A newly purchased Mac appears in organizational inventory but does not receive the intended enrollment configuration. What should you check first?",
    "options": [
      "FileVault recovery key",
      "Assignment to the correct MDM service and enrollment configuration",
      "Screen Time",
      "AirDrop"
    ],
    "answer": 1,
    "rationale": "Check assignment and the MDM enrollment configuration before troubleshooting unrelated settings.",
    "objectives": [
      "sup110-03"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "3",
    "module": "sup110",
    "kind": "choice",
    "title": "Missing corporate app",
    "prompt": "An employee reports that a required app is missing on a managed Mac. Internet works. What is your best initial action?",
    "options": [
      "Erase the Mac",
      "Disable SIP",
      "Check enrollment, app assignment and management status",
      "Replace the router"
    ],
    "answer": 2,
    "rationale": "Verify management status and app assignment, licensing and installation status before making disruptive changes.",
    "objectives": [
      "sup110-02"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "11",
    "module": "sup110",
    "kind": "boolean",
    "title": "Spot the mistake",
    "prompt": "A technician says: APNs carries all MDM commands and app packages directly to the device. Is this accurate?",
    "options": [
      "True",
      "False"
    ],
    "answer": 1,
    "rationale": "False. APNs is a notification mechanism; the device communicates with the management service over HTTPS.",
    "objectives": [
      "sup110-02"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "checkpoint-sup110-01",
    "module": "sup110",
    "kind": "short",
    "title": "Find the configuration profiles installed on a device",
    "prompt": "A technician says an iPad is managed because it has a work email account. Where would you look for stronger evidence?",
    "rationale": "Open Settings > General > VPN & Device Management and inspect the enrollment or configuration profiles. A mail account alone cannot establish enrollment. On a Mac, use System Settings > General > Device Management.",
    "objectives": [
      "sup110-01"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "checkpoint-sup110-02",
    "module": "sup110",
    "kind": "short",
    "title": "Tell which settings and capabilities IT controls",
    "prompt": "A managed iPhone joins the staff network automatically. How could you check whether IT supplied the Wi-Fi settings?",
    "rationale": "Inspect the installed management profile and its payloads for a Wi-Fi configuration matching the staff network. Use the management service’s assigned configurations to confirm the source if device details are limited.",
    "objectives": [
      "sup110-02"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "checkpoint-sup110-03",
    "module": "sup110",
    "kind": "short",
    "title": "Explain how enrollment changes the setup screens a user sees",
    "prompt": "A new corporate Mac skips screens shown on a colleague’s personal Mac. What should the help desk check before recommending a reinstall?",
    "rationale": "Verify the Mac’s assignment and its Automated Device Enrollment configuration. IT can select Setup Assistant panes to skip. Skipping a pane does not by itself prohibit the feature after setup.",
    "objectives": [
      "sup110-03"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "checkpoint-sup110-04",
    "module": "sup110",
    "kind": "short",
    "title": "Trace what a personally owned device loses when management ends",
    "prompt": "A contractor removes User Enrollment from a personal iPad. Personal photos are present, but the staff VPN and work documents disappear. What ties the symptoms together?",
    "rationale": "Unenrollment removes managed configurations and organizational data associated with the enrollment. Verify the device’s enrollment status and follow the organization’s approved reenrollment process if access should continue.",
    "objectives": [
      "sup110-04"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "practicum-110-20",
    "module": "sup110",
    "kind": "short",
    "title": "Explain a supervised iPad with no installed work app",
    "prompt": "A trainee thinks a supervised iPad must have every company app. Explain three separate checks that can make sense of a missing app.",
    "rationale": "Supervision permits additional control. Active enrollment supplies a management channel. The app must also be assigned appropriately and its installation must succeed. Inspect each fact independently, then retest whether the app arrives.",
    "memory": "Supervision, enrollment, and assignment answer different questions.",
    "objectives": [
      "sup110-01",
      "sup110-02"
    ],
    "refs": [
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09"
    ]
  },
  {
    "id": "2",
    "module": "sup110",
    "kind": "short",
    "title": "APNs and DDM",
    "prompt": "Explain how an MDM service can notify a device and how declarative management differs from traditional command-driven management.",
    "options": [],
    "answer": null,
    "rationale": "APNs signals the device to contact its MDM service; management communication uses HTTPS. DDM lets devices apply declarations and report status proactively. Memory: APNs rings; HTTPS delivers; DDM acts.",
    "objectives": [
      "sup110-02"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "10",
    "module": "sup110",
    "kind": "short",
    "title": "Teach enrollment",
    "prompt": "Explain User Enrollment versus Device Enrollment versus Automated Device Enrollment in plain English.",
    "options": [],
    "answer": null,
    "rationale": "User Enrollment emphasizes privacy and separation for personally owned devices. Device Enrollment manages more of the device. Automated Device Enrollment streamlines organizational device setup and supports supervision and required enrollment.",
    "objectives": [
      "sup110-02"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "recall-sup110-01",
    "module": "sup110",
    "kind": "flashcard",
    "title": "Where can you establish that a Mac has a management enrollment?",
    "prompt": "Where can you establish that a Mac has a management enrollment?",
    "rationale": "In System Settings, find Device Management and inspect the enrollment information. In Terminal, profiles status -type enrollment provides a second read-only check. Seeing an ordinary configuration profile alone does not establish MDM enrollment.",
    "objectives": [
      "sup110-01"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "recall-sup110-02",
    "module": "sup110",
    "kind": "flashcard",
    "title": "What two pieces of evidence connect a restriction to an organization?",
    "prompt": "What two pieces of evidence connect a restriction to an organization?",
    "rationale": "Identify the managed payload or declaration that describes the setting, then check whether it applies to this device or user. A grayed-out setting alone has several possible causes.",
    "objectives": [
      "sup110-02"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "recall-sup110-03",
    "module": "sup110",
    "kind": "flashcard",
    "title": "Why could two newly purchased company Macs show different setup panes?",
    "prompt": "Why could two newly purchased company Macs show different setup panes?",
    "rationale": "Their assigned enrollment configurations can specify different Setup Assistant panes. Compare assignment, configuration and network reachability using the device identifiers.",
    "objectives": [
      "sup110-03"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "recall-sup110-04",
    "module": "sup110",
    "kind": "flashcard",
    "title": "What can disappear when a personal iPhone unenrolls from work management?",
    "prompt": "What can disappear when a personal iPhone unenrolls from work management?",
    "rationale": "Managed credentials, profiles and organizational data or apps associated with the enrollment can be removed. Confirm the enrollment type and managed resource involved before interpreting an access failure.",
    "objectives": [
      "sup110-04"
    ],
    "refs": [
      "source-2eed2eadfa0716",
      "platform-support-sup070f1d5d1",
      "platform-support-supc27b57b09",
      "platform-support-sup1a5733dce"
    ]
  },
  {
    "id": "dispatch-04",
    "module": "sup120",
    "kind": "ticket",
    "title": "Accounts desk · Two identities",
    "prompt": "An employee's personal iCloud Drive works. A work file stored under the Managed Apple Account is missing on a second device.",
    "objectives": [
      "sup120-01",
      "sup120-03",
      "sup120-04"
    ],
    "stages": [
      {
        "prompt": "Which comparison isolates the account boundary?",
        "options": [
          "Compare account, service access and managed-app context on both devices",
          "Compare free device storage and recent sync times on both devices",
          "Compare the version of the Files app and the network used on each device"
        ],
        "answer": 0,
        "explanations": [
          "This compares the work context that owns the file.",
          "Capacity and timing can explain delayed downloads after you know the same work account and service own the file.",
          "Those details help investigate a client or transport fault. They do not establish which account’s storage is in view."
        ]
      },
      {
        "prompt": "IT confirms the work service was restricted for this user group. What closes the case?",
        "options": [
          "The management console shows the revised policy as assigned",
          "The user can sign in successfully to the work account",
          "The authorized work service can retrieve and update the intended file"
        ],
        "answer": 2,
        "explanations": [
          "Assignment is an important intermediate check. It cannot prove the employee’s device received the policy and can access the work file.",
          "Authentication can succeed while access to one iCloud service or shared file remains restricted.",
          "Test the user's actual work task after the intended policy change."
        ]
      }
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-depdebc08867",
      "platform-support-sup96ad2a3a6"
    ],
    "rationale": "This compares the work context that owns the file. Test the user's actual work task after the intended policy change."
  },
  {
    "id": "lab-sup120",
    "module": "sup120",
    "kind": "lab",
    "title": "Trace ownership of work and personal files",
    "objectives": [
      "sup120-01",
      "sup120-02",
      "sup120-03"
    ],
    "refs": [
      "platform-support-depdebc08867",
      "platform-support-sup96ad2a3a6"
    ],
    "prompt": "1. Simulate a user with User Enrollment, a Managed Apple Account for work, and a personal Apple Account.\n2. Sketch two columns. Put a file saved in the organization’s managed iCloud Drive in one and a personal iCloud Drive file in the other.\n3. The user changes jobs. Explain whose policies govern each account and what you would confirm before moving any work files.",
    "rationale": "The organization controls the Managed Apple Account and which services it can use. A personal account belongs to its user. With User Enrollment, work data is separated from personal data. Confirm the account where the file is stored and the organization’s transfer policy.",
    "memory": "Follow the account that owns the file."
  },
  {
    "id": "check-sup120",
    "module": "sup120",
    "kind": "multi",
    "title": "The same model shows different services",
    "objectives": [
      "sup120-01",
      "sup120-03",
      "sup120-04"
    ],
    "refs": [
      "platform-support-depdebc08867",
      "platform-support-sup96ad2a3a6"
    ],
    "prompt": "A Managed Apple Account can sign in, but an iCloud feature is unavailable. A colleague using a personal account on the same iPhone model can use it. Select the two strongest initial checks.",
    "options": [
      "Whether the service supports Managed Apple Accounts",
      "Whether the personal account can be renamed to the work address",
      "Whether the organization has enabled the service for this account",
      "Whether changing the screen auto-lock interval restores access"
    ],
    "answer": [
      0,
      2
    ],
    "explanations": [
      "A supported personal service may have different availability for organizational identities.",
      "Renaming an identity does not grant organizational service access.",
      "Management can further constrain an otherwise supported service.",
      "The auto-lock interval controls display locking rather than service entitlement."
    ],
    "rationale": "Separate the service’s account-type eligibility from organization policy.",
    "memory": "Follow the account that owns the file."
  },
  {
    "id": "checkpoint-sup120-01",
    "module": "sup120",
    "kind": "short",
    "title": "Identify who owns and administers each kind of Apple Account",
    "prompt": "A teacher asks whether their school can reset both the school-issued account password and their personal account password. Who controls each account?",
    "rationale": "The organization administers its Managed Apple Account, potentially through its identity provider. The user controls their personal Apple Account and its recovery methods. Identify which sign-in failed before choosing a recovery path.",
    "objectives": [
      "sup120-01"
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-depdebc08867"
    ]
  },
  {
    "id": "checkpoint-sup120-02",
    "module": "sup120",
    "kind": "short",
    "title": "Trace work and personal data when two account types coexist",
    "prompt": "A personally owned iPhone uses User Enrollment, a personal Apple Account, and a work account. How would you determine whether a document belongs in the work or personal container?",
    "rationale": "Identify the account, app, and storage location that created or saved the document. With User Enrollment, managed data is separated from personal data. A shared device screen does not imply shared ownership or administrative access.",
    "objectives": [
      "sup120-02"
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-depdebc08867",
      "platform-support-sup96ad2a3a6"
    ]
  },
  {
    "id": "checkpoint-sup120-03",
    "module": "sup120",
    "kind": "short",
    "title": "Compare service availability for personal and organization-issued accounts",
    "prompt": "A worker can use an Apple service with a personal account but cannot use it with a work account on the same iPad. What evidence would you request?",
    "rationale": "Check whether Apple supports that service for Managed Apple Accounts and whether the organization permits it for this user and device. Successful personal sign-in helps isolate the issue to the work account or its policy.",
    "objectives": [
      "sup120-03"
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-depdebc08867",
      "platform-support-sup96ad2a3a6"
    ]
  },
  {
    "id": "checkpoint-sup120-04",
    "module": "sup120",
    "kind": "short",
    "title": "Recognize which iCloud features an organization can manage",
    "prompt": "iCloud Drive works for one employee but is unavailable to another using a work account. Where should IT look before resetting the iPad?",
    "rationale": "Confirm the signed-in account and review organizational access to iCloud services for that role or group, plus device management restrictions. Compare a working user under the same policy.",
    "objectives": [
      "sup120-04"
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-sup96ad2a3a6"
    ]
  },
  {
    "id": "practicum-120-02",
    "module": "sup120",
    "kind": "short",
    "title": "Explain the two sign-ins to a new employee",
    "prompt": "A new hire signs in to a work app with a company identity and assumes this automatically signed their entire iPad into the work Apple Account. Explain a test that would distinguish the two sessions.",
    "rationale": "Check which account is signed in at the device level, whether the device is enrolled, and which identity the app itself shows. An app can use its own sign-in or a federated identity. Those screens are stronger evidence than a familiar email address appearing in one app.",
    "memory": "Ask where the sign-in happened.",
    "objectives": [
      "sup120-01",
      "sup120-02"
    ],
    "refs": [
      "platform-support-depdebc08867",
      "platform-support-sup96ad2a3a6"
    ]
  },
  {
    "id": "recall-sup120-01",
    "module": "sup120",
    "kind": "flashcard",
    "title": "Who handles recovery when a worker loses access to their organization-issued Apple Account?",
    "prompt": "Who handles recovery when a worker loses access to their organization-issued Apple Account?",
    "rationale": "Follow the organization's identity workflow. A federated account may require the identity provider, while an organization-managed password may require an authorized administrator.",
    "objectives": [
      "sup120-01"
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-depdebc08867"
    ]
  },
  {
    "id": "recall-sup120-02",
    "module": "sup120",
    "kind": "flashcard",
    "title": "A work document and a personal photo live on one device. What determines their management boundary?",
    "prompt": "A work document and a personal photo live on one device. What determines their management boundary?",
    "rationale": "The enrollment method, account, managed app and organizational data policies determine what is controlled. Identify where each item was created or stored.",
    "objectives": [
      "sup120-02"
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-depdebc08867",
      "platform-support-sup96ad2a3a6"
    ]
  },
  {
    "id": "recall-sup120-03",
    "module": "sup120",
    "kind": "flashcard",
    "title": "Does signing into a Managed Apple Account guarantee access to every personal Apple service?",
    "prompt": "Does signing into a Managed Apple Account guarantee access to every personal Apple service?",
    "rationale": "No. Check Apple's managed-account service availability and the organization's settings for the particular service. Reachability and a valid password do not establish entitlement.",
    "objectives": [
      "sup120-03"
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-depdebc08867",
      "platform-support-sup96ad2a3a6"
    ]
  },
  {
    "id": "recall-sup120-04",
    "module": "sup120",
    "kind": "flashcard",
    "title": "Two users see different iCloud features on identical managed devices. What should you compare?",
    "prompt": "Two users see different iCloud features on identical managed devices. What should you compare?",
    "rationale": "Compare account type, organizational permissions, management restrictions and the specific iCloud feature on each device.",
    "objectives": [
      "sup120-04"
    ],
    "refs": [
      "source-effde95024be4e",
      "platform-support-sup96ad2a3a6"
    ]
  },
  {
    "id": "dispatch-05",
    "module": "sup130",
    "kind": "ticket",
    "title": "Setup desk · The missing pane",
    "prompt": "A company iPad skips a setup question that appears on a personally owned iPad of the same model. Setup otherwise completes.",
    "objectives": [
      "sup130-01"
    ],
    "stages": [
      {
        "prompt": "What is the most specific evidence to collect?",
        "options": [
          "Compare the installed iPadOS builds on the two devices",
          "Expected Setup Assistant panes in the enrollment configuration",
          "Review activation connectivity on the corporate Wi-Fi network"
        ],
        "answer": 1,
        "explanations": [
          "Software version can change available panes. The enrollment configuration more directly shows whether IT deliberately skipped this particular pane.",
          "Managed setup can omit selected panes according to organization policy.",
          "Activation connectivity matters when setup stops. This iPad completed setup and skipped a specific question."
        ]
      },
      {
        "prompt": "The organization intentionally skips that pane. What should the handoff explain?",
        "options": [
          "How the intended policy affects setup and where the setting can be managed afterward, if allowed",
          "How to register the iPad with the activation service again",
          "How to migrate settings from the personal iPad as the next setup step"
        ],
        "answer": 0,
        "explanations": [
          "This connects the observed experience to a verified policy.",
          "Repeat activation helps some activation failures. The organization confirmed the device completed its intended setup sequence.",
          "Migration transfers eligible content and settings. It does not explain a pane that organizational policy intentionally omitted."
        ]
      }
    ],
    "refs": [
      "source-f42a0907b6c02a",
      "platform-support-supde0ebbba6"
    ],
    "rationale": "Managed setup can omit selected panes according to organization policy. This connects the observed experience to a verified policy."
  },
  {
    "id": "practicum-130-03",
    "module": "sup130",
    "kind": "ticket",
    "title": "The missing photos during setup",
    "prompt": "A new employee stopped an iPhone-to-iPhone transfer, then saw an almost empty photo library on the replacement. The old iPhone still has the originals. Give the employee a safe decision before anyone erases either phone.",
    "rationale": "Keep the old iPhone intact. Establish whether Photos is synced to iCloud, whether the transfer completed, and which account and backup were used on the new phone. Verify a sample of the photos on the destination before deciding whether a repeat migration is needed.",
    "memory": "Keep the source until the destination is verified.",
    "objectives": [
      "sup130-01"
    ],
    "refs": [
      "platform-support-supde0ebbba6",
      "icloud-mm8b32f3ae27"
    ]
  },
  {
    "id": "lab-sup130",
    "module": "sup130",
    "kind": "lab",
    "title": "Triage a setup failure from two clues",
    "objectives": [
      "sup130-01"
    ],
    "refs": [
      "platform-support-supde0ebbba6"
    ],
    "prompt": "1. Simulate an iPad that reports it could not activate during initial setup. Note the exact stage, network in use, and error wording.\n2. Compare two observations. On the guest network, devices require a web sign-in. On a known-good unrestricted Wi-Fi network, activation succeeds.\n3. Write the next investigation and a one-line handoff to the network administrator.",
    "rationale": "The comparison isolates a network-dependent activation failure. Inspect how a device in Setup Assistant can reach activation services on the guest network and how the captive portal is handled. Record both test results before assigning a specific cause.",
    "memory": "The same device on a second network is a useful control."
  },
  {
    "id": "check-sup130",
    "module": "sup130",
    "kind": "choice",
    "title": "A missing setup pane",
    "objectives": [
      "sup130-01"
    ],
    "refs": [
      "platform-support-supde0ebbba6"
    ],
    "prompt": "A company iPad activates and reaches the Home Screen. Setup Assistant skipped a pane seen on an identical personal iPad. What would you check first?",
    "options": [
      "Which Setup Assistant panes the organization configured its enrollment service to skip",
      "Whether the battery supports fast charging",
      "Whether the absence proves iPadOS is corrupt",
      "Whether the user has enough iCloud storage"
    ],
    "answer": 0,
    "explanations": [
      "Automated setup can intentionally omit selected panes.",
      "Charging capability does not determine the organization’s setup screens.",
      "Successful setup with one skipped pane is consistent with management configuration.",
      "Storage capacity does not identify which setup panes management presents."
    ],
    "rationale": "Establish whether the observed setup flow matches the assigned management configuration.",
    "memory": "The same device on a second network is a useful control."
  },
  {
    "id": "checkpoint-sup130-01",
    "module": "sup130",
    "kind": "short",
    "title": "Isolate the step blocking initial iPhone or iPad setup",
    "prompt": "During setup, an organization-owned iPad reaches Remote Management and then fails. What details distinguish an enrollment problem from an activation problem?",
    "rationale": "Record the exact failing screen, error, time, and network. Reaching Remote Management directs attention to device assignment, management service connectivity, and required work credentials. An earlier activation error calls for a different investigation.",
    "objectives": [
      "sup130-01"
    ],
    "refs": [
      "source-f42a0907b6c02a",
      "platform-support-supde0ebbba6"
    ]
  },
  {
    "id": "recall-sup130-01",
    "module": "sup130",
    "kind": "flashcard",
    "title": "Which single question most quickly narrows an iPhone setup ticket?",
    "prompt": "Which single question most quickly narrows an iPhone setup ticket?",
    "rationale": "“What is the exact screen or message where setup stops?” Activation, data transfer and remote management involve different services and leave different evidence.",
    "objectives": [
      "sup130-01"
    ],
    "refs": [
      "source-f42a0907b6c02a",
      "platform-support-supde0ebbba6"
    ]
  },
  {
    "id": "dispatch-06",
    "module": "sup140",
    "kind": "ticket",
    "title": "Backup desk · Two different passwords",
    "prompt": "A departing employee has both an iCloud backup and an encrypted Finder backup. On a replacement iPhone the local restore prompts for a password.",
    "objectives": [
      "sup140-01",
      "sup140-02",
      "sup140-03"
    ],
    "stages": [
      {
        "prompt": "Which detail identifies the needed credential?",
        "options": [
          "The password originally set to encrypt the Finder backup",
          "The passcode used to unlock the source iPhone",
          "The Apple Account credential used for the iCloud backup"
        ],
        "answer": 0,
        "explanations": [
          "The local backup has its own encryption credential.",
          "A device passcode authorizes certain on-device operations. The previously encrypted computer backup has its own password.",
          "That credential belongs to the cloud restore path. This prompt is specifically for the encrypted Finder copy."
        ]
      },
      {
        "prompt": "The backup password cannot be recovered through approved storage. What evidence do you seek before choosing another restore source?",
        "options": [
          "Whether Finder still lists the locked backup under Manage Backups",
          "The latest verified iCloud backup and the account that can access it",
          "The last time the Mac itself completed a Time Machine backup"
        ],
        "answer": 1,
        "explanations": [
          "The listing confirms the copy exists. Its presence cannot make it a usable alternate source without the encryption password.",
          "Confirm available recovery points, eligibility and the user's priorities before selecting a different copy.",
          "That might help locate another computer backup, but copying the same encrypted archive preserves its password requirement."
        ]
      }
    ],
    "refs": [
      "source-23ff247d06b873",
      "platform-support-sup77a8281a3",
      "platform-support-supd99445260",
      "platform-support-sup6855357bc",
      "platform-support-sup8f27c9593"
    ],
    "rationale": "The local backup has its own encryption credential. Confirm available recovery points, eligibility and the user's priorities before selecting a different copy."
  },
  {
    "id": "practicum-140-04",
    "module": "sup140",
    "kind": "ticket",
    "title": "Yesterday’s backup, today’s contacts",
    "prompt": "After restoring yesterday’s iPad backup, a user sees a contact they added this morning. They think the backup date must be wrong. How can both observations be true, and what would you check?",
    "rationale": "Contacts can synchronize from iCloud or another account after a restore. Check which account contains the contact, whether Contacts is enabled, and the backup timestamp separately. A synced item’s arrival time is poor evidence for the age of the restored backup.",
    "memory": "A restored snapshot can be followed by fresh synchronization.",
    "objectives": [
      "sup140-01",
      "sup140-03"
    ],
    "refs": [
      "platform-support-sup6855357bc",
      "icloud-mm085db3a8d6",
      "icloud-mm79e57c3594"
    ]
  },
  {
    "id": "lab-sup140",
    "module": "sup140",
    "kind": "lab",
    "title": "Compare two backup records",
    "objectives": [
      "sup140-01",
      "sup140-02",
      "sup140-03"
    ],
    "refs": [
      "platform-support-sup77a8281a3",
      "platform-support-sup6855357bc",
      "platform-support-supd99445260",
      "platform-support-sup8f27c9593"
    ],
    "prompt": "1. Inspect the iCloud Backup status on an iPhone or iPad, or use this sample: last successful backup Tuesday at 08:00.\n2. Compare a sample Finder record: encrypted local backup Wednesday at 14:00. A document was created Wednesday at noon and stored only inside an app that participates in backup.\n3. Explain which backup might contain the document, what credential that restore needs, and how separately synced documents change your reasoning.",
    "rationale": "Only the Wednesday Finder backup was made after the document was created. An encrypted local backup requires its own backup password. Data synced separately through iCloud may return through the relevant sync service after sign-in. A timestamp alone cannot prove that any particular file is in a backup.",
    "memory": "Check time, inclusion, and access to the backup."
  },
  {
    "id": "check-sup140",
    "module": "sup140",
    "kind": "choice",
    "title": "A restore asks for an unfamiliar password",
    "objectives": [
      "sup140-01",
      "sup140-03"
    ],
    "refs": [
      "platform-support-supd99445260",
      "platform-support-sup8f27c9593"
    ],
    "prompt": "Finder lists an encrypted backup from last week. During restore it asks for the backup password. Which statement is accurate?",
    "options": [
      "The current iPhone passcode always unlocks the backup",
      "An Apple Account password reset decrypts every earlier backup",
      "This backup requires the encryption password used for it",
      "The application-specific password for iCloud Mail will work"
    ],
    "answer": 2,
    "explanations": [
      "A backup password is a separate credential even if a user chose identical text.",
      "Account recovery does not replace an encrypted local backup’s password.",
      "Encrypted computer backups use the password chosen for that backup.",
      "An app-specific sign-in credential is unrelated to Finder backup encryption."
    ],
    "rationale": "A backup can exist and still be unusable without its encryption password.",
    "memory": "Check time, inclusion, and access to the backup."
  },
  {
    "id": "checkpoint-sup140-01",
    "module": "sup140",
    "kind": "short",
    "title": "Choose between a cloud backup and a computer backup",
    "prompt": "A traveler has a Mac, limited iCloud space, and needs saved passwords included in an iPhone backup. What would you choose?",
    "rationale": "Make an encrypted local backup in Finder, retain its encryption password, and verify the backup date. A computer backup must be encrypted to include items such as saved passwords and Health data.",
    "objectives": [
      "sup140-01"
    ],
    "refs": [
      "source-23ff247d06b873",
      "platform-support-sup77a8281a3",
      "platform-support-supd99445260"
    ]
  },
  {
    "id": "checkpoint-sup140-02",
    "module": "sup140",
    "kind": "short",
    "title": "Identify obstacles to creating a mobile-device backup",
    "prompt": "An iPad with 30 GB free locally says its iCloud backup cannot finish because storage is full. What capacity would you compare?",
    "rationale": "Compare the estimated next backup size with available iCloud storage. Device free space and iCloud capacity are separate. Check network connectivity and the last successful backup before choosing another backup destination.",
    "objectives": [
      "sup140-02"
    ],
    "refs": [
      "source-23ff247d06b873",
      "platform-support-sup77a8281a3",
      "platform-support-supd99445260"
    ]
  },
  {
    "id": "checkpoint-sup140-03",
    "module": "sup140",
    "kind": "short",
    "title": "Troubleshoot restoration from an iCloud or Mac backup",
    "prompt": "Finder lists the right encrypted backup but asks for a password that differs from the current iPhone passcode. What credential matters?",
    "rationale": "The local backup encryption password is required to restore that backup. Check the user’s saved credentials through an authorized route. Resetting a backup password for future backups does not unlock an existing encrypted backup.",
    "objectives": [
      "sup140-03"
    ],
    "refs": [
      "source-23ff247d06b873",
      "platform-support-sup6855357bc",
      "platform-support-sup8f27c9593"
    ]
  },
  {
    "id": "recall-sup140-01",
    "module": "sup140",
    "kind": "flashcard",
    "title": "Which iPhone backup choice on a Mac protects the backup with a separate password?",
    "prompt": "Which iPhone backup choice on a Mac protects the backup with a separate password?",
    "rationale": "Encrypt local backup in Finder. Secure the backup password so the encrypted backup can be restored. This option also allows inclusion of additional sensitive data such as Health data.",
    "objectives": [
      "sup140-01"
    ],
    "refs": [
      "source-23ff247d06b873",
      "platform-support-sup77a8281a3",
      "platform-support-supd99445260"
    ]
  },
  {
    "id": "recall-sup140-02",
    "module": "sup140",
    "kind": "flashcard",
    "title": "A phone shows plenty of free space but iCloud Backup fails for capacity. Which figure matters?",
    "prompt": "A phone shows plenty of free space but iCloud Backup fails for capacity. Which figure matters?",
    "rationale": "Compare the next backup size with available iCloud storage. Device storage and iCloud capacity are different pools.",
    "objectives": [
      "sup140-02"
    ],
    "refs": [
      "source-23ff247d06b873",
      "platform-support-sup77a8281a3",
      "platform-support-supd99445260"
    ]
  },
  {
    "id": "recall-sup140-03",
    "module": "sup140",
    "kind": "flashcard",
    "title": "Which credential opens an encrypted Finder backup during a restore?",
    "prompt": "Which credential opens an encrypted Finder backup during a restore?",
    "rationale": "The password set for the encrypted local backup. An Apple Account password change does not reset that backup password.",
    "objectives": [
      "sup140-03"
    ],
    "refs": [
      "source-23ff247d06b873",
      "platform-support-sup6855357bc",
      "platform-support-sup8f27c9593"
    ]
  },
  {
    "id": "dispatch-07",
    "module": "sup150",
    "kind": "ticket",
    "title": "Recovery desk · Interrupted update",
    "prompt": "A personal iPhone displays the recovery screen after losing power during an update. The owner wants to preserve photos.",
    "objectives": [
      "sup150-01",
      "sup150-02",
      "sup150-03"
    ],
    "stages": [
      {
        "prompt": "Finder offers Update and Restore. Which should you discuss first?",
        "options": [
          "Restore from Finder and then look for a cloud photo library",
          "Update and confirm available backups",
          "Back up the iPhone in Finder while it is on the recovery screen"
        ],
        "answer": 1,
        "explanations": [
          "Restore erases local data. First establish the available recovery copies and try the offered data-preserving option when appropriate.",
          "Update attempts an OS reinstall with data retention, and backup status informs further decisions.",
          "Finder can make backups when the device starts normally and authorizes access. The recovery screen offers Update or Restore, so verify any existing backup separately."
        ]
      },
      {
        "prompt": "Update fails repeatedly. What determines whether to proceed with a restore?",
        "options": [
          "The device’s eligibility for the current signed operating system",
          "Whether the same error also occurs on a second computer",
          "Verified recovery copies and the owner's informed authorization"
        ],
        "answer": 2,
        "explanations": [
          "Compatibility helps assess whether a restore can run. It does not tell you what data will survive or whether the owner accepts the loss.",
          "A second computer can help isolate a repeated update failure. It cannot establish permission to erase the owner’s data.",
          "A restore is a distinct destructive decision; establish what can be recovered first."
        ]
      }
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-sup5ad76a73c",
      "platform-support-sup1dadec5f0",
      "platform-support-sup29f947d4b",
      "platform-support-supd618b97bb"
    ],
    "rationale": "Update attempts an OS reinstall with data retention, and backup status informs further decisions. A restore is a distinct destructive decision; establish what can be recovered first."
  },
  {
    "id": "lab-sup150",
    "module": "sup150",
    "kind": "lab",
    "title": "Choose a recovery path without touching the device",
    "objectives": [
      "sup150-01",
      "sup150-02",
      "sup150-03",
      "sup150-04"
    ],
    "refs": [
      "platform-support-sup5ad76a73c",
      "platform-support-sup1dadec5f0",
      "platform-support-sup29f947d4b",
      "platform-support-supd618b97bb"
    ],
    "prompt": "1. Run a tabletop exercise. An iPad that failed during an update now shows the connect-to-computer screen. Its only copy of a work document may still be on the device.\n2. Write the Finder action you would prefer first when offered Update or Restore. Record the impact of each choice.\n3. Use Apple’s revive article to add the tool used to attempt a revive and the condition that would make an erase acceptable.",
    "rationale": "Finder’s Update attempts to reinstall iPadOS while retaining data. Apple Configurator can attempt a revive in supported cases. Restore erases the device and reinstalls its operating system. Reassess backup availability and obtain the owner’s approval before a destructive recovery.",
    "memory": "Choose the recovery path by its data impact."
  },
  {
    "id": "check-sup150",
    "module": "sup150",
    "kind": "choice",
    "title": "Two identical-looking recovery buttons",
    "objectives": [
      "sup150-01",
      "sup150-03"
    ],
    "refs": [
      "platform-support-sup5ad76a73c",
      "platform-support-sup1dadec5f0",
      "platform-support-supd618b97bb"
    ],
    "prompt": "Finder offers Update and Restore for an iPad in recovery mode after an interrupted update. The owner wants to preserve local files. Which choice aligns with that goal first?",
    "options": [
      "Restore, because recovery mode makes both options non-destructive",
      "Update, because it attempts to reinstall iPadOS while retaining data",
      "Erase All Content and Settings, then try Update",
      "Restore, because Finder automatically backs up before every recovery restore"
    ],
    "answer": 1,
    "explanations": [
      "Restore erases the device and reinstalls the OS.",
      "This attempts to recover the operating system before considering an erase.",
      "Erasing first discards the data the owner is trying to preserve.",
      "Recovery restore does not guarantee that a fresh backup can be made."
    ],
    "rationale": "Entering recovery mode and authorizing an erase are separate decisions.",
    "memory": "Choose the recovery path by its data impact."
  },
  {
    "id": "practicum-150-05",
    "module": "sup150",
    "kind": "sequence",
    "title": "A recovery download outlasts the recovery screen",
    "prompt": "An iPhone needs a computer-based update. The software download takes longer than 15 minutes and the iPhone leaves the recovery screen. Put the remaining actions in order.",
    "rationale": "Apple advises letting the download finish first. Return the iPhone to recovery mode using that model’s steps, select the appropriate update in Finder, then verify normal startup and the user’s content. Restarting the download repeatedly would delay the same repair.",
    "memory": "Finish the download before reentering recovery.",
    "objectives": [
      "sup150-01",
      "sup150-03"
    ],
    "refs": [
      "platform-support-sup1dadec5f0"
    ],
    "options": [
      "Verify the iPhone starts normally and check representative content.",
      "Follow model-specific steps to return the iPhone to recovery mode.",
      "Allow the computer to finish downloading the update.",
      "In Finder, select Update for the connected recovery-mode iPhone."
    ],
    "answer": [
      2,
      1,
      3,
      0
    ]
  },
  {
    "id": "checkpoint-sup150-01",
    "module": "sup150",
    "kind": "short",
    "title": "Recognize when mobile-device recovery mode is appropriate",
    "prompt": "An iPhone remains on the connect-to-computer screen after a restart. What is this screen asking the technician to do?",
    "rationale": "Connect it to a compatible computer and follow the recovery workflow. If Update is offered and preserving data is the goal, try it before considering an erase. Check the exact device model before using button instructions.",
    "objectives": [
      "sup150-01"
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-sup5ad76a73c",
      "platform-support-sup1dadec5f0"
    ]
  },
  {
    "id": "checkpoint-sup150-02",
    "module": "sup150",
    "kind": "short",
    "title": "Distinguish a firmware revive from an erase-and-restore workflow",
    "prompt": "An iPad has an interrupted system installation and the user has no recent backup. How would you explain the difference between Revive and Restore?",
    "rationale": "A supported revive attempts to recover the device while preserving its data. A restore erases it. Check the model, available tool, and Apple’s workflow before selecting an operation, and explain that data preservation is not guaranteed.",
    "objectives": [
      "sup150-02"
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-sup5ad76a73c",
      "platform-support-sup29f947d4b",
      "platform-support-supd618b97bb"
    ]
  },
  {
    "id": "checkpoint-sup150-03",
    "module": "sup150",
    "kind": "short",
    "title": "Explain why Finder can reinstall iOS or iPadOS",
    "prompt": "Finder offers Update and Restore for a device in recovery mode. Which option would you try first to reinstall the OS while retaining user data?",
    "rationale": "Choose Update first when appropriate. It attempts to reinstall the operating system while retaining data. Restore erases the device and is a separate decision.",
    "objectives": [
      "sup150-03"
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-sup1dadec5f0"
    ]
  },
  {
    "id": "checkpoint-sup150-04",
    "module": "sup150",
    "kind": "short",
    "title": "Select a suitable path to factory settings on iPhone or iPad",
    "prompt": "A working iPad is being reassigned; a second iPad cannot reach Settings. How do the reset paths differ?",
    "rationale": "For the accessible device, verify the backup and authorization, then use Erase All Content and Settings. For the inaccessible one, use the supported computer restore workflow for that model. Apple Configurator also offers a restore workflow for connected devices.",
    "objectives": [
      "sup150-04"
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-supd618b97bb"
    ]
  },
  {
    "id": "recall-sup150-01",
    "module": "sup150",
    "kind": "flashcard",
    "title": "What does the cable-and-computer screen enable you to do?",
    "prompt": "What does the cable-and-computer screen enable you to do?",
    "rationale": "It signals recovery mode. Connect to a supported computer and choose the appropriate Update or Restore action, considering backups and data impact.",
    "objectives": [
      "sup150-01"
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-sup5ad76a73c",
      "platform-support-sup1dadec5f0"
    ]
  },
  {
    "id": "recall-sup150-02",
    "module": "sup150",
    "kind": "flashcard",
    "title": "How would you explain an iPad revive to a user worried about data?",
    "prompt": "How would you explain an iPad revive to a user worried about data?",
    "rationale": "A supported revive attempts to return the device to working condition while preserving data. A restore erases it. A revive is an attempt, so verify available backups first.",
    "objectives": [
      "sup150-02"
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-sup5ad76a73c",
      "platform-support-sup29f947d4b",
      "platform-support-supd618b97bb"
    ]
  },
  {
    "id": "recall-sup150-03",
    "module": "sup150",
    "kind": "flashcard",
    "title": "In Finder recovery, what does Update try to preserve?",
    "prompt": "In Finder recovery, what does Update try to preserve?",
    "rationale": "It attempts to reinstall the operating system while retaining the user's data and settings. Verify normal startup and access to a sample file afterward.",
    "objectives": [
      "sup150-03"
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-sup1dadec5f0"
    ]
  },
  {
    "id": "recall-sup150-04",
    "module": "sup150",
    "kind": "flashcard",
    "title": "How do erasing an iPhone on the device and restoring it with Finder differ?",
    "prompt": "How do erasing an iPhone on the device and restoring it with Finder differ?",
    "rationale": "Both erase user data. Erase All Content and Settings removes the user's content and settings on the installed OS. A computer restore also reinstalls the operating system.",
    "objectives": [
      "sup150-04"
    ],
    "refs": [
      "source-358d6aea84f255",
      "platform-support-supd618b97bb"
    ]
  },
  {
    "id": "dispatch-08",
    "module": "sup160",
    "kind": "ticket",
    "title": "Startup desk · Works in safe mode",
    "prompt": "An Apple silicon Mac hangs during normal login. It starts in safe mode and can open the user's document.",
    "objectives": [
      "sup160-02",
      "sup160-04"
    ],
    "stages": [
      {
        "prompt": "What inference is justified?",
        "options": [
          "A difference in the normal startup environment is involved",
          "The latest macOS update definitely introduced the failure",
          "The login keychain must be damaged"
        ],
        "answer": 0,
        "explanations": [
          "Safe mode changes startup conditions and narrows the investigation.",
          "Safe mode changes several startup conditions. The observation does not isolate an update as the cause.",
          "A keychain fault can cause login prompts, but success under changed startup conditions does not isolate the keychain."
        ]
      },
      {
        "prompt": "Which next test is most informative?",
        "options": [
          "Run Apple Diagnostics before comparing startup software",
          "Identify a recent startup item, disable it with authorization, and repeat normal login",
          "Repair the startup volume before examining recent login changes"
        ],
        "answer": 1,
        "explanations": [
          "Hardware diagnostics are useful for suspected hardware faults. The mode-dependent failure gives you a more specific software comparison first.",
          "Change one condition and repeat the failing task.",
          "Disk repair fits volume errors. Here, normal and safe startup differ while the same file remains readable."
        ]
      }
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-sup6aaf8ab45",
      "platform-support-supb12749b85",
      "platform-support-sup38ddd3ca7"
    ],
    "rationale": "Safe mode changes startup conditions and narrows the investigation. Change one condition and repeat the failing task."
  },
  {
    "id": "lab-sup160",
    "module": "sup160",
    "kind": "lab",
    "title": "Rehearse reaching Recovery on two Mac models",
    "objectives": [
      "sup160-02",
      "sup160-03",
      "sup160-04",
      "sup160-05"
    ],
    "refs": [
      "platform-support-sup6aaf8ab45",
      "platform-support-supb12749b85",
      "platform-support-sup38ddd3ca7"
    ],
    "prompt": "1. Identify your Mac’s chip or processor in About This Mac. Use Apple’s linked startup guide as the reference for a paper rehearsal.\n2. Write separate startup instructions for an Apple silicon Mac and an Intel Mac with working local Recovery.\n3. For an unreadable startup volume and for an OS reinstall, identify the corresponding Recovery utility. Stop at selecting the tool in your notes.",
    "rationale": "On Apple silicon, start from shutdown, hold the power button until startup options appear, then choose Options and Continue. On Intel, hold Command-R at startup to enter local macOS Recovery. Disk Utility examines the storage structure. Reinstall macOS is a different Recovery choice.",
    "memory": "Identify the chip before choosing startup controls."
  },
  {
    "id": "check-sup160",
    "module": "sup160",
    "kind": "choice",
    "title": "Wrong startup instructions",
    "objectives": [
      "sup160-02",
      "sup160-05"
    ],
    "refs": [
      "platform-support-sup6aaf8ab45",
      "platform-support-sup38ddd3ca7"
    ],
    "prompt": "A technician tells a Mac Studio owner to hold Command-R and wait for local Recovery. Which correction should they give for an Apple silicon Mac?",
    "options": [
      "Hold Option on power-up and wait for an Intel Startup Manager screen",
      "Hold D to request the recovery utilities",
      "Hold Shift at the login window",
      "Shut down, hold power until startup options appear, then choose Options and Continue"
    ],
    "answer": 3,
    "explanations": [
      "This is the Intel startup-disk selection workflow.",
      "A diagnostics startup shortcut is different from entering Recovery.",
      "This does not take the user to Recovery utilities.",
      "This is the Apple silicon route into local Recovery."
    ],
    "rationale": "Select the startup method from the Mac’s architecture.",
    "memory": "Identify the chip before choosing startup controls."
  },
  {
    "id": "8",
    "module": "sup160",
    "kind": "choice",
    "title": "Startup problem",
    "prompt": "An Apple silicon Mac will not start normally. How do you access startup options?",
    "options": [
      "Hold Option during power-on",
      "Hold the power button until startup options appear",
      "Press F8",
      "Hold Shift only"
    ],
    "answer": 1,
    "rationale": "Shut down, then press and hold power until startup options appear. From there, Options provides access to recovery.",
    "objectives": [
      "sup160-02"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-sup6aaf8ab45"
    ]
  },
  {
    "id": "checkpoint-sup160-01",
    "module": "sup160",
    "kind": "short",
    "title": "Recognize and isolate problems in Mac Setup Assistant",
    "prompt": "An employee cannot find a migration choice during setup on a new work Mac. Why ask whether the Mac was automatically enrolled?",
    "rationale": "IT may have skipped setup panes through the enrollment configuration. Check the intended enrollment policy and compare devices under that policy before treating the missing choice as an OS fault.",
    "objectives": [
      "sup160-01"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-sup1c7ed3669"
    ]
  },
  {
    "id": "checkpoint-sup160-02",
    "module": "sup160",
    "kind": "short",
    "title": "Distinguish Mac startup modes and their uses",
    "prompt": "An Apple silicon Mac works after a safe-mode startup but freezes during a normal login. Which clue should you follow?",
    "rationale": "Safe mode helps isolate software that loads during normal startup. Investigate login items, extensions, or related software and retest normally. To enter safe mode on Apple silicon, start from startup options, select the startup volume, then hold Shift and choose Continue in Safe Mode.",
    "objectives": [
      "sup160-02"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-sup6aaf8ab45"
    ]
  },
  {
    "id": "checkpoint-sup160-03",
    "module": "sup160",
    "kind": "short",
    "title": "Match the tools in macOS Recovery to startup, disk, and reinstall tasks",
    "prompt": "A Mac reaches Recovery. Which tool would you inspect for a disk issue, and which for reinstalling the system?",
    "rationale": "Use Disk Utility to examine available disks and volumes and consider First Aid. Choose Reinstall macOS for system reinstallation. Establish the backup situation before any procedure that could alter a failing disk.",
    "objectives": [
      "sup160-03"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-supb12749b85",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "checkpoint-sup160-04",
    "module": "sup160",
    "kind": "short",
    "title": "Choose a Recovery tool using the evidence from a failed startup",
    "prompt": "A startup disk is missing from the disk selection screen. What would you check before offering to reinstall macOS?",
    "rationale": "In Recovery, open Disk Utility and show all devices. Distinguish a missing physical device from an unmounted or damaged volume. If the internal device is absent, document it and pursue hardware support.",
    "objectives": [
      "sup160-04"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-sup6aaf8ab45",
      "platform-support-supb12749b85",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "checkpoint-sup160-05",
    "module": "sup160",
    "kind": "short",
    "title": "Explain why to start from the recovery environment",
    "prompt": "A Mac cannot reach Finder. How can you access repair tools without a normal login on Apple silicon?",
    "rationale": "Shut down, press and hold the power button until startup options appear, then choose Options and Continue. Recovery provides utilities outside the normal startup session. Some actions still require authentication.",
    "objectives": [
      "sup160-05"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-supb12749b85",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "practicum-160-06",
    "module": "sup160",
    "kind": "short",
    "title": "Teach startup options to a mixed Mac fleet",
    "prompt": "Two users call together: one has an Intel Mac and the other Apple silicon. Both need Recovery. What question would you ask before giving keyboard instructions, and how would your directions differ?",
    "rationale": "Confirm which processor each Mac uses. For Apple silicon, shut down, then keep holding power until startup options appear and choose Options. On an Intel Mac, start up while holding Command-R for built-in Recovery. Note firmware or organizational authentication prompts if either user is stopped.",
    "memory": "Identify the hardware before teaching a startup gesture.",
    "objectives": [
      "sup160-02",
      "sup160-05"
    ],
    "refs": [
      "platform-support-sup6aaf8ab45",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "recall-sup160-01",
    "module": "sup160",
    "kind": "flashcard",
    "title": "Which detail distinguishes a managed Mac setup problem from a generic startup failure?",
    "prompt": "Which detail distinguishes a managed Mac setup problem from a generic startup failure?",
    "rationale": "Record whether Setup Assistant reached the Remote Management pane and which service or credential failed. Reaching that pane already establishes a degree of successful startup.",
    "objectives": [
      "sup160-01"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-sup1c7ed3669"
    ]
  },
  {
    "id": "recall-sup160-02",
    "module": "sup160",
    "kind": "flashcard",
    "title": "How do you reach startup options on your Apple silicon Mac from shutdown?",
    "prompt": "How do you reach startup options on your Apple silicon Mac from shutdown?",
    "rationale": "Press and hold the power button until startup options appear. Select Options for Recovery. Intel Macs use different startup key combinations.",
    "objectives": [
      "sup160-02"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-sup6aaf8ab45"
    ]
  },
  {
    "id": "recall-sup160-03",
    "module": "sup160",
    "kind": "flashcard",
    "title": "Which Recovery utility examines a startup volume that fails to mount?",
    "prompt": "Which Recovery utility examines a startup volume that fails to mount?",
    "rationale": "Disk Utility can show the storage hierarchy and available volume checks. First identify the intended disk and consider backup status before running repairs.",
    "objectives": [
      "sup160-03"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-supb12749b85",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "recall-sup160-04",
    "module": "sup160",
    "kind": "flashcard",
    "title": "A Recovery installation fails at the same phase twice. Which evidence should you examine?",
    "prompt": "A Recovery installation fails at the same phase twice. Which evidence should you examine?",
    "rationale": "Recovery Log and the precise failure time or error. Use them to identify whether the installer, disk, network or authentication needs investigation.",
    "objectives": [
      "sup160-04"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-sup6aaf8ab45",
      "platform-support-supb12749b85",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "recall-sup160-05",
    "module": "sup160",
    "kind": "flashcard",
    "title": "Why boot into macOS Recovery when the regular desktop cannot start?",
    "prompt": "Why boot into macOS Recovery when the regular desktop cannot start?",
    "rationale": "Recovery supplies an independent troubleshooting environment with disk repair, reinstall and other recovery tools accessible without a normal user session.",
    "objectives": [
      "sup160-05"
    ],
    "refs": [
      "source-a2ebb541515b0e",
      "platform-support-supb12749b85",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "card-foundations-25",
    "module": "sup160",
    "kind": "flashcard",
    "title": "Choose a startup disk",
    "prompt": "When moving between Intel and Apple silicon Macs, why is “hold Option at power-on” a poor universal instruction for choosing a boot disk?",
    "rationale": "The Intel startup manager can use Option at startup. Apple silicon uses a sustained press of the power button from shutdown to display startup options. Confirm the processor before guiding the user.",
    "memory": "Boot gestures depend on the hardware family.",
    "objectives": [
      "sup160-02"
    ],
    "refs": [
      "platform-support-sup6aaf8ab45"
    ]
  },
  {
    "id": "dispatch-09",
    "module": "sup170",
    "kind": "ticket",
    "title": "Recovery desk · Firmware or volume?",
    "prompt": "A supported Apple silicon Mac becomes unresponsive after a failed update. A second Mac is available. The owner lacks a current verified backup.",
    "objectives": [
      "sup170-01",
      "sup170-02",
      "sup170-03"
    ],
    "stages": [
      {
        "prompt": "Which recovery plan fits a suspected firmware fault?",
        "options": [
          "Use the documented revive workflow first",
          "Begin with a firmware restore and restore files from the most recent backup",
          "Try a standard macOS reinstall in Recovery before checking firmware recovery"
        ],
        "answer": 0,
        "explanations": [
          "A supported firmware revive attempts preservation. Check requirements for the specific model.",
          "Restore erases the target. No current backup has been verified, and a supported revive can preserve data.",
          "A reinstall is appropriate when Recovery can start. The case describes an unresponsive Mac with a suspected firmware fault."
        ]
      },
      {
        "prompt": "The revive succeeds and startup options appear. What proves user recovery?",
        "options": [
          "The helper Mac reports that the firmware operation completed",
          "Disk Utility in Recovery lists the expected internal volume",
          "A normal boot succeeds and the user can open representative data"
        ],
        "answer": 2,
        "explanations": [
          "Completion confirms the tool finished its task. It does not establish that the normal user session and files are usable.",
          "Visibility is encouraging but cannot prove normal startup or that the user can actually open the needed data.",
          "Verify function and data with the user, then address backup coverage."
        ]
      }
    ],
    "refs": [
      "source-b98ebc7f7395cb",
      "platform-support-sup9e89abfd4",
      "platform-support-supc05405716",
      "platform-support-supba4c7d7cc",
      "platform-support-sup38ddd3ca7",
      "platform-support-sup3c682c604"
    ],
    "rationale": "A supported firmware revive attempts preservation. Check requirements for the specific model. Verify function and data with the user, then address backup coverage."
  },
  {
    "id": "practicum-170-07",
    "module": "sup170",
    "kind": "ticket",
    "title": "One missing document after a Mac reinstall",
    "prompt": "A Mac now starts normally after a reinstall. One folder is missing and the user has Time Machine backups. A colleague suggests wiping the Mac and starting over. Outline a narrower recovery and a verification step.",
    "rationale": "Find the folder’s original location, check the backup dates, and look for the specific item in Time Machine. Restore the item and open a representative file to verify it. Reserve whole-device recovery for evidence of broader loss.",
    "memory": "Match the scope of the recovery to the scope of the loss.",
    "objectives": [
      "sup170-01",
      "sup170-03"
    ],
    "refs": [
      "platform-support-supc05405716",
      "mac-help-mh35860"
    ]
  },
  {
    "id": "lab-sup170",
    "module": "sup170",
    "kind": "lab",
    "title": "Choose a Mac repair with a data budget",
    "objectives": [
      "sup170-01",
      "sup170-02",
      "sup170-03"
    ],
    "refs": [
      "platform-support-supba4c7d7cc",
      "platform-support-sup38ddd3ca7",
      "platform-support-sup3c682c604"
    ],
    "prompt": "1. Simulate three requests: repair macOS on an accessible startup disk, recover a supported Apple silicon Mac after a firmware interruption, and erase a healthy supported Mac being handed to a new owner.\n2. Choose a different first workflow for each. Mark which choice intentionally removes user data.\n3. Record the effect of escalating a firmware revive to a firmware restore. Use planning notes only.",
    "rationale": "Reinstalling macOS from Recovery normally preserves user files when the volume is not erased. A supported Mac firmware revive is designed to preserve data. Erase All Content and Settings removes user data on supported Macs. A firmware restore erases the affected Mac, so confirm a backup and authorization before escalation.",
    "memory": "Repair the OS, revive firmware, erase for transfer."
  },
  {
    "id": "check-sup170",
    "module": "sup170",
    "kind": "choice",
    "title": "A firmware intervention with irreplaceable data",
    "objectives": [
      "sup170-02",
      "sup170-03"
    ],
    "refs": [
      "platform-support-supba4c7d7cc",
      "platform-support-sup38ddd3ca7"
    ],
    "prompt": "A supported Apple silicon Mac needs firmware recovery after a failed update. The owner has no confirmed backup. Which distinction matters most?",
    "options": [
      "Revive attempts to repair firmware while preserving data, while Restore erases the Mac",
      "Restore always preserves the Data volume if FileVault is enabled",
      "Erase All Content and Settings repairs damaged firmware",
      "A firmware restore and reinstalling macOS onto an existing volume have identical data impact"
    ],
    "answer": 0,
    "explanations": [
      "This difference changes consent and recovery decisions.",
      "Encryption does not protect against an authorized erase.",
      "Erasing user content is a transfer/reset workflow rather than a firmware repair.",
      "Reinstalling onto the existing volume ordinarily keeps user data, while a firmware restore erases the Mac."
    ],
    "rationale": "Use the least destructive appropriate firmware workflow before considering restore.",
    "memory": "Repair the OS, revive firmware, erase for transfer."
  },
  {
    "id": "checkpoint-sup170-01",
    "module": "sup170",
    "kind": "short",
    "title": "Select the appropriate erase method for the Mac’s condition and hardware",
    "prompt": "Compare a healthy Apple silicon Mac being handed to another employee with a Mac that cannot enter Recovery after a firmware failure.",
    "rationale": "For a working supported Mac, Erase All Content and Settings removes user data while retaining the installed operating system. Recovery and Disk Utility can erase a disk when indicated. A firmware failure may require a second Mac for a revive or restore. Check backups before choosing an erase.",
    "objectives": [
      "sup170-01"
    ],
    "refs": [
      "source-b98ebc7f7395cb",
      "platform-support-sup9e89abfd4",
      "platform-support-supc05405716",
      "platform-support-supba4c7d7cc"
    ]
  },
  {
    "id": "checkpoint-sup170-02",
    "module": "sup170",
    "kind": "short",
    "title": "Explain the data consequences of Mac firmware repair choices",
    "prompt": "During a firmware incident on a supported Mac, a colleague proposes Restore as the first step. What should be checked first?",
    "rationale": "Review Apple’s model-specific second-Mac workflow and whether a revive is indicated. A revive attempts firmware recovery without erasing user data; a restore erases the target. Identify which Mac is the target before using either option.",
    "objectives": [
      "sup170-02"
    ],
    "refs": [
      "source-b98ebc7f7395cb",
      "platform-support-sup9e89abfd4",
      "platform-support-supc05405716",
      "platform-support-supba4c7d7cc"
    ]
  },
  {
    "id": "checkpoint-sup170-03",
    "module": "sup170",
    "kind": "short",
    "title": "Explain when a Recovery reinstall is useful",
    "prompt": "A Mac starts in Recovery and its existing system volume is visible. The user wants macOS repaired with current files retained. What workflow fits?",
    "rationale": "Verify a backup if possible, then use Reinstall macOS on the existing system volume without erasing it. A reinstall is intended to preserve apps and files, but it is not a backup or a substitute for data recovery.",
    "objectives": [
      "sup170-03"
    ],
    "refs": [
      "source-b98ebc7f7395cb",
      "platform-support-sup38ddd3ca7",
      "platform-support-sup3c682c604"
    ]
  },
  {
    "id": "recall-sup170-01",
    "module": "sup170",
    "kind": "flashcard",
    "title": "An eligible, healthy Mac is being handed to another employee. What can Erase Assistant accomplish?",
    "prompt": "An eligible, healthy Mac is being handed to another employee. What can Erase Assistant accomplish?",
    "rationale": "It removes user settings, apps and data while retaining the installed macOS. Confirm backup and release requirements as part of the handoff.",
    "objectives": [
      "sup170-01"
    ],
    "refs": [
      "source-b98ebc7f7395cb",
      "platform-support-sup9e89abfd4",
      "platform-support-supc05405716",
      "platform-support-supba4c7d7cc"
    ]
  },
  {
    "id": "recall-sup170-02",
    "module": "sup170",
    "kind": "flashcard",
    "title": "For a Mac firmware incident, which operation attempts preservation first?",
    "prompt": "For a Mac firmware incident, which operation attempts preservation first?",
    "rationale": "A supported firmware revive from a second Mac. Verify model, cable, port and host requirements. A firmware restore erases the affected Mac.",
    "objectives": [
      "sup170-02"
    ],
    "refs": [
      "source-b98ebc7f7395cb",
      "platform-support-sup9e89abfd4",
      "platform-support-supc05405716",
      "platform-support-supba4c7d7cc"
    ]
  },
  {
    "id": "recall-sup170-03",
    "module": "sup170",
    "kind": "flashcard",
    "title": "What problem can a Recovery reinstall solve without an intentional disk erase?",
    "prompt": "What problem can a Recovery reinstall solve without an intentional disk erase?",
    "rationale": "Damaged or missing system software. Installing onto the existing macOS volume can retain apps and data, although a current backup still matters.",
    "objectives": [
      "sup170-03"
    ],
    "refs": [
      "source-b98ebc7f7395cb",
      "platform-support-sup38ddd3ca7",
      "platform-support-sup3c682c604"
    ]
  },
  {
    "id": "card-foundations-26",
    "module": "sup170",
    "kind": "flashcard",
    "title": "APFS storage hierarchy",
    "prompt": "What is the difference between an APFS volume and the physical device shown in Disk Utility?",
    "rationale": "An APFS volume is a logical filesystem in an APFS container. A physical device can contain a partition, container, and multiple volumes. Check the selected level before interpreting a diagnostic result or planning an erase.",
    "memory": "Device contains storage structures. A volume holds a filesystem.",
    "objectives": [
      "sup170-01"
    ],
    "refs": [
      "platform-support-sup9e89abfd4"
    ]
  },
  {
    "id": "dispatch-10",
    "module": "sup180",
    "kind": "ticket",
    "title": "Update desk · The missing release",
    "prompt": "Two supported, identical company iPads show different available OS versions. Both are online and charged.",
    "objectives": [
      "sup180-02",
      "sup180-03"
    ],
    "stages": [
      {
        "prompt": "Which difference do you test first?",
        "options": [
          "Effective management update policy and current build",
          "The free storage on each device",
          "The last time each device installed a managed app"
        ],
        "answer": 0,
        "explanations": [
          "Compare the conditions that control release visibility.",
          "Storage matters for downloading and installing a release. The question is why different releases are offered to otherwise comparable managed devices.",
          "App installation can indicate some management activity. It does not identify an update deferral or the currently installed build."
        ]
      },
      {
        "prompt": "One group has an intentional deferral. How do you respond?",
        "options": [
          "Schedule a computer-based update for the deferred group",
          "Document the expected availability and verify the assigned policy with IT",
          "Troubleshoot the content cache as a missing download"
        ],
        "answer": 1,
        "explanations": [
          "A computer update can help with a failing normal update path. Here the current delay matches intentional management policy.",
          "Record the scope and intended timing; escalate only if observed behavior conflicts with policy.",
          "Caching can affect download efficiency after a release is available. It does not explain a verified policy deferral."
        ]
      }
    ],
    "refs": [
      "source-848f7a5d47ffb4",
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ],
    "rationale": "Compare the conditions that control release visibility. Record the scope and intended timing; escalate only if observed behavior conflicts with policy."
  },
  {
    "id": "practicum-180-08",
    "module": "sup180",
    "kind": "ticket",
    "title": "“Up to date” means different things at two desks",
    "prompt": "Two Mac users report different versions in Software Update. You only have screenshots showing “up to date.” Identify the missing facts that would make this a useful escalation.",
    "rationale": "Record both hardware models, installed version and build, the version each user expected, and whether the devices are managed. Check compatibility and update policy, including any deferral or deadline. A screenshot alone does not establish that the same release is eligible on both devices.",
    "memory": "Compare build, eligibility, and policy before comparing screenshots.",
    "objectives": [
      "sup180-01",
      "sup180-02",
      "sup180-03"
    ],
    "refs": [
      "platform-support-supc8ecb7099"
    ]
  },
  {
    "id": "lab-sup180",
    "module": "sup180",
    "kind": "lab",
    "title": "Compare two update offers",
    "objectives": [
      "sup180-01",
      "sup180-02",
      "sup180-03"
    ],
    "refs": [
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ],
    "prompt": "1. Open Software Update on your Mac or iPhone. Record the installed version and offered update, if any. Leave installation for another time.\n2. Now simulate a supervised device on the same OS with an organization-defined update deferral. List two reasons it could show a different offer.\n3. Write what evidence distinguishes an update policy issue from an installation that fails after downloading.",
    "rationale": "An update offer depends on eligibility, the model, and any applicable organization settings. A deferral can affect availability. An installation error after download calls for the exact message, available storage, power, and network conditions. Record the phase before deciding where to investigate.",
    "memory": "Available, downloading, and installing are different stages."
  },
  {
    "id": "check-sup180",
    "module": "sup180",
    "kind": "multi",
    "title": "One update, several failure stages",
    "objectives": [
      "sup180-01",
      "sup180-02",
      "sup180-03"
    ],
    "refs": [
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ],
    "prompt": "Two identical managed iPads run the same current build. Only one can see an offered update. Which evidence helps distinguish a policy difference from an install failure? Select two.",
    "options": [
      "The number of Bluetooth headphones each has paired",
      "Each iPad’s assigned update policy or deferral",
      "Whether both have the same wallpaper",
      "The exact Software Update status or error on each iPad"
    ],
    "answer": [
      1,
      3
    ],
    "explanations": [
      "Paired-device count does not identify the update stage.",
      "Different assignments can change which update is visible.",
      "This does not establish either policy or installation state.",
      "Availability, download, preparation, and installation point to different investigations."
    ],
    "rationale": "Verify each device’s policy and its observed update stage.",
    "memory": "Available, downloading, and installing are different stages."
  },
  {
    "id": "checkpoint-sup180-01",
    "module": "sup180",
    "kind": "short",
    "title": "Find the platform’s available update and automatic-install options",
    "prompt": "An iPad owner wants to check both the currently offered update and whether future updates install automatically. Where would you look?",
    "rationale": "Open Settings > General > Software Update, then inspect Automatic Updates. On Mac use System Settings > General > Software Update. Record the installed version and offered version before changing settings.",
    "objectives": [
      "sup180-01"
    ],
    "refs": [
      "source-848f7a5d47ffb4",
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ]
  },
  {
    "id": "checkpoint-sup180-02",
    "module": "sup180",
    "kind": "short",
    "title": "Tell when update timing is controlled by organizational policy",
    "prompt": "A managed Mac and a personal Mac of the same model see different update timing. What would you compare?",
    "rationale": "Confirm their installed builds and eligibility, then inspect the managed Mac’s update deferrals, deadlines, or enforced update configuration. Policy can influence availability and installation timing.",
    "objectives": [
      "sup180-02"
    ],
    "refs": [
      "source-848f7a5d47ffb4",
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ]
  },
  {
    "id": "checkpoint-sup180-03",
    "module": "sup180",
    "kind": "short",
    "title": "Identify the stage at which a software update fails",
    "prompt": "An iPhone finds an update but fails during download. What evidence would you collect before considering a restore?",
    "rationale": "Record the exact error and stage, available storage, power, and network stability. Try a different trusted network if allowed, and review Apple’s computer-based update option if the normal path repeatedly fails.",
    "objectives": [
      "sup180-03"
    ],
    "refs": [
      "source-848f7a5d47ffb4",
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ]
  },
  {
    "id": "recall-sup180-01",
    "module": "sup180",
    "kind": "flashcard",
    "title": "How does a major upgrade differ from an update within a release?",
    "prompt": "How does a major upgrade differ from an update within a release?",
    "rationale": "An upgrade moves to a new major OS version. An update changes the current major version, typically adding fixes or other improvements. Check the actual version numbers.",
    "objectives": [
      "sup180-01"
    ],
    "refs": [
      "source-848f7a5d47ffb4",
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ]
  },
  {
    "id": "recall-sup180-02",
    "module": "sup180",
    "kind": "flashcard",
    "title": "Why might a supervised device offer a release later than a personal device?",
    "prompt": "Why might a supervised device offer a release later than a personal device?",
    "rationale": "Management can defer availability or set update requirements on eligible devices. Compare effective policy and hardware eligibility before troubleshooting the download.",
    "objectives": [
      "sup180-02"
    ],
    "refs": [
      "source-848f7a5d47ffb4",
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ]
  },
  {
    "id": "recall-sup180-03",
    "module": "sup180",
    "kind": "flashcard",
    "title": "Which observations belong in a failed-update ticket?",
    "prompt": "Which observations belong in a failed-update ticket?",
    "rationale": "Current and target versions, hardware, update stage, exact error, free space, available power, network and relevant management policy.",
    "objectives": [
      "sup180-03"
    ],
    "refs": [
      "source-848f7a5d47ffb4",
      "platform-support-supcfde5e433",
      "platform-support-supc8ecb7099"
    ]
  },
  {
    "id": "dispatch-11",
    "module": "sup190",
    "kind": "ticket",
    "title": "Storage desk · A full phone",
    "prompt": "A phone with 1 GB free cannot install a large update. The user purchased more iCloud storage yesterday.",
    "objectives": [
      "sup190-01"
    ],
    "stages": [
      {
        "prompt": "Which view gives relevant evidence?",
        "options": [
          "The iCloud storage categories for Backups and Photos",
          "The size and date of the iPhone’s last backup",
          "iPhone Storage and its largest local categories"
        ],
        "answer": 2,
        "explanations": [
          "Those categories show cloud usage. Buying cloud capacity does not itself free the local space required by the installer.",
          "Backup details matter before moving data, but they do not show which local categories are consuming the phone’s storage now.",
          "The installer needs free space on the phone."
        ]
      },
      {
        "prompt": "A large unused app has important documents. Which option deserves investigation?",
        "options": [
          "Offloading the app after reviewing its retained documents and reinstall availability",
          "Delete and reinstall the app to clear its local data",
          "Turn on optimized photo storage before measuring the app’s size"
        ],
        "answer": 0,
        "explanations": [
          "Offloading can remove app code while retaining its documents and data. Confirm the expected space savings.",
          "Deletion can remove the documents the user wants to keep. Establish how they are stored and protected before considering it.",
          "Photo optimization can help when photos consume space. It does not address the identified app or verify that its important documents are retained."
        ]
      }
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-supb175ad6a1",
      "platform-support-sup866a53348"
    ],
    "rationale": "The installer needs free space on the phone. Offloading can remove app code while retaining its documents and data. Confirm the expected space savings."
  },
  {
    "id": "dispatch-12",
    "module": "sup190",
    "kind": "ticket",
    "title": "Continuity desk · One-way AirDrop",
    "prompt": "Nia can send to Lee, but Lee cannot send back. Both devices are close together and have Wi-Fi and Bluetooth on.",
    "objectives": [
      "sup190-02",
      "sup190-03"
    ],
    "stages": [
      {
        "prompt": "Which side's receiving configuration matters for the failing direction?",
        "options": [
          "Nia's receiving settings and whether Lee matches her contacts",
          "Lee’s receiving visibility and whether Nia matches his contacts",
          "Whether Lee has enough free space to receive Nia’s next file"
        ],
        "answer": 0,
        "explanations": [
          "For this transfer, Nia is the receiver; Contacts Only depends on the sender's matching account details.",
          "Lee’s receiving settings matter for the direction that already works. Lee is the sender on the failing transfer.",
          "Receiver storage can matter during delivery. The failing direction makes Nia the receiver, and detection should be checked first."
        ]
      },
      {
        "prompt": "A brief authorized change in visibility lets Lee's device see Nia. How do you preserve the user's preference?",
        "options": [
          "Use Everyone for 10 Minutes as the permanent operating procedure",
          "Disable Bluetooth",
          "Change Lee’s receiving setting to Contacts Only and retry"
        ],
        "answer": 1,
        "explanations": [
          "Temporary visibility helped diagnose the issue, but repeating it leaves the requested Contacts Only behavior unverified.",
          "Bluetooth supports discovery.",
          "Lee is the sender in this failing direction. His receiving setting cannot correct the contact match on Nia’s device."
        ]
      }
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-sup60beac13c",
      "platform-support-supba4526e26"
    ],
    "rationale": "For this transfer, Nia is the receiver; Contacts Only depends on the sender's matching account details. Bluetooth supports discovery."
  },
  {
    "id": "practicum-190-21",
    "module": "sup190",
    "kind": "ticket",
    "title": "Handoff succeeds, AirDrop fails",
    "prompt": "A document opens through Handoff between the same user’s devices, yet a colleague cannot AirDrop a file to that Mac. Explain why those two results can coexist and how you would test the receiving end.",
    "rationale": "The features share some prerequisites but differ in identity and discoverability. Inspect AirDrop receiving in Finder, contact recognition or receiving scope, and any management restriction. Try a permitted transfer with an expected sender and recheck the intended receiving setting afterward.",
    "memory": "A working related feature is a clue, not an end-to-end test.",
    "objectives": [
      "sup190-02",
      "sup190-03"
    ],
    "refs": [
      "platform-support-sup60beac13c",
      "platform-support-supba4526e26"
    ]
  },
  {
    "id": "lab-sup190",
    "module": "sup190",
    "kind": "lab",
    "title": "Send one disposable file between two devices",
    "objectives": [
      "sup190-02",
      "sup190-03"
    ],
    "refs": [
      "platform-support-sup60beac13c"
    ],
    "prompt": "1. Create a harmless test file or screenshot on your Mac or iPhone. Choose another nearby Apple device you control.\n2. Check Wi-Fi, Bluetooth, and the recipient’s AirDrop receiving setting. Send the test item and record the visible recipient and result. If you have one device, inspect its receive setting and describe the missing test.\n3. If the recipient is invisible, name one discovery setting and one environmental factor to inspect. Restore any temporary receiving setting afterward.",
    "rationale": "The recipient must allow receiving from the sender. Contacts Only has identity requirements, and a time-limited broader receive setting can isolate that issue. Nearby devices need Wi-Fi and Bluetooth. An active Personal Hotspot may interfere. Successful local discovery and transfer are distinct observations.",
    "memory": "Find the recipient first, then test the transfer."
  },
  {
    "id": "check-sup190",
    "module": "sup190",
    "kind": "choice",
    "title": "Two ways to use the same iPad",
    "objectives": [
      "sup190-02"
    ],
    "refs": [
      "platform-support-sup60beac13c"
    ],
    "prompt": "A trainer wants a Mac app window on an iPad, while another trainer wants to control the iPad’s own apps using the Mac keyboard. Which pairing is correct?",
    "options": [
      "AirDrop for the window, Handoff for the keyboard",
      "Sidecar for the Mac window, Universal Control for the iPad’s own apps",
      "Universal Clipboard for the window, Sidecar for the keyboard",
      "Handoff for both requests"
    ],
    "answer": 1,
    "explanations": [
      "AirDrop transfers items and Handoff continues an activity between devices.",
      "Sidecar provides a Mac display, while Universal Control shares input between devices.",
      "Clipboard shares copied content and does not host a Mac desktop.",
      "Handoff supports a different continuity workflow and does not implement either request by itself."
    ],
    "rationale": "Decide whether the user wants to extend a display or share input.",
    "memory": "Find the recipient first, then test the transfer."
  },
  {
    "id": "checkpoint-sup190-01",
    "module": "sup190",
    "kind": "short",
    "title": "Choose a device-storage action that preserves the required data",
    "prompt": "A large iPad app is rarely opened, but the user wants to keep its documents. How do Offload App and Delete App affect that decision?",
    "rationale": "Offloading removes the app binary but retains local documents and data for reinstallation. Deleting removes the app and its associated local data. Verify a needed app is still available before offloading it.",
    "objectives": [
      "sup190-01"
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-supb175ad6a1",
      "platform-support-sup866a53348"
    ]
  },
  {
    "id": "checkpoint-sup190-02",
    "module": "sup190",
    "kind": "short",
    "title": "Check the prerequisites of the specific Continuity feature in use",
    "prompt": "Handoff fails between a Mac and an iPhone even though AirDrop worked yesterday. What would you verify?",
    "rationale": "Look up Handoff’s own requirements. Confirm compatible devices, the same Apple Account, Wi-Fi and Bluetooth enabled, proximity, and Handoff enabled on both devices. Success with another Continuity feature does not establish every prerequisite.",
    "objectives": [
      "sup190-02"
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-sup60beac13c",
      "platform-support-supba4526e26"
    ]
  },
  {
    "id": "checkpoint-sup190-03",
    "module": "sup190",
    "kind": "short",
    "title": "Resolve AirDrop discovery and receiving problems",
    "prompt": "A nearby Mac can receive transfers from coworkers but is invisible to one new contact using Contacts Only. What should you inspect?",
    "rationale": "Check both radios and receiving settings, then whether the receiving device’s Contacts entry contains the sender’s Apple Account email address or phone number. If policy allows, briefly using broader discoverability helps isolate a contact-match problem.",
    "objectives": [
      "sup190-03"
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-sup60beac13c",
      "platform-support-supba4526e26"
    ]
  },
  {
    "id": "practicum-190-09",
    "module": "sup190",
    "kind": "short",
    "title": "Teach why clearing space can affect another device",
    "prompt": "A user proposes deleting a folder from iCloud Drive on a Mac to free local storage. The same folder is important on their iPad. How would you explain the difference between removing a download and deleting a synced file?",
    "rationale": "Where available, Remove Download releases the Mac’s local copy while retaining the item in iCloud. Deleting the synced file changes the cloud collection and can remove it from other devices. Verify sync completion and recoverability before altering important files.",
    "memory": "Remove Download changes residency. Delete changes the collection.",
    "objectives": [
      "sup190-01"
    ],
    "refs": [
      "platform-support-sup866a53348",
      "icloud-mm19ef899373"
    ]
  },
  {
    "id": "7",
    "module": "sup190",
    "kind": "short",
    "title": "Storage mystery",
    "prompt": "A Mac has little free space. The user says deleting a few files did not solve it. What evidence would you collect?",
    "options": [],
    "answer": null,
    "rationale": "Inspect Storage settings, available space, large files, backups and snapshots. Distinguish reclaimable space from actual user data. Do not delete system files blindly.",
    "objectives": [
      "sup190-01"
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-supb175ad6a1",
      "platform-support-sup866a53348"
    ]
  },
  {
    "id": "recall-sup190-01",
    "module": "sup190",
    "kind": "flashcard",
    "title": "When iPhone Storage is full, does purchasing iCloud capacity immediately free the same amount locally?",
    "prompt": "When iPhone Storage is full, does purchasing iCloud capacity immediately free the same amount locally?",
    "rationale": "No. Review local storage categories and identify a supported action such as offloading an unused app. Sync or optimized storage may change local usage over time.",
    "objectives": [
      "sup190-01"
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-supb175ad6a1",
      "platform-support-sup866a53348"
    ]
  },
  {
    "id": "recall-sup190-02",
    "module": "sup190",
    "kind": "flashcard",
    "title": "Before troubleshooting Handoff between two devices, what requirements should you establish?",
    "prompt": "Before troubleshooting Handoff between two devices, what requirements should you establish?",
    "rationale": "Confirm media and versions supported for that Continuity feature, the required Apple Account, Wi-Fi, Bluetooth, proximity and the Handoff setting as applicable.",
    "objectives": [
      "sup190-02"
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-sup60beac13c",
      "platform-support-supba4526e26"
    ]
  },
  {
    "id": "recall-sup190-03",
    "module": "sup190",
    "kind": "flashcard",
    "title": "Why might AirDrop in Contacts Only reject a nearby sender?",
    "prompt": "Why might AirDrop in Contacts Only reject a nearby sender?",
    "rationale": "The recipient must be able to match the sender's Apple Account email or number to contact information. Check receiving visibility, identity, Wi-Fi and Bluetooth on both devices.",
    "objectives": [
      "sup190-03"
    ],
    "refs": [
      "source-f0074758fa0b97",
      "platform-support-sup60beac13c",
      "platform-support-supba4526e26"
    ]
  },
  {
    "id": "dispatch-13",
    "module": "sup200",
    "kind": "ticket",
    "title": "Network desk · Staff versus Lab",
    "prompt": "A trainee registered an iPhone's Staff Wi-Fi address in the Lab allowlist. The phone works on Staff but Lab denies access.",
    "objectives": [
      "sup200-02",
      "sup200-03",
      "sup200-07"
    ],
    "stages": [
      {
        "prompt": "Which value should the administrator inspect?",
        "options": [
          "The private Wi-Fi address listed for the Staff network",
          "The private Wi-Fi address shown for the Lab network",
          "The hardware Wi-Fi address under the iPhone’s device information"
        ],
        "answer": 1,
        "explanations": [
          "This is the value already registered in error. A private address can differ by network, so Staff is the wrong reference.",
          "The phone can use distinct addresses for distinct networks.",
          "That identifies the physical radio. When the iPhone uses a private address for Lab, the network sees the private address instead."
        ]
      },
      {
        "prompt": "The Lab network requires a stable registration. What is the best policy-aware resolution?",
        "options": [
          "Change the Lab private-address mode to rotating and register today’s value",
          "Keep the Staff entry and renew the Lab DHCP lease",
          "Use the Lab network's supported stable address and update its registration with IT"
        ],
        "answer": 2,
        "explanations": [
          "A rotating identifier may change later. A permanent entry can then stop matching even if the phone and password are unchanged.",
          "DHCP supplies an IP configuration after network access. It does not correct an allowlist matched against a different network’s Wi-Fi address.",
          "A network-specific stable address can meet the requirement while keeping other networks independent."
        ]
      }
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup56da67cfd",
      "platform-support-supe1a7bd6f9",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup618d027fd",
      "platform-support-sup7e57396ba",
      "platform-support-sup7b9d3eacd"
    ],
    "rationale": "The phone can use distinct addresses for distinct networks. A network-specific stable address can meet the requirement while keeping other networks independent."
  },
  {
    "id": "dispatch-14",
    "module": "sup200",
    "kind": "ticket",
    "title": "Network desk · Internal host unreachable",
    "prompt": "A remote worker can open public websites and the VPN client reports connected. A private service fails when reached by name.",
    "objectives": [
      "sup200-04",
      "sup200-06",
      "sup200-08"
    ],
    "stages": [
      {
        "prompt": "Which comparison narrows the fault?",
        "options": [
          "Compare internal name resolution and routing with an authorized known-good client",
          "Compare the speed of two public websites with the VPN connected",
          "Check whether the home router can resolve the public VPN gateway"
        ],
        "answer": 0,
        "explanations": [
          "The tunnel may be established while a route or DNS setting is missing.",
          "Public throughput can reveal a broad slowdown. It does not test resolution or routing to the internal service that fails.",
          "The client already established a tunnel. Resolving its public gateway does not test the corporate resolver or protected route."
        ]
      },
      {
        "prompt": "Internal IP connectivity succeeds; the expected name resolves only on a known-good client. What evidence belongs in the escalation?",
        "options": [
          "A trace of the successful connection to the server’s IP address alone",
          "The two clients’ Wi-Fi signal readings and internet throughput",
          "Effective VPN DNS servers, search domains, affected name and test time"
        ],
        "answer": 2,
        "explanations": [
          "The IP result is useful supporting evidence, but alone it omits how the failing client resolves the name compared with the working client.",
          "Those measures can explain broad transport problems. They do not capture the observed difference in internal name resolution.",
          "This handoff narrows the fault to resolver policy or its application."
        ]
      }
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup7e57396ba",
      "platform-support-sup7b9d3eacd",
      "platform-support-sup618d027fd"
    ],
    "rationale": "The tunnel may be established while a route or DNS setting is missing. This handoff narrows the fault to resolver policy or its application."
  },
  {
    "id": "practicum-200-10",
    "module": "sup200",
    "kind": "ticket",
    "title": "A working guest SSID and a failing staff SSID",
    "prompt": "A managed iPad reaches the web on Guest but stalls at the Staff sign-in prompt. Someone recommends erasing network settings. What evidence would you preserve, and what does Guest already prove?",
    "rationale": "Record the exact Staff authentication message, expected identity or certificate, SSID configuration, and whether other staff devices authenticate. Guest confirms the radio and some network access work. It cannot validate the Staff network’s enterprise authentication, certificates, or device assignment.",
    "memory": "A working comparison rules out only what the two paths share.",
    "objectives": [
      "sup200-01",
      "sup200-04",
      "sup200-07",
      "sup200-08"
    ],
    "refs": [
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e"
    ]
  },
  {
    "id": "lab-sup200",
    "module": "sup200",
    "kind": "lab",
    "title": "Read the identity a Wi-Fi network sees",
    "objectives": [
      "sup200-02",
      "sup200-03",
      "sup200-04",
      "sup200-07",
      "sup200-08"
    ],
    "refs": [
      "platform-support-supc4380e13e",
      "platform-support-sup56da67cfd",
      "platform-support-supe1a7bd6f9"
    ],
    "prompt": "1. On iPhone or iPad, open Wi-Fi and the details for your current network. Inspect its Private Wi-Fi Address mode without changing it.\n2. Simulate an organization that registered the private address shown for its Staff network. A new Lab network requests separate registration.\n3. Write which network’s address belongs in the Lab registration and what recurring failure a rotating address could cause. Leave actual addresses out of the ticket.",
    "rationale": "Read the address associated with the Lab network. A private address is scoped to a network, and rotation can invalidate an address-based allowlist later. Coordinate a compatible policy for that network instead of globally removing privacy protections.",
    "memory": "Check the address on the network named in the ticket."
  },
  {
    "id": "check-sup200",
    "module": "sup200",
    "kind": "choice",
    "title": "A wireless registration follows the wrong network",
    "objectives": [
      "sup200-02",
      "sup200-03",
      "sup200-04"
    ],
    "refs": [
      "platform-support-sup56da67cfd",
      "platform-support-supe1a7bd6f9"
    ],
    "prompt": "A help desk registered the private Wi-Fi address shown for Staff. The same iPhone cannot join Lab, whose allowlist uses its own registrations. Which identifier should the team compare against the Lab allowlist?",
    "options": [
      "The iPhone’s Bluetooth address",
      "The private address shown specifically for Staff",
      "The address presented by that iPhone for Lab",
      "The address of the Lab router"
    ],
    "answer": 2,
    "explanations": [
      "The Wi-Fi network does not identify clients by the Bluetooth address.",
      "A private Wi-Fi address belongs to a particular network.",
      "Lab must recognize the address used when joining Lab.",
      "The router’s address identifies network infrastructure rather than the client."
    ],
    "rationale": "Read the identity in the context of the affected network.",
    "memory": "Check the address on the network named in the ticket."
  },
  {
    "id": "checkpoint-sup200-01",
    "module": "sup200",
    "kind": "short",
    "title": "Recognize the authentication flow a Wi-Fi network expects",
    "prompt": "An employee tries the guest network password at a staff network that requests a username and certificate trust. What distinguishes the two networks?",
    "rationale": "The networks can use different authentication methods, such as a shared password versus enterprise 802.1X. Verify the organization’s required identity, certified server details, and approved configuration for that SSID.",
    "objectives": [
      "sup200-01"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e"
    ]
  },
  {
    "id": "checkpoint-sup200-02",
    "module": "sup200",
    "kind": "short",
    "title": "Explain why a Wi-Fi address may rotate",
    "prompt": "Why can seeing a different MAC address over time be expected even when the same iPhone uses the same public network?",
    "rationale": "A rotating private Wi-Fi address periodically changes the network-specific identifier, reducing the ability to track the device by a stable hardware address. Check that network’s address mode before labeling the change a fault.",
    "objectives": [
      "sup200-02"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup56da67cfd",
      "platform-support-supe1a7bd6f9"
    ]
  },
  {
    "id": "checkpoint-sup200-03",
    "module": "sup200",
    "kind": "short",
    "title": "Identify conflicts between private addresses and network registration",
    "prompt": "The office registers an iPad’s hardware Wi-Fi address, but the staff SSID still denies entry. Which address does the administrator need to examine?",
    "rationale": "Inspect the private address and mode the iPad uses for that specific SSID. A hardware-address allowlist may not match. Coordinate a supported registration or policy change with IT while retaining privacy where possible.",
    "objectives": [
      "sup200-03"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup56da67cfd",
      "platform-support-supe1a7bd6f9"
    ]
  },
  {
    "id": "checkpoint-sup200-04",
    "module": "sup200",
    "kind": "short",
    "title": "Inspect addressing and name-resolution settings on a device",
    "prompt": "An Apple device joins the correct Wi-Fi but cannot reach an internal service. What configuration values are worth recording?",
    "rationale": "Inspect the assigned IP address, subnet, router, DNS servers, and any proxy or VPN settings for the active interface. Compare them to a working device on that same network.",
    "objectives": [
      "sup200-04"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e"
    ]
  },
  {
    "id": "checkpoint-sup200-05",
    "module": "sup200",
    "kind": "short",
    "title": "Distinguish joining a network from reaching a resource",
    "prompt": "An iPhone displays the Wi-Fi symbol. Which test tells you whether the issue is broader than one website?",
    "rationale": "Try another approved service and compare another device on the same SSID. Check whether the device has usable addressing and can reach a local network destination. Association alone does not prove internet or application connectivity.",
    "objectives": [
      "sup200-05"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup618d027fd"
    ]
  },
  {
    "id": "checkpoint-sup200-06",
    "module": "sup200",
    "kind": "short",
    "title": "Inspect the VPN profile and its connection state",
    "prompt": "A worker reaches public sites from home but cannot reach an internal server. What VPN information would you ask for?",
    "rationale": "Check whether the organization requires VPN for that resource, whether the correct configuration is present and connected, and whether its authentication succeeds. Record the error and compare other approved internal services.",
    "objectives": [
      "sup200-06"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup7e57396ba",
      "platform-support-sup7b9d3eacd"
    ]
  },
  {
    "id": "checkpoint-sup200-07",
    "module": "sup200",
    "kind": "short",
    "title": "Locate a network fault using the pattern of failures",
    "prompt": "A Mac reaches a known server by IP address but fails by hostname. Which network component is the next useful lead?",
    "rationale": "Investigate DNS settings and name resolution on the active network or VPN. Reachability by IP narrows the fault, but first confirm you tested the same service and that the hostname is correct.",
    "objectives": [
      "sup200-07"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup618d027fd",
      "platform-support-sup7e57396ba",
      "platform-support-sup7b9d3eacd"
    ]
  },
  {
    "id": "checkpoint-sup200-08",
    "module": "sup200",
    "kind": "short",
    "title": "Build a repeatable network troubleshooting sequence",
    "prompt": "Three people report ‘Wi-Fi is down.’ What would you establish before changing the access point?",
    "rationale": "Determine which devices, locations, SSIDs, and services fail. Compare a known-good case, test one layer at a time, and record each result. Use a controlled change and a repeatable test to verify recovery.",
    "objectives": [
      "sup200-08"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup618d027fd"
    ]
  },
  {
    "id": "practicum-200-22",
    "module": "sup200",
    "kind": "short",
    "title": "Recognize a self-assigned address",
    "prompt": "A Mac joins Office Wi-Fi with 169.254.23.41 and cannot reach a router; another Mac receives 10.20.8.17 and works. What does the comparison suggest, and what would you check next?",
    "rationale": "A link-local IPv4 address suggests the failing Mac did not receive the expected DHCP lease. Confirm the network expects DHCP, inspect its IP and router settings, and compare the interface and network identity. Investigate lease delivery before changing DNS.",
    "memory": "A DNS change cannot supply a missing router or lease.",
    "objectives": [
      "sup200-04",
      "sup200-05",
      "sup200-07"
    ],
    "refs": [
      "platform-support-sup20c669055",
      "platform-support-sup618d027fd"
    ]
  },
  {
    "id": "4",
    "module": "sup200",
    "kind": "short",
    "title": "Wi-Fi troubleshooting",
    "prompt": "An iPad connects to Wi-Fi but cannot load websites. Describe your diagnostic sequence.",
    "options": [],
    "answer": null,
    "rationale": "Determine scope, test another device and network, inspect IP/router/DNS information where available, check VPN or filtering, and escalate based on evidence. Avoid resetting everything first.",
    "objectives": [
      "sup200-07",
      "sup200-08"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup618d027fd",
      "platform-support-sup7e57396ba",
      "platform-support-sup7b9d3eacd"
    ]
  },
  {
    "id": "recall-sup200-01",
    "module": "sup200",
    "kind": "flashcard",
    "title": "What changes between a personal Wi-Fi network and an enterprise 802.1X network?",
    "prompt": "What changes between a personal Wi-Fi network and an enterprise 802.1X network?",
    "rationale": "A personal network often uses a shared passphrase. Enterprise Wi-Fi can authenticate each user or device with credentials or certificates and an authentication service.",
    "objectives": [
      "sup200-01"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e"
    ]
  },
  {
    "id": "recall-sup200-02",
    "module": "sup200",
    "kind": "flashcard",
    "title": "What privacy problem does a rotating private Wi-Fi address reduce?",
    "prompt": "What privacy problem does a rotating private Wi-Fi address reduce?",
    "rationale": "It limits the ability to correlate a device over time by a persistent Wi-Fi hardware address on that network. It does not hide everything a service can use to identify a person.",
    "objectives": [
      "sup200-02"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup56da67cfd",
      "platform-support-supe1a7bd6f9"
    ]
  },
  {
    "id": "recall-sup200-03",
    "module": "sup200",
    "kind": "flashcard",
    "title": "A network registers MAC addresses. Which address should its administrator compare to the record?",
    "prompt": "A network registers MAC addresses. Which address should its administrator compare to the record?",
    "rationale": "The private address the device currently uses for that specific network, including its Fixed or Rotating setting. A different SSID can have a different address.",
    "objectives": [
      "sup200-03"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup56da67cfd",
      "platform-support-supe1a7bd6f9"
    ]
  },
  {
    "id": "recall-sup200-04",
    "module": "sup200",
    "kind": "flashcard",
    "title": "Which settings would you collect before changing a Mac's DNS configuration?",
    "prompt": "Which settings would you collect before changing a Mac's DNS configuration?",
    "rationale": "The active service, assigned IP and prefix, router, effective DNS servers and whether a VPN or configuration profile supplies them.",
    "objectives": [
      "sup200-04"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e"
    ]
  },
  {
    "id": "recall-sup200-05",
    "module": "sup200",
    "kind": "flashcard",
    "title": "What has been demonstrated when a Mac joins the expected SSID?",
    "prompt": "What has been demonstrated when a Mac joins the expected SSID?",
    "rationale": "The device has associated with the wireless network. Test address assignment, routing, name resolution and the target service separately.",
    "objectives": [
      "sup200-05"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup618d027fd"
    ]
  },
  {
    "id": "recall-sup200-06",
    "module": "sup200",
    "kind": "flashcard",
    "title": "Public websites work but internal names fail with VPN connected. What should you examine?",
    "prompt": "Public websites work but internal names fail with VPN connected. What should you examine?",
    "rationale": "The tunnel's effective routes and DNS settings, the affected names and a known-good peer. A connected VPN indicator alone does not prove correct split DNS.",
    "objectives": [
      "sup200-06"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup7e57396ba",
      "platform-support-sup7b9d3eacd"
    ]
  },
  {
    "id": "recall-sup200-07",
    "module": "sup200",
    "kind": "flashcard",
    "title": "What does a self-assigned IPv4 address suggest during Wi-Fi troubleshooting?",
    "prompt": "What does a self-assigned IPv4 address suggest during Wi-Fi troubleshooting?",
    "rationale": "The device may not have obtained a usable DHCP lease. Check DHCP availability, VLAN and peer behavior. Other paths, including IPv6, may behave differently.",
    "objectives": [
      "sup200-07"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup618d027fd",
      "platform-support-sup7e57396ba",
      "platform-support-sup7b9d3eacd"
    ]
  },
  {
    "id": "recall-sup200-08",
    "module": "sup200",
    "kind": "flashcard",
    "title": "Which two comparisons quickly distinguish a device issue from a network-wide issue?",
    "prompt": "Which two comparisons quickly distinguish a device issue from a network-wide issue?",
    "rationale": "Try a second device on the same network and the affected device on another authorized network. Keep the target service constant when possible.",
    "objectives": [
      "sup200-08"
    ],
    "refs": [
      "source-40c1b71434e654",
      "platform-support-sup20c669055",
      "platform-support-supc4380e13e",
      "platform-support-sup618d027fd"
    ]
  },
  {
    "id": "dispatch-15",
    "module": "sup210",
    "kind": "ticket",
    "title": "Network desk · The dock changes the result",
    "prompt": "A Mac seems to lose Wi-Fi at a desk. With the Ethernet dock attached, a ping succeeds. With the dock removed, it fails.",
    "objectives": [
      "sup210-01",
      "sup210-02",
      "sup210-03"
    ],
    "stages": [
      {
        "prompt": "Why is the first test ambiguous?",
        "options": [
          "It may have used Ethernet",
          "The test establishes the Wi-Fi radio was associated with the access point",
          "The test proves the wireless route was preferred over the dock"
        ],
        "answer": 0,
        "explanations": [
          "Identify which interface and path carried the test traffic.",
          "A reply confirms a reachable path but does not identify the interface carrying the request.",
          "A successful reply contains no proof of service preference. Inspect the selected path or isolate interfaces."
        ]
      },
      {
        "prompt": "You confirm the failed path is Wi-Fi. What would you capture next?",
        "options": [
          "An Ethernet link report from the dock after reconnecting it",
          "Wireless Diagnostics near the incident, with location, time and SSID",
          "A single internet throughput result from a working desk"
        ],
        "answer": 1,
        "explanations": [
          "That can diagnose a dock issue. Capturing it after reconnection would miss the confirmed failing wireless path.",
          "These details help correlate nearby interference and association or connection problems.",
          "This supplies a useful baseline but captures neither radio conditions nor the time and network of the original dropout."
        ]
      }
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-sup20c669055",
      "platform-support-supa1bc776c6"
    ],
    "rationale": "Identify which interface and path carried the test traffic. These details help correlate nearby interference and association or connection problems."
  },
  {
    "id": "lab-sup210",
    "module": "sup210",
    "kind": "lab",
    "title": "Test a local path before investigating a remote service",
    "objectives": [
      "sup210-01",
      "sup210-02",
      "sup210-03",
      "sup210-04"
    ],
    "refs": [
      "platform-support-sup20c669055",
      "platform-support-supa1bc776c6"
    ],
    "prompt": "1. On a Mac connected to your own network, inspect Network settings and find the active interface and its router address. If Ethernet and Wi-Fi are active, inspect their service order.\n2. In Terminal, type ping -c 4 followed by a space and your own router’s address. Record only replies and the packet-loss count. A router may ignore these probes.\n3. Identify the built-in utility that collects a Wi-Fi report for an intermittent problem and tell a technician what the ping test establishes.",
    "rationale": "Replies demonstrate that the chosen local destination answered ICMP at that moment. Silence can mean filtering or loss. Neither observation is a complete test of DNS or a remote application. Wireless Diagnostics can gather wireless evidence for later analysis. Service order matters when multiple services are available.",
    "memory": "One protocol, one destination, one moment."
  },
  {
    "id": "checkpoint-sup210-02",
    "module": "sup210",
    "kind": "fill",
    "title": "One command, one network test",
    "prompt": "From a Mac you want to send ICMP echo requests to a known gateway. Fill in the command name: ____ -c 3 192.0.2.1.",
    "rationale": "A reply shows that the endpoint responded to ICMP on that path. It does not establish that DNS, TLS or application logins work.",
    "objectives": [
      "sup210-02"
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-supa1bc776c6"
    ],
    "answer": [
      "ping"
    ]
  },
  {
    "id": "check-sup210",
    "module": "sup210",
    "kind": "choice",
    "title": "The router replies but the app times out",
    "objectives": [
      "sup210-02",
      "sup210-03",
      "sup210-04"
    ],
    "refs": [
      "platform-support-supa1bc776c6"
    ],
    "prompt": "A Mac receives replies to ping from its local router, but a cloud app still times out. Which conclusion follows directly from the test?",
    "options": [
      "Public DNS is fully operational",
      "Every remote HTTPS server is accessible",
      "Wi-Fi has no intermittent faults",
      "The local router answered ICMP from the Mac during the test"
    ],
    "answer": 3,
    "explanations": [
      "Pinging a numeric router address does not require resolving the cloud app’s name.",
      "The local test does not exercise remote servers or HTTPS.",
      "A successful short sample cannot rule out intermittent loss.",
      "The result covers that destination, protocol and time window."
    ],
    "rationale": "Test a boundary, then identify the next untested dependency.",
    "memory": "One protocol, one destination, one moment."
  },
  {
    "id": "practicum-210-11",
    "module": "sup210",
    "kind": "sequence",
    "title": "Capture the dropout while it happens",
    "prompt": "A Mac loses the staff network for around 20 seconds near one meeting room. Order an evidence-gathering visit so the wireless engineer can relate a report to a specific event.",
    "rationale": "Establish the baseline near the room, prepare Wireless Diagnostics, reproduce and timestamp the dropout, then send the resulting report with location and reproduction details through the support channel. A report without timing is harder to correlate with infrastructure events.",
    "memory": "Baseline, capture, correlate.",
    "objectives": [
      "sup210-03",
      "sup210-04"
    ],
    "refs": [
      "platform-support-supa1bc776c6"
    ],
    "options": [
      "Send the resulting report with its timing and location.",
      "Reproduce the dropout and mark its time.",
      "Record how the working connection behaves near the room.",
      "Prepare Wireless Diagnostics to collect evidence."
    ],
    "answer": [
      2,
      3,
      1,
      0
    ]
  },
  {
    "id": "checkpoint-sup210-01",
    "module": "sup210",
    "kind": "short",
    "title": "Explain what changing network service order accomplishes",
    "prompt": "A docked Mac has working Ethernet and Wi-Fi. The user wants Ethernet preferred when both are available. Which setting is relevant?",
    "rationale": "Review the network service order and place Ethernet above Wi-Fi if that fits policy. This sets a preference among active network services. A VPN or a more specific route can still affect individual destinations.",
    "objectives": [
      "sup210-01"
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-sup20c669055"
    ]
  },
  {
    "id": "checkpoint-sup210-03",
    "module": "sup210",
    "kind": "short",
    "title": "Use Wireless Diagnostics to investigate intermittent Wi-Fi",
    "prompt": "Only one Mac repeatedly drops Wi-Fi in a particular room. What utility would you use and when?",
    "rationale": "Run Wireless Diagnostics near the failure, note the time and location, and record the affected SSID. Compare the observations with a working device in the same location.",
    "objectives": [
      "sup210-03"
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-supa1bc776c6"
    ]
  },
  {
    "id": "checkpoint-sup210-04",
    "module": "sup210",
    "kind": "short",
    "title": "Explain the value of a Wireless Diagnostics report",
    "prompt": "A wireless engineer cannot reproduce an overnight disconnect on a user’s Mac. What evidence would help them investigate?",
    "rationale": "Provide the Wireless Diagnostics report through the approved support channel, together with a timestamp, location, and steps to reproduce. Its collected wireless information gives the engineer context beyond a screenshot of the Wi-Fi icon.",
    "objectives": [
      "sup210-04"
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-supa1bc776c6"
    ]
  },
  {
    "id": "recall-sup210-01",
    "module": "sup210",
    "kind": "flashcard",
    "title": "Why would you set Ethernet ahead of Wi-Fi in Mac network service order?",
    "prompt": "Why would you set Ethernet ahead of Wi-Fi in Mac network service order?",
    "rationale": "To prefer Ethernet when both services are eligible. Explicit routes, VPNs and destination-specific decisions can still affect the actual traffic path.",
    "objectives": [
      "sup210-01"
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-sup20c669055"
    ]
  },
  {
    "id": "recall-sup210-02",
    "module": "sup210",
    "kind": "flashcard",
    "title": "What can a successful ping to an IP address tell you?",
    "prompt": "What can a successful ping to an IP address tell you?",
    "rationale": "The target answered ICMP echo along that path at that moment. It does not verify name resolution, HTTPS or application login.",
    "objectives": [
      "sup210-02"
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-supa1bc776c6"
    ]
  },
  {
    "id": "recall-sup210-03",
    "module": "sup210",
    "kind": "flashcard",
    "title": "Which Mac tool can help explain periodic Wi-Fi drops even when the signal icon looks strong?",
    "prompt": "Which Mac tool can help explain periodic Wi-Fi drops even when the signal icon looks strong?",
    "rationale": "Wireless Diagnostics. Reproduce near the problem location and pair findings about wireless conditions with the user's time and network.",
    "objectives": [
      "sup210-03"
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-supa1bc776c6"
    ]
  },
  {
    "id": "recall-sup210-04",
    "module": "sup210",
    "kind": "flashcard",
    "title": "Why keep a Wireless Diagnostics report when escalating an intermittent connection problem?",
    "prompt": "Why keep a Wireless Diagnostics report when escalating an intermittent connection problem?",
    "rationale": "It gives the network team a bundle of configuration and diagnostic evidence captured around the incident. Add time, SSID and reproduction notes.",
    "objectives": [
      "sup210-04"
    ],
    "refs": [
      "source-9dfc4bc7351cfd",
      "platform-support-supa1bc776c6"
    ]
  },
  {
    "id": "dispatch-16",
    "module": "sup220",
    "kind": "ticket",
    "title": "Cellular desk · Joined but offline",
    "prompt": "A laptop joins an iPhone's Personal Hotspot. It gets no internet, and the iPhone was recently switched to a different cellular plan.",
    "objectives": [
      "sup220-01",
      "sup220-03"
    ],
    "stages": [
      {
        "prompt": "Which first test isolates the upstream path?",
        "options": [
          "Test whether the laptop can reach the iPhone’s hotspot gateway",
          "Test new web content on the iPhone over cellular alone",
          "Try a second laptop using the same hotspot password"
        ],
        "answer": 1,
        "explanations": [
          "This checks the local tethering link. The question asks whether the iPhone itself has a working connection to the carrier.",
          "The client depends on the host's cellular data path.",
          "A second client helps separate host and client issues, but it still depends on the same unknown cellular connection."
        ]
      },
      {
        "prompt": "The iPhone also fails over cellular. Next check?",
        "options": [
          "The selected data line, active plan, coverage and carrier support",
          "Confirm whether the laptop qualifies for Instant Hotspot",
          "Check whether a second laptop supports the hotspot’s Wi-Fi band"
        ],
        "answer": 0,
        "explanations": [
          "These determine upstream cellular availability and tethering eligibility.",
          "Instant Hotspot simplifies joining. The iPhone’s independent cellular test already failed, so client discovery is downstream of the current problem.",
          "Band compatibility matters when a client cannot join. It cannot explain the host iPhone failing to use cellular data on its own."
        ]
      }
    ],
    "refs": [
      "source-bb09404ebf7c23",
      "platform-support-sup0bab940f4",
      "platform-support-supcfc42a325",
      "platform-support-sup025284ac0"
    ],
    "rationale": "The client depends on the host's cellular data path. These determine upstream cellular availability and tethering eligibility."
  },
  {
    "id": "practicum-220-12",
    "module": "sup220",
    "kind": "ticket",
    "title": "The hotspot appears on only one laptop",
    "prompt": "An iPhone hotspot carries traffic for a nearby Mac, but an older laptop cannot join. How does the successful Mac test change the next steps?",
    "rationale": "The test supports that cellular data and hotspot service work for at least one client. Inspect the second laptop’s Wi-Fi compatibility and saved password. If available on the iPhone, test Maximize Compatibility, then retest that laptop and record the result.",
    "memory": "A working client shifts attention to what differs on the failing client.",
    "objectives": [
      "sup220-03"
    ],
    "refs": [
      "platform-support-sup025284ac0"
    ]
  },
  {
    "id": "lab-sup220",
    "module": "sup220",
    "kind": "lab",
    "title": "Separate a hotspot problem from a cellular problem",
    "objectives": [
      "sup220-01",
      "sup220-02",
      "sup220-03"
    ],
    "refs": [
      "platform-support-sup0bab940f4",
      "platform-support-supcfc42a325",
      "platform-support-sup025284ac0"
    ],
    "prompt": "1. On a cellular-capable iPhone or iPad, inspect the selected cellular data line and whether Personal Hotspot is available. Optional tabletop sample: the phone itself cannot load a page on cellular.\n2. Identify how you would prove the phone has working cellular data independently of Wi-Fi.\n3. Describe a second test if the phone has data but a nearby client cannot join its hotspot.",
    "rationale": "First verify the data line is enabled, cellular service is available, and an ordinary page loads over cellular. If upstream access works, inspect the plan’s hotspot support, Allow Others to Join, discovery, or the client password. These are two distinct connections.",
    "memory": "Test the phone’s uplink before testing the client."
  },
  {
    "id": "check-sup220",
    "module": "sup220",
    "kind": "choice",
    "title": "A hotspot has clients but no internet",
    "objectives": [
      "sup220-01",
      "sup220-02",
      "sup220-03"
    ],
    "refs": [
      "platform-support-sup0bab940f4",
      "platform-support-supcfc42a325",
      "platform-support-sup025284ac0"
    ],
    "prompt": "A laptop joins an iPhone hotspot but cannot load any sites. The iPhone itself also fails to browse with Wi-Fi off. Which investigation deserves priority?",
    "options": [
      "The active cellular data line, coverage, and service status on the iPhone",
      "The spelling of the hotspot password on the laptop",
      "The laptop’s screen-sharing permissions",
      "Whether the laptop can discover Bluetooth speakers"
    ],
    "answer": 0,
    "explanations": [
      "Both paths depend on the phone having a working cellular data connection.",
      "The laptop already joined, and this would not explain the phone’s own failure.",
      "These do not supply the hotspot’s upstream connection.",
      "This observation does not test the phone’s cellular path."
    ],
    "rationale": "When a client and its gateway both fail upstream, test the gateway’s own connection.",
    "memory": "Test the phone’s uplink before testing the client."
  },
  {
    "id": "checkpoint-sup220-01",
    "module": "sup220",
    "kind": "short",
    "title": "Distinguish cellular data failures from application-specific settings",
    "prompt": "Mail works on Wi-Fi and fails on cellular, but another app can use mobile data on the same iPhone. What would you inspect first?",
    "rationale": "Check whether cellular data is permitted for Mail and whether the intended data line is selected. Because other apps work, a complete carrier outage is a weaker first hypothesis.",
    "objectives": [
      "sup220-01"
    ],
    "refs": [
      "source-bb09404ebf7c23",
      "platform-support-sup0bab940f4",
      "platform-support-supcfc42a325"
    ]
  },
  {
    "id": "checkpoint-sup220-02",
    "module": "sup220",
    "kind": "short",
    "title": "Isolate a cellular registration or line-activation problem",
    "prompt": "A dual-SIM iPhone shows SOS for the work line after a carrier change. Which details belong in the support ticket?",
    "rationale": "Confirm the affected line is enabled, its eSIM or SIM is activated by the carrier, coverage is available, and the account is in service. Determine whether the other line registers and whether the carrier reports an outage.",
    "objectives": [
      "sup220-02"
    ],
    "refs": [
      "source-bb09404ebf7c23",
      "platform-support-sup0bab940f4",
      "platform-support-supcfc42a325"
    ]
  },
  {
    "id": "checkpoint-sup220-03",
    "module": "sup220",
    "kind": "short",
    "title": "Isolate a Personal Hotspot problem to the host or the client",
    "prompt": "A Mac sees an iPhone hotspot and joins it, but pages never load. Which independent test comes first?",
    "rationale": "On the iPhone, turn off Wi-Fi temporarily and verify cellular internet access. The hotspot shares that upstream connection. If cellular works, check carrier hotspot support and the client connection next.",
    "objectives": [
      "sup220-03"
    ],
    "refs": [
      "source-bb09404ebf7c23",
      "platform-support-sup025284ac0"
    ]
  },
  {
    "id": "recall-sup220-01",
    "module": "sup220",
    "kind": "flashcard",
    "title": "An app works on Wi-Fi but fails on cellular. What device-specific setting might explain it?",
    "prompt": "An app works on Wi-Fi but fails on cellular. What device-specific setting might explain it?",
    "rationale": "Check whether cellular data is allowed for that app. Also establish that the intended data line works for other apps.",
    "objectives": [
      "sup220-01"
    ],
    "refs": [
      "source-bb09404ebf7c23",
      "platform-support-sup0bab940f4",
      "platform-support-supcfc42a325"
    ]
  },
  {
    "id": "recall-sup220-02",
    "module": "sup220",
    "kind": "flashcard",
    "title": "The user has two eSIMs. Which fact matters when diagnosing mobile data?",
    "prompt": "The user has two eSIMs. Which fact matters when diagnosing mobile data?",
    "rationale": "Which active line is selected for cellular data, plus its coverage, plan and roaming settings where relevant. The default voice line may be different.",
    "objectives": [
      "sup220-02"
    ],
    "refs": [
      "source-bb09404ebf7c23",
      "platform-support-sup0bab940f4",
      "platform-support-supcfc42a325"
    ]
  },
  {
    "id": "recall-sup220-03",
    "module": "sup220",
    "kind": "flashcard",
    "title": "A laptop sees the iPhone's Personal Hotspot but has no internet. What do you test on the iPhone first?",
    "prompt": "A laptop sees the iPhone's Personal Hotspot but has no internet. What do you test on the iPhone first?",
    "rationale": "Test a new page using cellular data on the iPhone. Hotspot clients depend on the host having a working cellular data connection and a supported plan.",
    "objectives": [
      "sup220-03"
    ],
    "refs": [
      "source-bb09404ebf7c23",
      "platform-support-sup025284ac0"
    ]
  },
  {
    "id": "dispatch-17",
    "module": "sup230",
    "kind": "ticket",
    "title": "Security desk · A warning on first launch",
    "prompt": "An employee downloaded an unfamiliar replacement for an approved Mac utility. macOS displays a trust warning.",
    "objectives": [
      "sup230-03",
      "sup230-04",
      "sup230-05"
    ],
    "stages": [
      {
        "prompt": "How do you begin?",
        "options": [
          "Start by reviewing the user’s permissions for the Documents folder",
          "Collect the exact warning and verify the approved distribution source and version",
          "Treat the warning as an app crash and search for a matching crash report"
        ],
        "answer": 1,
        "explanations": [
          "File access can matter once the tool runs. A first-launch trust alert calls for checking the distribution source and precise warning first.",
          "Different warnings can reflect trust, integrity or known malware. Verify provenance first.",
          "Crash reports help after a process starts and fails. A trust block can prevent the replacement from launching at all."
        ]
      },
      {
        "prompt": "The vendor provides a current, approved notarized build. What does notarization establish?",
        "options": [
          "That the user downloaded the replacement from the organization’s approved portal",
          "That the submitted build received App Store editorial review",
          "That Apple checked the submitted build for known malicious content"
        ],
        "answer": 2,
        "explanations": [
          "Notarization concerns the submitted build. The help desk still needs to verify which source supplied this particular download.",
          "Developer ID software distributed independently can be notarized. That automated check has a different scope from App Store review.",
          "It is one trust signal for that build; retain other layers of protection."
        ]
      }
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup14ec703ce",
      "platform-support-supbb8762b42",
      "platform-support-sup1bb3ceba8",
      "platform-support-sup95904c270"
    ],
    "rationale": "Different warnings can reflect trust, integrity or known malware. Verify provenance first. It is one trust signal for that build; retain other layers of protection."
  },
  {
    "id": "lab-sup230",
    "module": "sup230",
    "kind": "lab",
    "title": "Map three Mac app protections",
    "objectives": [
      "sup230-03",
      "sup230-04",
      "sup230-05",
      "sup230-06"
    ],
    "refs": [
      "platform-support-supbb8762b42",
      "platform-support-sup1bb3ceba8",
      "platform-support-sup95904c270"
    ],
    "prompt": "1. Use the linked Apple articles to draw three boxes: before distribution, at first opening, and during ongoing protection.\n2. Place notarization, Gatekeeper, and XProtect where each is especially useful. Write what evidence each evaluates.\n3. A previously accepted app later becomes known malware. Explain why an earlier check cannot settle the new report.",
    "rationale": "Notarization includes Apple’s automated check of submitted software for known malicious content. Gatekeeper evaluates trust when opening downloaded software. XProtect uses updated protections to detect and remediate known malware. These layers complement one another as threat information changes.",
    "memory": "Submission, opening, and continuing protection."
  },
  {
    "id": "checkpoint-sup230-06",
    "module": "sup230",
    "kind": "fill",
    "title": "Identify the malware defense",
    "prompt": "Apple’s built-in macOS technology for detecting and remediating known malware is called ____.",
    "rationale": "XProtect uses updated detection rules and can remediate known malware. Gatekeeper assesses software trust and notarization checks submitted software.",
    "objectives": [
      "sup230-06"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup95904c270"
    ],
    "answer": [
      "XProtect",
      "X Protect"
    ]
  },
  {
    "id": "check-sup230",
    "module": "sup230",
    "kind": "choice",
    "title": "A notarized app behaves suspiciously",
    "objectives": [
      "sup230-03",
      "sup230-04",
      "sup230-05",
      "sup230-06"
    ],
    "refs": [
      "platform-support-supbb8762b42",
      "platform-support-sup1bb3ceba8",
      "platform-support-sup95904c270"
    ],
    "prompt": "A user argues that notarization guarantees an app will remain safe forever. Which statement best corrects that conclusion?",
    "options": [
      "Notarization is local permission for microphone access",
      "Notarization is a submission-time check, while protections such as XProtect can respond to later discoveries",
      "System Integrity Protection notarizes downloaded apps in real time",
      "Gatekeeper permanently turns off after the first notarized app is opened"
    ],
    "answer": 1,
    "explanations": [
      "Privacy permission and Apple’s notarization service are separate mechanisms.",
      "Checking a software submission is one layer in the Mac’s ongoing defenses.",
      "SIP restricts modification of protected system resources.",
      "Gatekeeper continues to enforce relevant policy for downloaded software."
    ],
    "rationale": "Time matters: evidence at publication and evidence during later use can differ.",
    "memory": "Submission, opening, and continuing protection."
  },
  {
    "id": "practicum-230-13",
    "module": "sup230",
    "kind": "match",
    "title": "Which protection produced this clue?",
    "prompt": "Match each technician’s observation to the relevant Mac protection.",
    "rationale": "Gatekeeper assesses downloaded software at launch. Notarization records Apple’s automated check of submitted software. XProtect addresses known malware. System Integrity Protection restricts modification of protected resources. Use the observed event to choose which protection to investigate.",
    "memory": "Launch assessment, submission check, malware defense, system integrity.",
    "objectives": [
      "sup230-02",
      "sup230-03",
      "sup230-04",
      "sup230-05",
      "sup230-06"
    ],
    "refs": [
      "platform-support-supbb8762b42",
      "platform-support-sup1bb3ceba8",
      "platform-support-sup95904c270",
      "platform-support-sup898b4a0db"
    ],
    "pairs": [
      [
        "Downloaded software is assessed when opened",
        "Gatekeeper"
      ],
      [
        "A developer submits a build for automated screening",
        "Notarization"
      ],
      [
        "Updated malware signatures identify a known threat",
        "XProtect"
      ],
      [
        "A protected system location resists a privileged write",
        "System Integrity Protection"
      ]
    ]
  },
  {
    "id": "12",
    "module": "sup230",
    "kind": "choice",
    "title": "Security comparison",
    "prompt": "Which technology protects designated system files even against ordinary root processes?",
    "options": [
      "FileVault",
      "Gatekeeper",
      "System Integrity Protection",
      "Time Machine"
    ],
    "answer": 2,
    "rationale": "SIP restricts modification of protected system resources. FileVault protects data at rest; Gatekeeper evaluates software trust; Time Machine provides backups.",
    "objectives": [
      "sup230-02"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup898b4a0db"
    ]
  },
  {
    "id": "checkpoint-sup230-01",
    "module": "sup230",
    "kind": "short",
    "title": "Diagnose an app that is frozen or repeatedly quits",
    "prompt": "A document editor freezes while exporting a single file. How would you separate a file-specific issue from an app-wide one?",
    "rationale": "Allow time for the export, then try a normal quit if possible. If the app is unresponsive, explain that unsaved work could be lost before force quitting. Reopen it and test a different file, then check for app and OS updates.",
    "objectives": [
      "sup230-01"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-supd2dffe733"
    ]
  },
  {
    "id": "checkpoint-sup230-02",
    "module": "sup230",
    "kind": "short",
    "title": "Explain why critical system locations resist modification",
    "prompt": "A legitimate legacy installer requests administrator credentials but still cannot write into a protected macOS system location. What should the help desk tell the vendor?",
    "rationale": "System Integrity Protection limits changes to protected system resources even for privileged processes. Ask for a compatible installer that writes to supported locations. The fact that the installer used administrator credentials does not make the destination appropriate.",
    "objectives": [
      "sup230-02"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup898b4a0db"
    ]
  },
  {
    "id": "checkpoint-sup230-03",
    "module": "sup230",
    "kind": "short",
    "title": "Relate Apple’s prevention, detection, and remediation protections",
    "prompt": "A team claims that signing an app makes all other malware checks unnecessary. Which distinct protections would you explain?",
    "rationale": "A signature identifies the signer and lets macOS check for alteration. Gatekeeper evaluates downloaded software before it runs, notarization screens submitted software, and XProtect detects and can remediate known malware. These cover different points in the software’s life.",
    "objectives": [
      "sup230-03"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup14ec703ce",
      "platform-support-supbb8762b42",
      "platform-support-sup1bb3ceba8",
      "platform-support-sup95904c270"
    ]
  },
  {
    "id": "checkpoint-sup230-04",
    "module": "sup230",
    "kind": "short",
    "title": "Describe how macOS assesses downloaded software and protects execution",
    "prompt": "A newly downloaded tool triggers an unidentified-developer warning. What should the technician establish before the user launches it?",
    "rationale": "Confirm the distribution source and whether the developer supplies a signed and notarized release. Gatekeeper assesses trust and integrity at launch. Runtime protections help resist tampering while software is running.",
    "objectives": [
      "sup230-04"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-supbb8762b42"
    ]
  },
  {
    "id": "checkpoint-sup230-05",
    "module": "sup230",
    "kind": "short",
    "title": "Explain Apple’s malware screening for apps distributed independently",
    "prompt": "A vendor says its app is notarized. Does that certify its business practices or guarantee future versions are safe?",
    "rationale": "No. Apple’s notarization service checks submitted software for known malicious content and other requirements. Confirm that this copy comes from the expected developer and applies to the version being installed.",
    "objectives": [
      "sup230-05"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup1bb3ceba8"
    ]
  },
  {
    "id": "recall-sup230-01",
    "module": "sup230",
    "kind": "flashcard",
    "title": "Which evidence should you capture before force-quitting a repeatedly unresponsive Mac app?",
    "prompt": "Which evidence should you capture before force-quitting a repeatedly unresponsive Mac app?",
    "rationale": "App name and version, exact operation, time and Activity Monitor state. Save work where possible. Force Quit can discard unsaved changes.",
    "objectives": [
      "sup230-01"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-supd2dffe733"
    ]
  },
  {
    "id": "recall-sup230-02",
    "module": "sup230",
    "kind": "flashcard",
    "title": "What prevents ordinary root processes from changing protected macOS system locations?",
    "prompt": "What prevents ordinary root processes from changing protected macOS system locations?",
    "rationale": "System Integrity Protection limits writes and other operations on protected resources. Administrator privileges alone do not remove those protections.",
    "objectives": [
      "sup230-02"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup898b4a0db"
    ]
  },
  {
    "id": "recall-sup230-03",
    "module": "sup230",
    "kind": "flashcard",
    "title": "Which three Mac technologies correspond to distribution scanning, launch checks and built-in malware detection?",
    "prompt": "Which three Mac technologies correspond to distribution scanning, launch checks and built-in malware detection?",
    "rationale": "Notarization checks submitted software for known malware. Gatekeeper assesses software at launch. XProtect detects and can remediate known malware.",
    "objectives": [
      "sup230-03"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup14ec703ce",
      "platform-support-supbb8762b42",
      "platform-support-sup1bb3ceba8",
      "platform-support-sup95904c270"
    ]
  },
  {
    "id": "recall-sup230-04",
    "module": "sup230",
    "kind": "flashcard",
    "title": "What is Gatekeeper assessing when an internet download first launches?",
    "prompt": "What is Gatekeeper assessing when an internet download first launches?",
    "rationale": "Trust information such as source, signature, integrity and notarization under the applicable policy. Capture the exact warning when a launch fails.",
    "objectives": [
      "sup230-04"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-supbb8762b42"
    ]
  },
  {
    "id": "recall-sup230-05",
    "module": "sup230",
    "kind": "flashcard",
    "title": "What does a notarization ticket tell you about an app?",
    "prompt": "What does a notarization ticket tell you about an app?",
    "rationale": "Apple's automated service checked the submitted software for known malicious content and issued a ticket. That result can be revoked and is not a permanent safety guarantee.",
    "objectives": [
      "sup230-05"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup1bb3ceba8"
    ]
  },
  {
    "id": "recall-sup230-06",
    "module": "sup230",
    "kind": "flashcard",
    "title": "Which built-in macOS component uses updated malware detection rules and can remediate known threats?",
    "prompt": "Which built-in macOS component uses updated malware detection rules and can remediate known threats?",
    "rationale": "XProtect. A detection belongs in the organization's incident workflow with the exact alert, timing and software source.",
    "objectives": [
      "sup230-06"
    ],
    "refs": [
      "source-e2c767d421372c",
      "platform-support-sup95904c270"
    ]
  },
  {
    "id": "dispatch-18",
    "module": "sup240",
    "kind": "ticket",
    "title": "Privacy desk · Silent in one app",
    "prompt": "A user can record audio in one app but cannot be heard in another.",
    "objectives": [
      "sup240-02",
      "sup240-03"
    ],
    "stages": [
      {
        "prompt": "Which comparison is the strongest first step?",
        "options": [
          "Check the failing app's microphone permission and selected input",
          "Test whether the work account can place a video call from another device",
          "Compare microphone performance with a different external headset"
        ],
        "answer": 0,
        "explanations": [
          "Another app already captured audio; check the affected app's access and input path.",
          "This may reveal a broader service issue. The observed difference between local apps first calls for inspecting the failing app’s access and input.",
          "A hardware comparison is useful if more than one app fails or the problem follows a headset. Start with the known working input and the affected app."
        ]
      },
      {
        "prompt": "The permission is correct but the app selected a disconnected headset. How do you finish?",
        "options": [
          "Verify audio by recording again in the already working app",
          "Confirm a live test with the intended input and leave other permissions intact",
          "Reopen the app and check that the microphone permission still reads Allowed"
        ],
        "answer": 1,
        "explanations": [
          "This reconfirms baseline hardware behavior, but it does not prove that the affected app now uses the intended input.",
          "A live test validates the user's task on the relevant input.",
          "Permission was already correct. A readout alone cannot verify a signal from the newly selected microphone."
        ]
      }
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-sup009b44940",
      "platform-support-supae21a43c8"
    ],
    "rationale": "Another app already captured audio; check the affected app's access and input path. A live test validates the user's task on the relevant input."
  },
  {
    "id": "practicum-240-14",
    "module": "sup240",
    "kind": "ticket",
    "title": "The wrong person can open a shared folder",
    "prompt": "A team share accepts the intended project owner and a second user who should have read-only access. What records and test would show whether the second user actually has write permission?",
    "rationale": "Inspect the folder’s Sharing configuration, users and groups, plus filesystem permissions. Determine which account authenticated to the share. With authorization, use a disposable test file to check effective access. Document the account and result before changing permissions.",
    "memory": "Test effective access with the identity that actually connected.",
    "objectives": [
      "sup240-04"
    ],
    "refs": [
      "platform-support-sup866a53348",
      "mac-help-mchlp1203"
    ]
  },
  {
    "id": "lab-sup240",
    "module": "sup240",
    "kind": "lab",
    "title": "Trace permissions for one app and one shared service",
    "objectives": [
      "sup240-01",
      "sup240-02",
      "sup240-03",
      "sup240-04"
    ],
    "refs": [
      "platform-support-sup009b44940",
      "platform-support-supae21a43c8",
      "platform-support-sup866a53348"
    ],
    "prompt": "1. On iPhone, inspect Privacy & Security → Location Services and note the access level for a familiar app. Then inspect Microphone for the same app, if listed.\n2. On Mac, open System Settings → General → Sharing and inspect whether File Sharing is enabled. Leave all settings unchanged.\n3. A coworker claims enabling File Sharing will give their meeting app microphone access. Use your observations to explain the difference.",
    "rationale": "Location and microphone permissions independently control access to device capabilities. Sharing settings govern services such as sharing files with network users. Check Microphone for the meeting app, then its selected input device if access is already allowed.",
    "memory": "Identify the resource and the app asking for it."
  },
  {
    "id": "check-sup240",
    "module": "sup240",
    "kind": "choice",
    "title": "Only one app cannot use the microphone",
    "objectives": [
      "sup240-02",
      "sup240-03",
      "sup240-04"
    ],
    "refs": [
      "platform-support-sup009b44940",
      "platform-support-supae21a43c8",
      "platform-support-sup866a53348"
    ],
    "prompt": "On a Mac, voice recording works in one app but a meeting app receives silence. Which check targets an independent permission that could explain this?",
    "options": [
      "Whether File Sharing is enabled under General → Sharing",
      "Whether Location Services is set to precise",
      "Whether the meeting app has microphone access under Privacy & Security",
      "Whether AirDrop is set to Contacts Only"
    ],
    "answer": 2,
    "explanations": [
      "File Sharing exposes a network service and does not grant microphone access.",
      "Location precision does not grant audio input access.",
      "App-specific access can differ even on the same device.",
      "AirDrop receiving visibility has no direct bearing on microphone access."
    ],
    "rationale": "A working microphone in one app is compatible with denied access in another.",
    "memory": "Identify the resource and the app asking for it."
  },
  {
    "id": "checkpoint-sup240-01",
    "module": "sup240",
    "kind": "short",
    "title": "Explain how a device provides location to services and apps",
    "prompt": "An iPad without GPS still estimates where it is. What other information can contribute to the estimate?",
    "rationale": "Location Services can use nearby Wi-Fi and Bluetooth information, as well as GPS and cellular data when available. The hardware, environment, and app permissions influence what location the app receives.",
    "objectives": [
      "sup240-01"
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-sup009b44940"
    ]
  },
  {
    "id": "checkpoint-sup240-02",
    "module": "sup240",
    "kind": "short",
    "title": "Inspect the level of location access granted to an app",
    "prompt": "A delivery app finds the right neighborhood but cannot pinpoint the building. Which two location settings should you inspect?",
    "rationale": "Check whether the app has location access when needed and whether Precise Location is enabled for that app. Confirm with the user before granting more precise access.",
    "objectives": [
      "sup240-02"
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-sup009b44940",
      "platform-support-supae21a43c8"
    ]
  },
  {
    "id": "checkpoint-sup240-03",
    "module": "sup240",
    "kind": "short",
    "title": "Trace access to a device feature or a category of personal data",
    "prompt": "A Mac video app can use the camera but records silence. What separate privacy permission could explain that?",
    "rationale": "Inspect microphone access for that app in System Settings > Privacy & Security, then check the app’s selected input. Permission for the camera does not grant microphone access.",
    "objectives": [
      "sup240-03"
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-supae21a43c8"
    ]
  },
  {
    "id": "checkpoint-sup240-04",
    "module": "sup240",
    "kind": "short",
    "title": "Find the Mac setting that exposes a file or service to other users",
    "prompt": "A user can reach a Mac on the network but cannot open its shared folder. Which two layers would you check?",
    "rationale": "Check that File Sharing is enabled in System Settings > General > Sharing. Then inspect the shared folder list and access granted to the connecting user, including underlying file permissions.",
    "objectives": [
      "sup240-04"
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-sup866a53348"
    ]
  },
  {
    "id": "recall-sup240-01",
    "module": "sup240",
    "kind": "flashcard",
    "title": "What can an app use Location Services to do?",
    "prompt": "What can an app use Location Services to do?",
    "rationale": "Request a location estimate for features such as maps or weather, subject to system and app-specific permission and accuracy settings.",
    "objectives": [
      "sup240-01"
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-sup009b44940"
    ]
  },
  {
    "id": "recall-sup240-02",
    "module": "sup240",
    "kind": "flashcard",
    "title": "A map shows only a broad area. Which app-specific location setting can matter?",
    "prompt": "A map shows only a broad area. Which app-specific location setting can matter?",
    "rationale": "Precise Location on supported devices, together with when the app is permitted to access location. Check those before concluding the GPS hardware failed.",
    "objectives": [
      "sup240-02"
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-sup009b44940",
      "platform-support-supae21a43c8"
    ]
  },
  {
    "id": "recall-sup240-03",
    "module": "sup240",
    "kind": "flashcard",
    "title": "A meeting app has camera access but audio input fails. Which permission must be checked separately?",
    "prompt": "A meeting app has camera access but audio input fails. Which permission must be checked separately?",
    "rationale": "Microphone access for that app. Then inspect the selected microphone and whether another app can capture audio from it.",
    "objectives": [
      "sup240-03"
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-supae21a43c8"
    ]
  },
  {
    "id": "recall-sup240-04",
    "module": "sup240",
    "kind": "flashcard",
    "title": "A Mac is visible as a file server but a user cannot open one shared folder. What controls both stages?",
    "prompt": "A Mac is visible as a file server but a user cannot open one shared folder. What controls both stages?",
    "rationale": "File Sharing must be enabled, and that user must be allowed access to the share and underlying folder. Discovery alone grants no file permission.",
    "objectives": [
      "sup240-04"
    ],
    "refs": [
      "source-25ec4651a24f6c",
      "platform-support-sup866a53348"
    ]
  },
  {
    "id": "dispatch-19",
    "module": "sup250",
    "kind": "ticket",
    "title": "Security desk · A locked Mac",
    "prompt": "An employee forgot their Mac login password. The FileVault startup screen appears. An administrator offers their own password but is unsure whether they are enabled for FileVault.",
    "objectives": [
      "sup250-02",
      "sup250-03",
      "sup250-04"
    ],
    "stages": [
      {
        "prompt": "Which fact do you need first?",
        "options": [
          "Whether a supported volume-unlock credential or current escrowed recovery key is available",
          "Whether the administrator can reset the employee’s password after logging into macOS",
          "Whether the employee can sign in to the organization’s web identity portal"
        ],
        "answer": 0,
        "explanations": [
          "Volume unlock has its own authorization requirements.",
          "Normal account administration takes place after the system is accessible. It does not establish that this administrator can unlock the startup volume.",
          "A valid work identity helps verify the user but is not itself proof of an authorized FileVault unlock method."
        ]
      },
      {
        "prompt": "The service desk verifies the user's identity and has an authorized recovery workflow. What should go in the case record?",
        "options": [
          "A transcript of every recovery prompt, including the credential entered",
          "A note that the platform supports recovery, without recording the outcome",
          "The method used, outcome and follow-up, excluding recovery secrets"
        ],
        "answer": 2,
        "explanations": [
          "A transcript may include sensitive material. Record milestones and results without recording the recovery credential.",
          "Supported capability is background information. The next technician needs to know what was actually tried, whether the user regained access, and what remains.",
          "Document the method and evidence while keeping credentials in their approved system."
        ]
      }
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-sup65aa7416b",
      "platform-support-supe5b6bc3d2"
    ],
    "rationale": "Volume unlock has its own authorization requirements. Document the method and evidence while keeping credentials in their approved system."
  },
  {
    "id": "practicum-250-23",
    "module": "sup250",
    "kind": "ticket",
    "title": "The old keychain after an authorized reset",
    "prompt": "A user signs in with a newly reset Mac password but sees repeated requests for the former login keychain password. Why is another account reset unlikely to help?",
    "rationale": "The password reset can change account authentication without changing the encryption password of the existing login keychain. If the old password is available, follow the supported keychain procedure. If not, discuss the effect of creating a new default keychain and recovery of individual credentials.",
    "memory": "Resetting sign-in does not re-encrypt an old keychain with an unknown key.",
    "objectives": [
      "sup250-02"
    ],
    "refs": [
      "platform-support-sup65aa7416b"
    ]
  },
  {
    "id": "lab-sup250",
    "module": "sup250",
    "kind": "lab",
    "title": "Distinguish signing in from unlocking a disk",
    "objectives": [
      "sup250-01",
      "sup250-02",
      "sup250-03",
      "sup250-04"
    ],
    "refs": [
      "platform-support-sup72e8c67c3",
      "platform-support-sup65aa7416b",
      "platform-support-supe5b6bc3d2"
    ],
    "prompt": "1. On Mac, inspect Users & Groups and the FileVault status under Privacy & Security. Write generic roles and status only.\n2. Draw two moments: unlocking an encrypted startup volume after shutdown, then using a logged-in account to approve a system change.\n3. A user forgot their login password. List the supported recovery options you would investigate based on what was configured. Keep keys and credentials out of your notes.",
    "rationale": "An enabled user or an appropriate recovery method can unlock a FileVault volume. Administrative privileges govern authorized system changes once running. Password reset options vary with the configuration and may include an Apple Account, another administrator, or a FileVault recovery key. Check the options actually offered on the Mac.",
    "memory": "Check disk-unlock authority and account role separately."
  },
  {
    "id": "6",
    "module": "sup250",
    "kind": "lab",
    "title": "Inspect FileVault",
    "prompt": "On your Mac, run fdesetup status in Terminal. Compare the result with System Settings > Privacy & Security > FileVault. Do not change the setting.",
    "options": [],
    "answer": null,
    "rationale": "Both checks help establish whether FileVault is enabled. On Apple silicon, hardware-backed storage encryption exists even when FileVault is off; FileVault adds credential-based protection.",
    "objectives": [
      "sup250-03"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-supe5b6bc3d2"
    ]
  },
  {
    "id": "check-sup250",
    "module": "sup250",
    "kind": "choice",
    "title": "What a second administrator can prove",
    "objectives": [
      "sup250-01",
      "sup250-02",
      "sup250-04"
    ],
    "refs": [
      "platform-support-sup72e8c67c3",
      "platform-support-sup65aa7416b",
      "platform-support-supe5b6bc3d2"
    ],
    "prompt": "A technician confirms that a second Mac user is an administrator. Before promising that this user can unlock a FileVault-protected disk at startup, what must they verify?",
    "options": [
      "Whether the second user’s display language is English",
      "Whether the second user’s home folder is on iCloud Drive",
      "Whether the Mac permits incoming screen sharing",
      "Whether that user is actually authorized to unlock the volume"
    ],
    "answer": 3,
    "explanations": [
      "Login language does not establish disk unlock authorization.",
      "Home-folder location does not prove FileVault authorization.",
      "Remote sharing status does not confer startup disk access.",
      "Administrator status and FileVault unlock eligibility are separate facts."
    ],
    "rationale": "Ask who can unlock this disk as well as who can administer the running Mac.",
    "memory": "Check disk-unlock authority and account role separately."
  },
  {
    "id": "checkpoint-sup250-01",
    "module": "sup250",
    "kind": "short",
    "title": "Distinguish everyday privileges from administrative authority",
    "prompt": "A standard user can edit their files but cannot authorize a change affecting every Mac user. Is the account necessarily broken?",
    "rationale": "No. A standard account supports normal personal work. Some system-wide operations require authorization from an administrator. Have an authorized administrator handle the specific change rather than permanently increasing privileges.",
    "objectives": [
      "sup250-01"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-sup72e8c67c3"
    ]
  },
  {
    "id": "checkpoint-sup250-02",
    "module": "sup250",
    "kind": "short",
    "title": "Choose a password reset path that matches the available credentials",
    "prompt": "A Mac user forgot their login password. Which recovery options would you check before concluding the machine must be erased?",
    "rationale": "Identify another authorized administrator, recovery options offered through the Apple Account, or an available FileVault recovery key. The options depend on how the Mac was configured. A reset can leave the old login keychain inaccessible.",
    "objectives": [
      "sup250-02"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-sup65aa7416b"
    ]
  },
  {
    "id": "checkpoint-sup250-03",
    "module": "sup250",
    "kind": "short",
    "title": "Explain the added protection FileVault provides",
    "prompt": "An employee asks why FileVault matters on a Mac with Apple silicon if its storage is already encrypted. What would you teach?",
    "rationale": "The internal storage already uses hardware-backed encryption. FileVault adds user-credential-based protection for unlocking data at startup, so possession of the powered-off Mac alone is insufficient to read the protected volume.",
    "objectives": [
      "sup250-03"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-supe5b6bc3d2"
    ]
  },
  {
    "id": "checkpoint-sup250-04",
    "module": "sup250",
    "kind": "short",
    "title": "Identify the credentials that can unlock a FileVault-protected volume",
    "prompt": "A technician knows a Mac has three local accounts. Can any of the three passwords unlock FileVault at startup?",
    "rationale": "Only an account authorized to unlock that encrypted volume can unlock it at startup with its credentials. An eligible recovery method, such as the recovery key, may provide another path. Verify authorized users or the approved recovery record without asking the user to disclose a key in the ticket.",
    "objectives": [
      "sup250-04"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-supe5b6bc3d2"
    ]
  },
  {
    "id": "practicum-250-15",
    "module": "sup250",
    "kind": "short",
    "title": "Explain two authentication prompts at startup",
    "prompt": "A trainee says, “If a local administrator can reset a login password, they must also be able to unlock any FileVault disk.” Explain the missing distinction in terms of a powered-off Mac.",
    "rationale": "A startup volume must be unlocked before normal macOS account administration is available. FileVault authorization or its approved recovery mechanism handles that boundary. An administrator’s power to reset a login password in a running system does not grant them every disk-unlock credential.",
    "memory": "Ask which boundary the credential opens.",
    "objectives": [
      "sup250-01",
      "sup250-02",
      "sup250-04"
    ],
    "refs": [
      "platform-support-sup72e8c67c3",
      "platform-support-sup65aa7416b",
      "platform-support-supe5b6bc3d2"
    ]
  },
  {
    "id": "9",
    "module": "sup250",
    "kind": "short",
    "title": "Teach FileVault",
    "prompt": "Explain FileVault to a new technician, including why it matters on Apple silicon and the role of recovery keys.",
    "options": [],
    "answer": null,
    "rationale": "Cover credential-bound protection, startup authentication, recovery methods, and the importance of secure recovery key handling. Distinguish hardware encryption from FileVault protection.",
    "objectives": [
      "sup250-03",
      "sup250-04"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-supe5b6bc3d2"
    ]
  },
  {
    "id": "recall-sup250-01",
    "module": "sup250",
    "kind": "flashcard",
    "title": "How do standard and administrator Mac accounts differ during support?",
    "prompt": "How do standard and administrator Mac accounts differ during support?",
    "rationale": "An administrator can authorize system-wide changes and manage other accounts. A standard user typically needs authorization for administrative changes.",
    "objectives": [
      "sup250-01"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-sup72e8c67c3"
    ]
  },
  {
    "id": "recall-sup250-02",
    "module": "sup250",
    "kind": "flashcard",
    "title": "Which three recovery paths might be available for a forgotten Mac login password?",
    "prompt": "Which three recovery paths might be available for a forgotten Mac login password?",
    "rationale": "Depending on setup, use another authorized administrator, the Apple Account reset workflow, or a FileVault recovery key via the offered recovery flow. Check the actual prompts.",
    "objectives": [
      "sup250-02"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-sup65aa7416b"
    ]
  },
  {
    "id": "recall-sup250-03",
    "module": "sup250",
    "kind": "flashcard",
    "title": "What protection does FileVault add on a Mac that already uses hardware-backed encryption?",
    "prompt": "What protection does FileVault add on a Mac that already uses hardware-backed encryption?",
    "rationale": "It ties access to the encrypted data to an authorized unlock credential; possession of the computer alone does not supply that authorization.",
    "objectives": [
      "sup250-03"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-supe5b6bc3d2"
    ]
  },
  {
    "id": "recall-sup250-04",
    "module": "sup250",
    "kind": "flashcard",
    "title": "Which credentials might unlock a FileVault volume?",
    "prompt": "Which credentials might unlock a FileVault volume?",
    "rationale": "An enabled user's password or a valid recovery key through the supported workflow. The organization's escrowed key is useful only if current and appropriately authorized.",
    "objectives": [
      "sup250-04"
    ],
    "refs": [
      "source-0e5b12dd35e1a7",
      "platform-support-supe5b6bc3d2"
    ]
  },
  {
    "id": "dispatch-20",
    "module": "sup260",
    "kind": "ticket",
    "title": "Security desk · Shared iPad missing",
    "prompt": "A supervised company iPad was left in a classroom. The organization wants to recover it with its data intact.",
    "objectives": [
      "sup260-01",
      "sup260-02",
      "sup260-03"
    ],
    "stages": [
      {
        "prompt": "Which managed action best matches that goal?",
        "options": [
          "Enable user-linked Activation Lock as the primary recovery action",
          "Use Managed Lost Mode and a return message",
          "Send a standard remote lock and ask staff to identify the asset later"
        ],
        "answer": 1,
        "explanations": [
          "Activation Lock deters unauthorized reactivation. It does not provide the managed return message or lost-device recovery workflow requested here.",
          "Lost Mode can lock, display contact information and support authorized location requests.",
          "A standard lock can secure access. Managed Lost Mode also supports a custom return message and authorized location requests for this supervised iPad."
        ]
      },
      {
        "prompt": "A teacher finds the iPad. Who ends the managed lock?",
        "options": [
          "An authorized management administrator",
          "The teacher who knows the iPad’s normal unlock passcode",
          "The employee who originally signed in to their personal Find My account"
        ],
        "answer": 0,
        "explanations": [
          "The management service disables Managed Lost Mode after recovery.",
          "A normal passcode unlocks the device in ordinary use. Managed Lost Mode must be disabled through the management service.",
          "Personal Lost Mode and Managed Lost Mode use different authorities. This lock was imposed by the organization’s service."
        ]
      }
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-sup1c97e6d26",
      "platform-support-sup827b21e33"
    ],
    "rationale": "Lost Mode can lock, display contact information and support authorized location requests. The management service disables Managed Lost Mode after recovery."
  },
  {
    "id": "practicum-260-16",
    "module": "sup260",
    "kind": "ticket",
    "title": "The recovered iPad still shows a return message",
    "prompt": "Facilities returns a supervised iPad to IT. Powering it off and back on still shows the organization’s lost-device message. Which action belongs to the management team, and what should the technician verify next?",
    "rationale": "Confirm the device identity against the lost-asset record. Have an authorized administrator disable Managed Lost Mode through the management service, allow the iPad to check in, and verify normal access. Document recovery before returning the device.",
    "memory": "Recover the asset, clear its managed state, and verify access.",
    "objectives": [
      "sup260-03"
    ],
    "refs": [
      "platform-support-sup827b21e33"
    ]
  },
  {
    "id": "lab-sup260",
    "module": "sup260",
    "kind": "lab",
    "title": "Write a lost-device support decision",
    "objectives": [
      "sup260-01",
      "sup260-02",
      "sup260-03",
      "sup260-04"
    ],
    "refs": [
      "platform-support-sup1c97e6d26",
      "platform-support-sup827b21e33",
      "platform-support-supcb2d04c0a",
      "platform-support-supd3139bab8"
    ],
    "prompt": "1. Simulate two calls: a user has lost a personal iPhone with Find My enabled, and an organization has lost a supervised iPad enrolled in its device management service.\n2. Choose a lost-device action for each and name who initiates it. Record which action can display recovery contact details on the device.\n3. Explain what Activation Lock adds if a supported device is erased. Keep the exercise on paper.",
    "rationale": "The owner can mark the personal iPhone as lost in Find My. An authorized administrator can enable Managed Lost Mode on the supervised iPad. Both can present contact information. Activation Lock controls reactivation, and its owner or organization relationship determines how legitimate release is handled.",
    "memory": "First identify who controls the device."
  },
  {
    "id": "check-sup260",
    "module": "sup260",
    "kind": "choice",
    "title": "One phone, two kinds of protection",
    "objectives": [
      "sup260-01",
      "sup260-02",
      "sup260-03",
      "sup260-04"
    ],
    "refs": [
      "platform-support-sup1c97e6d26",
      "platform-support-sup827b21e33",
      "platform-support-supcb2d04c0a",
      "platform-support-supd3139bab8"
    ],
    "prompt": "A supervised, enrolled iPad is missing. IT needs to lock it remotely and display return information while retaining its contents. Which feature directly fits that request?",
    "options": [
      "Managed Lost Mode",
      "Activation Lock alone",
      "Lockdown Mode",
      "A remote erase"
    ],
    "answer": 0,
    "explanations": [
      "A device management administrator can lock a supported supervised device and show a message on its screen.",
      "Activation Lock governs reactivation and does not by itself issue this managed lost-device command.",
      "This reduces exposure to highly targeted attacks rather than enabling an administrator’s lost-device message.",
      "Erasing removes the user’s data rather than retaining the current device contents."
    ],
    "rationale": "Separate the immediate lost-device action from protections applied during reactivation.",
    "memory": "First identify who controls the device."
  },
  {
    "id": "checkpoint-sup260-01",
    "module": "sup260",
    "kind": "short",
    "title": "Explain how activation remains protected after a device is erased",
    "prompt": "An erased secondhand iPhone still asks for the previous owner’s account. Which state survived the erase?",
    "rationale": "Activation Lock can continue to prevent reactivation after erasure. Direct the owner through authorized removal in Find My, or the organization’s documented process for a managed asset.",
    "objectives": [
      "sup260-01"
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-sup1c97e6d26"
    ]
  },
  {
    "id": "checkpoint-sup260-02",
    "module": "sup260",
    "kind": "short",
    "title": "Determine who controls Activation Lock on a company asset",
    "prompt": "A work device is locked for activation. What distinction should IT establish before contacting the former assignee?",
    "rationale": "Identify whether the organization enabled organization-linked Activation Lock or a user’s personal account enabled user-linked Activation Lock through Find My. The controlling identity determines the authorized recovery process.",
    "objectives": [
      "sup260-02"
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-sup1c97e6d26"
    ]
  },
  {
    "id": "checkpoint-sup260-03",
    "module": "sup260",
    "kind": "short",
    "title": "Explain when IT uses Managed Lost Mode",
    "prompt": "A supervised company iPad is reported missing. The employee never enabled personal Find My. What option can the management team evaluate?",
    "rationale": "On supported supervised iPhone and iPad devices, IT can use its management service to enable Managed Lost Mode, present contact information, and request location. The service must disable the mode after recovery.",
    "objectives": [
      "sup260-03"
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-sup827b21e33"
    ]
  },
  {
    "id": "checkpoint-sup260-04",
    "module": "sup260",
    "kind": "short",
    "title": "Match theft protection and targeted-attack protections to the threat",
    "prompt": "One iPhone owner is worried a thief saw their passcode; another has been warned of a highly targeted spyware threat. Which protections speak to those concerns?",
    "rationale": "Stolen Device Protection adds biometric requirements and, for certain sensitive changes, a security delay. Lockdown Mode restricts selected features to reduce exposure to highly targeted attacks. Explain the effect on the user’s regular work before enabling either.",
    "objectives": [
      "sup260-04"
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-supcb2d04c0a",
      "platform-support-supd3139bab8"
    ]
  },
  {
    "id": "recall-sup260-01",
    "module": "sup260",
    "kind": "flashcard",
    "title": "Why can an erased iPhone still request the previous owner's Apple Account during setup?",
    "prompt": "Why can an erased iPhone still request the previous owner's Apple Account during setup?",
    "rationale": "Activation Lock can survive erasure. Use the legitimate owner's or authorized organization's release workflow before reassignment.",
    "objectives": [
      "sup260-01"
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-sup1c97e6d26"
    ]
  },
  {
    "id": "recall-sup260-02",
    "module": "sup260",
    "kind": "flashcard",
    "title": "Who controls the activation claim in user-linked and organization-linked Activation Lock?",
    "prompt": "Who controls the activation claim in user-linked and organization-linked Activation Lock?",
    "rationale": "User-linked uses an eligible user's personal account and Find My. Organization-linked is controlled by the organization through supported device-management services.",
    "objectives": [
      "sup260-02"
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-sup1c97e6d26"
    ]
  },
  {
    "id": "recall-sup260-03",
    "module": "sup260",
    "kind": "flashcard",
    "title": "What does Managed Lost Mode allow for a supervised, missing iPad?",
    "prompt": "What does Managed Lost Mode allow for a supervised, missing iPad?",
    "rationale": "An authorized administrator can lock it, display contact information and request its location. The administrator ends Managed Lost Mode when the device is recovered.",
    "objectives": [
      "sup260-03"
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-sup827b21e33"
    ]
  },
  {
    "id": "recall-sup260-04",
    "module": "sup260",
    "kind": "flashcard",
    "title": "Which feature addresses a thief who knows an iPhone passcode, and which addresses highly targeted attacks?",
    "prompt": "Which feature addresses a thief who knows an iPhone passcode, and which addresses highly targeted attacks?",
    "rationale": "Stolen Device Protection adds biometric checks and, for certain actions, a security delay. Lockdown Mode restricts features to reduce exposure to sophisticated targeted attacks.",
    "objectives": [
      "sup260-04"
    ],
    "refs": [
      "source-ef1372eb7d2d76",
      "platform-support-supcb2d04c0a",
      "platform-support-supd3139bab8"
    ]
  },
  {
    "id": "dispatch-21",
    "module": "sup270",
    "kind": "ticket",
    "title": "Diagnostics desk · The short-lived fault",
    "prompt": "A supervised iPhone loses connectivity for a few seconds once per hour. A screenshot after recovery appears normal.",
    "objectives": [
      "sup270-01",
      "sup270-02"
    ],
    "stages": [
      {
        "prompt": "What should accompany a model-appropriate sysdiagnose capture?",
        "options": [
          "A screenshot of the normal Wi-Fi indicator taken after the event",
          "Time including time zone, build, reproduction steps and network context",
          "The device model and current carrier name without an incident time"
        ],
        "answer": 1,
        "explanations": [
          "The screenshot may show recovery, but it cannot locate the brief outage within the diagnostic archive.",
          "These details let analysts locate the event in the collected evidence.",
          "Those describe the device but leave an analyst unable to correlate a particular failure with the logs."
        ]
      },
      {
        "prompt": "An archive appears under View Analytics Logs. What is the appropriate handoff?",
        "options": [
          "Send the newest archive with no timestamp or description",
          "Send only a screenshot of the archive name and close the incident",
          "Use the approved restricted case channel with the event details"
        ],
        "answer": 2,
        "explanations": [
          "The newest archive might cover a different occurrence. The analyst needs the matching capture and event context.",
          "The name can identify the capture. It does not provide the collected evidence the authorized investigator requested.",
          "Limit access to the team investigating this incident."
        ]
      }
    ],
    "refs": [
      "source-a62a28e3b524ea",
      "platform-support-supd3f43814e"
    ],
    "rationale": "These details let analysts locate the event in the collected evidence. Limit access to the team investigating this incident."
  },
  {
    "id": "lab-sup270",
    "module": "sup270",
    "kind": "lab",
    "title": "Locate diagnostic evidence by timestamp",
    "objectives": [
      "sup270-01",
      "sup270-02"
    ],
    "refs": [
      "platform-support-supd3f43814e"
    ],
    "prompt": "1. On your iPhone or iPad, open Settings → Privacy & Security → Analytics & Improvements → View Analytics Logs.\n2. Look for a filename beginning with sysdiagnose if one already exists. If none appears, use this simulated record: a problem occurred at 14:32 and a diagnostic archive was collected at 14:33.\n3. Prepare a two-line escalation note with the reproduction action, time and time zone, and how the archive relates to the observation. Record filenames only when appropriate.",
    "rationale": "The archive brings diagnostic information together so support can investigate the state around an incident. A useful handoff pairs it with an exact symptom and time. An empty list or missing archive does not establish the cause. Logs can contain personal details, so share only through the approved support channel.",
    "memory": "A timestamp turns a bundle into a lead."
  },
  {
    "id": "check-sup270",
    "module": "sup270",
    "kind": "choice",
    "title": "Pick an actionable diagnostic handoff",
    "objectives": [
      "sup270-01",
      "sup270-02"
    ],
    "refs": [
      "platform-support-supd3f43814e"
    ],
    "prompt": "An iPhone intermittently freezes during a specific action. Which handoff gives the escalation engineer the best chance of locating the event in a sysdiagnose?",
    "options": [
      "Only a photo of the Home Screen taken the next day",
      "The diagnostic bundle collected near the event, reproduction steps, and the time and time zone",
      "A list of every installed app with no timing",
      "A future appointment for a device erase"
    ],
    "answer": 1,
    "explanations": [
      "It does not locate the failing action in time or provide diagnostic context.",
      "These let the investigator correlate system evidence with the observed failure.",
      "Inventory alone does not identify which activity coincided with the incident.",
      "Destructive intervention is premature and does not provide diagnostic evidence."
    ],
    "rationale": "Connect observed behavior to its time window before the next handoff.",
    "memory": "A timestamp turns a bundle into a lead."
  },
  {
    "id": "checkpoint-sup270-01",
    "module": "sup270",
    "kind": "short",
    "title": "Explain when a mobile sysdiagnose helps an investigation",
    "prompt": "An iPad freezes for just a few seconds each afternoon. What makes a sysdiagnose more useful than a screenshot alone?",
    "rationale": "Capture it close to the event using Apple’s instructions and record the exact time, affected app, and steps. The bundle includes device-wide diagnostic context that a screenshot cannot show. Use the approved private support channel.",
    "objectives": [
      "sup270-01"
    ],
    "refs": [
      "source-a62a28e3b524ea",
      "platform-support-supd3f43814e"
    ]
  },
  {
    "id": "checkpoint-sup270-02",
    "module": "sup270",
    "kind": "short",
    "title": "Find the diagnostic archive generated on iPhone or iPad",
    "prompt": "Support asks for the sysdiagnose collected at 10:14. Where would you look and how would you identify the right item?",
    "rationale": "After the collection finishes, open Settings > Privacy & Security > Analytics & Improvements > View Analytics Logs. Look for a sysdiagnose entry matching the collection time. Share only the requested archive with the authorized recipient.",
    "objectives": [
      "sup270-02"
    ],
    "refs": [
      "source-a62a28e3b524ea",
      "platform-support-supd3f43814e"
    ]
  },
  {
    "id": "practicum-270-17",
    "module": "sup270",
    "kind": "short",
    "title": "Teach a useful mobile diagnostics handoff",
    "prompt": "A technician sends a sysdiagnose bundle with the message “app broken.” What three additions would make the report useful, and why is the delivery channel important?",
    "rationale": "Give the exact failure time and time zone, reproduction steps, and app/device/OS details. Diagnostic data may contain sensitive information. Use the approved recipient and secure transfer method, and link the archive to the correct case.",
    "memory": "Logs become evidence when they can be tied to an event.",
    "objectives": [
      "sup270-01",
      "sup270-02"
    ],
    "refs": [
      "platform-support-supd3f43814e"
    ]
  },
  {
    "id": "recall-sup270-01",
    "module": "sup270",
    "kind": "flashcard",
    "title": "Why record the exact time when capturing a sysdiagnose for a sporadic iPhone issue?",
    "prompt": "Why record the exact time when capturing a sysdiagnose for a sporadic iPhone issue?",
    "rationale": "The archive includes numerous system events. A timestamp with time zone and reproducible steps helps the analyst locate the relevant events.",
    "objectives": [
      "sup270-01"
    ],
    "refs": [
      "source-a62a28e3b524ea",
      "platform-support-supd3f43814e"
    ]
  },
  {
    "id": "recall-sup270-02",
    "module": "sup270",
    "kind": "flashcard",
    "title": "Where do you look for a completed iPhone or iPad sysdiagnose archive?",
    "prompt": "Where do you look for a completed iPhone or iPad sysdiagnose archive?",
    "rationale": "Open Settings, Privacy & Security, Analytics & Improvements, then View Analytics Logs. Allow time for processing and match the sysdiagnose filename to the incident.",
    "objectives": [
      "sup270-02"
    ],
    "refs": [
      "source-a62a28e3b524ea",
      "platform-support-supd3f43814e"
    ]
  },
  {
    "id": "dispatch-22",
    "module": "sup280",
    "kind": "ticket",
    "title": "Hardware desk · Invisible external disk",
    "prompt": "A powered USB drive does not appear in Finder on a Mac Studio.",
    "objectives": [
      "sup280-03",
      "sup280-04"
    ],
    "stages": [
      {
        "prompt": "What establishes whether the Mac sees the device at the bus level?",
        "options": [
          "System Information's USB or Thunderbolt hardware tree",
          "Disk Utility’s list of mounted volumes",
          "Finder’s external-disks visibility preference"
        ],
        "answer": 0,
        "explanations": [
          "The relevant bus tree shows enumeration before you investigate mounting.",
          "That list answers a storage-layer question. An unmounted or unrecognized filesystem may leave the USB or Thunderbolt device visible at the bus level.",
          "This can explain a hidden mounted disk. It cannot establish whether the Mac detected the underlying hardware connection."
        ]
      },
      {
        "prompt": "The drive appears in System Information. What do you inspect next?",
        "options": [
          "Change Finder’s sidebar preferences before checking the mount state",
          "Disk Utility's device and volume visibility, without erasing it",
          "Collect Apple Diagnostics results for the internal storage controller first"
        ],
        "answer": 1,
        "explanations": [
          "Sidebar preferences are relevant once a volume is mounted. Bus detection alone does not establish that macOS has a volume it can display.",
          "Check whether macOS sees a disk and mountable volume; preserve data before attempting repair.",
          "A hardware test can help if there is evidence of a wider failure. First determine whether macOS sees a usable volume on this specific external device."
        ]
      }
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-sup732c83ea4"
    ],
    "rationale": "The relevant bus tree shows enumeration before you investigate mounting. Check whether macOS sees a disk and mountable volume; preserve data before attempting repair."
  },
  {
    "id": "practicum-280-24",
    "module": "sup280",
    "kind": "ticket",
    "title": "An external disk is visible in one place only",
    "prompt": "System Information shows a USB storage enclosure, but Finder does not show its volume. Which observation comes next, and why is a detected enclosure insufficient?",
    "rationale": "Inspect Disk Utility with Show All Devices to see whether the disk, partition, and mountable volume are present. USB detection proves that an endpoint enumerated, not that a usable filesystem mounted. Check Finder visibility separately if the volume is already mounted.",
    "memory": "Follow the path from bus to disk to volume to Finder.",
    "objectives": [
      "sup280-03",
      "sup280-04"
    ],
    "refs": [
      "platform-support-sup732c83ea4",
      "platform-support-sup9e89abfd4"
    ]
  },
  {
    "id": "lab-sup280",
    "module": "sup280",
    "kind": "lab",
    "title": "Trace a USB accessory through a system report",
    "objectives": [
      "sup280-02",
      "sup280-03",
      "sup280-04"
    ],
    "refs": [
      "platform-support-supcc5ec6049",
      "platform-support-sup732c83ea4"
    ],
    "prompt": "1. Connect a known accessory you own. Open System Information and inspect the relevant USB or Thunderbolt/USB4 hardware tree. If unavailable, use two sample reports: the device appears with Cable A and disappears with Cable B.\n2. Record the observed difference, and name one variable to keep constant in a repeat test.\n3. Explain when Apple Diagnostics would complement the report and what a reference code would add to a support ticket.",
    "rationale": "A bus entry shows that macOS detected a device on that path. Keep the same port and accessory while comparing cables. Apple Diagnostics tests supported internal hardware and can return a reference code for service. A passing result does not certify the external cable.",
    "memory": "An inventory shows what appeared. A diagnostic tests a component."
  },
  {
    "id": "check-sup280",
    "module": "sup280",
    "kind": "choice",
    "title": "External drive missing from Finder",
    "objectives": [
      "sup280-02",
      "sup280-03",
      "sup280-04"
    ],
    "refs": [
      "platform-support-supcc5ec6049",
      "platform-support-sup732c83ea4"
    ],
    "prompt": "A USB drive is absent from Finder. You want to determine whether the Mac sees the device on the USB bus before examining volumes. Which tool is most direct?",
    "options": [
      "Console’s crash reports",
      "Activity Monitor’s CPU view",
      "System Information, in the applicable hardware bus section",
      "The Software Update history"
    ],
    "answer": 2,
    "explanations": [
      "A report may be absent even when a device is physically detected.",
      "Process load cannot establish bus enumeration.",
      "A matching entry establishes that the Mac identifies the device at that layer.",
      "This provides OS update evidence rather than current USB inventory."
    ],
    "rationale": "Check the hardware tree before assuming a volume or Finder problem.",
    "memory": "An inventory shows what appeared. A diagnostic tests a component."
  },
  {
    "id": "practicum-280-18",
    "module": "sup280",
    "kind": "match",
    "title": "Choose the artifact for the escalation",
    "prompt": "Match the support question to the Mac artifact most directly suited to answering it.",
    "rationale": "Apple Diagnostics can supply a hardware test result. System Information inventories detected hardware and interfaces. Recovery logs show events during recovery or installation. Activity Monitor supplies measurements for running processes. Preserve the relevant timestamp or reference code.",
    "memory": "A test, an inventory, a historical log, and a live measure answer different questions.",
    "objectives": [
      "sup280-01",
      "sup280-02",
      "sup280-03",
      "sup280-04"
    ],
    "refs": [
      "platform-support-supcc5ec6049",
      "platform-support-sup732c83ea4",
      "platform-support-sup38ddd3ca7",
      "platform-support-supa6d973041"
    ],
    "pairs": [
      [
        "What did the internal hardware test report?",
        "Apple Diagnostics"
      ],
      [
        "Did the Mac enumerate the USB interface?",
        "System Information"
      ],
      [
        "Which error appeared during the reinstall?",
        "Recovery Log"
      ],
      [
        "Which live process used CPU during export?",
        "Activity Monitor"
      ]
    ]
  },
  {
    "id": "checkpoint-sup280-01",
    "module": "sup280",
    "kind": "short",
    "title": "Use Recovery logs to narrow down a startup or installation failure",
    "prompt": "A macOS reinstall fails with a brief generic alert. Before trying again, how would you preserve evidence of the actual failure?",
    "rationale": "In Recovery, open the Recovery Log from the Window menu, inspect errors near the failure time, and save relevant log details. Correlate messages with the operation that failed before deciding whether storage, network, or another component needs investigation.",
    "objectives": [
      "sup280-01"
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "checkpoint-sup280-02",
    "module": "sup280",
    "kind": "short",
    "title": "Use Apple Diagnostics to investigate suspected internal hardware faults",
    "prompt": "A Mac continues to restart after software checks. What evidence could help you decide whether to refer it for service?",
    "rationale": "Follow Apple’s instructions for running Apple Diagnostics on that model, then record any reference codes with the symptoms and reproduction conditions. A clean result does not rule out intermittent hardware or software faults.",
    "objectives": [
      "sup280-02"
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-supcc5ec6049"
    ]
  },
  {
    "id": "checkpoint-sup280-03",
    "module": "sup280",
    "kind": "short",
    "title": "Use a Mac system report to check actual hardware configuration",
    "prompt": "A team expected 32 GB of memory on a Mac, but its workload performs poorly. Which evidence would distinguish a configuration mismatch from current memory pressure?",
    "rationale": "Use System Information to confirm the installed hardware and capacity. Compare the result with the expected specification. Use Activity Monitor separately for live memory pressure during the workload.",
    "objectives": [
      "sup280-03"
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-sup732c83ea4"
    ]
  },
  {
    "id": "checkpoint-sup280-04",
    "module": "sup280",
    "kind": "short",
    "title": "Use the hardware inventory to isolate an accessory connection fault",
    "prompt": "A USB audio interface is missing from its music app. How would the Mac system report narrow the fault?",
    "rationale": "Look in the USB or Thunderbolt section matching the actual connection. If the interface is absent, test its power, cable, port, and adapter. If it appears there, investigate app selection, permissions, and software compatibility.",
    "objectives": [
      "sup280-04"
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-sup732c83ea4"
    ]
  },
  {
    "id": "recall-sup280-01",
    "module": "sup280",
    "kind": "flashcard",
    "title": "Where would you look for an installer error generated while in macOS Recovery?",
    "prompt": "Where would you look for an installer error generated while in macOS Recovery?",
    "rationale": "Use Recovery Log in the Recovery environment. Find the time of failure and record the specific message and preceding context.",
    "objectives": [
      "sup280-01"
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-sup38ddd3ca7"
    ]
  },
  {
    "id": "recall-sup280-02",
    "module": "sup280",
    "kind": "flashcard",
    "title": "What is the value of an Apple Diagnostics reference code?",
    "prompt": "What is the value of an Apple Diagnostics reference code?",
    "rationale": "It provides evidence of a possible hardware issue to include in a service handoff. It does not replace describing the symptom, device and test conditions.",
    "objectives": [
      "sup280-02"
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-supcc5ec6049"
    ]
  },
  {
    "id": "recall-sup280-03",
    "module": "sup280",
    "kind": "flashcard",
    "title": "Which Mac report shows the hardware and software the system currently recognizes?",
    "prompt": "Which Mac report shows the hardware and software the system currently recognizes?",
    "rationale": "System Information's system report. Compare the expected configuration with the relevant hardware category and installed software details.",
    "objectives": [
      "sup280-03"
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-sup732c83ea4"
    ]
  },
  {
    "id": "recall-sup280-04",
    "module": "sup280",
    "kind": "flashcard",
    "title": "Which observation separates an unrecognized USB accessory from a visible but unmounted disk?",
    "prompt": "Which observation separates an unrecognized USB accessory from a visible but unmounted disk?",
    "rationale": "Check whether the accessory appears on the USB or Thunderbolt bus in System Information. If enumerated, inspect disk and volume visibility in Disk Utility.",
    "objectives": [
      "sup280-04"
    ],
    "refs": [
      "source-79750485b1315e",
      "platform-support-sup732c83ea4"
    ]
  },
  {
    "id": "dispatch-23",
    "module": "sup290",
    "kind": "ticket",
    "title": "Diagnostics desk · Sleep that never arrives",
    "prompt": "A Mac stays awake overnight. The user notices one app routinely exports video in the evening.",
    "objectives": [
      "sup290-01",
      "sup290-03",
      "sup290-05"
    ],
    "stages": [
      {
        "prompt": "Which evidence would help connect the app to this behavior?",
        "options": [
          "The app’s total CPU time since it started",
          "The Mac’s battery usage history for the previous day",
          "The Preventing Sleep column in Activity Monitor's Energy view during the issue"
        ],
        "answer": 2,
        "explanations": [
          "CPU time shows cumulative work. It does not show whether the app currently holds an idle-sleep assertion.",
          "Historical energy use helps investigate power consumption, but it does not identify which process is preventing idle sleep during the event.",
          "This identifies a process currently preventing idle sleep."
        ]
      },
      {
        "prompt": "The export app is marked Yes and a project is still rendering. What do you do?",
        "options": [
          "Ask the user to finish or pause the job safely, then repeat the sleep test",
          "Shorten the display sleep timer and watch whether the display goes dark",
          "Relaunch the export app immediately and see whether it still appears in Activity Monitor"
        ],
        "answer": 0,
        "explanations": [
          "This tests causation without discarding an active job.",
          "Display sleep and system idle sleep are different outcomes. A screen turning off would not verify that the export’s sleep assertion ended.",
          "Relaunching could interrupt the active project. Mere process presence is weaker evidence than safely finishing or pausing the job and retesting sleep."
        ]
      }
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-supa6d973041",
      "platform-support-sup0ad5c7a0f"
    ],
    "rationale": "This identifies a process currently preventing idle sleep. This tests causation without discarding an active job."
  },
  {
    "id": "practicum-290-19",
    "module": "sup290",
    "kind": "ticket",
    "title": "The loud fan after an app disappears",
    "prompt": "An employee says an editing app closed and the Mac fan stayed loud. You find another process using substantial CPU. What sequence would distinguish a normal follow-on task from the cause of the crash?",
    "rationale": "Record which process is active, sample activity over time, and note the crash time. In Console, find the editor’s matching report. Look for a relationship between the processes and reproduce the workflow once. CPU use after the event is evidence of workload, not proof of causation.",
    "memory": "Separate the time of the failure from the time of the measurement.",
    "objectives": [
      "sup290-01",
      "sup290-04",
      "sup290-05"
    ],
    "refs": [
      "platform-support-supa6d973041",
      "platform-support-sup0ad5c7a0f"
    ]
  },
  {
    "id": "lab-sup290",
    "module": "sup290",
    "kind": "lab",
    "title": "Correlate process activity with a log time",
    "objectives": [
      "sup290-01",
      "sup290-04",
      "sup290-05"
    ],
    "refs": [
      "platform-support-supa6d973041",
      "platform-support-sup0ad5c7a0f"
    ],
    "prompt": "1. On Mac, open Activity Monitor. Launch a familiar app and find its process under CPU. Note the time and a brief observation.\n2. Open Console, select your Mac under Devices, and start live streaming if permitted. Filter for the app or process and repeat a harmless action.\n3. Record whether a relevant message appeared at that time. Explain what a missing message means. End the log stream when finished.",
    "rationale": "Activity Monitor measures live process behavior. Console shows available log records and their timestamps. Matching a symptom and timestamp narrows an investigation. A process may emit no visible event for a given action, so absence of a message cannot establish that nothing happened.",
    "memory": "Measure the process, then correlate its timeline."
  },
  {
    "id": "checkpoint-sup290-04",
    "module": "sup290",
    "kind": "fill",
    "title": "Find the event timeline",
    "prompt": "To stream log messages from the selected Mac as a user reproduces a failure, open the ____ app.",
    "rationale": "Select the device in Console, start streaming as needed and correlate the event time with the user action.",
    "objectives": [
      "sup290-04"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-sup0ad5c7a0f"
    ],
    "answer": [
      "Console",
      "Console.app"
    ]
  },
  {
    "id": "check-sup290",
    "module": "sup290",
    "kind": "multi",
    "title": "Two kinds of diagnostic evidence",
    "objectives": [
      "sup290-01",
      "sup290-02",
      "sup290-04",
      "sup290-05"
    ],
    "refs": [
      "platform-support-supa6d973041",
      "platform-support-sup0ad5c7a0f"
    ],
    "prompt": "Which two operations correctly pair a diagnostic tool with the kind of evidence it can provide?",
    "options": [
      "Use Activity Monitor to identify a currently CPU-intensive process",
      "Use Console’s live log to list every process using the most RAM in ranked order",
      "Use Activity Monitor’s CPU tab to read the complete history of an app’s error messages",
      "Use Console to search an app’s messages around the reproduction time"
    ],
    "answer": [
      0,
      3
    ],
    "explanations": [
      "Activity Monitor measures current resource use by process.",
      "Logs are event records, whereas ranked memory use is an Activity Monitor view.",
      "CPU measurements are different from the historical event records.",
      "A timestamp and process filter help connect log evidence to the user’s observation."
    ],
    "rationale": "Measure current resource use and correlate it with logged events.",
    "memory": "Measure the process, then correlate its timeline."
  },
  {
    "id": "checkpoint-sup290-01",
    "module": "sup290",
    "kind": "short",
    "title": "Read real-time process and resource information on Mac",
    "prompt": "A fan speeds up only during a particular export. What view and comparison would give the technician a useful first lead?",
    "rationale": "In Activity Monitor, observe the CPU tab during the export and compare it with the idle baseline. Then inspect memory pressure, energy, or disk activity as appropriate. A busy process during intended work can be normal.",
    "objectives": [
      "sup290-01"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-supa6d973041"
    ]
  },
  {
    "id": "checkpoint-sup290-02",
    "module": "sup290",
    "kind": "short",
    "title": "Explain why to collect an Activity Monitor diagnostics report",
    "prompt": "A developer cannot reproduce the slowdown and needs more than a screenshot of CPU usage. Which Activity Monitor artifact would help?",
    "rationale": "Create a system diagnostics report while the issue is occurring and record what the user was doing. This collects system-level information for deeper investigation. Share the report through the approved support channel.",
    "objectives": [
      "sup290-02"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-supa6d973041"
    ]
  },
  {
    "id": "checkpoint-sup290-03",
    "module": "sup290",
    "kind": "short",
    "title": "Decide whether and how to stop a stuck process",
    "prompt": "An app shows a spinning pointer while a user edits an unsaved file. Should the technician immediately force quit it?",
    "rationale": "Check for active work and allow a reasonable interval, then try an ordinary quit. If it remains unresponsive, explain the risk to unsaved work before using Force Quit. Avoid terminating unrelated system processes.",
    "objectives": [
      "sup290-03"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-supa6d973041"
    ]
  },
  {
    "id": "checkpoint-sup290-05",
    "module": "sup290",
    "kind": "short",
    "title": "Filter Mac logs to investigate a reproducible symptom",
    "prompt": "You can reproduce an error by opening a document in one app. How would you avoid mistaking unrelated Console messages for its cause?",
    "rationale": "Select the correct Mac, begin streaming, reproduce the problem once, note the exact time, and narrow the view by process or relevant terms. Compare with a successful attempt and retain the surrounding lines for context.",
    "objectives": [
      "sup290-05"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-sup0ad5c7a0f"
    ]
  },
  {
    "id": "recall-sup290-01",
    "module": "sup290",
    "kind": "flashcard",
    "title": "Where can you compare CPU usage, memory pressure and energy impact by process?",
    "prompt": "Where can you compare CPU usage, memory pressure and energy impact by process?",
    "rationale": "Activity Monitor provides CPU, Memory and Energy views. Interpret readings over time alongside the user's symptom.",
    "objectives": [
      "sup290-01"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-supa6d973041"
    ]
  },
  {
    "id": "recall-sup290-02",
    "module": "sup290",
    "kind": "flashcard",
    "title": "Why collect system diagnostics from Activity Monitor rather than only a process screenshot?",
    "prompt": "Why collect system diagnostics from Activity Monitor rather than only a process screenshot?",
    "rationale": "A system diagnostics report captures broader evidence for investigation. A screenshot shows a narrow instant and omits much of the context.",
    "objectives": [
      "sup290-02"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-supa6d973041"
    ]
  },
  {
    "id": "recall-sup290-03",
    "module": "sup290",
    "kind": "flashcard",
    "title": "What is the difference between Quit and Force Quit in Activity Monitor?",
    "prompt": "What is the difference between Quit and Force Quit in Activity Monitor?",
    "rationale": "Quit asks the process to exit normally. Force Quit terminates it and can discard unsaved work. Identify the affected process and start with the gentler option when feasible.",
    "objectives": [
      "sup290-03"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-supa6d973041"
    ]
  },
  {
    "id": "recall-sup290-04",
    "module": "sup290",
    "kind": "flashcard",
    "title": "Which tool lets you watch a Mac's log messages as you reproduce a problem?",
    "prompt": "Which tool lets you watch a Mac's log messages as you reproduce a problem?",
    "rationale": "Console. Select the appropriate device, start streaming when needed, note the time and filter for the affected process or subsystem.",
    "objectives": [
      "sup290-04"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-sup0ad5c7a0f"
    ]
  },
  {
    "id": "recall-sup290-05",
    "module": "sup290",
    "kind": "flashcard",
    "title": "How can you make a Console excerpt useful to a second technician?",
    "prompt": "How can you make a Console excerpt useful to a second technician?",
    "rationale": "Record the reproduction time, process or subsystem and relevant surrounding events. A lone error-level message without correlation can be misleading.",
    "objectives": [
      "sup290-05"
    ],
    "refs": [
      "source-6ff8ba6c719857",
      "platform-support-sup0ad5c7a0f"
    ]
  }
];
