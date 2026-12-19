const comparison = {
  "names": {
    "D": "Discord Go Live",
    "T": "Teleparty",
    "S": "Syncplay",
    "R": "Rave",
    "K": "Kosmi",
    "G": "Watch2Gether"
  },
  "ess": {
    "D": [
      "delivery",
      "audio",
      "subs",
      "fullhd",
      "quality",
      "guest",
      "voice",
      "switch"
    ],
    "T": [
      "delivery",
      "source",
      "guest",
      "host",
      "phone",
      "voice",
      "size",
      "cost"
    ],
    "S": [
      "sync",
      "source",
      "guest",
      "audio",
      "subs",
      "livecc",
      "voice",
      "switch"
    ],
    "R": [
      "delivery",
      "source",
      "cloud",
      "guest",
      "service",
      "voice",
      "cost"
    ],
    "K": [
      "delivery",
      "source",
      "guest",
      "roles",
      "phone",
      "voice",
      "cost"
    ],
    "G": [
      "delivery",
      "pause",
      "service",
      "guest",
      "roles",
      "voice",
      "switch",
      "cost"
    ]
  },
  "fields": {
    "delivery": {
      "label": [
        "How you watch",
        "Playback"
      ],
      "Z": [
        "Your own player",
        "Stay in sync while each of you sets up your screen.",
        "Own player",
        "Watch in sync with your settings."
      ],
      "D": [
        "One broadcast",
        "Everyone sees the window or screen being shared.",
        "Broadcast",
        "One shared picture."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M2 4h15v11H2z M7 18v2h15V9h-2 M8 7.5v4l3-2z\"></path></svg>",
      "accent": "D",
      "T": [
        "Service player",
        "Each viewer streams the title from the provider.",
        "Service player",
        "Each streams the title."
      ],
      "R": [
        "Shared app session",
        "Watch a supported service or processed personal upload.",
        "App session",
        "Service or upload."
      ],
      "K": [
        "Depends on source",
        "Sync supported content or share a screen.",
        "Two modes",
        "Sync or screen share."
      ],
      "G": [
        "Embedded player",
        "The room syncs supported web players.",
        "Web player",
        "Supported embeds."
      ]
    },
    "audio": {
      "label": [
        "Audio language",
        "Language"
      ],
      "Z": [
        "Choose independently",
        "Each viewer picks from the movie’s available tracks.",
        "Your choice",
        "Pick an available audio track."
      ],
      "D": [
        "Shared soundtrack",
        "Viewers hear the shared track when capture is supported and stream audio is on.",
        "Shared audio",
        "Shared track when available."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 10v4M7 6v12M12 3v18M17 8v8M21 10v4\"></path></svg>",
      "accent": "D",
      "S": [
        "Individual via mpv",
        "Choose from tracks in your own copy.",
        "Via mpv",
        "Pick a local track."
      ]
    },
    "subs": {
      "label": [
        "Subtitles",
        "Subtitles"
      ],
      "Z": [
        "Personal captions",
        "Choose a subtitle track or switch yours off.",
        "Individual",
        "Choose a track or turn it off."
      ],
      "D": [
        "On the shared screen",
        "Visible subtitles appear for everyone.",
        "Shared",
        "All see the host’s captions."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2 M6 12h3m3 0h6M6 16h8m3 0h1\"></path></svg>",
      "accent": "D",
      "S": [
        "Individual via mpv",
        "Use your preferred local subtitle track.",
        "Via mpv",
        "Choose locally."
      ]
    },
    "pause": {
      "label": [
        "Play, pause & seek",
        "Controls"
      ],
      "Z": [
        "Shared by default",
        "The host can reserve playback controls.",
        "Shared",
        "Host can restrict playback controls."
      ],
      "D": [
        "Broadcaster only",
        "The person sharing controls the source player.",
        "Host only",
        "The sharer controls the film."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 5v14l10-7z M17 6v12m4-12v12\"></path></svg>",
      "accent": "",
      "S": [
        "Shared controls",
        "Room operators can restrict playback.",
        "Shared",
        "Operators can limit control."
      ],
      "G": [
        "Room controls",
        "Playback follows the room’s permissions.",
        "Shared",
        "Permissions apply."
      ]
    },
    "fullhd": {
      "label": [
        "Free streaming quality",
        "Free quality"
      ],
      "Z": [
        "Up to 1080p",
        "No Zuvi subscription. Source and connection matter.",
        "Up to 1080p",
        "Depends on source and connection."
      ],
      "D": [
        "Up to 720p at 30 fps",
        "Standard sharing. Eligible Nitro or boosts can enable 1080p.",
        "Up to 720p, 30 fps",
        "1080p via eligible Nitro or boosts."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V6q0-2 2-2 M8 21h8M6 10V8h3m6 6h3v-2\"></path></svg>",
      "accent": "D"
    },
    "quality": {
      "label": [
        "Quality selection",
        "Quality setting"
      ],
      "Z": [
        "Per viewer",
        "Pick a prepared quality level for your connection.",
        "Per viewer",
        "Pick an available level."
      ],
      "D": [
        "Sender settings",
        "Broadcast quality options depend on the client and plan.",
        "Sender settings",
        "Options vary by client and plan."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z\"></path></svg>",
      "accent": "D"
    },
    "source": {
      "label": [
        "Who supplies the film?",
        "Film source"
      ],
      "Z": [
        "Only the host",
        "Open a local file in the Zuvi desktop app.",
        "Host only",
        "Open in Zuvi on desktop."
      ],
      "D": [
        "Only the host",
        "Share the window playing the movie.",
        "Host only",
        "Share a player window."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M5 3h9l5 5v13H5zM14 3v6h5M10 12v5l4-2.5z\"></path></svg>",
      "accent": "TS",
      "T": [
        "Access for everyone",
        "Each viewer needs access to the title on a supported service.",
        "Title access",
        "Each viewer needs it."
      ],
      "S": [
        "Matching local media",
        "Each viewer opens a compatible copy with matching timing.",
        "Local copies",
        "Match the timing."
      ],
      "R": [
        "One cloud copy",
        "Personal videos can come from Drive or Google Photos.",
        "Cloud copy",
        "Drive or Photos."
      ],
      "K": [
        "File or screen",
        "Upload a video or share a player window.",
        "File or screen",
        "Upload a video or share a player window."
      ]
    },
    "guest": {
      "label": [
        "Guest access",
        "Guests"
      ],
      "Z": [
        "No account or install",
        "Open a public invitation in a supported browser.",
        "Browser link",
        "No Zuvi account or install."
      ],
      "D": [
        "App or browser",
        "Join the call or channel, then open the stream.",
        "App or web",
        "Join the call and open the stream."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"></path></svg>",
      "accent": "TSR",
      "T": [
        "Extension or app",
        "Each guest needs compatible Teleparty software.",
        "App or add-on",
        "Each guest installs it."
      ],
      "S": [
        "Client and player",
        "Install Syncplay and a compatible player.",
        "Client + player",
        "Compatible player required."
      ],
      "R": [
        "Rave app",
        "Join on a supported phone or computer.",
        "Rave app",
        "Supported devices only."
      ],
      "K": [
        "Browser link",
        "Guests can join without sign-up or an extension.",
        "Browser link",
        "No account or add-on."
      ],
      "G": [
        "Browser room",
        "Standard embeds work on the web. Some sources need W2gSync.",
        "Web room",
        "Some sources need W2gSync."
      ]
    },
    "livecc": {
      "label": [
        "Adding subtitles mid-film",
        "Add subtitles"
      ],
      "Z": [
        "Add SRT or VTT live",
        "The host adds a file mid-film. Each viewer decides whether to use it.",
        "SRT or VTT",
        "Host adds it live. You opt in."
      ],
      "D": [
        "Through the source player",
        "Any captions the host displays enter the broadcast.",
        "Via player",
        "All see displayed captions."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M12 20H3V4h18v8M7 9h10M7 13h4M18 14v8m-4-4h8\"></path></svg>",
      "accent": "",
      "S": [
        "Local import in mpv",
        "Each viewer loads their own subtitle file.",
        "Via mpv",
        "Each loads their own file."
      ]
    },
    "size": {
      "label": [
        "Subtitle styling",
        "Text style"
      ],
      "Z": [
        "Your font, size and colour",
        "Move captions in Zuvi’s player. Native players may vary.",
        "Personal",
        "Set size, colour and position in Zuvi’s player."
      ],
      "D": [
        "As captured",
        "The source player determines the look of subtitles.",
        "As captured",
        "Viewers see the host’s styling."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 19 9 5l6 14M5 15h8M16 11h6m-3 0v8\"></path></svg>",
      "accent": "",
      "S": [
        "Personal via mpv",
        "Style captions in your local player.",
        "Via mpv",
        "Style locally."
      ],
      "T": [
        "Provider settings",
        "Netflix offers caption controls. Settings may vary across party sessions.",
        "Via provider",
        "Netflix settings may vary by session."
      ]
    },
    "theme": {
      "label": [
        "Player appearance",
        "Player style"
      ],
      "Z": [
        "A player of your own",
        "Save up to 12 looks with custom colours, surfaces and opacity.",
        "12 saved looks",
        "Set colours, finish and opacity."
      ],
      "D": [
        "App themes",
        "Personalize Discord’s interface around the shared video.",
        "App themes",
        "Style Discord around the video."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M12 2a10 10 0 1 0 0 20c3 0 3-3 2-4s-1-4 2-4h2c6 0 4-12-6-12 M7 10h.6M11 6h.6M16 8h.6M6 15h.6\"></path></svg>",
      "accent": "D"
    },
    "voice": {
      "label": [
        "Voice & text",
        "Voice & text"
      ],
      "Z": [
        "Voice and text",
        "Talk as you watch. Revisit timed messages when shared seeking is allowed.",
        "In the room",
        "Talk or chat during playback."
      ],
      "D": [
        "In the voice channel",
        "Talk or use text chat where permitted.",
        "In the call",
        "Chat depends on permissions."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M7 11h.5m4 0h.5m4 0h.5\"></path></svg>",
      "accent": "S",
      "T": [
        "Text chat included",
        "Voice access varies by plan and client.",
        "Text included",
        "Voice depends on plan and client."
      ],
      "S": [
        "Separate voice call",
        "Use another app to talk. Text chat works in mpv.",
        "Separate call",
        "Text in mpv."
      ],
      "R": [
        "In the app",
        "Talk or type together during playback.",
        "In the app",
        "Voice and text."
      ],
      "K": [
        "Room calls and chat",
        "Talk and type alongside the video.",
        "In the room",
        "Voice and text."
      ],
      "G": [
        "Room chat and calls",
        "Text and webcam audio depend on permissions.",
        "Room chat",
        "Mic needs permission."
      ]
    },
    "mix": {
      "label": [
        "Movie & voice volume",
        "Sound mix"
      ],
      "Z": [
        "Separate levels",
        "Balance voices and movie audio on supported devices.",
        "Separate",
        "On supported devices."
      ],
      "D": [
        "Separate levels",
        "Adjust voices and stream audio on supported clients.",
        "Separate",
        "On supported clients."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 9v6h5l5 5V4L8 9zM16 8q4 4 0 8M19 5q7 7 0 14\"></path></svg>",
      "accent": ""
    },
    "switch": {
      "label": [
        "Changing movies",
        "Next film"
      ],
      "Z": [
        "One room, one invitation",
        "Queue the next film without sending a new link while the room stays open.",
        "Keep the link",
        "Queue films in the same room."
      ],
      "D": [
        "Keep the call",
        "Change the film in the shared window.",
        "Same call",
        "Switch films in the window."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 5v14l10-7zM16 5v14M20 5v14\"></path></svg>",
      "accent": "",
      "S": [
        "Shared playlist",
        "Match local filenames and media folders.",
        "Playlist",
        "Match local filenames."
      ],
      "G": [
        "Room playlist",
        "Play supported links in the same room.",
        "Playlist",
        "Queue links."
      ]
    },
    "cost": {
      "label": [
        "Hosting & joining",
        "Cost"
      ],
      "Z": [
        "Free to host and join",
        "No Zuvi subscription required today.",
        "Free today",
        "For hosts and guests."
      ],
      "D": [
        "Free standard sharing",
        "Higher broadcast settings may require an upgrade.",
        "Free basic use",
        "Higher quality may cost extra."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 4h10l9 9-9 9L3 12z M8 8a1 1 0 1 0 .01 0\"></path></svg>",
      "accent": "",
      "T": [
        "Basic sync is free",
        "Premium features and title access are separate.",
        "Basic sync free",
        "Title access varies."
      ],
      "S": [
        "Free software",
        "Bring compatible media and a player.",
        "Free",
        "Bring media and a player."
      ],
      "R": [
        "Free core app",
        "Ad removal is optional. Media access is separate.",
        "Free core app",
        "Media access separate."
      ],
      "K": [
        "Free core room",
        "Access to a chosen service may cost extra.",
        "Basic room free",
        "Services may cost extra."
      ],
      "G": [
        "Free basic room",
        "Paid sources have separate access requirements.",
        "Basic room free",
        "Paid titles extra."
      ]
    },
    "sync": {
      "label": [
        "Synchronization",
        "Playback"
      ],
      "Z": [
        "Shared timeline",
        "Players follow the room clock.",
        "In sync",
        "One room clock."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M2 4h15v11H2z M7 18v2h15V9h-2 M8 7.5v4l3-2z\"></path></svg>",
      "accent": "",
      "S": [
        "Synced local players",
        "Syncplay adjusts timing across devices.",
        "In sync",
        "Local players adjust timing."
      ],
      "T": [
        "Synced playback",
        "Supported services play together.",
        "Synced playback",
        "Supported services play together."
      ],
      "R": [
        "Shared app session",
        "Watch the chosen service or processed upload together.",
        "Shared app session",
        "Watch the chosen service or processed upload together."
      ],
      "K": [
        "Depends on mode",
        "Supported sync and screen sharing work differently.",
        "Depends on mode",
        "Supported sync and screen sharing work differently."
      ],
      "G": [
        "Room playback",
        "Controls follow room permissions.",
        "Room playback",
        "Controls follow room permissions."
      ]
    },
    "host": {
      "label": [
        "Host setup",
        "Host setup"
      ],
      "Z": [
        "Desktop app",
        "Choose a file on your computer.",
        "Desktop app",
        "Choose a file on your computer."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M5 3h9l5 5v13H5zM14 3v6h5M10 12v5l4-2.5z\"></path></svg>",
      "accent": "",
      "T": [
        "Extension or app",
        "Start from a supported service.",
        "App or add-on",
        "Use a supported service."
      ],
      "R": [
        "Rave app",
        "Host on a supported desktop or mobile device.",
        "Rave app",
        "Phone or desktop."
      ],
      "K": [
        "Browser room",
        "Sharing options vary by source.",
        "Browser room",
        "Sharing options vary by source."
      ],
      "D": [
        "Desktop or web",
        "Capture varies by client and OS.",
        "Desktop or web",
        "Capture varies by client and OS."
      ],
      "S": [
        "Client and player",
        "Install Syncplay and use a supported player.",
        "Client and player",
        "Install Syncplay and use a supported player."
      ],
      "G": [
        "Browser room",
        "Some sources require W2gSync.",
        "Browser room",
        "Some sources require W2gSync."
      ]
    },
    "cloud": {
      "label": [
        "Media preparation",
        "Preparation"
      ],
      "Z": [
        "Prepared locally",
        "No cloud-library upload required.",
        "Prepared locally",
        "No cloud-library upload required."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M5 3h9l5 5v13H5zM14 3v6h5M10 12v5l4-2.5z\"></path></svg>",
      "accent": "R",
      "R": [
        "Upload and process",
        "Drive or Photos videos may take time to process.",
        "Cloud upload",
        "Processing may take time."
      ],
      "D": [
        "Live capture",
        "No media library or file distribution step in this path.",
        "Live capture",
        "No media library or file distribution step in this path."
      ],
      "S": [
        "No upload",
        "Local copies play on each device.",
        "No upload",
        "Local copies play on each device."
      ]
    },
    "service": {
      "label": [
        "Streaming service",
        "Service"
      ],
      "Z": [
        "Your own file",
        "No streaming service needed for your local movie.",
        "Local file",
        "No service needed."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M5 3h9l5 5v13H5zM14 3v6h5M10 12v5l4-2.5z\"></path></svg>",
      "accent": "T",
      "R": [
        "Depends on source",
        "Subscription titles require access. Personal uploads use a separate route.",
        "Varies",
        "Paid titles need access."
      ],
      "G": [
        "Provider access",
        "Each viewer needs access and a login for paid titles.",
        "Paid titles",
        "All need access and a login."
      ],
      "D": [
        "Local window",
        "A local player can supply the picture. Capture rules still apply.",
        "Local window",
        "A local player can supply the picture. Capture rules still apply."
      ],
      "T": [
        "Supported services",
        "Everyone needs access to the title.",
        "Supported services",
        "Everyone needs access to the title."
      ],
      "S": [
        "Own files",
        "No streaming service needed for matching local files.",
        "Own files",
        "No streaming service needed for matching local files."
      ],
      "K": [
        "Source dependent",
        "A supported service can require its own access.",
        "Source dependent",
        "A supported service can require its own access."
      ]
    },
    "chat": {
      "label": [
        "Text chat",
        "Messages"
      ],
      "Z": [
        "In the room",
        "Send messages alongside the movie.",
        "Built in",
        "Chat as you watch."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M7 11h.5m4 0h.5m4 0h.5\"></path></svg>",
      "accent": "",
      "D": [
        "Channel chat",
        "Voice-channel text and message actions depend on permissions.",
        "Channel chat",
        "Voice-channel text and message actions depend on permissions."
      ],
      "T": [
        "Text included",
        "Chat with basic sync.",
        "Text included",
        "Chat with basic sync."
      ],
      "S": [
        "In-player text",
        "Available with mpv.",
        "In-player text",
        "Available with mpv."
      ],
      "R": [
        "In the app",
        "Type while watching.",
        "In the app",
        "Type while watching."
      ],
      "K": [
        "Room chat",
        "Type alongside playback.",
        "Room chat",
        "Type alongside playback."
      ],
      "G": [
        "Room chat",
        "Subject to room permissions.",
        "Room chat",
        "Subject to room permissions."
      ]
    },
    "queue": {
      "label": [
        "Screening queue",
        "Queue"
      ],
      "Z": [
        "Line up titles",
        "Add upcoming movies to the room.",
        "In the room",
        "Line up films."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 5v14l10-7zM16 5v14M20 5v14\"></path></svg>",
      "accent": "",
      "S": [
        "Shared playlist",
        "Manage matching filenames and configured media directories.",
        "Shared playlist",
        "Manage matching filenames and configured media directories."
      ]
    },
    "phone": {
      "label": [
        "Mobile guests",
        "On mobile"
      ],
      "Z": [
        "Browser guests",
        "Open a supported browser on your phone.",
        "Browser",
        "Join by link."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"></path></svg>",
      "accent": "",
      "T": [
        "Supported mobile app",
        "Check device and streaming service availability.",
        "Mobile app",
        "Device and service limits apply."
      ],
      "K": [
        "Mobile access",
        "Guests can join by phone or computer.",
        "Supported",
        "Phone or desktop."
      ],
      "D": [
        "Discord client",
        "Sharing, audio and controls vary by client.",
        "Discord client",
        "Sharing, audio and controls vary by client."
      ],
      "R": [
        "Rave app",
        "Check availability on your device.",
        "Rave app",
        "Check availability on your device."
      ],
      "G": [
        "Mobile layout",
        "Playback depends on the source.",
        "Mobile layout",
        "Playback depends on the source."
      ]
    },
    "account": {
      "label": [
        "Guest account",
        "Sign-up"
      ],
      "Z": [
        "No account",
        "Choose a name and join by public link.",
        "No account",
        "Choose a name and join by public link."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"></path></svg>",
      "accent": "",
      "G": [
        "Optional account",
        "Join temporary rooms freely. Saving a room needs an account.",
        "Optional",
        "Needed to save a room."
      ],
      "K": [
        "Join by link",
        "Kosmi advertises browser guests without signup or an extension.",
        "Join by link",
        "Kosmi advertises browser guests without signup or an extension."
      ]
    },
    "roles": {
      "label": [
        "Room permissions",
        "Permissions"
      ],
      "Z": [
        "Host controls",
        "Restrict shared playback or remove a guest.",
        "Host controls",
        "Limit playback or remove guests."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 5v14l10-7z M17 6v12m4-12v12\"></path></svg>",
      "accent": "",
      "K": [
        "Room permissions",
        "Manage passwords and sharing permissions.",
        "Room settings",
        "Passwords and sharing."
      ],
      "D": [
        "Channel permissions",
        "Server roles govern sharing and messages.",
        "Channel permissions",
        "Server roles govern sharing and messages."
      ],
      "S": [
        "Managed rooms",
        "Room operators can restrict transport.",
        "Managed rooms",
        "Room operators can restrict transport."
      ],
      "G": [
        "Moderation controls",
        "Room permissions govern playback and member management.",
        "Moderation controls",
        "Room permissions govern playback and member management."
      ]
    },
    "invite": {
      "label": [
        "Invitations",
        "Invite"
      ],
      "Z": [
        "Room link",
        "Send a public invitation to your guests.",
        "Room link",
        "Send guests the link."
      ],
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"></path></svg>",
      "accent": "",
      "T": [
        "Party link",
        "Guests need Teleparty and title access.",
        "Party link",
        "Guests need Teleparty and title access."
      ],
      "D": [
        "Call or channel",
        "Join the conversation with the necessary permissions.",
        "Call or channel",
        "Join the conversation with the necessary permissions."
      ],
      "S": [
        "Room details",
        "Participants join the same server and named room.",
        "Room details",
        "Participants join the same server and named room."
      ],
      "R": [
        "Room link",
        "Invite people to the room from the app.",
        "Room link",
        "Invite people to the room from the app."
      ],
      "K": [
        "Room link",
        "Guests can join on phones and computers.",
        "Room link",
        "Guests can join on phones and computers."
      ],
      "G": [
        "Invitation link",
        "Share a link to a room.",
        "Invitation link",
        "Share a link to a room."
      ]
    },
    "player": {
      "label": [
        "Movie player",
        "Player"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M2 4h15v11H2z M7 18v2h15V9h-2 M8 7.5v4l3-2z\"></path></svg>",
      "Z": [
        "Individual players",
        "Personal settings on one shared timeline.",
        "Individual players",
        "Personal settings on one shared timeline."
      ],
      "S": [
        "Local players",
        "Syncplay coordinates compatible players.",
        "Local players",
        "Syncplay coordinates compatible players."
      ]
    },
    "recovery": {
      "label": [
        "Connection recovery",
        "Recovery"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 5v14l10-7z M17 6v12m4-12v12\"></path></svg>",
      "Z": [
        "Local recovery",
        "Reconnect or resync your player as the connection allows.",
        "Local recovery",
        "Reconnect or resync your player as the connection allows."
      ],
      "S": [
        "Disconnect options",
        "Pause on disconnect and correction settings are available.",
        "Disconnect options",
        "Pause on disconnect and correction settings are available."
      ]
    },
    "fullscreen": {
      "label": [
        "Full screen",
        "Full screen"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V6q0-2 2-2 M8 21h8M6 10V8h3m6 6h3v-2\"></path></svg>",
      "Z": [
        "Supported",
        "Use device or browser fullscreen where allowed.",
        "Supported",
        "Use device or browser fullscreen where allowed."
      ],
      "D": [
        "Viewing controls",
        "Expand the stream on a supported client.",
        "Viewing controls",
        "Expand the stream on a supported client."
      ],
      "S": [
        "Local player",
        "mpv offers local viewing controls. Settings and output vary.",
        "Local player",
        "mpv offers local viewing controls. Settings and output vary."
      ]
    },
    "keys": {
      "label": [
        "Keyboard controls",
        "Shortcuts"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 5v14l10-7z M17 6v12m4-12v12\"></path></svg>",
      "Z": [
        "Shortcuts",
        "Play, skip, adjust sound and cycle captions.",
        "Shortcuts",
        "Play, skip, adjust sound and cycle captions."
      ],
      "S": [
        "Via mpv",
        "Shortcuts depend on your player.",
        "Via mpv",
        "Shortcuts depend on your player."
      ]
    },
    "surround": {
      "label": [
        "Surround sound",
        "Surround"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 9v6h5l5 5V4L8 9zM16 8q4 4 0 8M19 5q7 7 0 14\"></path></svg>",
      "Z": [
        "Up to 5.1",
        "Prepare compatible tracks. Output depends on the device.",
        "Up to 5.1",
        "Prepare compatible tracks. Output depends on the device."
      ],
      "S": [
        "Local playback",
        "mpv output depends on the build and hardware.",
        "Local playback",
        "mpv output depends on the build and hardware."
      ]
    },
    "mkv": {
      "label": [
        "MKV and codecs",
        "File support"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M5 3h9l5 5v13H5zM14 3v6h5M10 12v5l4-2.5z\"></path></svg>",
      "Z": [
        "Compatible files",
        "MKV can carry HEVC or AV1. A decoder and conversion may be needed.",
        "Compatible files",
        "MKV can carry HEVC or AV1. A decoder and conversion may be needed."
      ],
      "S": [
        "Local decoding",
        "Format support depends on the player and build.",
        "Local decoding",
        "Format support depends on the player and build."
      ]
    },
    "zoom": {
      "label": [
        "Picture zoom",
        "Zoom"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z\"></path></svg>",
      "Z": [
        "100–200%",
        "Enlarge the view locally. The edges may be cropped.",
        "100–200%",
        "Enlarge the view locally. The edges may be cropped."
      ],
      "S": [
        "Local controls",
        "Zoom depends on your player settings.",
        "Local controls",
        "Zoom depends on your player settings."
      ]
    },
    "remember": {
      "label": [
        "Saved preferences",
        "Preferences"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M12 2a10 10 0 1 0 0 20c3 0 3-3 2-4s-1-4 2-4h2c6 0 4-12-6-12 M7 10h.6M11 6h.6M16 8h.6M6 15h.6\"></path></svg>",
      "Z": [
        "Device storage",
        "Keep supported personal choices when storage persists.",
        "Device storage",
        "Keep supported personal choices when storage persists."
      ],
      "S": [
        "Local settings",
        "mpv and Syncplay have separate preferences.",
        "Local settings",
        "mpv and Syncplay have separate preferences."
      ]
    },
    "chatstyle": {
      "label": [
        "Chat appearance",
        "Chat style"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M7 11h.5m4 0h.5m4 0h.5\"></path></svg>",
      "Z": [
        "Personal",
        "Choose text size and spacing.",
        "Personal",
        "Choose text size and spacing."
      ],
      "D": [
        "App settings",
        "Choose app appearance and chat scale independently of the captured movie.",
        "App settings",
        "Choose app appearance and chat scale independently of the captured movie."
      ],
      "T": [
        "Premium options",
        "Extra chat customization is paid.",
        "Premium options",
        "Extra chat customization is paid."
      ]
    },
    "layout": {
      "label": [
        "Device layouts",
        "Devices"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M2 4h15v11H2z M7 18v2h15V9h-2 M8 7.5v4l3-2z\"></path></svg>",
      "Z": [
        "Adapted controls",
        "Use keyboard tools on desktop or a phone-specific layout.",
        "Adapted controls",
        "Use keyboard tools on desktop or a phone-specific layout."
      ],
      "G": [
        "Desktop and mobile",
        "Source support varies.",
        "Desktop and mobile",
        "Source support varies."
      ]
    },
    "reply": {
      "label": [
        "Replies",
        "Replies"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M7 11h.5m4 0h.5m4 0h.5\"></path></svg>",
      "Z": [
        "Thread context",
        "Reply to a particular message.",
        "Thread context",
        "Reply to a particular message."
      ],
      "D": [
        "Channel replies",
        "Chat permissions apply.",
        "Channel replies",
        "Chat permissions apply."
      ]
    },
    "photo": {
      "label": [
        "Photos and GIFs",
        "Sharing"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M7 11h.5m4 0h.5m4 0h.5\"></path></svg>",
      "Z": [
        "In chat",
        "Share a compressed JPEG from a supported image.",
        "In chat",
        "Share a compressed JPEG from a supported image."
      ],
      "D": [
        "Discord messaging",
        "Send images or GIFs where attachments are permitted.",
        "Discord messaging",
        "Send images or GIFs where attachments are permitted."
      ]
    },
    "react": {
      "label": [
        "Reactions",
        "Reactions"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M7 11h.5m4 0h.5m4 0h.5\"></path></svg>",
      "Z": [
        "Emoji reactions",
        "Change or remove your reaction to a message.",
        "Emoji reactions",
        "Change or remove your reaction to a message."
      ],
      "D": [
        "Channel reactions",
        "Chat permissions apply.",
        "Channel reactions",
        "Chat permissions apply."
      ]
    },
    "dnd": {
      "label": [
        "Do Not Disturb",
        "Alerts"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M7 11h.5m4 0h.5m4 0h.5\"></path></svg>",
      "Z": [
        "Quiet viewing",
        "Suppress pop-ups and optionally share your status.",
        "Quiet viewing",
        "Suppress pop-ups and optionally share your status."
      ],
      "D": [
        "App status",
        "Do Not Disturb controls desktop alerts.",
        "App status",
        "Do Not Disturb controls desktop alerts."
      ]
    },
    "presence": {
      "label": [
        "Who’s here",
        "People"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"></path></svg>",
      "Z": [
        "Room presence",
        "See names and connection state.",
        "Room presence",
        "See names and connection state."
      ],
      "D": [
        "Voice channel",
        "See participants in the call.",
        "Voice channel",
        "See participants in the call."
      ],
      "S": [
        "Shared room",
        "Clients can see users and readiness.",
        "Shared room",
        "Clients can see users and readiness."
      ],
      "G": [
        "User list",
        "See participants in the room.",
        "User list",
        "See participants in the room."
      ]
    },
    "auto": {
      "label": [
        "Next episode",
        "Up next"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M3 5v14l10-7zM16 5v14M20 5v14\"></path></svg>",
      "Z": [
        "From your queue",
        "Advance after an eight-second countdown or choose to stay.",
        "From your queue",
        "Advance after an eight-second countdown or choose to stay."
      ],
      "S": [
        "Next file",
        "Loading and start behavior depend on settings.",
        "Next file",
        "Loading and start behavior depend on settings."
      ]
    },
    "remove": {
      "label": [
        "Removing guests",
        "Removal"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"></path></svg>",
      "Z": [
        "Host control",
        "Remove an identified viewer session.",
        "Host control",
        "Remove an identified viewer session."
      ],
      "G": [
        "Moderation controls",
        "Room permissions govern playback and member management.",
        "Moderation controls",
        "Room permissions govern playback and member management."
      ]
    },
    "access": {
      "label": [
        "Room access",
        "Access"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"></path></svg>",
      "Z": [
        "By invitation",
        "Share a viewer link only with the people you intend.",
        "By invitation",
        "Share a viewer link only with the people you intend."
      ]
    },
    "voicecost": {
      "label": [
        "Voice access",
        "Voice"
      ],
      "accent": "T",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2M7 11h.5m4 0h.5m4 0h.5\"></path></svg>",
      "Z": [
        "Included",
        "No Zuvi microphone upgrade. External relay conditions may apply.",
        "Included",
        "No Zuvi microphone upgrade. External relay conditions may apply."
      ]
    },
    "lookcost": {
      "label": [
        "Appearance options",
        "Themes"
      ],
      "accent": "",
      "icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\"><path d=\"M12 2a10 10 0 1 0 0 20c3 0 3-3 2-4s-1-4 2-4h2c6 0 4-12-6-12 M7 10h.6M11 6h.6M16 8h.6M6 15h.6\"></path></svg>",
      "Z": [
        "Included",
        "Themes and saved looks are part of the player.",
        "Included",
        "Themes and saved looks are part of the player."
      ],
      "D": [
        "App themes",
        "Extra colours with Nitro.",
        "App themes",
        "Extra colours with Nitro."
      ]
    }
  },
  "groups": [
    {
      "title": "Getting everyone together",
      "short": "Joining",
      "display": "One copy",
      "summary": "One person supplies a local movie. Guests open a public invitation in a supported browser without a Zuvi account or installation.",
      "keys": [
        "source",
        "host",
        "guest",
        "account",
        "phone",
        "cloud"
      ],
      "notes": [
        [
          "From file to invitation",
          "The host installs Zuvi on a computer and chooses a file they have permission to share. Preparation needs storage and processing time. The host must stay online while guests watch."
        ],
        [
          "Browser guests",
          "A public link can take guests straight to a name prompt. Private network rooms need a reachable route. Mobile browser support varies by device and codec."
        ]
      ],
      "refs": [
        "source",
        "host",
        "guest",
        "account",
        "phone",
        "cloud",
        "transfer",
        "server",
        "platform"
      ]
    },
    {
      "title": "Picture and sound",
      "short": "Picture",
      "display": "1080p",
      "summary": "Share up to 1080p without a Zuvi upgrade. Auto can adapt to the connection, or each viewer can select an available quality level.",
      "keys": [
        "delivery",
        "player",
        "fullhd",
        "quality",
        "audio",
        "surround",
        "mkv"
      ],
      "notes": [
        [
          "HDR10 and SDR",
          "Eligible 10-bit PQ sources with BT.2020 colour and compatible timing up to 30 fps can keep PQ signalling in HEVC. HDR display depends on the browser, decoder and screen. Recognized HDR, including HLG, can be tone-mapped to SDR. Background queue jobs use SDR."
        ],
        [
          "Dolby Vision sources",
          "Compatible base layers can supply an HDR10 or SDR picture. Dynamic metadata may be removed. Profile 5 is excluded. This path does not deliver native Dolby Vision."
        ],
        [
          "Surround sound",
          "Zuvi prepares up to 5.1 channels from compatible tracks. Larger layouts are reduced. Actual playback depends on the decoder and speakers and may be stereo."
        ],
        [
          "MKV, HEVC and AV1",
          "MKV and MP4 are containers. HEVC and AV1 inputs require a compatible decoder and may need conversion. Shared output stays within 1920 × 1080, preserving aspect ratio."
        ],
        [
          "Original quality and acceleration",
          "Original needs a detected source bitrate. Shared video stays within 1920 × 1080. For preserved HDR, the video target is capped at 10 Mbps. Eligible tracks can bypass re-encoding. Others may need conversion."
        ]
      ],
      "refs": [
        "resolution",
        "fullhd",
        "quality",
        "adaptive",
        "profiles",
        "saver",
        "audio",
        "surround",
        "multich",
        "mkv",
        "hevc",
        "av1",
        "mp4",
        "hdr",
        "tonemap",
        "dv",
        "hlg",
        "gpu",
        "original",
        "copy"
      ]
    },
    {
      "title": "Playback and synchronization",
      "short": "Playback",
      "display": "In sync",
      "summary": "The room clock coordinates playback. Each player can correct drift or catch up locally after an interruption.",
      "keys": [
        "sync",
        "pause",
        "recovery",
        "fullscreen",
        "keys"
      ],
      "notes": [
        [
          "When one connection slows",
          "On supported players Auto can step between prepared quality levels. A viewer can resync locally. Reconnection and timing depend on network access and decoder readiness."
        ],
        [
          "Who can pause?",
          "Play, pause and seeking are shared by default. The host can reserve them. Local sound, subtitle and appearance changes stay personal."
        ]
      ],
      "refs": [
        "sync",
        "pause",
        "seek",
        "permissions",
        "clock",
        "drift",
        "resync",
        "recovery",
        "rejoin",
        "fullscreen",
        "keys"
      ]
    },
    {
      "title": "Personal viewing experience",
      "short": "Personal",
      "display": "12 looks",
      "summary": "Save up to 12 personal looks. Pair a theme with a custom accent, surface and opacity. Your friend keeps their own settings.",
      "keys": [
        "subs",
        "livecc",
        "size",
        "theme",
        "zoom",
        "remember",
        "chatstyle",
        "layout"
      ],
      "notes": [
        [
          "A missing subtitle track",
          "The host can add an SRT or VTT file during playback. Everyone in the room can select it. Up to 32 custom tracks of 5 MiB each are supported. Changing the movie clears them."
        ],
        [
          "How subtitles appear",
          "Zuvi converts supported embedded text to WebVTT. Styling may change. Its own renderer offers fonts, sizes, colour and placement. Native fullscreen and picture-in-picture can use system captions."
        ],
        [
          "A palette from the film",
          "Choose your accent manually or sample a frame when available. Solid, frosted and clear finishes support adjustable opacity. Saved looks live on the device and can reset if browser data changes."
        ]
      ],
      "refs": [
        "subs",
        "livecc",
        "size",
        "theme",
        "zoom",
        "remember",
        "chatstyle",
        "layout",
        "srt",
        "vtt",
        "embedded",
        "accent",
        "sample",
        "surface",
        "opacity",
        "looks",
        "font",
        "color",
        "position"
      ]
    },
    {
      "title": "Communication and connection",
      "short": "Conversation",
      "display": "Rewind",
      "summary": "A chat message can carry its movie time. Confirm a shared jump to revisit the scene together while that film is current and seeking is allowed.",
      "keys": [
        "voice",
        "chat",
        "mix",
        "reply",
        "photo",
        "react",
        "dnd",
        "presence"
      ],
      "notes": [
        [
          "From a message to a scene",
          "A time must be available and the message must belong to the current movie. A confirmed jump moves the room. Host-only controls can prevent guests from seeking."
        ],
        [
          "Talk over the credits",
          "Room voice needs microphone permission and a working connection. Some devices only offer on or off. Photos and GIFs are available in chat. GIF search depends on an external service."
        ]
      ],
      "refs": [
        "voice",
        "chat",
        "mix",
        "reply",
        "photo",
        "react",
        "dnd",
        "presence",
        "jump",
        "scene",
        "stamp",
        "mention",
        "gif",
        "mute"
      ]
    },
    {
      "title": "Screening continuity",
      "short": "Continuity",
      "display": "Next up",
      "summary": "Queue up to 32 upcoming titles. Switch movies in the same room and normally keep the invitation, conversation and guests.",
      "keys": [
        "switch",
        "queue",
        "auto"
      ],
      "notes": [
        [
          "Prepare once, revisit later",
          "Compatible preparation results can be reused from host storage. Changes to the source, settings or stored files may require fresh preparation. Preparing files ahead and queuing them to play are separate actions."
        ],
        [
          "The next episode",
          "The host manages upcoming titles. Automatic advance includes an eight-second countdown. Matching language tags can restore a preferred track when the next title offers it."
        ],
        [
          "Come back tomorrow",
          "Watch progress is local. Keeping a room between titles depends on the host session staying active. A fresh session may need another invitation."
        ]
      ],
      "refs": [
        "switch",
        "queue",
        "auto",
        "sameinvite",
        "stay",
        "batch",
        "reuse",
        "resume",
        "progress",
        "nextlang",
        "manage"
      ]
    },
    {
      "title": "Hosting and privacy",
      "short": "Hosting",
      "display": "By invite",
      "summary": "Invite guests, remove a participant or rotate the link. A new invitation invalidates the old one and current guests must rejoin.",
      "keys": [
        "invite",
        "roles",
        "remove",
        "access"
      ],
      "notes": [
        [
          "Where the video travels",
          "Preparation happens on the host. A public invite uses a Cloudflare tunnel. Media travels to viewers. Voice, metadata and GIFs can involve additional providers. A configured private network is another option."
        ],
        [
          "Managing a screening",
          "Keep the link private. The host can remove guests and reserve playback controls. Device preferences and some room history can persist. Hosts can manage preparation storage and cleanup."
        ]
      ],
      "refs": [
        "invite",
        "roles",
        "remove",
        "access",
        "rotate",
        "private",
        "local",
        "services",
        "folder",
        "clean",
        "traces",
        "prefs"
      ]
    },
    {
      "title": "Pricing and accessibility",
      "short": "Cost",
      "display": "Free today",
      "summary": "Host or join without a Zuvi subscription. Personal settings, queues and eligible 1080p playback are included.",
      "keys": [
        "cost",
        "service",
        "voicecost",
        "lookcost"
      ],
      "notes": [
        [
          "What you bring",
          "You supply the movie and permission to share it. Internet service, hardware, data and optional external providers can carry their own costs. Current terms can change."
        ],
        [
          "A comfortable view",
          "Adjust caption size and colour, choose an available soundtrack or zoom the picture locally. Native controls vary by platform and zoom can crop the edges."
        ]
      ],
      "refs": [
        "cost",
        "guestcost",
        "service",
        "voicecost",
        "lookcost",
        "cccost",
        "queuecost",
        "fullhd"
      ]
    }
  ]
}