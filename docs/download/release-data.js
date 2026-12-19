// Generated from independently checked distribution records. Preserve platform versions.
const zuviDistribution = {
 "release": {
  "store": "https://apps.microsoft.com/detail/9NR2LKPSXPN9",
  "storeVersion": "6.2.245.0",
  "packages": {
   "exe": {
    "url": "https://github.com/tushyr/zuvi-downloads/releases/download/v6.2.245/Zuvi-6.2.245-Setup.exe",
    "sha256": "1d58c9e2aba1fc7bdf0a0f8037764f500c57007cd2e7af8ce90508c1bc9c0de1",
    "bytes": 260779392
   },
   "deb": {
    "url": "https://github.com/tushyr/zuvi-desktop-releases/releases/download/v6.2.245-desktop/Zuvi-6.2.245-linux-amd64.deb",
    "sha256": "1891c8cf101bd385582f6abec0190446a130aa281ef4582e1ab12116e8f29641",
    "bytes": 314086482
   },
   "image": {
    "url": "https://github.com/tushyr/zuvi-desktop-releases/releases/download/v6.2.245-desktop/Zuvi-6.2.245-linux-x86_64.AppImage",
    "sha256": "104c08e8c87a182ae813726dac81b42fb0cea604a49b6a2e853cdefaddb32542",
    "bytes": 272428322
   },
   "arm": {
    "url": "https://github.com/tushyr/zuvi-desktop-releases/releases/download/v6.2.245-desktop/Zuvi-6.2.245-mac-arm64.dmg",
    "sha256": "64295327cce01296a27e3f226cc84776d4afc4837588f9820d0541c45a373a72",
    "bytes": 222603691
   },
   "intel": {
    "url": "https://github.com/tushyr/zuvi-desktop-releases/releases/download/v6.2.245-desktop/Zuvi-6.2.245-mac-x64.dmg",
    "sha256": "2b42fcb110f0efd8decb85e6707745f31edbc30b15e1b891ddd602decb8651e4",
    "bytes": 243408870
   }
  },
  "versions": {
   "exe": "6.2.245",
   "deb": "6.2.245",
   "image": "6.2.245",
   "arm": "6.2.245",
   "intel": "6.2.245"
  }
 },
 "history": {
  "win": [
   {
    "version": "6.2.245",
    "date": "16 December 2026",
    "groups": {
     "Playback": [
      "Shared playback accounts for late clock updates. Slow downloads have more time to catch up when you jump to a scene."
     ],
     "Room chat": [
      "The conversation now shows playback pauses and reconnects."
     ],
     "Voice": [
      "Refined microphone controls and active speaker indicators."
     ],
     "Installation & trust": [
      "The Windows x64 installer uses a local signing certificate. Windows may warn that the publisher is untrusted."
     ]
    }
   },
   {
    "version": "6.2.212",
    "date": "10 December 2026",
    "groups": {
     "Sound & picture": [
      "Prepare compatible sources as HDR10 or choose SDR in Review. See detected HDR, Dolby audio, and available audio tracks before you start."
     ],
     "Playback": [
      "Keep shared playback in sync through seeks, reconnects, and background playback. Returning to the desktop player closes picture-in-picture.",
      "Open movie cast, Review, and the preparation queue with clearer controls and reduced-motion support."
     ],
     "Conversation": [
      "Keep even the smallest chat photos easy to open."
     ]
    }
   },
   {
    "version": "6.2.204",
    "date": "9 December 2026",
    "groups": {
     "Interface & fixes": [
      "Minor UI fixes."
     ]
    }
   },
   {
    "version": "6.2.202",
    "date": "9 December 2026",
    "groups": {
     "Installation & trust": [
      "Zuvi checks for updates on launch on macOS and Linux. Choose when to download and install.",
      "Zuvi verifies each package before opening the macOS or Debian installer or restarting a Linux AppImage."
     ],
     "Updates": [
      "The Updates panel has a new download icon and smoother transitions."
     ]
    }
   },
   {
    "version": "6.2.188",
    "date": "8 December 2026",
    "groups": {
     "Conversation": [
      "A playback tap during a movie switch now keeps the room’s existing control permissions. Queue actions and switching messages describe the immediate handoff."
     ],
     "Voice": [
      "Chat swipes work while the first scenes load and while the player needs a tap to enable playback. Swipes starting on voice and Do Not Disturb controls leave those controls available.",
      "Confirming a movie switch pauses the old movie for everyone and shows the replacement title while it prepares. The same invite, chat and voice session carry over.",
      "On macOS, Join voice requests system microphone access before starting capture. Zuvi shows where to enable access if macOS denies it."
     ],
     "Rooms": [
      "Reversing a drag on a mobile options sheet returns it to its resting position. Opening a fresh invite avoids a redundant room-status request."
     ],
     "Playback": [
      "Automatic picture-in-picture follows desktop window visibility and closes on return. Shell menus no longer count as another app on Windows.",
      "On Mac and Linux, Open Zuvi in the tray menu restores the current window even without a screening. Linux tray activation also restores it, and screening and invite actions refresh as room availability changes."
     ]
    }
   },
   {
    "version": "6.2.186",
    "date": "8 December 2026",
    "groups": {
     "Sound & picture": [
      "Queue videos with a playback quality, prepare them in the background, and reorder or switch videos without leaving the room. Autoplay moves to the next ready video while keeping the invite, chat, and voice call."
     ],
     "Playback": [
      "Automatic Picture-in-Picture follows the Windows player when you switch apps or minimize Zuvi. It closes when you return.",
      "Playback can start earlier during preparation and continues as the finished timeline becomes available. Zuvi checks prepared files before reuse, recovers stalled guest playback, and keeps the host player active in the tray.",
      "Storage settings show deletion progress and the space freed. Original videos stay untouched."
     ],
     "Voice": [
      "Guest invites open with movie artwork when available. Guests can join while artwork loads, reconnect with their saved name and avatar, and recover interrupted voice with mute preserved."
     ],
     "Conversation": [
      "Mobile chat follows the swipe gesture in portrait and landscape. The player supports double-tap seeking, press-and-hold locking, and reduced motion.",
      "Movie info and Replace invite open as themed Room popovers. Chat supports /gif and /emoji shortcuts, and the emoji picker stays open for multiple selections."
     ]
    }
   },
   {
    "version": "6.2.143",
    "date": "3 December 2026",
    "groups": {
     "Voice": [
      "Fixed Space in chat and made message notifications and photo controls work in locked fullscreen. Voice always keeps mute available and shows a separate control when the browser blocks incoming audio. The voice shortcut now opens chat while joining or waiting for the microphone.",
      "Removed the unused playback progress indicator and retired opening animation, and consolidated overlapping landscape voice styles."
     ],
     "Conversation": [
      "Message menus fit short phone screens and update when the host changes playback permissions. Chat GIFs pause when out of view, shared Do Not Disturb stays visible while someone speaks, and Copy text uses the same clipboard fallback as Copy invite link. The Join screening button stays responsive if the invite changes layout during a tap."
     ],
     "Playback": [
      "Fixed a WebKit resize warning when entering a screening."
     ]
    }
   },
   {
    "version": "6.2.142",
    "date": "3 December 2026",
    "groups": {
     "Voice": [
      "Room chat keeps a steady header while asking for microphone permission and connecting to voice. Both states show a compact status with a cancel button. Once joined, mute and hang up are separate borderless controls."
     ],
     "Conversation": [
      "Tap a message to open quick reactions and actions. Reply, Copy text, and Jump to scene sit on their own surface. Reactions settle onto the bubble, replies slide into the composer, and a scene jump highlights the new playback position. Reduce Motion keeps these changes instant.",
      "Your messages sit closer to the edge of the chat panel. Hosts who skip entering a name get a room nickname just like guests do, and the name carries over when they reconnect."
     ]
    }
   },
   {
    "version": "6.2.134",
    "date": "30 November 2026",
    "groups": {
     "Voice": [
      "Voice now refreshes its relay settings on reconnect. Private Tailscale invites use HTTPS so guests can grant microphone access."
     ],
     "Sound & picture": [
      "HDR10 and HLG videos are converted to SDR for compatible playback. Automatic paused Movie Info stays off phones and portrait tablets. Movie Info is still available from the Room menu.",
      "Subtitle import preserves dialogue and supports choosing the text encoding for older files."
     ],
     "Conversation": [
      "Type @ in room chat to pick a person, including after opening punctuation. Removing a guest blocks that browser from rejoining the screening.",
      "Includes the latest player, chat, and picture-in-picture transitions."
     ]
    }
   },
   {
    "version": "6.2.133",
    "date": "30 November 2026",
    "groups": {
     "Conversation": [
      "Type @ in room chat to pick a participant by name. Departing participants and removed prepared copies now fade out."
     ]
    }
   },
   {
    "version": "6.2.132",
    "date": "30 November 2026",
    "groups": {
     "Sound & picture": [
      "Refined Play Next, reconnects, subtitles, and mobile settings and chat transitions. The preparation queue, prepared copies, Recent videos, and room roster now keep their place as lists update."
     ]
    }
   },
   {
    "version": "6.2.131",
    "date": "30 November 2026",
    "groups": {
     "Voice": [
      "Polished the GIF picker, chat photos and attachments, and mobile chat gestures. Refined playback, replay, connection, voice, and mention feedback, with support for Reduced Motion."
     ]
    }
   },
   {
    "version": "6.2.130",
    "date": "30 November 2026",
    "groups": {
     "Conversation": [
      "Refined mobile room transitions, playback feedback, chat controls, and player dialogs."
     ]
    }
   },
   {
    "version": "6.2.129",
    "date": "30 November 2026",
    "groups": {
     "Conversation": [
      "Room chat now has @mentions and 24 illustrated night-window avatars."
     ]
    }
   },
   {
    "version": "6.2.128",
    "date": "29 November 2026",
    "groups": {
     "Voice": [
      "Voice rooms now include the Metered relay in the Windows builds. If a direct connection fails, Zuvi retries through the relay. A sustained network interruption, such as switching VPNs during a call, now triggers automatic recovery."
     ]
    }
   },
   {
    "version": "6.2.127",
    "date": "29 November 2026",
    "groups": {
     "Voice": [
      "Configured editions use the bundled voice relay on first launch, even when the system keyring is unavailable."
     ]
    }
   },
   {
    "version": "6.2.126",
    "date": "29 November 2026",
    "groups": {
     "Playback": [
      "Recent videos shows only available files. A video reappears when its saved location becomes reachable again."
     ]
    }
   },
   {
    "version": "6.2.125",
    "date": "28 November 2026",
    "groups": {
     "Conversation": [
      "The Windows player now draws the Zuvi Z into the Play button, dissolves poster art into the first video frame, and eases video into and out of Picture-in-Picture. Opening room chat moves the picture and controls alongside the drawer. The new motion respects the Windows reduced-motion preference."
     ]
    }
   },
   {
    "version": "6.2.124",
    "date": "28 November 2026",
    "groups": {
     "Voice": [
      "Rooms recover more reliably after a connection stalls. Hosts can end a screening from the reconnect screen, and ending a screening cancels pending invite checks and closes its background processes. Voice falls back to a direct connection when relay settings cannot be refreshed."
     ],
     "Playback": [
      "Preparation shows progress below 1% and gives clearer errors for unreadable videos. Missing recent videos can be located or removed from the list. Movie Info keeps the cast in an expandable section, and keyboard navigation skips unavailable menu options."
     ]
    }
   },
   {
    "version": "6.2.107",
    "date": "28 November 2026",
    "groups": {
     "Conversation": [
      "The Microsoft Store edition now appears as Zuvi in Start, includes sharper icons sized for Windows, and has GIF search in room chat."
     ]
    }
   },
   {
    "version": "6.2.106",
    "date": "27 November 2026",
    "groups": {
     "Rooms": [
      "Timeline jumps near the end give slower viewers extra time to load the final scene. In native fullscreen, a timeline jump is shared with the room before the device finishes loading the target."
     ]
    }
   },
   {
    "version": "6.2.105",
    "date": "27 November 2026",
    "groups": {
     "Sound & picture": [
      "Fixed replay at the end of videos with longer subtitle metadata, fullscreen double-clicks that paused the room, missing Picture-in-Picture captions, premature resync messages, and WebVTT formatting codes in captions."
     ]
    }
   },
   {
    "version": "6.2.104",
    "date": "27 November 2026",
    "groups": {
     "Playback": [
      "Fixed an issue where the room header could still say Buffering after the video resumed following a timeline jump."
     ]
    }
   },
   {
    "version": "6.2.103",
    "date": "27 November 2026",
    "groups": {
     "Rooms": [
      "The center play button follows the room theme, accent, and glass setting. A larger play icon and softer edges keep it easy to read over the movie."
     ]
    }
   },
   {
    "version": "6.2.102",
    "date": "27 November 2026",
    "groups": {
     "Playback": [
      "Open Movie info from the Room menu during playback. When playback is paused, the details appear after 30 seconds of inactivity. The center play button has a glass finish with a tint from your chosen accent."
     ]
    }
   },
   {
    "version": "6.2.101",
    "date": "27 November 2026",
    "groups": {
     "Playback": [
      "Gives Playback tools full-width actions and keeps the close button reachable in short mobile layouts."
     ],
     "Sound & picture": [
      "Enlarges mobile zoom and subtitle controls."
     ],
     "Conversation": [
      "Closes open chat attachment menus on rotation and shortens the mobile compose placeholder."
     ]
    }
   },
   {
    "version": "6.2.100",
    "date": "26 November 2026",
    "groups": {
     "Voice": [
      "Room voice retries a stalled connection once and reports when it cannot connect."
     ]
    }
   },
   {
    "version": "6.2.99",
    "date": "26 November 2026",
    "groups": {
     "Conversation": [
      "Gives GIF search results room to scroll in room chat."
     ],
     "Playback": [
      "Returns automatically opened picture-in-picture video to the player when you switch back to Zuvi."
     ]
    }
   },
   {
    "version": "6.2.98",
    "date": "26 November 2026",
    "groups": {
     "Rooms": [
      "Room invites open straight to the join screen. The Christmas village animation plays on desktop startup."
     ]
    }
   },
   {
    "version": "6.2.97",
    "date": "26 November 2026",
    "groups": {
     "Rooms": [
      "Guests opening a room invite see the Christmas village intro before the join screen. It can be skipped and respects reduced motion."
     ]
    }
   },
   {
    "version": "6.2.96",
    "date": "26 November 2026",
    "groups": {
     "Interface & fixes": [
      "The Christmas startup sends Zuvi’s gold star to the village tree, lighting up the snow and windows before setup opens. The animation follows the display refresh rate and respects reduced motion."
     ]
    }
   },
   {
    "version": "6.2.95",
    "date": "26 November 2026",
    "groups": {
     "Interface & fixes": [
      "The winter startup draws the full-resolution Zuvi logo with a continuous brush reveal. The snow and effects render at the window's pixel density, with support for 4K output and high-refresh displays."
     ]
    }
   },
   {
    "version": "6.2.94",
    "date": "26 November 2026",
    "groups": {
     "Interface & fixes": [
      "The winter intro now uses the same near-black background as the setup screen, with a softer lavender glow behind the Zuvi logo."
     ]
    }
   },
   {
    "version": "6.2.93",
    "date": "26 November 2026",
    "groups": {
     "Interface & fixes": [
      "Zuvi opens with the illustrated winter skyline, drifting snow, and the brushstroke logo against Zuvi violet. The short animation follows the display's refresh rate and skips when reduced motion is enabled."
     ]
    }
   },
   {
    "version": "6.2.92",
    "date": "25 November 2026",
    "groups": {
     "Sound & picture": [
      "Duplicated tabs now keep separate chat identities, reactions and read receipts. GIF search waits for an explicit selection, and closing the picker on mobile returns focus to Attachments. Links in sentences, uploaded subtitle names, shared Do Not Disturb status and keyboard navigation are clearer.",
      "Voice shows partial connections, attempts to recover individual peers and lets you retry a failed connection from People. Recent videos can resume an older title, and quality choices show estimates for the selected file. Closing Storage settings returns keyboard focus to the control that opened it in Prepared videos."
     ]
    }
   },
   {
    "version": "6.2.91",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "The setup screen uses Instrument Sans for the drag-and-drop prompt. The Review screen keeps its serif video title at a more compact size."
     ]
    }
   },
   {
    "version": "6.2.90",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "Protects prepared copies while Play Next is running, retires scene jumps when the video changes, and lets returning guests reclaim available names. Paused streams recover as soon as the target frame is ready, and playback sync adjusts more smoothly."
     ],
     "Conversation": [
      "Portrait tablets now use the stacked chat layout. Your Zuvi is available on mobile, with improved accent contrast, consistent glass opacity, and frame sampling that preserves portrait proportions. The mobile composer has room for the keyboard dismiss button, chat menus use a single surface, and Space toggles focused checkboxes."
     ]
    }
   },
   {
    "version": "6.2.88",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Space now controls Play/Pause after mouse clicks on player controls, chat buttons, and playback menus. Typing and keyboard navigation keep their normal behavior."
     ]
    }
   },
   {
    "version": "6.2.87",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "Desktop player cards now follow the Solid, Frosted, and Clear surface setting. Menus and settings use a denser tint than the playback bar for readability."
     ]
    }
   },
   {
    "version": "6.2.86",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Your Zuvi groups Accent color and Pick from frame in a single control, with suggested swatches inside the frame picker. Chat bubbles use the theme palette without accent stripes."
     ]
    }
   },
   {
    "version": "6.2.85",
    "date": "25 November 2026",
    "groups": {
     "Sound & picture": [
      "Audio tracks now live in Playback. Track checkmarks are centered, and message text uses the theme foreground instead of the accent color."
     ]
    }
   },
   {
    "version": "6.2.84",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "Playback has aligned rows, a full-width Zoom slider, and a compact Auto PiP switch. Rosewater uses warm neutral surfaces with rose accents. Cherry Cola uses deep brown-black surfaces and cherry highlights."
     ]
    }
   },
   {
    "version": "6.2.83",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Mobile rooms now use the original Plum appearance. Desktop keeps Your Zuvi themes and saved looks. The mobile message composer has more typing width and spacing above the keyboard."
     ]
    }
   },
   {
    "version": "6.2.82",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Mobile Chat shares a themed canvas with a compact player row. Tap the picture or title to return to Watch. Chat options include Do Not Disturb and expanded chat."
     ]
    }
   },
   {
    "version": "6.2.81",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "Fixed Rosewater so lower opacity always shows more of the video. The new 72% minimum keeps labels and controls readable, including when opening older saved looks."
     ]
    }
   },
   {
    "version": "6.2.80",
    "date": "25 November 2026",
    "groups": {
     "Rooms": [
      "Rosewater gets clearer glass on desktop and landscape and a unified rose palette on phones. Custom looks apply to the live player and room. Setup and guest entry use the original styling."
     ]
    }
   },
   {
    "version": "6.2.79",
    "date": "25 November 2026",
    "groups": {
     "Voice": [
      "Custom accents now carry through voice, reactions, the mobile timeline, room recovery, and setup. The original charcoal Plum look with subtle frost is the default. Saved preferences are preserved."
     ]
    }
   },
   {
    "version": "6.2.78",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Mobile chat now applies text size and spacing. The frame picker fits in portrait and landscape and supports Escape to cancel. Saved looks keep navigation visible and require confirmation before replacement."
     ]
    }
   },
   {
    "version": "6.2.77",
    "date": "25 November 2026",
    "groups": {
     "Sound & picture": [
      "Refined the player timeline, volume, and Chat and Voice controls. Chat appearance fields now align, and custom accents can be reset to the current theme color."
     ]
    }
   },
   {
    "version": "6.2.76",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Fixed theme contrast across playback settings, track menus and chat. Your Zuvi fits smaller portrait screens and stays above chat in landscape."
     ]
    }
   },
   {
    "version": "6.2.75",
    "date": "25 November 2026",
    "groups": {
     "Interface & fixes": [
      "Plum returns in place of Paper. Rosewater uses muted pink with a macOS-inspired satin finish and softer glass."
     ]
    }
   },
   {
    "version": "6.2.74",
    "date": "25 November 2026",
    "groups": {
     "Interface & fixes": [
      "Cherry Cola adds deep cherry surfaces, cream text, and a red accent. All four themes now sit in a two-by-two picker with miniature player previews."
     ]
    }
   },
   {
    "version": "6.2.73",
    "date": "25 November 2026",
    "groups": {
     "Rooms": [
      "Rosewater replaces Plum with blush surfaces, espresso text, and a raspberry accent. Custom frame colors still work while the room stays pink. Saved Plum looks migrate with their settings."
     ]
    }
   },
   {
    "version": "6.2.72",
    "date": "25 November 2026",
    "groups": {
     "Sound & picture": [
      "Your Zuvi adds Blackout, gives Paper a readable light interface, and sets Plum apart. Your accent now carries through the timeline, volume, active controls, and chat."
     ]
    }
   },
   {
    "version": "6.2.71",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Preview themes and glass over a real film frame, sample its colors, tune chat size and spacing, and save named looks locally. Friends see your accent on new messages. Includes portrait and landscape layouts."
     ]
    }
   },
   {
    "version": "6.2.70",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Your Zuvi lets you pick an accent from the current video frame, preview chat size and spacing, and save named looks on your device."
     ]
    }
   },
   {
    "version": "6.2.69",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "The toolbar ellipsis now holds personal preferences, media information and keyboard shortcuts. Playback settings have a more compact tools row and inline zoom reset."
     ]
    }
   },
   {
    "version": "6.2.68",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "Playback settings now group playback tools, zoom, automatic picture-in-picture and control locking. Auto PiP starts enabled and remembers your choice."
     ]
    }
   },
   {
    "version": "6.2.67",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "Lock player controls now works in windowed playback as well as fullscreen. Unlock restores the controls without changing playback."
     ]
    }
   },
   {
    "version": "6.2.66",
    "date": "25 November 2026",
    "groups": {
     "Sound & picture": [
      "Video quality is directly accessible beside captions on wide desktop players. Compact layouts align the quality setting and current value within the More menu."
     ]
    }
   },
   {
    "version": "6.2.65",
    "date": "25 November 2026",
    "groups": {
     "Playback": [
      "The people count and Room menu now sit together at the top center of the picture and follow the playback timeline."
     ]
    }
   },
   {
    "version": "6.2.63",
    "date": "25 November 2026",
    "groups": {
     "Conversation": [
      "Mobile chat keeps the message field and Send button above the keyboard. Rotating the phone preserves the draft, and a compact landscape layout leaves more room for the conversation. Photos and GIFs now share an attachment button."
     ]
    }
   },
   {
    "version": "6.2.62",
    "date": "24 November 2026",
    "groups": {
     "Sound & picture": [
      "The desktop More menu now keeps picture-in-picture, quality, audio tracks and control locking together. Chat scene links stay next to sender names when timestamps recede. The host chooser identifies when you are choosing the next video, and the screening panel separates connection and guest status."
     ]
    }
   },
   {
    "version": "6.2.61",
    "date": "24 November 2026",
    "groups": {
     "Conversation": [
      "The host library now separates file selection from storage management. Review groups Change video with the preview, and preparation places timing and status together. Movie titles have a new typographic treatment. The desktop player groups secondary viewing controls in More, chat quiets timestamps while reading, and guests can see that their name is optional."
     ]
    }
   },
   {
    "version": "6.2.60",
    "date": "24 November 2026",
    "groups": {
     "Voice": [
      "Play Next keeps the same invite link, chat history, and voice call when the host switches videos. Open Room → Play next… to choose a local video. Prepared copies switch immediately. New videos prepare while the current screening continues."
     ],
     "Conversation": [
      "The room shows the upcoming title and preparation progress. After the switch, viewers start together at the beginning, and earlier chat timestamps stay with their original video."
     ]
    }
   },
   {
    "version": "6.2.59",
    "date": "24 November 2026",
    "groups": {
     "Conversation": [
      "Tap the moon in Room chat to toggle Do Not Disturb for the screening. Your status stays private unless you choose to share it from People."
     ],
     "Voice": [
      "Chat shows where to pick up after watching with alerts silenced. Voice settings are in People."
     ],
     "Playback": [
      "Player cards use the timeline panel’s color and transparency. Links to your current screening show that you’re already in the room."
     ]
    }
   },
   {
    "version": "6.2.58",
    "date": "24 November 2026",
    "groups": {
     "Playback": [
      "Open the player while a video prepares, including when resuming from a saved position. The screening page shows how far you can seek.",
      "Simplified Home and Review. Missing videos stay out of Recents until their files are available again."
     ],
     "Conversation": [
      "Fixed overlapping chat menu labels and gave the mobile GIF picker room to browse with the keyboard open."
     ]
    }
   },
   {
    "version": "6.2.57",
    "date": "24 November 2026",
    "groups": {
     "Voice": [
      "Chat uses one people count. Open it to see who is watching, who is in voice, and whether anyone is having trouble connecting.",
      "Mute and Leave stay close at hand during a call. Do Not Disturb and voice settings are in the chat menu.",
      "On phones, the people count is available from Watch and Chat. Playback options focus on viewing controls, and voice is available from People."
     ],
     "Interface & fixes": [
      "Narrow desktop windows keep the player controls on one row. Less-used controls move into More.",
      "A missing media folder now produces a clear startup error."
     ],
     "Playback": [
      "Hosts can find playback permissions, guest controls, and invite replacement in the Room menu. Guests see who controls playback beside the timeline.",
      "Drop multiple videos to add them to the preparation queue. Zuvi tells you if any files will be skipped.",
      "Unavailable recent videos stay visible and can be located again. Storage and prepared videos are reachable from Choose a video.",
      "Return to player takes priority over background preparation. Tray actions reflect whether there is a screening and an invite available.",
      "Locate updates the saved recent entry when a video has moved."
     ],
     "Sound & picture": [
      "Retry preparation checks the failed video and keeps its quality, connection, and resume choice.",
      "Continue watching offers a ready copy when the preferred quality still needs preparation. Review shows when another quality is already ready.",
      "Using an existing copy for one screening keeps your usual quality preference."
     ]
    }
   },
   {
    "version": "6.2.56",
    "date": "24 November 2026",
    "groups": {
     "Conversation": [
      "Messages are easier to scan, with tighter groups, steady avatar placement, and quieter join and leave notices.",
      "GIFs and photos fit the conversation. Photos can carry a caption while your separate text draft stays in place.",
      "Open a mobile chat notification to read the message without immediately opening the keyboard.",
      "Unread counts stay in sync while you catch up. Long messages can earn read receipts as you scroll through them.",
      "Tap any link in a message. Find video timestamps more easily on mobile, and retry a failed GIF search without retyping it."
     ],
     "Voice": [
      "The chat header stays compact during voice calls. Photo and GIF controls share a wider message composer."
     ]
    }
   },
   {
    "version": "6.2.55",
    "date": "24 November 2026",
    "groups": {
     "Playback": [
      "Open the player as soon as your video is ready, even while the guest link connects.",
      "The player retries network and decoding failures and offers a Retry playback button when it needs your help.",
      "The queue shows estimated prepared time, separates failed videos from waiting ones, and flags stale status."
     ],
     "Interface & fixes": [
      "Ready viewers can continue after a longer grace period if the host’s player gets stuck."
     ],
     "Conversation": [
      "Expanded phone chat shows when playback is buffering or needs attention.",
      "Failed text messages keep their own Retry action, including after you reload the room.",
      "Tap a chat photo to open a larger view."
     ],
     "Voice": [
      "The room roster shows voice connection status for each person. Zuvi also tells you if your microphone disconnects."
     ],
     "Sound & picture": [
      "Review estimates data use per viewer for the selected quality. Continue watching follows a renamed video on the same drive."
     ],
     "Updates": [
      "The updater shows transfer speed and time remaining while downloading and switches to verification when the download finishes."
     ]
    }
   },
   {
    "version": "6.2.54",
    "date": "24 November 2026",
    "groups": {
     "Playback": [
      "Return to the active player from setup and see what the queue is waiting for.",
      "See playback readiness, invite actions, and the prepared seek range in separate groups. Retry takes priority when an invite blocks the player.",
      "See the current job and its progress first when opening the queue."
     ],
     "Sound & picture": [
      "Pick quality and prepare the screening in one place on Review video."
     ],
     "Voice": [
      "See who is in voice from the chat header. Chat stays readable over bright video, and photos and GIFs leave more room for the conversation."
     ]
    }
   },
   {
    "version": "6.2.53",
    "date": "24 November 2026",
    "groups": {
     "Playback": [
      "Choose Data saver, Standard, or Original when reviewing a video or adding it to the preparation queue.",
      "Review shows the video bitrate targets for Data saver and Standard, and the detected source bitrate for Original.",
      "Existing High queue entries and prepared copies still work."
     ]
    }
   },
   {
    "version": "6.2.52",
    "date": "24 November 2026",
    "groups": {
     "Sound & picture": [
      "Review videos with a larger preview, source resolution and bitrate, and clearer quality descriptions."
     ],
     "Playback": [
      "See what the background queue is preparing, what comes next, and the estimated time left when available.",
      "Check invite readiness and see how far you can seek while the screening prepares.",
      "Return from a screening straight to setup."
     ]
    }
   },
   {
    "version": "6.2.51",
    "date": "23 November 2026",
    "groups": {
     "Conversation": [
      "Reply directly from a message or swipe right on mobile. On desktop, the last reaction you used is a click away.",
      "Your message appears as soon as you send it. Retry a failed text message right in the chat, while your next draft stays intact.",
      "Type /gif followed by a search term and use the arrow keys and Enter. Recent GIFs come first. Hover or hold a result to preview it.",
      "Paste or drop a photo to preview and compress it beside your draft.",
      "Read older messages without losing your place. Mobile chat expands with a tap or a drag on the handle."
     ]
    }
   },
   {
    "version": "6.2.50",
    "date": "23 November 2026",
    "groups": {
     "Playback": [
      "Aligned the Review video controls and cleaned up the Room menu and guest list."
     ],
     "Conversation": [
      "Tap a GIF to send it straight from search. Photos and link previews take up less space in chat.",
      "Your messages are blue on your screen. When four or more people are connected, other senders get their own colors."
     ]
    }
   },
   {
    "version": "6.2.49",
    "date": "23 November 2026",
    "groups": {
     "Playback": [
      "Open the player’s Room menu to go back to setup, manage guests and invites, or end the screening.",
      "Return to the same player from the active screening banner in setup.",
      "See whether the video or guest invite is still getting ready."
     ],
     "Interface & fixes": [
      "Continue from a saved position or choose Start over."
     ],
     "Rooms": [
      "Hiding Zuvi keeps the room running. Exiting prompts you before disconnecting guests."
     ]
    }
   },
   {
    "version": "6.2.48",
    "date": "23 November 2026",
    "groups": {
     "Rooms": [
      "Everyone gets one of 24 illustrated portraits at random when they join. Your portrait stays with you when you reconnect to the same room."
     ],
     "Conversation": [
      "Portraits appear beside names in chat and in the room roster. People with the same name still get distinct labels."
     ]
    }
   },
   {
    "version": "6.2.46",
    "date": "23 November 2026",
    "groups": {
     "Conversation": [
      "Open the GIF picker under the message box while the conversation and player stay visible.",
      "Sent GIFs keep their original proportions and appear without a frame or padded message bubble.",
      "Retry a GIF or photo that did not send without selecting it again.",
      "Recover from temporary GIF setup and photo loading errors. Photo preparation now times out if it stalls."
     ],
     "Updates": [
      "Type to search. Results update as you type."
     ],
     "Interface & fixes": [
      "Send long links intact. Links open separately, and link previews recover from temporary failures."
     ]
    }
   },
   {
    "version": "6.2.44",
    "date": "23 November 2026",
    "groups": {
     "Conversation": [
      "Search GIPHY, preview a GIF, and send it from the chat composer.",
      "Attach a photo. Zuvi compresses it on your device and shows the result before sending.",
      "Choose from 16 character avatars when joining. People with the same name and avatar get distinct labels in chat."
     ],
     "Interface & fixes": [
      "Shared links get a clickable card with the site and page title when available."
     ]
    }
   },
   {
    "version": "6.2.42",
    "date": "23 November 2026",
    "groups": {
     "Conversation": [
      "Zuvi is a watch party app for videos you already have. Pick a video from your PC, send an invite link, and watch in sync. Friends can join from their browsers and chat or talk while it plays."
     ],
     "Voice": [
      "The desktop chat title stays on one line. Voice controls move to a second row when needed, keeping Close chat within reach."
     ],
     "Installation & trust": [
      "Windows may show a publisher warning because the installer is self-signed."
     ]
    }
   },
   {
    "version": "6.2.41",
    "date": "23 November 2026",
    "groups": {
     "Conversation": [
      "Watch gives the movie the full phone width. Chat keeps a compact player above a larger transcript, with play, fullscreen, and playback options within reach.",
      "In portrait, Watch shows the full title. Captions fit on the video in Watch and have a full-width line in Chat.",
      "Unsent messages and replies survive a refresh in the same tab."
     ],
     "Playback": [
      "The first tap on a video with hidden controls brings the controls back without pausing the room."
     ],
     "Sound & picture": [
      "Subtitle placement opens in Watch and returns you to Chat when you finish. Rotating the phone keeps focus inside Playback options."
     ],
     "Voice": [
      "The join form fits above the keyboard. Voice controls and Close chat remain reachable on narrow landscape screens."
     ],
     "Installation & trust": [
      "Windows may show a publisher warning because the installer is self-signed."
     ]
    }
   },
   {
    "version": "6.2.38",
    "date": "23 November 2026",
    "groups": {
     "Rooms": [
      "Copy invite link in the player follows invite replacements that happen while the copy is in progress."
     ],
     "Interface & fixes": [
      "Editing the title or year clears the old search results."
     ],
     "Sound & picture": [
      "Adding subtitles lets guests choose whether to turn them on."
     ],
     "Conversation": [
      "Arrow keys open the focused playback menu, and D toggles Do Not Disturb from chat controls while leaving message typing alone."
     ],
     "Installation & trust": [
      "Windows may show a publisher warning because the installer is self-signed."
     ]
    }
   },
   {
    "version": "6.2.37",
    "date": "23 November 2026",
    "groups": {
     "Rooms": [
      "The confirmation to remove a guest opens in front of Room controls. Canceling keeps Room controls open.",
      "Copying and replacing an invite run one at a time so the clipboard keeps the link you intended to copy."
     ],
     "Sound & picture": [
      "Unmute restores the previous volume if you set the slider to zero.",
      "You can select a subtitle file again after an error. Zuvi adds one subtitle file at a time and shows feedback when you drop one onto the video."
     ],
     "Interface & fixes": [
      "Also included from 6.2.36",
      "You can set up title lookup with a TMDB API Read Access Token. A slow check leaves any replacement token you enter intact."
     ],
     "Conversation": [
      "Chat keeps unread messages after refresh, restores reactions and receipts, and catches up after a brief disconnect. Retrying a message after a lost confirmation sends it only once.",
      "Mobile Chat keeps playback controls accessible. Opening or closing Playback settings puts keyboard focus where you expect it."
     ],
     "Playback": [
      "Guests can catch up without pausing a ready screening. Play, pause, and seek in mobile fullscreen stay in sync with the room.",
      "Closing picture-in-picture from Home brings the playing video back into view. Host and guest tabs keep their own access in the same browser.",
      "Prepared videos stay in the queue after a restart, and storage shows which drive is in use."
     ],
     "Installation & trust": [
      "Windows may show a publisher warning because the installer is self-signed."
     ]
    }
   },
   {
    "version": "6.2.36",
    "date": "23 November 2026",
    "groups": {
     "Conversation": [
      "Chat keeps unread messages after refresh, restores reactions and receipts, and catches up after a brief disconnect. Retrying a message after a lost confirmation sends it only once.",
      "Mobile Chat keeps playback controls accessible. Opening or closing Playback settings puts keyboard focus where you expect it."
     ],
     "Playback": [
      "Guests can catch up without pausing a ready screening. Play, pause, and seek in mobile fullscreen stay in sync with the room.",
      "Closing picture-in-picture from Home brings the playing video back into view. Host and guest tabs keep their own access in the same browser.",
      "Prepared videos stay in the queue after a restart, and storage shows which drive is in use."
     ],
     "Interface & fixes": [
      "You can set up title lookup with a TMDB API Read Access Token. A slow check leaves any replacement token you enter intact."
     ],
     "Rooms": [
      "Copying and replacing an invite run one at a time so the clipboard keeps the link you intended to copy."
     ],
     "Installation & trust": [
      "Windows may show a publisher warning because the installer is self-signed."
     ]
    }
   },
   {
    "version": "6.2.32",
    "date": "22 November 2026",
    "groups": {
     "Playback": [
      "The phone player shows artwork while the video loads, and long titles can wrap onto two lines.",
      "The seek bar is easier to drag and shows where video preparation ends.",
      "Playback options are grouped, and compatible browsers can fall back to the phone’s native fullscreen player."
     ],
     "Conversation": [
      "Chat keeps play and fullscreen within reach. The room count is separate from unread messages.",
      "The chat composer stays in view when the keyboard opens, and landscape leaves more room for the video."
     ],
     "Interface & fixes": [
      "Windows Setup can create a desktop shortcut. The last screen shows how to pin Zuvi to the taskbar."
     ],
     "Installation & trust": [
      "Windows may show a publisher warning because the installer is self-signed."
     ]
    }
   },
   {
    "version": "6.2.30",
    "date": "22 November 2026",
    "groups": {
     "Updates": [
      "Updates opens from a small download icon that glows when a release is available. The panel shows the changelog, download size, speed, and time left."
     ],
     "Installation & trust": [
      "Windows may show a publisher warning because this build is self-signed."
     ],
     "Playback": [
      "Open Updates to check for a new release. You can update without a GitHub account or token. When a newer build is available, download it and restart from the app after your screening or preparation finishes."
     ]
    }
   },
   {
    "version": "6.2.29",
    "date": "22 November 2026",
    "groups": {
     "Updates": [
      "Updates moved to the lower-left corner. A short animation lets you know when a new version is available. The update window now shows download progress and a clear restart button."
     ],
     "Installation & trust": [
      "Windows may show a publisher warning because this build is self-signed."
     ],
     "Playback": [
      "Open Updates to check for a new release. You can update without a GitHub account or token. When a newer build is available, download it and restart from the app after your screening or preparation finishes."
     ]
    }
   },
   {
    "version": "6.2.28",
    "date": "22 November 2026",
    "groups": {
     "Installation & trust": [
      "Windows may show a publisher warning because this build is self-signed."
     ],
     "Playback": [
      "Open Updates to check for a new release. You can update without a GitHub account or token. When a newer build is available, download it and restart from the app after your screening or preparation finishes."
     ]
    }
   }
  ],
  "desk": [
   {
    "version": "6.2.245",
    "date": "16 December 2026",
    "groups": {
     "Playback": [
      "Shared playback accounts for late clock updates. Slow downloads have more time to catch up when you jump to a scene."
     ],
     "Room chat": [
      "The conversation now shows playback pauses and reconnects."
     ],
     "Voice": [
      "Refined microphone controls and active speaker indicators."
     ],
     "Installation & trust": [
      "macOS 15 or later. Choose arm64 for Apple silicon or x64 for Intel. Both images are ad hoc signed without Apple notarization. Gatekeeper may block the app.",
      "Linux packages require x86-64. The DEB is intended for Debian or Ubuntu. AppImage may require FUSE."
     ]
    }
   },
   {
    "version": "6.2.212",
    "date": "10 December 2026",
    "groups": {
     "Sound & picture": [
      "Prepare compatible sources as HDR10 or choose SDR in Review. See detected HDR, Dolby audio, and available audio tracks before you start."
     ],
     "Playback": [
      "Keep shared playback in sync through seeks, reconnects, and background playback. Returning to the desktop player closes picture-in-picture.",
      "Open movie cast, Review, and the preparation queue with clearer controls and reduced-motion support."
     ],
     "Conversation": [
      "Keep even the smallest chat photos easy to open."
     ],
     "Installation & trust": [
      "Requires macOS 15 or later. Choose the Apple silicon or Intel DMG. Zuvi uses VideoToolbox where available. These DMGs are not notarized.",
      "Choose the Debian / Ubuntu package or the portable AppImage for x64."
     ]
    }
   },
   {
    "version": "6.2.204",
    "date": "10 December 2026",
    "groups": {
     "Interface & fixes": [
      "Minor UI fixes."
     ]
    }
   },
   {
    "version": "6.2.202",
    "date": "9 December 2026",
    "groups": {
     "Installation & trust": [
      "Zuvi checks for updates on launch on macOS and Linux. Choose when to download and install.",
      "Zuvi verifies each package before opening the macOS or Debian installer or restarting a Linux AppImage."
     ],
     "Updates": [
      "The Updates panel has a new download icon and smoother transitions."
     ]
    }
   },
   {
    "version": "6.2.188",
    "date": "8 December 2026",
    "groups": {
     "Voice": [
      "Switching videos keeps the same invite, chat, voice call, and room playback permissions. The room shows the replacement title while it prepares.",
      "Chat swipes work during initial preparation and while the player waits for a tap. Landscape swipes respect the microphone and Do Not Disturb controls.",
      "On macOS, Join voice requests microphone access and shows where to enable it if denied."
     ],
     "Rooms": [
      "Mobile options sheets return smoothly when a drag reverses. Fresh invites make fewer room-status requests."
     ],
     "Playback": [
      "Open Zuvi in the tray restores the current window even without a screening. Activating the tray icon on Linux also restores the window."
     ],
     "Conversation": [
      "GIF search is available in room chat."
     ],
     "Installation & trust": [
      "Choose the Apple Silicon or Intel DMG for macOS 15 or later. On Linux x64, choose the Debian package or AppImage. See SHA256SUMS.txt to verify the downloads."
     ]
    }
   },
   {
    "version": "6.2.186",
    "date": "8 December 2026",
    "groups": {
     "Voice": [
      "Zuvi 6.2.186 for macOS and Linux. Includes the screening queue, mobile guest gestures, voice recovery, and live GIF search."
     ],
     "Installation & trust": [
      "macOS 15 or later. Both Mac disk images are ad hoc signed and unnotarized.",
      "Verify your installer using SHA256SUMS.txt."
     ]
    }
   },
   {
    "version": "6.2.134",
    "date": "30 November 2026",
    "groups": {
     "Sound & picture": [
      "Zuvi 6.2.134 improves voice recovery, adds HTTPS private invites, converts HDR10 and HLG videos to SDR, preserves subtitle dialogue, and improves guest removal and mentions. The 30-second Movie Info overlay stays off phones and portrait tablets. The desktop opening reveal now runs on Mac and Linux."
     ],
     "Installation & trust": [
      "Choose a DMG for Apple Silicon or Intel on macOS 15 or later, or an AppImage or Debian and Ubuntu package for Linux x64. The Mac DMGs are unnotarized. SHA256SUMS.txt lists the checksums for all four installers."
     ]
    }
   },
   {
    "version": "6.2.133",
    "date": "30 November 2026",
    "groups": {
     "Conversation": [
      "Room chat opens a participant picker when you type @. It also has the illustrated avatars and the updated GIF picker.",
      "The player includes the desktop opening reveal, first-frame dissolve, chat and picture-in-picture transitions, and the latest playback, mobile room, and setup refinements."
     ],
     "Voice": [
      "Voice relay, TMDB movie info, and GIPHY search are preconfigured."
     ],
     "Installation & trust": [
      "macOS 15 or newer. Choose Apple Silicon or Intel. These builds are not Apple-notarized.",
      "Linux x64. Choose AppImage or the Debian / Ubuntu package.",
      "Verify your installer with SHA256SUMS.txt."
     ]
    }
   },
   {
    "version": "6.2.127",
    "date": "29 November 2026",
    "groups": {
     "Installation & trust": [
      "macOS 15 or newer. Choose the Apple Silicon or Intel DMG. These builds are not Apple-notarized.",
      "Linux x64. Choose AppImage or the Debian / Ubuntu package.",
      "Verify your installer using SHA256SUMS.txt."
     ],
     "Voice": [
      "Voice relay, TMDB movie info, and GIPHY search are preconfigured."
     ]
    }
   },
   {
    "version": "2.6.0-beta.1",
    "date": "29 November 2026",
    "groups": {
     "Interface & fixes": [
      "Zuvi desktop beta 2.6.0-beta.1 for macOS and Linux."
     ],
     "Installation & trust": [
      "macOS preview: ZIP for Apple Silicon, macOS 15 or newer. This preview is not Apple-notarized.",
      "Linux x64: AppImage and Debian package. The .deb is suitable for Debian and Ubuntu."
     ]
    }
   }
  ]
 }
};
