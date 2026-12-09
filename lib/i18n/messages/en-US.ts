/** Minimal MVP UI catalog — English (default) */
export const messagesEnUS = {
  longTask: {
    usually: (estimate: string) => `Usually takes ${estimate}`,
    slow: "Taking a little longer — still writing.",
    keepOpen: "Keep this screen open until it's done.",
    safeToLeave: "You can close this screen — the analysis keeps going.",
    lite: {
      estimate: "10–20 seconds",
      estimateSec: 15,
      title: ({ me }: LongTaskNames) => (me ? `Reading ${me}'s natural tendencies` : "Reading your natural tendencies"),
      steps: ({ me }: LongTaskNames) => [
        "Looking at the tendencies in your birth details",
        me ? `Choosing one line that captures ${me}` : "Choosing one line that captures you",
        "Sorting out how you tend to show up with people",
        "Finding hints about where you fit best",
      ],
    },
    liteCurrent: {
      estimate: "10–20 seconds",
      estimateSec: 15,
      title: ({ me }: LongTaskNames) => (me ? `Putting together ${me}, right now` : "Putting together who you are right now"),
      steps: () => [
        "Reading your survey answers one by one",
        "Finding the patterns that show up lately",
        "Picking the strength you're using most right now",
        "Choosing one small thing to try today",
      ],
    },
    personalDeep: {
      estimate: "1–3 minutes",
      estimateSec: 120,
      title: ({ me }: LongTaskNames) => (me ? `Writing a report that's ${me}'s alone` : "Writing a report that's yours alone"),
      steps: ({ me }: LongTaskNames) => [
        me ? `Looking at the tendencies ${me} was born with` : "Looking at the tendencies you were born with",
        "Seeing where today's you matches it — and where it doesn't",
        "Laying out your strengths, and what each one costs you",
        "Finding what fills your energy and what drains it",
        "Choosing a next step that fits you",
      ],
    },
    relationship: {
      estimate: "1–2 minutes",
      estimateSec: 90,
      title: ({ partner }: LongTaskNames) =>
        partner ? `Reading your relationship with ${partner}` : "Reading the two of you",
      steps: ({ me, partner }: LongTaskNames) => [
        me && partner ? `Setting ${me}'s and ${partner}'s tendencies side by side` : "Setting your two sets of tendencies side by side",
        "Finding where you click and where you miss each other",
        "Writing how those misses may feel from each side",
        "Choosing small things you can both try right away",
      ],
    },
  },
  common: {
    close: "Close",
    creating: "Creating…",
    preparing: "Preparing…",
    madeWithInfoNote: (date: string) => `Made on ${date} with the info you had then.`,
    madeWithInfoGeneric: "Made with the info you had at the time.",
    infoChangedSince:
      "Your info has changed since. This report is kept as it is. To see the new info, you can make a new one (uses 1 credit).",
  },
  guestInvite: {
    continueWithoutSignup: "Continue without signing up",
    continueWithoutSignupHint: "You can see your relationship result without an account. Your info is kept for only 30 days from when you join.",
    joinTitle: "Continue without an account",
    joinBody: "Add a name and confirm the consent below. You'll be connected on your friend's Relation Map and see the free relationship result.",
    nameLabel: "Name your friend will see",
    ageConsent: "[Required] I am at least 14 years old.",
    privacyConsent:
      "[Required] I agree that the birth details (and survey) I entered are used to show the relationship result. If I don't sign up, they are deleted 30 days after I join.",
    surveyRequired: "In this language, please finish the survey to see the relationship result.",
    joinCta: "See the relationship result",
    joining: "Connecting…",
    errorUnavailable: "This invite was already used or has expired. Ask your friend for a new link.",
    errorConsent: "Please agree to the required items.",
    errorGeneric: "Please try again in a moment.",
    noDraft: "We couldn't find what you entered. Please start again from the invite link.",
    connectedTitle: (name: string) => `You're connected on ${name}'s Relation Map`,
    connectedTitleGeneric: "You're connected on your friend's Relation Map",
    keepUntil: (date: string) => `If you don't sign up, it's kept until ${date} and then deleted.`,
    saveCta: "Sign up and save this relationship",
    signInCta: "I already have an account · Sign in",
    linking: "Saving to your account…",
    linkCta: "Save this relationship to my account",
    linkFailed: "We couldn't save it. Please try again in a moment.",
    paidNote: "A paid relationship report is visible only when the person who made it shares it.",
    emailTitle: "Continue on another device (optional)",
    emailBody: "Confirm your email and you can pick this up in another browser. Only a confirmed email is saved.",
    emailPlaceholder: "Email",
    sendCode: "Send code",
    codePlaceholder: "6-digit code",
    verifyCode: "Confirm",
    emailVerified: (masked: string) => `${masked} confirmed`,
    codeSent: "Code sent. Enter it within 10 minutes.",
    wrongCode: "That code is wrong or has expired.",
    recoverTitle: "Continue on another device",
    recoverBody: "Enter the email you confirmed when you joined, and we'll send you a code.",
    recoverSent: "If that email was confirmed, a code is on its way. Check your inbox.",
    recoverDone: "You're back in.",
  },
  nav: {
    home: "Home",
    dashboard: "Dashboard",
    relationLab: "Relation Lab",
    blueprint: "Blueprint",
    decision: "Decision",
    account: "Account",
    pricing: "Pricing",
    about: "About",
    howItWorks: "How it works",
    faq: "FAQ",
    contact: "Contact",
    signIn: "Sign in",
    signUp: "Sign up",
    signOut: "Sign out",
  },
  cta: {
    getStarted: "Get started",
    startFree: "Start free",
    continue: "Continue",
    analyze: "Analyze",
    viewReport: "View report",
    back: "Back",
    save: "Save",
    cancel: "Cancel",
    learnMore: "Learn more",
  },
  thankYou: {
    metaTitle: "Payment Complete — Aha! it's me",
    metaDescription: "Your purchase is complete. Access your report and relationship analysis.",
    title: "Payment Complete!",
    subtitle: "Thank you for your purchase. We are preparing your analysis report.",
    redirectingIn: (seconds: number) => `Automatically redirecting in ${seconds} seconds...`,
    goToAnalysis: "Go to Analysis",
    manualRedirectHint: "If you are not redirected automatically, please click the button above.",
  },
  survey: {
    title: "Self survey",
    next: "Next",
    previous: "Previous",
    submit: "Submit",
    completeTitle: "Survey complete",
    completeBody: "Your answers are saved. Continue to your blueprint.",
    birthSaveFailed:
      "We couldn't save your birth info. Please try again in a moment.",
    birthSaveNetworkError:
      "We couldn't save your birth info. Please check your network and try again.",
    organizingPatternsEyebrow: "Organizing patterns",
    organizingPatternsTitle: "Organizing your patterns from your answers",
    organizingPatternsSubtitle:
      "Please wait a moment. You'll be able to enter your birth info soon.",
    saving: "Saving…",
    viewResults: "View results",
    birthFormIncompleteHint:
      "Please enter your birth date, and either enter or skip time/place.",
    goHome: "Home",
  },
  hub: {
    title: "Relation Lab",
    addFriend: "Add someone",
    empty: "No relationships yet. Invite or add someone to start.",
    analyzeBasic: "Basic analysis",
    analyzePremium: "Deep analysis",
    favoritesOnly: "Favorites only",
    bannerText:
      "Analyze your relationship with a friend and make your best decision!",
    bannerDismiss: "Dismiss banner",
    loadingRecords: "Loading your records…",
    loadFailed: "We couldn't load that.",
    emptyBlueprintRequired:
      "Complete your blueprint to see your friend list and analysis history here.",
    emptyBlueprintRequiredSignedInHint:
      " If you continued on another browser, it will connect automatically once signed in.",
    favoriteSaveFailed: "We couldn't save your favorite.",
    signInRequiredForFriend: "Sign in (or sign up) to add friends.",
    inviteCreateFailed: "We couldn't create the invite link.",
    inviteInfoUnavailable: "We couldn't confirm the invite details.",
    inviteCancelConfirm: "Cancel this invite? They won't be able to use this link anymore.",
    inviteCancelFailed: "We couldn't cancel that.",
    inviteLinkCopied: "Invite link copied.",
    inviteLinkCopyFailed: "Couldn't copy the link.",
    inviteShareTitle: "Friend invite",
    inviteShareMessage: "Let's get relationship tips together.",
    relationshipCreateFailed: "We couldn't create the relationship.",
    relationshipCreateNetworkError:
      "A network error kept us from creating the relationship.",
    ownBirthDateCollisionWarning:
      "The birth date and time you entered exactly match your own. Please double-check you didn't enter your own birthday by mistake.",
    pendingFriendCannotAnalyze:
      "You can't start analysis while the invite is still pending.",
    viewerReportMissing:
      "We couldn't find your report. Please complete your blueprint first, then try again.",
    friendGateEyebrow: "Before adding a friend",
    friendGateSignedOutTitle: "Log in to add friends",
    friendGateSignedOutBody: "Your friends and relationship analyses are saved to your account. Log in or sign up to add friends and use relationship analysis.",
    friendGateSignIn: "Log in and add a friend",
    friendGateBuyTitle: "You can buy a relationship pass without logging in",
    friendGateBuyNote: "After purchase, sign up or log in with your purchase email and the pass is linked to your account.",
    friendGateBuyCta: "See relationship passes",
    friendGateProfileTitle: "First, add your own details",
    friendGateProfileBody: "Relationship analysis compares your birth details with your friend's. Enter your birth date and you can add friends right away. It's fine if you don't know your birth time or place.",
    friendGateProfileBodySurvey: "Relationship analysis compares your survey answers and birth details with your friend's. Answer the short survey and enter your birth date to add friends.",
    friendGateFree: "It's free. You don't need to buy a personal analysis.",
    friendGateSurveyOptional: "The short survey is optional and makes the analysis more accurate.",
    friendGateReturnNote: "When you're done, you'll come straight back to adding a friend.",
    friendGateStartCta: "Add my details (free)",
    profileCheckingBody: "Checking your account...",
    profileLookupFailedTitle: "We need to reconnect your account",
    profileLookupFailedBody: "Your saved details and survey are safe. We just couldn't reach your account this time. Tap below to reconnect.",
    profileLookupFailedRetry: "Reconnect",
    friendGateBirthCta: "Enter my birth date (free)",
    friendGateSurveyCta: "Continue the survey (free)",
    friendGateCheckFailed: "We couldn't check your details. Please try again shortly.",
    renameSaveFailed: "We couldn't save the name.",
    removeFriendTitle: "Remove friend",
    removeFriendConfirm: (name: string) =>
      `Remove your relationship with ${name}? Their manually added profile will be deleted too.`,
    removeFriendCta: "Remove friend",
    removeFriendFailed: "Couldn't remove this friend.",
    selectFriendFirst: "Please select a friend first.",
    analyzeCta: "Analyze relationship",
    analyzeWithName: (name: string) => `Analyze with ${name}`,
    allFriendsTitle: "All friends",
    noFriendsRegistered: "You don't have any friends added yet.",
    sentRequestsTitle: "Sent requests",
    noSentRequests: "No requests waiting on a response.",
    inviteWaitingTitle: "Invite pending",
    inviteWaitingHintDefault: "Waiting for them to accept",
    resendInvite: "Resend",
    cancelInvite: "Cancel invite",
    kindPickerTitle: (partnerName: string) =>
      `What analysis would you like for ${partnerName}?`,
    kindPickerSubtitle:
      "Basic analysis is free. Deep analysis changes with the relationship type.",
    kindPickerSubtitlePremium:
      "The deep analysis changes based on the relationship you pick.",
    kindPickerSectionBasic: "Basic",
    kindPickerSectionPremium: "Deep",
    kindPickerBasicFree: "Basic analysis (free)",
    kindPickerFamily: "Family (parent–child)",
    kindPickerRomantic: "Romantic",
    kindPickerFriendship: "Friends",
    kindPickerWork: "Colleague",
    kindPickerCohabitation: "Couple (cohabiting)",
    perspectiveSelectLabel: "Choose a perspective",
    parentPerspectiveTitle: "Parent's perspective",
    parentPerspectiveSubtitle: "Viewing the child",
    childPerspectiveTitle: "Child's perspective",
    childPerspectiveSubtitle: "Viewing the parent",
    motherLensShort: "Mom",
    fatherLensShort: "Dad",
    renameTitle: "Rename",
    renamePlaceholder: "Nickname (max 10 characters)",
    renameCharCountHint: (count: number) =>
      `${count}/10 · Only manually-added friends are saved to your account`,
    allAnalysisTitle: "Analysis history",
    noAnalysisRecords: "No records yet.",
    loadMore: "Load more",
    addFriendAria: "Add a friend",
    addFriendShort: "Add",
    friendListTitle: "My People",
    friendListSubtitle: "Who are you curious about?",
    friendListLoading: "Loading your friends…",
    selectFriendBelowListHint: "Select a friend to analyze your relationship with.",
    noFavoriteFriends: "You don't have any favorite friends yet.",
    viewAllFriendsAria: "View all friends",
    more: "More",
    renameCta: "Rename",
    unfavorite: "Unfavorite",
    favorite: "Favorite",
    emptyHubAria: "Add your first friend",
    emptyHubBody: "Add at least one friend to start a relationship analysis.",
    addFirstFriendCta: "+ Add your first friend",
    addFriendCta: "Add a friend",
    selectOrAddFriendHint:
      "Select or add a friend to start an analysis.",
    recentAnalysisTitle: "Recent Relationship Analyses",
    recentAnalysisSubtitle: "Pick up where you left off.",
    noAnalysisYetHint: "No analysis yet. Tap Analyze relationship to get started.",
    sharedWithMeTitle: "Shared with you",
    sharedWithMeSubtitle: "Open these right away — no link needed.",
    sharedAnalysisTitle: (kindLabel: string) => `${kindLabel} deep analysis`,
    sharedAnalysisSubtitle: (partnerName: string) => `Shared by ${partnerName}`,
    reportRowPartnerLabel: (name: string) => `with ${name}`,
    reportRowAria: (name: string) => `View ${name}'s report`,
    viewReportCta: "View Report +",
    navigatingToAnalysis: (partnerName: string) =>
      `Heading to ${partnerName}'s analysis…`,
    badgeOutboundWaiting: "Sent request",
    badgeOutboundRelationship: "Invited by me",
    badgeInboundRelationship: "Received invite",
    badgeOtherRelationship: "Relationship",
    badgeManualRelationship: "Manually added",
    premiumBadge: "Premium",
    basicBadge: "Basic",
    defaultTitle: (name: string) => `Relationship with ${name}`,
    partnerPrefix: (name: string) => `Partner: ${name}`,
    premiumDoneStatus: "Deep analysis complete",
    basicDoneStatus: "Basic analysis complete",
    premiumIncompleteStatus: "Deep analysis incomplete · pick up where you left off",
    preparingStatus: "Preparing analysis · check back shortly",
    viewCompletedReport: "View completed report",
    viewOtherKinds: "See more relationship types",
    viewOtherKindsFull:
      "See more relationship types (romantic, family, colleague, friend)",
    deleting: "Deleting…",
    delete: "Delete",
    copyLink: "Copy link",
    deleteRequestCta: "Delete request",
    resendInviteLink: "Resend invite link",
    shareInviteTitle: "Invite a friend",
    shareInviteText: "Let's get our relationship analyzed together.",
    shareCopiedNotice: "Copied.",
    shareFailedNotice: "Couldn't share that.",
    nativeShareUnavailable:
      "System sharing isn't available on this device. Please use one of the options above.",
    shareToggleCta: "Share",
    shareViaKakao: "KakaoTalk",
    shareViaSms: "Message",
    shareViaOtherApp: "Other App…",
    kakaoKeyMissing: "NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY is not configured.",
    kindBadgeRomantic: "Romantic",
    kindBadgeWork: "Colleague",
    kindBadgeCohabitation: "Marriage",
    kindBadgeFriendship: "Friend",
    kindBadgeFamily: "Family",
    analysisLevelBasic: "Basic",
    analysisLevelPremium: "Deep",
  },
  report: {
    chrome: {
      summary: "Summary",
      details: "Details",
      actions: "Actions",
      loading: "Loading report…",
      error: "Could not load this report.",
      retry: "Try again",
    },
    analyzing: "Analyzing…",
    analyzingHint: "Please wait a moment",
    unknownBirthNotice:
      "If birth time and location are unknown, your chart is calculated using 12:00 PM (Eastern Time / New York, NY) as the default reference.",
    dashboardEyebrow: "Your dashboard",
    dashboardGreetingLead: "Hello, ",
    dashboardGreetingTrail: ".",
    dashboardTitleDefault: "Your blueprint",
    surveyCompleteBadge: "Survey complete",
    essenceOnlyTitle: "Your natural tendencies from your birth details",
    surveyForCurrentTitle: "Want to compare with how you are now?",
    surveyForCurrentBody: "Answer a short survey (about 2 min) and we'll show your current tendencies alongside.",
    surveyForCurrentCta: "Take the survey to compare",
    behavioralBlueprintEyebrow: "Behavioral blueprint",
    actualResultBadge: "Your actual analysis",
    chartInfoPopover:
      "This chart uses your actual analysis results.\nCurrent Patterns reflects your behavioral survey, while Natural Tendencies reflects a baseline calculated from your birth details.",
    currentVsEssenceTitle: "Current Patterns vs. Natural Tendencies",
    aboutChartAria: "About this chart",
    aboutChartTitle: "Survey patterns (current) overlaid with birth-chart traits (natural tendencies)",
    currentStateLabel: "Current Patterns",
    essencePotentialLabel: "Natural Tendencies",
    currentStateAxisSummaryTitle: "Understanding your current profile",
    overallSummary: "Overall summary",
    currentStateSubtitle: "Survey-based",
    essenceBlueprintTitle: "Essence blueprint",
    essenceBlueprintSubtitle: "Birth-chart based",
    guestOpenAnalysisHint: "Sign in to unlock your free detailed analysis.",
    openAnalysisHint: "Tap a free analysis above to open your report below.",
    comingSoon: "Coming soon",
    moreAnalysisTitle: "Discover more facets of you",
    moreAnalysisBody:
      "New personal analyses across work, relationships, emotions, and decisions will be added sequentially.",
    guestNoticeTitle: "You're not signed in",
    guestNoticeP1Lead: "The self analysis you're viewing now is ",
    guestNoticeP1Bold1: "temporarily kept in this browser",
    guestNoticeP1Mid:
      ". If you clear storage or switch devices, results ",
    guestNoticeP1Bold2: "may be reset",
    guestNoticeP2Lead:
      "To permanently preserve your reports across devices or invite friends, ",
    guestNoticeP2Bold: "save it to an account (sign in / sign up)",
    guestNoticeSignInCta: "Save to account",
    relationshipKindNames: {
      romantic: "Romantic",
      work: "Colleague",
      cohabitation: "Cohabitation",
      friendship: "Friend",
      family: "Family",
    },
    relationshipAnalysisTitleSuffix: "relationship analysis",
    viewerPartnerSeparator: "'s view · ",
    partnerNameSuffix: "",
    viewerReportIdRequired: "A report ID (mine) is required in the URL. e.g.:",
    viewerQueryPlaceholder: "?viewer=REPORT_UUID",
    goToRelationHub: "Go to Relation Hub",
    relationshipIdNotFound: "We couldn't find the relationship analysis ID.",
    processing: "Processing…",
    viewingSavedSnapshot: "You're viewing a saved analysis record",
    viewLatestResult: "View latest",
    createBasicAnalysis: "Create basic analysis",
    unlockDeepInsight: "Unlock Deep Relationship Insight",
    analyzeWithAnotherFriend: "Analyze with Another Friend",
    reportReadyNotice: "Your report is ready. Check it out below.",
    continuationTitle: "What's next?",
    exploreAnotherLensCta: "Explore another side of this relationship",
    exploreAnotherPersonCta: "Explore another relationship",
    addSomeoneNewCta: "Add someone new",
    recipientContinuationTitle: "Curious about your own relationships?",
    viewMyMapCta: "View my Relationship Map",
    chooseKindHint:
      "Use the tabs above to pick a relationship type for deep analysis.",
    analysisHistoryTitle: "Analysis history",
    loadingReportTitle: "Loading your report",
    generatingReportTitle: "Generating your report",
    relationshipGeneratingTitle: "Generating your Relationship Analysis",
    relationshipGeneratingBody: "We're creating your report from both profiles. Please wait a moment.",
    relationshipAlreadyGeneratingTitle: "This Relationship Analysis is already being generated",
    relationshipAlreadyGeneratingBody: "You'll be able to view the saved result once it's ready.",
    generatingSubtitle: (partnerName: string, kindLabel: string) =>
      `Preparing your ${kindLabel} analysis with ${partnerName}. It may take 1–2 minutes.`,
    axisLabels: {
      emotional_sensitivity: "Emotional sensitivity",
      communication_style: "Communication style",
      conflict_response: "Conflict & distance",
      energy_pattern: "Energy & rhythm",
    },
    axisDifferenceHeading: "👉 Here's the difference",
    axisActionHeading: "🎯 Try this today",
    legacyInsightSecond: {
      emotional_sensitivity:
        "If you show emotion at different speeds, it's easy to come across as 'distant.'",
      communication_style:
        "If you expect different lengths or paces of talking, one of you may feel like the only one talking.",
      conflict_response:
        "If one of you wants to stay close right after conflict and the other wants space, it can get tenser.",
      energy_pattern:
        "If one of you recharges alone and the other with company, it can throw off how long you spend together.",
    },
    legacyInsightDefault: [
      "Different patterns can lead to misunderstandings.",
      "Take a beat, then keep it short.",
    ],
    legacyActions: {
      emotional_sensitivity: [
        "Ask each other to share how you're feeling in just one word today.",
        "Try sending texts in two short messages instead of one long one.",
      ],
      communication_style: [
        "Try pausing three seconds before responding when they're talking.",
        "Before a long story, say 'I'll keep this brief' first.",
      ],
      conflict_response: [
        "When things get heated, say 'let me sort this out alone for 10 minutes.'",
        "Once you've calmed down, be the one to say 'let's sum this up in one line.'",
      ],
      energy_pattern: [
        "For today's plan, just set a time and rest separately afterward.",
        "For next week's plans, agree ahead of time whether it'll be 'light' or 'long.'",
      ],
    },
    basicAnalysisEmpty: "There's no basic relationship analysis yet.",
    meFallbackLabel: "Me",
    partnerFallbackLabel: "Partner",
    historyLoading: "Loading analysis history…",
    historyEmpty: "No saved analysis yet. Run an analysis and it'll show up here.",
    historyViewingNow: "You're viewing this record now",
    historyTapToView: "Tap to view again",
    favoriteRemove: "Remove from favorites",
    favoriteLabel: "Favorite",
    heartLabel: "Heart",
    childDnaPlaybookLabel: "👪 Child DNA Playbook · Choose a role",
    motherLens: "Mom",
    fatherLens: "Dad",
    childIsViewerCheckbox: (viewerName: string) =>
      `The child being analyzed is 'me' (${viewerName || "viewer"})`,
    viewerFallbackLabel: "viewer",
    debugParentTypeLine: (parentType: string, childLabel: string) =>
      `${parentType === "father" ? "Dad" : "Mom"} · child=${childLabel}`,
    premiumGeneratingSubtitle:
      "Please wait a moment. It usually takes 1–2 minutes.",
    premiumEmptyRomantic:
      "You don't have a Saju-based romantic deep analysis yet.",
    premiumEmptyWork: "You don't have a colleague deep analysis yet.",
    premiumEmptyCohabitation:
      "You don't have a cohabitation deep analysis yet.",
    premiumEmptyFamily: "You don't have a Child DNA analysis yet.",
    premiumEmptyFriendship: "You don't have a Social DNA analysis yet.",
    premiumEmptyGenerateHint: "You can generate it with the button below.",
    premiumEmptyBuyHint: "You have no Relationship analyses left. Buy one below to create this report.",
    premiumEmptyFamilyHint: "Choose Mom or Dad above, then generate.",
    familySetupTitle: "Set up your Family analysis",
    familySetupSubtitle: "Tell us your role first, so the report reads from the right side of your family.",
    familySetupParentQuestionSelf: "Are you the mom or the dad?",
    familySetupParentQuestionPartner: (partnerName: string) =>
      `Is ${partnerName || "your parent"} your mom or your dad?`,
    familyStartAnalysisCta: "Start analysis",
    premiumGenerateCta: (kindLabel: string) => `Generate ${kindLabel} deep analysis`,
    premiumGenerating: "Generating deep analysis…",
    premiumRegenerateCta: (kindLabel: string) =>
      `Regenerate ${kindLabel} deep analysis`,
    premiumRegenerating: "Regenerating deep analysis…",
    premiumRegenerateHint:
      "This generates a fresh prompt. You can find the previous result in the analysis history below.",
    premiumGenerateFailed:
      "The request didn't complete. Please try again in a moment.",
    premiumCreditExhausted:
      "You've used your available Relationship credits for now.",
    premiumBuyCta: "Buy a Relationship analysis",
    premiumEyebrow: "Premium · Deep relationship",
    premiumEmptyGeneric: "You don't have a deep analysis yet.",
    viewerQueryRequired: "A viewer query (my report id) is required.",
    relationshipUrlInvalid: "This relationship analysis address isn't valid.",
    basicAnalysisFailed: "Basic analysis failed",
    basicOtherLocaleNotice: "This free result was made in Korean. You can create it in English — it is written fresh in English, and the Korean one stays as it is.",
    basicCreateInLocaleCta: "Create in English",
    premiumAnalysisFailedGeneric: "Deep analysis failed",
    premiumAnalysisFailedRomantic:
      "We didn't receive the romantic deep analysis result.",
    premiumAnalysisFailedWork:
      "We didn't receive the colleague deep analysis result.",
    premiumAnalysisFailedCohabitation:
      "We didn't receive the cohabitation deep analysis result.",
    premiumAnalysisFailedFamily:
      "We didn't receive the family deep analysis result.",
    premiumAnalysisFailedFriendship:
      "We didn't receive the friendship deep analysis result.",
    premiumResultMissingGeneric: "We didn't receive the deep analysis result.",
    requestTimeout: "The request took too long and was stopped. Please try again.",
    premiumNetworkError: "A network issue kept the deep analysis from completing.",
    regenerateModalTitle: "You already have a saved analysis. Create a new one?",
    regenerateModalBody: "Creating a new analysis uses 1 relationship analysis.",
    regenerateModalViewSaved: "View saved analysis",
    regenerateModalCreateNew: "Create new analysis",
    regenerateModalFooterNotice:
      "If generation fails, your usage is automatically restored.",
    regenerateModalRefundLink: "Refund policy",
  },
  onboarding: {
    birthTitle: "Birth details",
    birthSubtitle: "We use date, time, and place for your chart.",
    birthDate: "Birth date",
    birthTime: "Birth time",
    birthPlace: "Birth place",
    timeUnknown: "I don't know the exact time",
    eyebrow: "Birth coordinates",
    dateStepTitle: "Tell us your birth date",
    timeStepTitle: "Tell us your birth time",
    dateStepSubtitle:
      "Just type the numbers — we'll auto-advance to the next field.",
    timeStepSubtitle:
      "Enter AM/PM, hour, minute, and your birthplace. (Needed for the astrology chart.)",
    dateLockReasonDefault: "Birth date is locked.",
    timeConfirmedSuffix: " — confirmed",
    placeLabel: "Birthplace",
    placeRequiredError: "Please enter your birthplace.",
    skipTimeButtonLabel: "Unknown birth time (place saved)",
    unknownTimeNoticeLabel: "Note,",
    unknownTimeNoticeBody:
      "If you don't know your birth time, we'll calculate using noon as default — your Saju hour and astrology rising sign will be approximate. Providing time and place gives more accurate results.",
    back: "← Back",
    resetSuccess: "We've reset your birth info. Please enter it again below.",
    resetFailed: "We couldn't reset that. Please try again.",
    resetting: "Resetting birth info…",
    resetConfirm: "Clear your saved birth info and start over?",
    resetCta: "Reset birth info and start over",
  },
  errors: {
    generic: "Something went wrong. Please try again.",
    unauthorized: "Please sign in to continue.",
    notFound: "We couldn't find that.",
    forbidden: "You don't have access to this.",
    network: "Network error. Check your connection.",
    reportIdRequired: "A report ID is required.",
    birthDateRequired: "A birth date is required.",
    birthMissing: "We don't have your birth details yet. Add them under Account → Birth info.",
    analysisFailed: "The analysis didn't go through. Please try again.",
    relationshipSaveFailed: "We couldn't save the analysis. Please try again in a moment.",
    relationshipAnalysisFailed: "The deep relationship analysis failed. Please try again in a moment.",
    generationInProgress: "This analysis is already being generated. Please try again in a moment.",
    insufficientCredit: "You're out of credits. Please top up and try again.",
    relationshipIdsRequired: "We couldn't load this relationship analysis. Please refresh the page and try again.",
    personCoreLoadFailed: "We couldn't load this person's core profile.",
    relationshipDataMissing: "We couldn't load both people's report details.",
    invalidRequest: "This request is invalid.",
    serviceUnavailable: "This is temporarily unavailable. Please try again in a moment.",
    relationshipManualFieldsRequired:
      "A report ID, partner name, and birth date are required.",
    friendSurveyIncomplete: "10 survey answers are required.",
    relationshipSurveyIncomplete:
      "We don't have both people's survey answers yet. Please make sure each of you has finished the survey.",
    partnerReportCreateFailed: "We couldn't create the friend's report.",
    twoReportIdsRequired: "Both report IDs are required.",
    reportsMustDiffer: "The two reports must be different.",
    birthDateCorrectionUsed:
      "Birth date can only be corrected once from your account. Please contact support for further changes.",
    inviteInvalid: "This invite is invalid.",
    inviteCompleteFailed: "We couldn't complete the invite.",
    inviteUnavailable: "This invite is no longer available.",
    inviteExpired: "This invite link has expired (30 days). Ask your friend for a new one.",
  },
  account: {
    title: "Account",
    profile: "Profile",
    billing: "Billing",
    eyebrow: "MY ACCOUNT",
    profileLabel: "Personal info",
    billingLabel: "Billing history",
    profileSubtitle: "Manage your birth info and account settings.",
    billingSubtitle: "Check your payment/subscription history.",
    loading: "Loading…",
    billingComingSoon: "The billing history screen is coming soon.",
    billingPlanLabel: "Current plan",
    billingPlanNameAnnual: "Annual Membership",
    billingPriceAnnual: "$280 / year",
    billingStatusActive: "Active",
    billingStatusCancelScheduled: "Cancels at term end",
    billingNextRenewalLabel: "Next renewal date",
    billingAccessUntilLabel: "You'll keep access until",
    billingCancelButton: "Cancel membership",
    billingCancelConfirmTitle: "Cancel your Annual Membership?",
    billingCancelConfirmBody:
      "You'll keep full access to your Annual Membership benefits until your current term ends, with no partial refund for the remaining days. After that date your subscription will not renew.",
    billingCancelConfirmAction: "Yes, cancel",
    billingCancelConfirmDismiss: "Keep membership",
    billingCancelling: "Cancelling…",
    billingCancelScheduledNotice: (date: string) =>
      `Your membership will not renew after ${date}. You'll keep full access until then.`,
    billingCancelError: "We couldn't cancel your membership. Please try again in a moment.",
    billingNoActiveMembership: "You don't have an active Annual Membership right now.",
    billingStartCta: "Choose a plan",
    billingLoadError: "We couldn't load your billing info. Please try again.",
    billingPlanNameOneTime: "12-Month Membership",
    billingPriceOneTime: "$280 · one-time payment",
    billingOneTimeValidUntil: (date: string) =>
      `Your membership is active until ${date}. It does not renew and you won't be charged again.`,
    billingOneTimeCancelHelp:
      "Need to cancel early? Contact us to request a refund for the unused period — the Refund Policy explains how it's calculated.",
    billingRefundPolicyLink: "View refund policy",
    billingLegacyRecurringNote:
      "This membership was purchased as an auto-renewing plan before memberships became one-time purchases. It keeps its original terms.",
    billingRenewsOnNotice: (date: string) => `Renews automatically on ${date}.`,
    backToProfile: "Back to personal info",
    settingsTitle: "Account settings",
    settingsSubtitle:
      "Manage email, password, security, and delete your account (Delete Account) here.",
    deleteAccountHint:
      "To permanently delete your account, open Account settings below and use Delete Account.",
    profileMenuLabel: "My account / Delete account",
    deleteAccountButton: "Delete account",
    deleteAccountConfirmTitle: "Are you sure you want to delete your account?",
    deleteAccountConfirmBody:
      "This action is permanent. Your account and related data will be deleted.",
    deleteAccountCancel: "Cancel",
    deleteAccountConfirm: "Yes, delete my account",
    deleteAccountDeleting: "Deleting account…",
    deleteAccountError:
      "We couldn't complete account deletion. Please try again.",
    deleteAccountFarewell:
      "We're sorry to see you go. We hope this helped you understand yourself a little better, and we'd love to see you again someday!",
    surveyChecking: "Checking survey status…",
    surveyTitle: "Survey",
    surveyCompleteBody:
      "You've completed the 10-question survey. Changing your answers may change your Blueprint scores.",
    surveyIncompleteBody: "You haven't completed the survey yet.",
    surveyRetake: "Retake the survey",
    surveyStart: "Start the survey",
    surveyViewResults: "View survey results",
    birthTitle: "Birth info",
    birthLoadingAccount: "Loading your account…",
    birthLoadingInfo: "Loading birth info…",
    birthSessionCorrectedNotice:
      "Your saved birth info didn't match our records, so we've updated it to match the server.",
    profileChoiceTitle: "Which saved details should we use?",
    profileChoiceBirthLead:
      "Your account has more than one saved set of birth details. Pick yours — the other stays saved and nothing you already have changes.",
    profileChoiceSurveyLead:
      "Your account has more than one completed survey. Pick the one to use for new results.",
    profileChoiceCurrent: "In use now",
    profileChoiceNone: "Not saved yet",
    profileChoiceUse: "Use this",
    profileChoiceSurveyAnswered: (date: string) => `Survey answered ${date}`,
    profileChoiceDone: "Saved. Results you already have stay as they were made.",
    profileChoiceFailed: "We couldn't save your choice. Please try again.",
    otherSiteCreditNote: (n: number) =>
      n === 1
        ? "You have 1 credit bought on the Korean site. It can be used there, not here."
        : `You have ${n} credits bought on the Korean site. They can be used there, not here.`,
    otherSiteCreditLink: "Open the Korean site",
    birthSaveFailed: "We couldn't save that. Please try again.",
    birthDateCorrectionUsedNotice:
      "Birth date can only be corrected once. Please contact support for further changes.",
    birthDateSavedNotice:
      "Your birth info, including birth date, has been saved. Birth date can't be changed again.",
    birthTimePlaceSavedNotice: "Birth time and place have been saved.",
    birthNoReportSubtitle:
      "Complete your blueprint to view and edit your birth info here.",
    birthGoHome: "Go home",
    birthNoDateSubtitle:
      "You don't have a birth date on file yet. Please add your birth info after the survey.",
    birthEnterInfo: "Enter birth info",
    birthEditableHintLead:
      "Birth time and place can be changed anytime. If your birth date was entered incorrectly, you can correct it ",
    birthEditableHintBold: "once",
    birthEditableHintTrail: ".",
    birthRegisteredInfo: "Registered info",
    birthDateLabel: "Birth date",
    birthTimeLabel: "Birth time",
    birthPlaceLabel: "Birthplace",
    birthCorrectionUsedHint:
      "You've already used your one-time birth date correction. Please contact support for further changes.",
    birthDateEditModeHint:
      "Fix your birth date below and save to use your one-time correction.",
    birthEditDateCta: "Edit birth date (1 correction available)",
    birthEditAllTitle: "Edit birth date, time & place",
    birthEditTimePlaceTitle: "Edit time & place",
    birthEditHint:
      "Saving will refresh your Blueprint and relationship report calculations with the new info.",
    birthCancel: "Cancel",
    birthGoToBlueprintPreview: "Go to Blueprint preview",
    displayNameTitle: "Display name",
    displayNameSubtitle: "This is the name shown in your reports and throughout the app.",
    displayNamePlaceholder: "e.g. Sera",
    displayNameSave: "Save",
    displayNameSaving: "Saving…",
    displayNameSaved: "Display name saved.",
    displayNameSaveFailed: "Couldn't save your display name. Please try again.",
    displayNameRequired: "Please enter a name.",
    displayNameLoading: "Loading…",
    birthFormSaveWithDate: "Save (with 1-time date correction)",
    birthFormSaveBirthInfo: "Save birth info",
    birthFormSaveTimeAndPlace: "Save time & place",
    birthFormDateChangeWarningLead: "Birth date can only be changed ",
    birthFormDateChangeWarningBold: "once",
    birthFormDateChangeWarningTrail:
      ". After saving, further changes require contacting support.",
    birthFormYear: "Year",
    birthFormMonth: "Month",
    birthFormDay: "Day",
    birthFormDateChangedSuffix: " — changed",
    birthFormDateIncompleteHint: "Please enter year, month, and day.",
    birthFormAmPmAria: "AM or PM",
    birthFormHourAria: "Hour",
    birthFormMinuteAria: "Minute",
    birthFormSkipTime: "Unknown birth time (save place only)",
    birthFormSaving: "Saving…",
    birthDisplayNotEntered: "Not entered",
    birthDisplayTimeUnknown: "Unknown (calculated using noon)",
    birthDisplayPlaceFallbackSuffix:
      " (default value — please update to your actual location)",
    myAccessTitle: "My Access",
    myAccessSubtitle: "Your current analysis credits and Decision Journal status.",
    myAccessPersonalLabel: "Personal analysis",
    myAccessRelationshipLabel: "Relationship analysis",
    myAccessRemainingCount: (count: number) => `${count} remaining`,
    myAccessNoneRemaining: "None remaining",
    myAccessExpiresOn: (date: string) => `Expires ${date}`,
    myAccessExpiringSoon: "Expiring soon",
    myAccessNoExpiry: "No expiration",
    myAccessJournalLabel: "Decision Journal",
    myAccessJournalUnlimitedUntil: (date: string) => `Unlimited entries until ${date}`,
    myAccessJournalNormalAllowance: "20 entries included",
    myAccessUsableHere: (n: number) => `${n} available on this screen`,
    myAccessSharedNote: (n: number) => `${n} of these are earlier passes you can use in any language.`,
    myAccessOtherLanguage: (n: number) => `${n} more were bought for the Korean screen and can be used there.`,
    myAccessTriple: (remaining: number, total: number) => `Relationship Triple · ${remaining} of ${total} left`,
    myAccessPassUntil: (date: string) => `30-Day Pass active until ${date}`,
    billingNoPlanKr: "Pick another pass whenever you need one.",
    myAccessLoadError: "We couldn't load your access info. Please try again.",
    myAccessGiftsTitle: "Personal Analysis Gifts",
    myAccessGiftsSubtitle:
      "Share these with friends -- each unlocks one Personal Analysis for them.",
    myAccessGiftsCountAvailable: (count: number) => `${count} available`,
    myAccessGiftStatusAvailable: "Available",
    myAccessGiftStatusClaimed: "Claimed",
    myAccessGiftStatusExpired: "Expired",
    myAccessGiftCopyCode: "Copy gift code",
    myAccessGiftCopyLink: "Copy gift link",
    myAccessGiftCopiedCode: "Code copied",
    myAccessGiftCopiedLink: "Link copied",
    // My Credits tile (components/account/AccountCreditsSection.tsx) -- a
    // third sibling of the Personal/Relationship tiles, sentence-case to
    // match myAccessPersonalLabel/myAccessRelationshipLabel exactly.
    myAccessGiftsTileLabel: "Personal analysis gifts",
    myAccessGiftsSendCta: "Send a gift",
    myAccessGiftsModalTitle: "Gift a Personal Analysis",
    myAccessGiftsModalRemaining: (count: number) =>
      count === 1 ? "You have 1 gift remaining." : `You have ${count} gifts remaining.`,
  },
  pricing: {
    title: "Pricing",
    shellNote: "During the Beta, checkout runs in test mode only.",
    metaTitle: "Pricing | Aha It's me!",
    metaDescription: "Personal · Relationship · Membership pricing for Aha It's me!",
    heroTitleLine1: "Me · Relationships · Membership",
    heroTitleLine2: "Try it out during the Beta",
    heroBody:
      "These are the plans and prices we're launching with. Checkout is part of the Beta test.",
    popularBadge: "Popular",
    betaNotice:
      "This is a Beta test. No real charge happens — every button below opens a test checkout. Nothing bills automatically after the Beta ends.",
    regionalMetaTitle: "Pricing | Aha It's me!",
    regionalMetaDescription: "Personal · Relationship · 30-Day Insight Pass · 12-Month Membership pricing for Aha It's me!",
    regionalHeroTitleLine1: "Choose how you want to use it",
    regionalHeroTitleLine2: "Pick what fits how you use Aha It's me!",
    regionalHeroBody:
      "Individual reports, a 30-Day Insight Pass, or a 12-Month Membership — every plan is a one-time purchase with no auto-renewal.",
    regionalOneTimeBadge: "One-time purchase · no auto-renewal",
    regionalAutoRenewBadge: "12-month access · no auto-renewal",
    selectorTitlePersonal: "Unlock your deep report",
    selectorTitleRelationship: "Unlock this relationship's deep report",
    selectorTitleAccount: "Choose your plan",
    selectorTitleJournal: "Keep writing in your Decision Journal",
    selectorPrimaryBadge: "Recommended for you",
    selectorSelectedBadge: "Selected analysis",
    selectorBestValueBadge: "Best value",
    selectorAlternativesHeading: "Other options",
    selectorAlreadyHaveAccessPersonal:
      "You already have a Personal analysis available. Use it anytime from My Access on your account page — no need to buy another right now.",
    selectorAlreadyHaveAccessRelationship:
      "You already have a Relationship analysis available. Use it anytime from My Access on your account page — no need to buy another right now.",
    plans: {
      personal_premium: {
        name: "Personal Premium",
        price: "$4.99",
        period: "/ one-time",
        tagline: "A deeper report connecting your Natural Tendencies and Current Patterns",
        features: ["1 Personal deep report", "View it again anytime after it's generated"],
        cta: "Try the checkout",
      },
      relationship_premium: {
        name: "Relationship Premium",
        price: "$21.99",
        period: "/ one-time",
        tagline: "A deeper report on one specific relationship",
        features: ["1 Relationship deep report", "View it again anytime after it's generated"],
        cta: "Try the checkout",
      },
      membership_beta: {
        name: "Membership · Limited Beta",
        price: "$17.99",
        period: "/ month",
        tagline: "1 Personal + 2 Relationship analyses every month",
        features: [
          "1 Personal Premium / month",
          "2 Relationship Premium / month",
          "Unlimited Decision Journal recording (pattern analysis coming soon)",
          "Early access to new analyses & features",
          "Buy an additional Relationship analysis for $7.99",
          "Personal Insight Report · Coming Soon",
        ],
        cta: "Try the checkout",
      },
      additional_relationship: {
        name: "Member additional Relationship",
        price: "$7.99",
        period: "/ one-time",
        tagline: "For members who want one more Relationship analysis",
        features: [],
        cta: "Buy one more",
      },
    },
    regionalPlans: {
      us_personal_premium: {
        name: "Personal",
        price: "$11.99",
        period: "/ one-time",
        tagline: "A deeper report connecting your Natural Tendencies and Current Patterns",
        features: ["1 Personal deep report", "Generate once, view anytime"],
        validityNotes: ["Use your report credit within 12 months of purchase."],
        cta: "Get Personal",
      },
      us_relationship_premium: {
        name: "Relationship",
        price: "$18.99",
        period: "/ one-time",
        tagline: "A deeper look at one specific relationship",
        features: ["1 Relationship deep report", "Generate once, view anytime"],
        validityNotes: ["Use your report credit within 12 months of purchase."],
        cta: "Get Relationship",
      },
      us_insight_pass_30d: {
        name: "30-Day Insight Pass",
        price: "$28",
        period: "/ one-time",
        tagline: "A month of insight, all in one pass",
        savingsNote: "Save $2.98 compared with buying reports separately",
        features: [
          "1 Personal deep report",
          "1 Relationship deep report",
          "Unlimited Decision Journal access for 30 days",
        ],
        validityNotes: ["Valid for 30 days from purchase. No auto-renewal."],
        cta: "Get the 30-Day Pass",
      },
      us_annual_membership: {
        name: "12-Month Membership",
        price: "$280",
        period: "/ one-time",
        tagline: "A year of ongoing self and relationship insight",
        features: [
          "1 Personal deep report",
          "2 Relationship deep reports each month",
          "2 Personal report gift coupons when you join",
          "Unlimited Decision Journal access",
          "Additional Relationship reports for $9.99 each after your monthly 2",
        ],
        validityNotes: [
          "Use for 12 months from the purchase date. No auto-renewal.",
          "Unused monthly report credits do not roll over.",
        ],
        cta: "Get the Membership",
      },
      us_additional_relationship: {
        name: "Additional Relationship",
        price: "$9.99",
        period: "/ one-time",
        tagline: "For members who've used this month's 2 included Relationship reports",
        features: [],
        validityNotes: ["Use your report credit within 12 months of purchase."],
        cta: "Buy one more",
      },
      kr_personal_premium: {
        name: "Personal",
        price: "₩7,900",
        period: "/ one-time",
        tagline: "A deeper report connecting your Natural Tendencies and Current Patterns",
        features: ["1 Personal deep report", "View it again anytime after it's generated"],
        validityNotes: ["Use your report credit within 12 months of purchase."],
        cta: "Get Personal",
      },
      kr_relationship_premium: {
        name: "Relationship",
        price: "₩14,900",
        period: "/ one-time",
        tagline: "A deeper report on one specific relationship",
        features: ["1 Relationship deep report", "View it again anytime after it's generated"],
        validityNotes: ["Use your report credit within 12 months of purchase."],
        cta: "Get Relationship",
      },
      kr_insight_pass_30d: {
        name: "30-Day Insight Pass",
        price: "₩20,000",
        period: "/ one-time",
        tagline: "Everything you need for a full month, in one pass",
        features: [
          "1 Personal deep report",
          "1 Relationship deep report",
          "Unlimited Decision Journal for 30 days",
        ],
        validityNotes: ["Valid for 30 days from purchase. No auto-renewal."],
        cta: "Get the 30-Day Pass",
      },
      kr_relationship_triple: {
        name: "Relationship Triple",
        price: "₩33,000",
        period: "/ one-time",
        tagline: "3 Relationship deep analyses in one pack",
        features: ["3 Relationship deep reports", "View them again anytime after they're generated"],
        validityNotes: ["Use all 3 report credits within 12 months of purchase."],
        cta: "Get the Triple Pack",
      },
    },
  },
  faq: {
    title: "Frequently asked questions",
    body: "Answers to the questions we hear most often.",
    metaTitle: "FAQ | Aha It's me!",
    metaDescription: "Answers to common questions about Aha It's me! — pricing, privacy, refunds, and how the analysis works.",
    items: [
      {
        question: "What is Aha It's me!?",
        answer:
          "Aha It's me! is a self-serve app that helps you understand your own patterns, your relationships, and the choices you make. You answer a 10-question survey and enter your birth details, and the app builds your personal Blueprint. From there you can connect friends, partners, family, or colleagues and get relationship reports. Your Blueprint and reports are generated directly in the app, so you can explore your results whenever you're ready.",
      },
      {
        question: "How does the analysis work?",
        answer:
          "Your 10 survey answers are scored across six axes to show your Current Patterns. Your birth date, plus time and place if you know them, is used to calculate your Saju (Four Pillars) chart, which shapes your Natural Tendencies. Your Blueprint compares the two. Paid deep reports also bring in astrology and weave all of these inputs together into a written interpretation.",
      },
      {
        question: "How is my report created?",
        answer:
          "Your report is built through Aha It's me!'s structured analysis framework, bringing together your survey responses, calculated patterns, and birth-derived data. Our software analyzes how these signals connect, then uses AI to translate the results into a detailed, personalized interpretation designed to help you see yourself more clearly.",
      },
      {
        question: "Do I have to take the survey?",
        answer:
          "Yes, for your personal analysis. The 10-question survey is required before your Blueprint is generated, because it provides your Current Patterns. If a friend or partner invites you to a relationship analysis, you start with your birth details instead. The more both people share, the more personalized the relationship result.",
      },
      {
        question: "Do I need to know my exact birth time?",
        answer:
          "No. If you don't know it, we use 12:00 PM as a default. You still get a Blueprint, but hour-based Saju signals and your astrology rising sign will be approximate.",
      },
      {
        question: "Can I change my birth date after I've entered it?",
        answer:
          "Yes, once. Your birth date can be corrected a single time from your account settings; after that, further changes require contacting support.",
      },
      {
        question: "Will I actually be charged when I check out?",
        answer:
          "Yes. Test checkout has ended — every purchase is now a real payment through PayPal, and the plan price is charged to the payment method you choose there. Every plan is a one-time purchase with no subscription or auto-renewal, so nothing is billed again when your access period ends. Test checkouts made during the Beta were never charged.",
      },
      {
        question: "What data do you collect, and is it safe?",
        answer:
          "We collect your account info, the birth details you provide (for yourself and, if applicable, for people you analyze relationships with), and standard usage data like IP address and device info. Payments are handled by a third-party payment service provider — we don't store your full card details. See our Privacy Policy for the complete list.",
      },
      {
        question: "What's your refund policy?",
        answer:
          "You can get a full refund within 7 days of purchase if you haven't yet generated or viewed any AI report. Once a report has been generated, it's considered delivered and generally isn't refundable under applicable e-commerce law. See our Refund Policy for details.",
      },
      {
        question: "How do I get in touch, or request something like data deletion?",
        answer:
          "Email us at contact@ahaitsme.com. California residents can also submit a “Do Not Sell My Personal Information” request from our Do Not Sell page.",
      },
    ],
  },
  contact: {
    title: "Contact us",
    body: "Have a question, feedback, or a request about your account or data? Reach us directly — we read every message.",
    metaTitle: "Contact | Aha It's me!",
    metaDescription: "Get in touch with the Aha It's me! team by email or Instagram.",
    emailLabel: "Email",
    instagramLabel: "Instagram",
    faqPrompt: "Looking for something specific?",
    faqLinkLabel: "Check our FAQ",
  },
  about: {
    metaTitle: "About — Aha It's me!",
    metaDescription:
      "Why should understanding a person take years? Aha It's me! helps you understand people sooner, so less energy gets wasted in your relationships.",

    // 1. HERO
    heroEyebrow: "ABOUT AHA! IT'S ME",
    heroHeadline1: "Why should understanding someone",
    heroHeadline2: "take years?",
    heroBody1: "We usually only understand people long after we meet them.",
    heroQuote:
      "\"Oh — this is just how they've always thought.\"\n\"That's why we kept clashing over this.\"",
    heroBody2:
      "If we'd known a little sooner, some of that misunderstanding and wasted effort might never have happened.",
    heroMission:
      "Aha! it's me helps you understand people sooner, so less energy gets wasted in your relationships.",
    heroCtaPrimary: "Start with yourself",
    heroCtaSecondary: "Explore a relationship",

    // 2. WHY
    whyLabel: "WHY",
    whyHeadline1: "Less friction,",
    whyHeadline2: "more that actually works",
    whyBody1: "We don't think a good relationship means a perfectly matched one.",
    whyBody2:
      "Even when two people are different, knowing a little about how they think, how to reach them, and where they wear thin can make things much easier.",
    whyStatement: "You don't have to change someone\nfor the relationship to change.",
    whyClosingPrefix:
      "What we want to reduce isn't the difference between people — it's the ",
    whyClosingHighlight: "unnecessary wear and tear",
    whyClosingSuffix: " that comes from not knowing about it.",

    // 3. UNDERSTAND EARLIER
    earlyLabel: "UNDERSTAND EARLIER",
    earlyHeadline1: "Before you know it all,",
    earlyHeadline2: "understand a little sooner",
    earlyBody1:
      "With someone new, at work, or at the start of a relationship, we mostly learn about people by bumping into them.",
    earlyBody2: "Aha! it's me exists to shorten that trial and error, even a little.",
    earlyStep1Number: "01",
    earlyStep1Title: "Survey",
    earlyStep1Body: "Ten questions about how you actually think and act today.",
    earlyStep2Number: "02",
    earlyStep2Title: "Birth details",
    earlyStep2Body: "Your birth date, plus time and place if you know them, gives us your natural baseline through Saju and astrology calculations.",
    earlyStep3Number: "03",
    earlyStep3Title: "Lived experience",
    earlyStep3Body: "Your own context completes the answer.",
    earlyStatement: "The results are a starting point —\nyour life completes the answer.",
    earlyBody3:
      "This isn't about judging someone in advance.\nIt's about understanding them a little sooner, so we can treat them better.",

    // 4. THREE PILLARS
    pillarsLabel: "THREE PILLARS",
    pillarsHeadline: "Self · Relationship · Decisions",
    pillarsSubcopy: "In the end, these are the three things we want to understand.",
    pillarMeTitle: "Self",
    pillarMeBody:
      "Why I think and react the way I do.\nUnderstanding my own emotions, energy, and behavior patterns.",
    pillarRelTitle: "Relationship",
    pillarRelBody:
      "Why some people are easy, and others keep missing each other.\nLooking at what forms between two people, not just their differences.",
    pillarDecisionTitle: "Decisions",
    pillarDecisionBody:
      "Why I make similar choices in similar situations.\nDiscovering my own pattern of decisions.",

    // 5. RELATIONSHIP PHILOSOPHY
    fitLabel: "RELATIONSHIP PHILOSOPHY",
    fitHeadline1: "More than compatibility —",
    fitHeadline2: "how to use a relationship",
    fitIntro: "We didn't want to end things with a single compatibility score.",
    fitQuoteLine1: "You're a good match.",
    fitQuoteLine2: "You're not a good match.",
    fitQuoteLine3: "Your compatibility is 82%.",
    fitQuestion1: "How should I say this so it actually lands with them?",
    fitQuestion2: "When we work together,\nwho should take what?",
    fitQuestion3: "Why do we keep missing each other\non the same conversation?",
    fitQuestion4: "Where does our energy\nrun out the fastest?",
    fitStatement:
      "Because how well you use a relationship\nmatters more than how you'd score it.",

    // 6. LOW FRICTION / START LIGHT
    frictionLabel: "START LIGHT",
    frictionHeadline1: "A short survey,",
    frictionHeadline2: "a few birth details",
    frictionBody1:
      "When people get curious, they want an answer fast. So we keep the start short: a 10-question survey (about 2 minutes) and your birth details.",
    frictionStatement1: "Two small inputs\nto begin.",
    frictionStatement2:
      "Your survey shows how you act today.\nYour birth details show your natural baseline.",

    // 7. PRINCIPLE
    principleLabel: "OUR PRINCIPLE",
    principleHeadline1: "We don't turn people",
    principleHeadline2: "into a fixed answer",
    principleBody:
      "No chart, survey, or AI can fully explain a person. So our analysis never ends with \"this is who you are.\"",
    principleQuote: "\"What if we understood it\nthis way instead?\"",
    principleClosing: "We'd rather build a language for understanding than a verdict.",

    // 8. WHAT WE WANT TO BUILD
    buildLabel: "WHAT WE WANT TO BUILD",
    buildHeadline: "What we ultimately want to build",
    buildStatement: "Relationships that work better,\nwith less effort spent.",
    buildBody:
      "With friends, partners, family, and people you work with.\nRather than trying to change the other person, finding what fits a little faster.",
    buildLine1: "Fewer misunderstandings.",
    buildLine2: "Better communication.",
    buildLine3: "Better collaboration.",
    buildLine4: "And relationships that are a little more enjoyable.",
    buildClosing: "That's the change Aha! it's me wants to make.",

    // 9. WHY WE BUILT THIS
    originLabel: "WHY WE BUILT THIS",
    originHeadline1: "We've watched problems",
    originHeadline2: "between people for a long time",
    originBody1:
      "Managing people, building teams, and solving problems together across several organizations and startups, we saw a lot of conflict.",
    originBody2:
      "Much of it didn't come from a lack of ability — it came from realizing too late that people simply worked differently.",
    originBody3: "Aha! it's me started from that experience.",
    originStatement:
      "If we could understand each other a little sooner,\ncouldn't we build better teams\nand better relationships?",

    // 10. CLOSING CTA
    closingBrand: "Aha! it's me",
    closingHeadline:
      "Understand people a little sooner,\nand relationships can get a little easier.",
    closingCtaPrimary: "Start for free",
    closingCtaSecondary: "See relationship analysis",
  },
  decision: {
    categories: {
      relationship: "Relationships",
      career: "Career",
      finance: "Finance",
      life: "Life",
      others: "Others",
    },
    dateRanges: {
      last7d: "Last 7 days",
      last30d: "Last 30 days",
      last90d: "Last 90 days",
      all: "All",
    },
    allCategoriesLabel: "All",
    ratingLabel: "Outcome satisfaction",
    stepLabel: (n: number) => `Step ${n}`,
    onboardingLogLabel: "LOG",
    onboardingLogDesc: "Record choice",
    onboardingReviewLabel: "REVIEW",
    onboardingReviewDesc: "Track outcome",
    onboardingAnalyzeLabel: "ANALYZE",
    onboardingAnalyzeDesc: "Coming soon",
    journalWorkflowAria: "Decision journal workflow",
    journalTitle: "Decision Journal",
    journalSubtitle:
      "Record your choices and review how they turned out. Pattern analysis is coming soon.",
    archiveTitle: "Archive a Decision",
    archiveSubtitle: "Record the situation, the choice you made, and how you felt at the time.",
    categoryLabel: "Category",
    sensitiveInfoNotice:
      "Please avoid entering sensitive information (health, political views, sexual life, etc.) or personal details that could identify someone else.",
    situationLabel: "What was the situation?",
    situationPlaceholder:
      "e.g. I was offered a new position at work — better pay, but a longer commute.",
    decisionFieldLabel: "What decision did you make?",
    decisionFieldPlaceholder: "e.g. I decided to accept the new position.",
    feelingLabel: "How did you feel at the time?",
    feelingPlaceholder:
      "e.g. Excited, but a little anxious about adjusting to the new environment.",
    feelingHelper: "Jot down what you were thinking or feeling when you made the decision.",
    reviewDateLabel: "When would you like to revisit this decision?",
    reviewDateHelper: "Pick a date to look back on this decision.",
    optionalTag: "optional",
    reviewOutcomesTitle: "Review Outcomes",
    reviewOutcomesSubtitle: "Revisit past choices and rate how they turned out.",
    noReviewsYet: "📋 No decisions to review yet.",
    noReviewsYetHint: "Once you save a choice in Step 1, your review card will appear here.",
    noReviewsInCategory: "No decisions in this category yet.",
    viewAllCount: (count: number) => `View all (${count})`,
    smartInsightsTitle: "Smart Insights",
    smartInsightsSubtitle:
      "Browse your archive by category. Pattern analysis is coming soon.",
    aiAnalysisTitle: "AI Analysis",
    aiAnalysisComingSoon: "Coming soon",
    aiAnalysisComingSoonBody:
      "As your log grows, we're building a way to help you spot patterns in your choices.",
    reviewSummarySituationLabel: "The situation then",
    reviewSummaryDecisionLabel: "The decision I made",
    reviewSummaryFeelingLabel: "How I felt then",
    reviewSummaryReviewDateLabel: "Review date",
    backToJournal: "← Decision Journal",
    historyTitle: "Decision History",
    filterCta: "Filter",
    newCta: "New",
    statusLabel: "Status",
    statusAll: "All",
    statusNeedsReview: "Needs review",
    statusCompleted: "Completed",
    ratingAll: "All",
    ratingHigh: "High (4–5)",
    ratingLow: "Low (1–2)",
    clearFilters: "Clear filters",
    noDecisionsSaved: "No decisions saved yet.",
    logFirstDecision: "Log your first decision",
    noDecisionsMatchFilters: "No decisions match these filters.",
    loadMoreCount: "Load more (+10)",
    ratingSectionLabel: "Outcome satisfaction",
    ratingScaleHelper: "1 Low · 5 High",
    reviewNoteLabel: "How do you feel about the outcome?",
    reviewNotePlaceholder:
      "Write what happened and how you feel about the decision now.",
    reviewedOn: (date: string) => `Reviewed ${date}`,
    reviewCta: "Review",
    statusPending: "Needs review",
    statusDotReviewed: "Review complete",
    decideWithAiAria: "Decide with AI — coming soon",
    decideWithAiTitle: "Decide with AI",
    decideWithAiBadge: "Coming soon",
    decideWithAiBody:
      "A conversation partner grounded in your blueprint — for when the choice in front of you feels bigger than a pros/cons list.",
    decideWithAiTagline: "Your next decision, decoded together",
    starRatingAria: (value: number, max: number) => `${value} out of ${max} stars`,
    journalCapReachedNotice: (cap: number) =>
      `You've reached your ${cap}-entry Decision Journal limit. Upgrade to a 30-Day Insight Pass or 12-Month Membership for unlimited entries.`,
    journalCapUpgradeCta: "See upgrade options",
    deviceMoveNotice: (n: number) => `There are ${n} entries saved on this device. Move them to your account to see them on any device. The copy on this device stays.`,
    deviceMoveConfirm: "Move to my account",
    deviceMoveDismiss: "These aren't mine",
  },
  legal: {
    backHome: "← Back home",
    eyebrow: "Legal",
    lastUpdatedPrefix: "Last updated · ",
  },
  invite: {
    metaTitle: "Who are you to me?",
    metaDescription:
      "Accept my invite and discover the role we play in each other's lives.",
    invalidToken: "This invite link isn't valid.",
    inviteMessage: "A friend invited you to get relationship tips together.",
    inviteMessageWithInviter: (name: string) => `${name} invited you to connect.`,
    missingTokenAlert: "No invite token was found.",
    title: "Friend invite",
    startBody:
      "Starting here creates a new report with your info and connects it to a relationship analysis with your friend.",
    startCta: "Get started",
    signInPrompt: "Already have an account?",
    signInCta: "Sign in",
    loadingFallback: "Loading...",
  },
  howItWorks: {
    metaTitle: "How it works — Aha It's me!",
    metaDescription: "How Aha It's me! turns your survey and birth details into your Blueprint and reports.",
    eyebrow: "How it works",
    title: "How the analysis works",
    body:
      "Aha It's me! is built on a structured analysis framework. Everything starts with two inputs from you.\n\nYour survey. Ten questions about how you act today become your Current Patterns across six axes.\n\nYour birth details. Your birth date, plus time and place if you know them, is used to calculate your Saju (Four Pillars) chart. That calculation shapes your Natural Tendencies, a baseline rather than a verdict.\n\nYour Blueprint shows the two side by side. Paid deep reports go further: they also incorporate astrology, and our software analyzes how all of these signals connect. AI then helps translate those results into a detailed, personalized written interpretation.\n\nRelationship reports follow the same approach for two people.",
    homeCta: "Home",
  },
  relationshipForm: {
    nameRequired: "Please enter a name.",
    birthDateRequired: "Please enter a birth date (YYYY-MM-DD).",
    birthTimeRequired: "Please enter a birth time or select “Unknown birth time.”",
    birthPlaceRequired: "Please enter a birth place or select “Unknown birth place.”",
    surveyIncomplete: (answered: number, total: number) =>
      `Please complete the friend survey. (${answered}/${total})`,
    fieldsRequired: "Please fill in the required fields.",
    responses: (answered: number, total: number) => `${answered}/${total} answered`,
    nameLabel: "Name (or nickname)",
    namePlaceholder: "e.g., Alex",
    birthPlacePlaceholder: "e.g., Los Angeles, CA or New York, NY",
    birthPlaceSkip: "Skip · Unknown birth place",
    birthDefaultNotice:
      "If birth time and location are unknown, your chart is calculated using 12:00 PM (Eastern Time / New York, NY) as the default reference.",
    calendarTypeLabel: "Solar / Lunar",
    calendarTypeSolar: "Solar",
    calendarTypeLunar: "Lunar",
    surveyTitle: "Friend survey (10 questions)",
    surveyModeAnswer: "Take survey",
    surveyModeSkip: "Skip",
    surveySkippedNote: "Skip the survey — analysis will use a neutral profile.",
    createRelationship: "Create relationship",
  },
  landing: {
    // Hero h1 removed from the page (kept here only so the shared Messages
    // type/other locales don't need a special-cased optional field).
    heroTitle: "Don't misunderstand yourself.",
    heroSubtitle: "The more you understand, the more your relationships can change.",
    heroSubtitleLine1: "When you understand where you and the other person gain energy and why you clash,",
    heroSubtitleLine2: "you can choose the method that fits perfectly instead of forcing effort.",
    heroHook:
      "Aha It's me! turns a short survey and your birth details into a clear picture of your patterns, so you can reduce friction, lean on your strengths, and make choices that feel true to you.",
    heroBody1:
      "When you see yourself and others more clearly, you can respond in ways that work better for both of you.",
    heroBody2:
      "Aha It's me! turns a short survey and your birth details into a clear picture of your patterns, so you can reduce friction, lean on your strengths, and make choices that feel true to you.",
    heroCtaText: "Get Started",
    philosophyEyebrow: "BRAND PHILOSOPHY",
    philosophyHeadline: "Finding what works for you,\nrather than changing who you are.",
    philosophySubheadline:
      "When you know each other's strengths,\nrelationships and choices become much easier.",
    philosophyPoint1:
      "Were you trying too hard on your own,\ntaking responsibility for things the other person could do well?",
    philosophyPoint1Highlight: "trying too hard on your own",
    philosophyPoint2:
      "Even after trying hard to adapt for the relationship,\nwhy wasn't your true heart communicated clearly?",
    philosophyPoint2Highlight: "why wasn't your true heart communicated clearly?",
    philosophyPoint3:
      "If you could express your thoughts and feelings a little more accurately,\ncould you have held onto more valuable relationships and opportunities?",
    philosophyPoint3Highlight: "relationships and opportunities",
    philosophySolution:
      "The issue wasn't that you didn't try hard enough,\nbut that you didn't yet know the way that works for both of you.",
    philosophyConclusion:
      "The issue wasn't that you didn't try hard enough,\nbut that you didn't yet know the way that works for both of you.",
    philosophyBridge:
      "First, you need to know exactly who you are.\nComparing your natural way with your current habits,\nyou begin to see why some things come naturally and others feel uniquely exhausting.",
    personalEyebrow: "PERSONAL ANALYSIS",
    personalExampleEyebrow: "Example · Personal Analysis",
    personalExampleNotice: "Complete your Personal Analysis to see this profile with your own results.",
    personalHeadline: "Have you been fighting with yourself?",
    personalInnateEyebrow: "NATURAL",
    personalInnateTitle: "Natural Tendencies",
    personalInnateDescLine1: "Calculated from your birth details",
    personalInnateDescLine2: "A starting baseline, not a verdict",
    personalInnateDesc: "Calculated from your birth details\nA starting baseline, not a verdict",
    personalCurrentEyebrow: "CURRENT",
    personalCurrentTitle: "Current Patterns",
    personalCurrentDescLine1: "Based on your 10-question survey",
    personalCurrentDescLine2: "How you tend to operate right now",
    personalRealizedTitle: "Current Patterns",
    personalRealizedDesc:
      "Based on your 10-question survey\nHow you tend to operate right now",
    personalGapLabel: "GAP · The Divide Between Two Selves",
    personalGapQuote:
      "“The greater the difference between your natural tendencies and current mode, the more exhausting it feels even when doing well.”",
    personalGapBodyLine1:
      "The greater the difference between your natural tendencies and current mode,\nthe more exhausting it feels even when doing well.",
    personalGapBodyLine2:
      "Aha It's me! reveals that difference—\nnot to tell you what to change,\nbut where you can ease off your energy.",
    personalGapBodyLine2Highlight: "where you can ease off your energy.",
    radarLabels: {
      structure: "Structure",
      connection: "Connection",
      stability: "Stability",
      growth: "Growth",
      adaptability: "Adaptability",
      autonomy: "Autonomy",
    },
    relBridgeEyebrow: "FROM ME TO US",
    relBridgeHeadline: "Once you understand yourself,\nyou begin to see the other person differently.",
    relBridgeSupporting: "Even in the same situation,\nyou and the other person can feel and react differently.",
    relBridgePersonA: "My Mode (ME)",
    relBridgePersonB: "Their Mode (YOU)",
    relBridgeSampleBadge: "Sample Demo Data",
    relBridgeSampleNote: "* Sample data for illustration. Your results use your own survey answers and birth details.",
    relBridgeStatement: "The more you understand the other person,\nthe more you see in your relationship.",
    relBridgeStatementSupporting:
      "When you know each other's strengths and friction points,\nyou don't have to force yourself to adapt—\nyou can find a better way that truly fits.",
    relBridgeHighlight: "find a better way that truly fits",
    personalCta: "See My Personal Analysis",
    reportsHeadline: "A clear guide for the relationship in front of you",
    reportsCtaLabel: "View report",
    reportsLoverTitle: "Lovers",
    reportsLoverDesc:
      "Understand each other's core differences and step into deeper intimacy.",
    reportsCoupleTitle: "Couples",
    reportsCoupleDesc:
      "Untangle the source of everyday friction and find practical common ground.",
    reportsFamilyTitle: "Parent & Child",
    reportsFamilyDesc:
      "A communication guide that respects the natural tendencies of both parent and child.",
    reportsColleagueTitle: "Colleagues",
    reportsColleagueDesc:
      "The optimal collaboration strategy, built on an analysis of workplace behavior patterns.",
    reportsFriendTitle: "Friends",
    reportsFriendDesc:
      "The right distance, and the warmth that lets you both shine.",
    reportsStartTitle: "Get Started",
    reportsStartDesc: "Pick a relationship, and lay both of your natures side by side.",
    reportsStartCta: "Start Relationship Analysis",
    frameworkEyebrow: "HOW IT WORKS",
    journeyTitle: "How Aha It's Me! Works",
    frameworkStep1Title: "Self-Assessment",
    frameworkStep1Text: "10 questions · About 2 min",
    frameworkStep1Cta: "Start Survey",
    frameworkStep2Title: "My Blueprint",
    frameworkStep2Text: "See yourself across 6 axes",
    frameworkStep2Cta: "Personal Blueprint",
    frameworkStep3Title: "Connect Others",
    frameworkStep3Text: "Friends · Partners · Colleagues",
    frameworkStep3Cta: "Relationship Hub",
    frameworkStep4Title: "Relationship Report",
    frameworkStep4Text: "Actionable relationship insights",
    frameworkStep4Cta: "Unlock Full Report",
    journalEyebrow: "DECISION JOURNAL",
    journalHeadline: "As your choices accumulate,\nyou come to know yourself better.",
    journalBody:
      "Log your important choices and feelings in the moment, then look back on the outcomes.\nPattern analysis is coming soon.",
    journalCta: "Start Decision Journal",
    journalClosing: "Today's choice becomes the data to understand tomorrow's self.",
    footerPhilosophy: "Don't misunderstand yourself—\nunderstand yourself.",
    footerDesc: "Tools for understanding yourself and your relationships, built on your own answers and birth details.",
    footerTagline:
      "Self-insight and relationship tools, built with care.",
    authModalTitle: "Continue your journey",
    authModalBody: "Sign in quickly with Google, or use email.",
    authModalGuestBuyLead: "You can also buy without logging in.",
    authModalGuestBuyCta: "Browse and buy without logging in",
  },
  dock: {
    home: "Home",
    me: "Me",
    lab: "Lab",
    choice: "Choice",
  },
  header: {
    openMenu: "Open menu",
    homeAria: "Aha It's me! Home",
    signInFailedTitle: "Couldn't connect to sign-in",
    signInFailedAlert:
      "We couldn't connect to the sign-in service. Please refresh the page.",
  },
  startChoice: {
    titleSignedIn: "Where would you like to go?",
    titleGuest: "How would you like to start?",
    bodySignedIn:
      "Pick a hub and we'll continue from wherever you left off (survey/birth info).",
    bodyGuest: "Start free with a 10-question survey (about 2 minutes), then add your birth details to see your Blueprint.",
    goBlueprint: "Me (recommended)",
    goRelationships: "Relationships",
    goDecision: "Decisions",
    startFree: "Start free (survey)",
    later: "Maybe later",
  },
  addFriend: {
    title: "Add a friend",
    tabInvite: "Invite link",
    tabManual: "Enter manually",
    viewSentRequests: "View sent requests",
    personalLinkHeading: "My friend invite link",
    personalLinkLoading: "Loading your link…",
    resetLink: "Reset my link",
    resetLinkConfirm: "Reset your link? The old link will stop working.",
    resetLinkDone: "Your new link is ready.",
    resetLinkFailed: "We couldn't reset your link. Please try again.",
    personalLinkLoadFailed: "We couldn't load your link. Please try again.",
  },
  footer: {
    support: "Support",
    legal: "Legal",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
    refund: "Refund Policy",
    copyrightSuffix: "All rights reserved.",
    // NOTE: This KR business block is not rendered for en-US — StitchAppFooter
    // only shows the business address block when locale === "ko-KR" (US/EN
    // footer intentionally omits KR business registration no./mail-order no./
    // address/phone). Kept here only so the shared MessageCatalog type stays
    // satisfied for both locales.
    business: {
      companyLabel: "Company",
      // 2026-10-12 owner request: US footer business block.
      // 2026-11-04 owner request: English-only, matches business registration name.
      companyName: "Aha Its me",
      ceoLabel: "CEO",
      ceoName: "Sunghyun Hong",
      bizNumberLabel: "Business Registration",
      bizNumber: "387-06-03769",
      mailOrderLabel: "Mail-order registration no.",
      mailOrderNumber: "",
      addressLabel: "Address",
      address: "5F, 18 Eonju-ro 134-gil, Gangnam-gu, Seoul, Republic of Korea",
      phoneLabel: "Phone",
      phone: "+82-70-4571-9748",
      phoneNote: "",
      emailLabel: "Email",
      email: "contact@ahaitsme.com",
      // One line: "Customer Support: <phone> / <email>" (KR keeps separate lines).
      supportLabel: "Customer Support",
      bizVerifyLabel: "Verify Business Registration",
    },
  },
  legalConsent: {
    ageLabel: "I confirm that I am at least 13 years of age (required)",
    termsLink: "Terms of Service",
    privacyLink: "Privacy Policy",
    termsCheckboxLabel: "I agree to the Terms of Service (required)",
    privacyCheckboxLabel:
      "I agree to the collection and use of my personal information (required)",
    privacyDetailToggle: "View collection details",
    privacyDetailPurposeLabel: "Purpose of collection/use",
    privacyDetailPurpose:
      "Account creation and management, providing the Service, generating/storing/viewing your personalized analysis reports, and handling customer inquiries and disputes.",
    privacyDetailItemsLabel: "Items collected",
    privacyDetailItems:
      "Email address (login identifier), birth date/time/place and other inputs needed for the Service, and survey responses.",
    privacyDetailRetentionLabel: "Retention period",
    privacyDetailRetention:
      "Retained until account deletion or until the processing purpose is fulfilled. Transaction records required to be kept under applicable law are stored separately for the legally required period.",
    privacyDetailRefusalLabel: "Right to refuse and consequences",
    privacyDetailRefusal:
      "You may decline to consent, but declining the required items above may limit sign-up and use of the Service.",
    gateHint: "Please check all required boxes above to continue with sign-up.",
    pageTitle: "Age & terms confirmation",
    pageSubtitle:
      "Before using Aha It's me, please confirm your age and accept our terms.",
    submit: "Agree and continue",
    saving: "Saving…",
    loading: "Loading…",
    saveError: "Could not save your consent. Please try again.",
    marketingLabel: "(Optional) I agree to receive marketing and event updates",
    marketingLabelOptional: "(Optional) I agree to receive marketing emails",
    byContinuingPrefix: "By continuing, you agree to our",
    byContinuingMiddle: "and",
    byContinuingSuffix: ".",
  },
  aiDisclaimer:
    "This analysis is AI-generated and provided for entertainment and informational purposes only. We assume no liability for any decisions made based on this report.",
  cookieBanner: {
    ariaLabel: "Cookie consent",
    message: "We use cookies to provide a smooth service experience.",
    accept: "Accept",
    reject: "Decline",
    doNotSell: "Do Not Sell or Share My Personal Information",
  },
  doNotSellPage: {
    title: "Do Not Sell or Share My Personal Information",
    body:
      "Aha It's me does not currently sell your personal information for monetary consideration or knowingly share your personal information with third parties for cross-context behavioral advertising.",
    futureChanges:
      "If our practices change in a way that creates an applicable right to opt out under the California Consumer Privacy Act (CCPA), we will update this page and provide the required opt-out mechanism.",
    questionsIntro:
      "If you have questions about how your personal information is used, or would like to submit a privacy request, please contact us.",
    emailLabel: "Email",
    officerLabel: "Privacy Officer",
    officerName: "Sunghyun Hong",
    phoneLabel: "Phone",
    phone: "070-4571-9748",
    privacyPolicyLinkLabel: "Read our Privacy Policy",
    metaTitle: "Do Not Sell or Share My Personal Information | Aha It's me!",
    metaDescription:
      "Aha It's me does not currently sell or share your personal information for cross-context behavioral advertising. Learn how to reach us with privacy questions or requests.",
  },
  payments: {
    usCheckoutComingSoon: "Checkout coming soon",
    guestEmailInvalid: "Please enter a valid email address.",
    guestCheckoutTitle: "Buy without an account",
    guestEmailLabel: "Email for this purchase",
    guestEmailHint:
      "After payment, sign in or sign up with this email and verify it to add the purchase to your account.",
    guestConsentLabel:
      "I agree to the Terms and the collection of my email for this purchase, and I understand that once generation of personalized digital content begins, withdrawal for a change of mind may be limited. (required)",
    guestConsentRequired: "Please enter your email and check the agreement to continue.",
    guestPayCta: "Pay",
    signInAndPayCta: "Sign in and pay",
    guestSignupNotice:
      "You can buy as a guest. To use your analysis and save your report, sign up or sign in with the email you enter at checkout and verify that email.",
    guestOrSignIn: "Signed-in purchases are added to your account right away.",
    signInRequired: "Please sign in to buy this plan.",
    tossAwaitingClaimTitle: "Payment complete — one more step",
    tossAwaitingClaimBody: (email: string) =>
      `To receive your purchase, sign in or sign up with ${email} and verify that email. Your purchase is kept until then — please don't pay again.`,
    tossClaimCta: "Sign in and receive my purchase",
    claimWorkingTitle: "Adding your purchase…",
    claimDoneTitle: "Your purchase has been added",
    claimDoneBody: "You can use it from your account now.",
    claimMismatchTitle: "This account can't receive that purchase",
    claimMismatchBody:
      "Sign in with the email you entered at checkout and make sure it is verified. If you no longer have access to it, reach us from the Contact page with your order details.",
    claimNothingTitle: "No purchase to add",
    claimNothingBody: "We couldn't find a paid guest purchase for this account's verified email.",
    goToAccount: "Go to my account",
    tossAlreadyMember: "You already have an active membership, so there's nothing to buy right now.",
    tossNotConfigured: "Membership checkout isn't available yet. Please try again later.",
    tossStartError: "We couldn't open the payment window. Please try again.",
    tossConfirmingTitle: "Confirming your payment…",
    tossConfirmingBody: "Please keep this page open. This usually takes a few seconds.",
    tossSuccessTitle: "Payment complete",
    tossSuccessBody: "Your purchase has been added to your account.",
    tossContinue: "Continue",
    tossPendingTitle: "Your payment is still being processed",
    tossPendingBody:
      "If you were charged, your purchase will be added to your account — please don't pay again. Check again in a moment, or reach us from the Contact page.",
    tossBackToPricing: "Back to pricing",
    tossRetry: "Check again",
    tossFailedTitle: "Payment didn't go through",
    tossFailedBody: "No payment was taken. You can try again from the pricing page.",
    tossCancelledTitle: "Payment cancelled",
    tossCancelledBody: "The payment window was closed, so nothing was charged.",
    tossAutoRefundedTitle: "Payment cancelled and refunded",
    tossAutoRefundedBody:
      "You already have an active membership, so this payment was cancelled in full. Your existing membership is unchanged.",
    tossAttentionTitle: "We need to check this payment",
    tossAttentionBody:
      "Your payment was received, but we couldn't finish it automatically. We'll resolve it for you — please don't pay again. You can reach us from the Contact page.",
    tossInvalidTitle: "We couldn't find this payment",
    tossInvalidBody:
      "This payment link is invalid or already closed. If you were charged, please reach us from the Contact page.",
    loginPrompt: "Sign in to save your results automatically and run relationship analyses faster!",
    quickSignIn: "Quick sign-in",
    guestSectionTitle: "Or pay as a guest",
    accountNeedNone: "No account needed",
    accountNeedRequired: "Log in when you use it",
    guestEmailLabelGuide: "Email for your purchase details",
    guestEmailLabelWithReceipt: "Email for your purchase details & receipt",
    guestDescription: "After payment, we'll email you how to use it. When you use it, sign up or log in with your purchase email and the pass is linked at no extra cost.",
    guestRequiredConsent: "[Required] I agree to the purchase terms and the cancellation & refund policy.",
    guestRequiredConsentMissing: "Please enter your email and check the required agreement.",
    refundNotice: "Unused products can be fully refunded within 7 days of purchase. For refunds after use, please see each product's refund policy.",
    resumeTitle: "You're signed in. Continue to payment.",
    continueToPayment: "Continue to payment",
    memberGrantedTitle: "Your pass is on your account",
    memberGrantedBody: "Add the details we need and get started.",
    startAnalysisCta: "Get started",
    guestDoneTitle: "Purchase complete!",
    guestDoneBodyEmailSent: "We emailed you how to use your pass. Sign up or log in with your purchase email to link it.",
    guestDoneBodyEmailPending: "Your purchase is complete. Use the button below to sign up or log in with your purchase email and link your pass.",
    guestLinkCta: "Sign up and link my pass",
    testNoGrantTitle: "Test payment processed",
    testNoGrantBody: "Test payment · no real charge. This test payment did not become a pass.",
    claimSignedOutTitle: "Link an account to start your analysis",
    claimSignUpCta: "Sign up with this email",
    claimSignInCta: "I already have an account · Sign in",
    claimNoPrefillBody: "Sign up or sign in with the email you used at checkout and verify it, and your pass will be linked to your account.",
    claimTestNotAllowedTitle: "Test payments can't be linked as a pass",
    claimLinkExpiredNotice: "This link has expired. Your purchase and pass are safe. Log in below and they'll be linked right away.",
    claimNewLinkCta: "Email me a new link",
    claimNewLinkRequested: "Request received. If this is a paid order, we'll send a new link to the purchase email. If it doesn't arrive within a few minutes, check your spam folder.",
    claimTestNotAllowedBody: "Test payment · no real charge. This test payment did not become a pass.",
    guestPurchaseEmailMasked: (email: string) =>
      `Confirmation email: ${email}`,
    claimSignedOutBody: (email: string) =>
      `Sign up or sign in with ${email} and verify it, and your pass will be linked to your account.`,
    accountLink: {
      relationshipTitle: "Continue your story together",
      relationshipBody: "Log in to connect and save your details with the other person's and to invite friends.",
      tripleExtra: "One use per analysis. Check how many you have left in your account.",
      passTitle: "A month of insights, in one place",
      passBody: "Log in to keep your pass and Decision Journal entries together.",
      passEnds: (date: string) => `Valid until ${date} (30 days from purchase, regardless of when you link it)`,
      membershipTitle: "A year, all in one place",
      membershipBody: "Log in to keep using your membership benefits from your account.",
      emailLine: (masked: string) => `Sign up or log in with your purchase email, ${masked}.`,
      emailLineNoMask: "Sign up or log in with the email you used to purchase.",
      primaryCta: "Sign up and link my pass",
      secondaryCta: "I already have an account · Log in",
      footerNoCharge: "Linking is free. No extra payment.",
      footerFree: "With an account, you can also use the free personal and relationship analyses.",
      mismatchTitle: "Log in with your purchase email",
      mismatchBody: (masked: string) => `This purchase can only be linked to the ${masked} account, not the one you're logged into. Log in again with your purchase email.`,
      mismatchBodyNoMask: "This purchase can only be linked to an account whose verified email matches the purchase email. Log in again with that email.",
      switchAccountCta: "Log in with my purchase email",
      linkedRelationshipTitle: "Your relationship pass is linked",
      linkedRelationshipBody: "Check your own details, then add or invite someone.",
      linkedPassTitle: "Your 30-day pass is linked",
      linkedPassBody: "Pick a personal analysis, a relationship analysis, or the Decision Journal to start.",
      linkedCtaRelationship: "Start a relationship analysis",
      linkedCtaPass: "Choose where to start",
    },
    prePurchase: {
      noticePersonal: "Buy without an account, confirm your purchase email, and start your analysis. You only log in if you want to save the result to an account.",
      noticeRelationship: "Buy without an account. To connect and save your details with the other person's and invite friends, you'll log in when you use it.",
      noticeRelationshipSingle: "Buy without an account, confirm your purchase email, then enter your details and theirs to create the analysis right away. Log in only to save it to an account or invite friends.",
      noticePass: "Buy without an account. To keep your pass and Decision Journal entries together, you'll log in when you use it.",
      noticeMembership: "Buy without an account. To manage your membership benefits, you'll log in when you use it.",
      loginRecommend: "Log in first and you can start right after paying.",
      loginRecommendPersonal: "Log in first and your result is saved to your account right away.",
      emailHint: "We'll send how to use it to this email, and you'll confirm with it when you use it.",
      backToChoice: "← Back",
      accountProductNotice: "You can buy without an account. To connect and keep your details, you'll log in when you use it. Signing up first makes it easier to get started.",
      signInAndBuyCta: "Log in and buy",
      guestBuyCta: "Buy as a guest",
    },
    guestUse: {
      modalDescription: "After payment, we'll email you how to use it. Confirm with your purchase email (link or code) to use it without an account, and save the result to an account if you like.",
      successBodySent: "Check your analysis now.",
      successBodyPending: "Check your analysis now.",
      successBodyDevice: "Check your analysis now.",
      useCtaFromSuccess: "Start now",
      useLaterCta: "Use it later",
      testPurchaseNote: "Test payment · no real charge",
      mailStatusSent: "sent",
      mailStatusPending: "sending",
      mailStatusFailed: "not sent yet. You can get the guide again or use a code on the use page",
      successBodyThanks: "Thank you for your purchase.\nYour payment details and how to use it are in the email below.",
      useLaterNote: "If you start later, continue through the link in the email.",
      mailCheckCode: (code: string) => `Mail check code: ${code}`,
      verifyTitle: "Confirm your purchase email",
      verifyBody: "Confirm with the link or code from your purchase email to start. We won't ask again on this device for 7 days.",
      startOnDevice: "Start on this device",
      sendCode: "Email me a code",
      resendCode: "Send a new code",
      codeLabel: "6-digit code",
      verifyCta: "Confirm",
      codeMismatch: "That code doesn't match.",
      codeLocked: "Too many tries. Please get a new code.",
      codeExpired: "That code has expired. Please get a new code.",
      codeTooMany: "Too many code requests. Please try again a little later.",
      codeSendFailed: "We couldn't send the email. Please try again shortly.",
      linkExpiredNotice: "This link has expired or was replaced. Your purchase and pass are unchanged — confirm with a code instead.",
      lookupTitle: "Get your purchase email again",
      lookupBody: "Enter the email you used at checkout. If it has a paid purchase, we'll send a purchase email with a new link to that address.",
      lookupCta: "Send it",
      lookupDone: "Request received. If that email has a paid purchase, we've sent the purchase email there.",
      lookupTooMany: "Too many requests. Please try again a little later.",
      inputTitle: "Enter your birth date and birth place",
      inputCta: "Next",
      surveyEyebrow: "Optional · about 2 min",
      surveyEyebrowRequired: "Required · about 2 min",
      surveyIntroTitle: "Tell us a little about yourself right now",
      surveyIntroBody: "Your answers make the analysis more accurate. You can skip, but then it uses only your birth details and is less accurate.",
      surveyIntroBodyRequired: "This analysis needs a short survey. Your answers are combined with your birth details.",
      surveyStart: "Start the survey",
      surveySkip: "Skip the survey",
      surveySkipWarning: "Without the survey, the analysis is less accurate.",
      surveyKeep: "Keep my previous answers",
      surveyBackToBirth: "Edit birth details",
      surveySkippedNote: "This will use only your birth details. For a more accurate analysis, answer the survey first.",
      surveyTakeNow: "Take the survey first",
      inputBody: "Your details are kept only with this purchase.",
      surveyNeeded: "This analysis needs the short survey. Please sign in to continue.",
      generateTitle: "Generate your analysis?",
      generateBody: "Creating the analysis uses your pass. Before that, you can get a full refund within 7 days of purchase.",
      generateCta: "Generate my analysis",
      editInput: "Edit details",
      generateFailed: "We couldn't create the analysis. Your pass was not used. Please try again.",
      generateInProgress: "Your analysis is already being created in another window. Please check again shortly.",
      saveBanner: "Sign up or log in to save this result to your account and come back to it anytime.",
      saveSignUp: "Sign up and save",
      saveSignIn: "Sign in and save",
      saveNow: "Save to my account",
      saveMismatch: "You can only save to an account whose verified email matches the purchase email. Please sign in with your purchase email.",
      savedTitle: "Saved to your account",
      savedBody: "You can reopen it from your account anytime.",
      openReport: "Open my report",
      linkedTitle: "This purchase is linked to an account",
      linkedBody: "Please sign in with your purchase email to use it.",
      expiredTitle: "This pass has expired",
      expiredBody: "It can no longer be used: 12 months have passed since purchase.",
      notAvailableTitle: "This purchase can't be used here",
      notAvailableBody: "We couldn't confirm the payment, or this product is used from an account. Please try again from the button in your purchase email.",
      codeSentTo: (email: string) =>
        `We sent a code to ${email}. Enter it within 10 minutes.`,
      linkReadyBody: (email: string) => `You came from the link in your purchase email (${email}). Start on this device?`,
      retentionNote: (email: string) =>
        `Even without saving, this report and your details are kept with this purchase until ${email} (12 months after the analysis was generated).`,
    },
    guestRelationship: {
      meTitle: "First, your details",
      meNameLabel: "Your name or nickname (optional)",
      partnerTitle: "The other person's details",
      partnerNameLabel: "Their name or nickname",
      partnerBody: "We analyze the relationship from both birth details. If you don't know their birth time or place, mark it as unknown.",
      kindLabel: "What is your relationship?",
      kinds: { romantic: "Partner", cohabitation: "Living together / married", friendship: "Friend", work: "Coworker", family: "Family" },
      familyParentLabel: "Who is the parent?",
      familyMother: "Mother",
      familyFather: "Father",
      familyChildLabel: "Who is the child?",
      familyChildMe: "Me",
      familyChildPartner: "Them",
      consentLabel: "(Required) I've read the note about entering someone else's details",
      consentBody: "The other person's name (or nickname) and birth details are used only to create and show this relationship analysis. We never contact them or use the details for anything else, and they're deleted 12 months after purchase. Please don't enter details they wouldn't want shared.",
      consentRequired: "Please confirm the note about the other person's details.",
      nextCta: "Next",
      saveCta: "Save and continue",
      back: "← Back",
      invalidInput: "Please check the details you entered.",
      generateTitle: "Create your relationship analysis?",
      generateBody: "Creating it uses this pass. Before you create it, you can get a full refund within 7 days of purchase.",
      summaryMe: "You",
      summaryPartner: "Them",
      summaryKind: "Relationship",
      surveyNone: "No survey",
      surveyDone: "Survey included",
      generateCta: "Create relationship analysis",
      editInput: "Edit details",
      generatingBody: "Creating your relationship analysis. This can take a minute or two, and it keeps going if you close this screen.",
      generateFailed: "We couldn't create the analysis. Your pass was not used. Please try again.",
      generateInProgress: "The analysis is being created in another window. Please check again shortly.",
      saveBanner: "Sign up or log in to save this result to your account and view it anytime. Nothing is recreated and no extra pass is used.",
      savedBody: "You can find it again on your Relation Map. Your existing profile was left as it was.",
      openReport: "View relationship report",
      inviteNote: "You can create friend invite links after signing up.",
      retentionNote: (date: string) => `Even if you don't save it, this report and your details are kept with this purchase until ${date} (12 months from purchase).`,
    },
    guestEmail: {
      useNext: "Confirm your purchase with the button below or a code sent to this email, then enter your birth details and create your analysis. We won't ask again on that device for 7 days.",
      useNextRelationship: "Confirm your purchase with the button below or a code sent to this email, then enter your details and the other person's and create the relationship analysis. We won't ask again on that device for 7 days.",
      subject: "[Aha! It's me] Your analysis pass purchase",
      testSubjectPrefix: "[TEST purchase · no real charge]",
      testBanner: "This is a test purchase. No real charge was made.",
      testAmountSuffix: "(test · not charged)",
      heading: "Thank you for your purchase",
      greeting: "Your Aha! It's me purchase is complete. Here are the details.",
      productLabel: "Product",
      amountLabel: "Amount paid",
      purchasedAtLabel: "Purchase date",
      validityLabel: "Use by",
      validityFallback: "See the refund policy for each product's validity period.",
      notYetGranted: "You'll receive your pass after linking an account.",
      accountRequired: "To use the analysis and save your report, sign up or sign in with your purchase email and verify it.",
      claimCta: "Link my account and start",
      linkExpiry: "The link in this email works for 30 days. After that, logging in with your purchase email still links your pass.",
      refundLabel: "View the refund policy",
      receiptLabel: "View payment receipt (by Toss Payments)",
      footer: "This email is your purchase guide. Questions? Reply to this email or write to contact@ahaitsme.com.",
      stepsTitle: "How to use it",
      refundTitle: "Refunds",
      useIntro: "You can use it right away, no account needed. Sign up only if you want to save the result to an account.",
      useCta: "Use my pass",
      useSteps: ["Tap Use my pass below, or enter the code sent to your purchase email, to confirm your purchase. Confirmation is needed on any device and lasts 7 days.", "Enter your birth date and birth place (plus the short survey we need).", "See your personal analysis.", "Sign in or sign up to save your details and report to an account and reopen them anytime. Nothing has to be re-entered or regenerated."],
      useStorage: "Use the pass once within 12 months of purchase. Your details and report are kept with this purchase for 12 months from the day you create the analysis; if you never create it, they're deleted when the pass expires.",
      useStorageRelationship: "Use the pass once within 12 months of purchase. Your details and the report are also kept with this purchase for 12 months from purchase, then deleted. Sign up with the purchase email before then to save them to an account.",
      useLinkExpiry: "The link in this email works for 30 days. After that, you can keep using a verification code.",
      accountIntro: "This product requires an account. Sign up or log in with your purchase email, verify it, and link the pass to your account to use it.",
      accountCta: "Sign up and link my pass",
      accountStep1: "Tap \"Sign up and link my pass\" below.",
      accountStep2: "Sign up or log in with your purchase email.",
      accountOnce: "The pass links to an account once for this purchase.",
      plans: {
        kr_personal_premium: { next: "your personal analysis", refund: "Before a report is generated, you can get a full refund within 7 days of purchase. After generation, change-of-mind withdrawal may be limited by law." },
        kr_relationship_premium: { next: "relationship analysis", refund: "Before a report is generated, you can get a full refund within 7 days of purchase. After generation, change-of-mind withdrawal may be limited by law." },
        kr_relationship_triple: { next: "relationship analysis", refund: "If none of the credits has been used, you can get a full refund within 7 days of purchase. For refunds after use, see the refund policy." },
        kr_insight_pass_30d: { next: "your analysis", refund: "If no pass benefit has been used, you can get a full refund within 7 days of purchase. For refunds after use, see the refund policy. The 30 days run from the purchase date, not the date you link an account." },
        us_personal_premium: { next: "your personal analysis", refund: "Before a report is generated, you can get a full refund within 7 days of purchase. After generation, change-of-mind refunds are not offered." },
        us_relationship_premium: { next: "relationship analysis", refund: "Before a report is generated, you can get a full refund within 7 days of purchase. After generation, change-of-mind refunds are not offered." },
        us_insight_pass_30d: { next: "your analysis", refund: "If no included report or paid feature has been used, you can get a full refund within 7 days of purchase." },
        us_annual_membership: { next: "your account home", refund: "Full refund within 7 days of purchase if no benefit has been used (including by a gift recipient); otherwise a prorated refund for the unused membership days. An account that already has an active membership can't take a second one — that purchase is refunded in full." },
      } as Record<string, { next: string; refund: string }>,
    },
  },
  paymentRefund: {
    checkboxLabel:
      "I understand that personalized digital content generation begins immediately upon payment, and that once generation has begun, withdrawal for a simple change of mind may be limited. (required)",
    refundPolicyLinkLabel: "View refund policy",
    requiredHint: "Please check the notice above before continuing to payment.",
    processing: "Starting checkout…",
    betaSandboxSuccess: "Test checkout complete — that item is unlocked now.",
    betaSandboxError: "Something went wrong processing the test checkout. Please try again.",
    checkoutNeedsReview:
      "Your payment went through, but the quantity was changed in checkout, so we're reviewing it manually before adding your analyses. Please don't pay again — we'll sort it out shortly.",
  },
  birthForm: {
    heading: "Birth date, time & place",
    subtitle:
      "Used for Saju and astrology interpretation. You can skip what you don't know.",
    eyebrow: "Birth details",
    dateLabel: "Date of birth",
    timeLabel: "Time of birth",
    placeLabel: "Place of birth",
    yearLabel: "Year",
    monthLabel: "Month",
    dayLabel: "Day",
    dateConfirmed: (date: string) => `${date} — confirmed`,
    dateIncomplete: "Please enter year, month, and day.",
    timeUnknownNotice: "Birth time unknown — calculated using noon as default.",
    amLabel: "AM",
    pmLabel: "PM",
    timeRangeHint: "1–12 h · 00–59 min",
    skipTime: "Unknown / skip time",
    placeUnknownNoticeLabel: "Note:",
    placeUnknownNoticeBody:
      "If birth time and location are unknown, your chart is calculated using 12:00 PM (Eastern Time / New York, NY) as the default reference.",
    placeNeededHint:
      "Needed for the astrology chart. Saju (essence) doesn't depend on location.",
    enterPlaceManually: "Enter place manually",
    skipPlace: "Skip place",
    placePlaceholder: "e.g., Los Angeles, CA or New York, NY",
    placeSelectPrompt: "Select region / city",
    placeSearchPrompt: "Search city (e.g. New York, London, Tokyo)…",
    placeSearchNoResults: "No matching standard city found",
  },
  relationshipDrilldown: {
    romantic: {
      eyebrow: "Premium · Romantic Saju deep dive",
      gradeBadge: (grade: string) => `Compatibility grade ${grade}`,
      scoreSourceNote:
        "Calculated from Saju compatibility signals (harmony, clash, day-stem synergy, etc.) · 0–100 · separate from the 11-axis survey.",
      chemistryCardTitle: "🍀 Chemistry deep dive",
      compareCardTitleFallback: "Comparing you two",
      compareCardIntro:
        "An AI-organized comparison of your tendencies, based on both your Saju and survey data. See the differences between you and your partner at a glance.",
      comparisonAspectColumn: "Aspect",
      comparisonAspectLabels: {
        "감정 표현": "Emotional expression",
        "갈등 반응": "Conflict response",
        "애정 언어": "Love language",
        "스트레스 패턴": "Stress pattern",
        "의사결정": "Decision-making",
        "소통 방식": "Communication style",
      },
      fallbackActionTitleDefault: "Try this",
      fallbackActionTitlesA: [
        "Pause before your emotions rise",
        "Check on your partner's feelings first",
        "Talk your way back to each other",
      ],
      fallbackActionTitlesB: [
        "Don't rush to a conclusion",
        "Recognize the difference in expression styles",
        "Reconnect with a small signal",
      ],
      natureCardTitle: "📝 Each other's tendencies",
      psychMatchCardTitle: "🎯 11-axis psych match",
      psychMatchIntro:
        "An at-a-glance summary of where you're alike and where you differ right now.",
      part1Title: "📊 Part 1. Your relationship from three angles",
      part2Title: "👥 Part 2. You and me, side by side",
      part3Title: "🔄 Part 3. Why this relationship is special",
      part4Title: "⚡ Part 4. Tuning into each other's frequency",
      part5Title: "🛠️ Part 5. Real steps that help you both",
      dynamicsCardTitle: "⚡ The balance of power",
      dynamicsBalanceLabel: "🎯 Who leads dates & contact",
      dynamicsRecoveryLabel: "🌊 Emotional recovery speed gap",
      framesCardTitle: "🌗 The hidden frame of your relationship",
      framesReassuranceLabel: "🛟 Reassurance signals",
      framesRolePlayLabel: "🎭 Unconscious role-play",
      specialCardTitle: "⚖️ Why this relationship is special",
      specialWhyLabel: "💡 Where you two are meeting in the middle",
      strengthWeaknessCardTitle: "💪 Strengths · Weaknesses",
      hiddenHeartsCardTitle: "🌙 Each other's hidden heart",
      hiddenHeartsMutualGiftLabel: "💡 Your unconscious synergy",
      hiddenHeartPanelLabel: (name: string) => `🌙 ${name}'s hidden heart`,
      conflictCardTitleFallback: "Conflict pattern",
      conflictColumnLabel: "Who",
      conflictBadLineColumn: "Before ❌ What you used to say",
      conflictGoodLineColumn: "After ✅ Try this instead",
      actionCardTitle: "🌱 Things that help each other",
      actionGuideLabel: (name: string) => `✨ Essence guide for ${name}`,
      actionDiaryLabel: "💌 Essence diary · your shared archive",
      actionStarterPrefix: "* Try opening the conversation like this: ",
      timelineCardTitle: "⏰ How this changes over time",
      shareFormulaFallback: "Our relationship",
      scoreLabelAffinity: "Affinity",
      scoreLabelChemistry: "Chemistry",
      scoreLabelSensitivity: "Friction",
    },
    work: {
      eyebrow: "Premium · Office partnership",
      gradeBadge: (grade: string) => `Partnership grade ${grade}`,
      scoreLabelFit: "Work fit",
      scoreLabelSynergy: "Collaboration synergy",
      scoreLabelRisk: "Office risk",
      dnaCardTitle: "Partnership DNA — who are you at work?",
      dnaWorkStyleLabel: "The work style you pursue",
      dnaInnerStandardLabel: "Your inner standard",
      dnaCharacterLabel: "Office character",
      contributionStyleLabel: "Contribution style",
      mixFitCardTitle: "How you each work & your mix fit",
      workStyleLabel: (name: string) => `[${name}'s work style]`,
      communicationFitLabel: "[Your communication fit]",
      reportingStyleFitLabel: "Reporting & feedback fit",
      respectCardTitle: "A guide to mutual respect that keeps the peace",
      boundaryLabel: (name: string) => `[${name}'s territory]`,
      breakBoundaryFitLabel: "Lunch & recharge boundary",
      rolesCardTitle: "Role-split cheat sheet",
      myWeaponsLabel: (name: string) => `[What ${name} should own]`,
      roleWeaponsLabel: (nickname: string) => `What ${nickname} should own`,
      handoffLabel: (nickname: string) => `What ${nickname} should hand off to their partner`,
      noHandoffNote:
        "There isn't a clear area to hand off to your partner. Better to each focus on your own strengths.",
      idealRolesCardTitle: "Roles & departments where you'd thrive",
      idealRolesLabel: "Good-fit roles",
      idealDeptsLabel: "Good-fit departments/teams",
      upsetCardTitle: "How to respond when work stress builds up",
      upsetTitle: (nickname: string) => `When ${nickname} is under work stress`,
      upsetSignalLabel: "Signals",
      upsetDoLabel: "Try this",
      upsetAvoidLabel: "Avoid this",
      feedbackCushionLabel: "Feedback cushion phrase",
      warningCardTitle: "Office warnings & conflict antidotes",
      conflictTriggerLabel: "Conflict trigger",
      compareTableCardTitle: "At a glance — 6 ways you compare",
      compareTableColMe: "Me",
      compareTableColPartner: "Partner",
      compareTableColMeaning: "What it means for collaboration",
      loopStrengthLabel: "Where your strengths connect",
      loopFrictionLabel: "Where misunderstandings build up",
      weeklyCheckInTitle: "Weekly 10-min check-in",
      deepReadVoiceMeLabel: "From my perspective",
      deepReadVoicePartnerLabel: "From their perspective",
      deepReadPatternLabel: "Where instincts diverge",
      deepReadAdviceMeLabel: "Advice for me",
      deepReadAdvicePartnerLabel: "Advice for my colleague",
      deepReadTogetherLabel: "Things to try together",
      defaultKindLabel: "Colleague · Business Partner",
      part1Title: "Part 1. Where You Stand, at a Glance",
      part2Title: "Part 2. How You Each Work",
      part3Title: "Part 3. Roles & the Loop You Fall Into",
      part4Title: "Part 4. Collaboration Safeguards",
      part5Title: "Part 5. Playbook for Working Together",
    },
    family: {
      gradeBadge: (grade: string) => `Family grade ${grade}`,
      scoreLabelBond: "Emotional bond",
      scoreLabelSynergy: "Growth synergy",
      scoreLabelFriction: "Discipline friction",
      relationshipIndexCardTitle: "Parenting Friction",
      relationshipIndexSafeDistanceLabel: "Comfortable Distance",
      talentStudyTypeLabel: "Study type",
      talentWealthVesselLabel: "Vessel for success",
      dnaCardTitle: "Child DNA profile",
      dnaLayerLabel: "Natural pattern",
      dnaLayerHint: "How this child naturally learns, relates, and focuses",
      dnaCommunicationLabel: "Communication style",
      dnaHiddenSensitivityLabel: "Hidden sensitivity",
      dnaEnergyLabel: "Energy & focus style",
      dnaHiddenGeniusLabel: "Late-bloomer potential",
      destinyCardTitle: "Family harmony snapshot",
      destinyLayerLabel: "Relationship pattern",
      destinyLayerHint: "How the two of you tend to click, and where friction can build",
      harmonyLabel: "Harmony",
      favoritismRiskLabel: "Favoritism risk",
      parentLensLayerLabel: "Through your chosen roles",
      parentLensLayerHint: "A supporting line based on the parent–child roles you chose",
      growthTunnelCardTitle: "This year's growth challenge",
      growthLayerLabel: "This year's growth tunnel",
      growthLayerHint: "A time-specific challenge or transition for the current year",
      familyRoleCardTitle: "What role your child carries at home",
      familyRoleDescriptionLabel: "What helps, from a parent",
      filialFrequencyCardTitle: "Your parent's filial frequency",
      focusAreasPrefix: "Focus areas: ",
      filialRewardCardTitle: "Future family reward",
      filialLayerLabel: "Future possibility",
      filialLayerHint: "What may grow from how you relate now — a possibility, not a prediction",
      deEscalationCardTitle: "De-escalation cheat sheet",
      deEscalationLayerLabel: "Right after conflict",
      deEscalationLayerHint: "What to say and avoid when tempers rise — not a fixed personality label",
      whenAngryLabel: "When upset",
      avoidLabel: "Don't do this",
      contactWaitLabel: "Contact wait time",
      childFallback: "Child",
      parentFallback: "Parent",
      compareTableCardTitle: "At a Glance — 4 Family Axes",
      compareTableColParent: "Parent",
      compareTableColChild: "Child",
      compareTableColMeaning: "What it means for the family",
      householdRolesCardTitle: "Your roles at home",
      householdRolesSelfLabel: (name: string) => `My main family role · ${name}`,
      householdRolesPartnerLabel: (name: string) => `Their main family role · ${name}`,
      householdRolesComplementLabel: "Where the roles complement each other",
      householdRolesTensionLabel: "Where roles clash or one side carries more load",
      psychRadarCardTitle: "11-Axis Compatibility Radar",
      deepReadCardTitle: "Perspectives & Advice",
      deepReadVoiceParentLabel: "From the parent's perspective",
      deepReadVoiceChildLabel: "From the child's perspective",
      deepReadPatternLabel: "Where instincts diverge",
      deepReadAdviceParentLabel: "Advice for the parent",
      deepReadAdviceChildLabel: "Advice for the child",
      deepReadTogetherLabel: "Things to try together",
      prescriptionCardTitle: "Real-Life Action Prescription",
      prescriptionLayerLabel: "Relationship routines",
      prescriptionLayerHint: "Habits that soften repeating patterns — not a forecast",
      part2Title: "Part 2. Scored, Side by Side",
      part3Title: "Part 3. Natural tendencies & this year's growth",
      part4Title: "Part 4. Relationship chemistry & future possibility",
      part5Title: "Part 5. Guardrails & Action Plan",
      defaultKindLabel: "Premium · Child DNA Playbook",
    },
    friendship: {
      gradeBadge: (grade: string) => `Friendship grade ${grade}`,
      scoreLabelChemistry: "Friend chemistry",
      scoreLabelBanter: "Banter",
      scoreLabelRisk: "Social risk",
      dnaCardTitle: "🧬 Social DNA profile",
      positionLabel: "🎭 Position",
      guardianCharacterLabel: "🌟 Guardian character",
      banterLabel: "🗣️ Banter",
      batteryLabel: "🔋 Social battery",
      privateSideLabel: "🍻 Their off-duty side",
      soulmateCardTitle: "🤝 Friendship frequency match",
      playMoneyCardTitle: "💸 Hangout style & money habits",
      treasurerLabel: "💰 Treasurer",
      optimalHangoutLabel: "🎪 Best hangout style",
      hiddenFlowCardTitle: "🔄 The hidden flow of your friendship",
      travelStyleLabel: "✈️ Travel & itinerary friction",
      travelPlannerLabel: "The spreadsheet planner",
      travelFlexibleLabel: "The go-with-the-flow healer",
      counselingStyleLabel: "🍃 How each of you gives support",
      breakupGuideCardTitle: "⚠️ Falling-out prevention guide",
      deEscalationCardTitle: "⚡ Best-friend fight antidote",
      compareTableCardTitle: "📊 At a glance — 6 ways you compare",
      compareTableColMe: "Me",
      compareTableColPartner: "Friend",
      compareTableColMeaning: "What it means for the friendship",
      psychRadarCardTitle: "🎯 11-Axis Compatibility Radar",
      deepReadCardTitle: "🔍 Perspectives & Advice",
      deepReadVoiceMeLabel: "From my perspective",
      deepReadVoicePartnerLabel: "From their perspective",
      deepReadPatternLabel: "Where instincts diverge",
      deepReadAdviceMeLabel: "Advice for me",
      deepReadAdvicePartnerLabel: "Advice for my friend",
      deepReadTogetherLabel: "Things to try together",
      part1Title: "📊 Part 1. Your friendship, mapped in depth",
      part2Title: "👥 Part 2. Compared Side by Side (Social DNA)",
      part3Title: "🔄 Part 3. The Hidden Flow Between You",
      part4Title: "⚠️ Part 4. Guardrails for a Healthy Friendship",
      part5Title: "💊 Part 5. Your Friendship Repair Kit",
      defaultKindLabel: "Friendship · Social DNA",
    },
    cohabitation: {
      eyebrow: "Premium · Household",
      gradeBadge: (grade: string) => `Household grade ${grade}`,
      scoreLabelRomanticFit: "Romantic fit",
      scoreLabelLifeSynergy: "Life synergy",
      scoreLabelHomeRisk: "Home risk",
      dnaCardTitle: "Home-life DNA — who are you each under one roof?",
      dnaValuesLabel: "The life values you pursue",
      dnaPrivateSelfLabel: "Who you are behind closed doors",
      dnaEnergyLabel: "Energy battery",
      dnaEnergyAxisNoteLabel: "11-axis check",
      dnaFamilyIdentityLabel: "Family identity",
      weatherCardTitle: "Home stress patterns to watch, year by year",
      bedroomCardTitle: "Bedroom chemistry & attachment style",
      bedroomChemistryLabel: "Nighttime compatibility",
      bedroomMatrixLabel: "Nighttime performance & tendency matrix",
      bedroomProfileTitle: (nickname: string) => `${nickname}'s nighttime profile`,
      bedroomStaminaLabel: "Stamina & staying power",
      bedroomStaminaPrecisionNoteLabel: "A closer chart check",
      bedroomFantasyLabel: "Fantasy & novelty",
      bedroomMannerLabel: "Bedroom manners & consideration",
      bedroomFrequencyLabel: "Bedroom frequency, in one line",
      sleepPrescriptionLabel: "Sleep prescription",
      attachmentStyleLabel: "Emotional attachment style",
      rejectionScriptLabel: (nickname: string) => `Declining ${nickname} without hurting them`,
      rejectionAxisNoteLabel: "11-axis check",
      moneyChoresCardTitle: "Money leadership & chore split",
      coupleActionPlanCardTitle: "Suggestions Made for Us",
      coupleActionPlanForMeLabel: "For Me",
      coupleActionPlanForPartnerLabel: "For My Partner",
      coupleActionPlanTogetherLabel: "Something to Try Together",
      cfoQuestionLabel: "Who should hold the wallet? ",
      choresLabel: "[Chore split] ",
      spendingStyleLabel: "Spending style",
      cfoAxisNoteLabel: "11-axis check",
      familyBoundaryCardTitle: "Boundaries with family of origin & independence",
      inlawStressLabel: "In-law stress index",
      parentingCardTitle: "Parenting & education values",
      parentingRoleNoteLabel: "Parenting role check",
      privacyCardTitle: "A guide to respecting each other's privacy",
      myPrivacyLineLabel: "[The line I don't want crossed] ",
      partnerPrivacyLineLabel: "[The line I'll guarantee for my partner] ",
      warningCardTitle: "Home warnings & marital-fight antidotes",
      conflictTriggerLabel: "Conflict trigger",
      neglectRiskLabel: "Emotional neglect risk",
      coldWarGoldenTimeLabel: "Cold-war golden time",
      reconciliationCueLabel: "Reconciliation cheat code",
      dePrescriptionHeading: "De-escalation prescriptions — one card each",
      deIntro: (myName: string, partnerName: string) =>
        `Each card is "what ${myName} or ${partnerName} should say or do when their partner is upset."`,
      deSameTypeSuffix: " You both have the same top de-escalation type.",
      deDifferentTypeSuffix: " You each de-escalate differently.",
      deSharedNoteFallback: (myName: string, partnerName: string) =>
        `${myName} and ${partnerName} share the same de-escalation type. You tend to blow up over similar things at the same time, so whoever notices first should call a timeout.`,
      deLegacyNotice: (myName: string, partnerName: string) =>
        `This report is an older version (one card). Tap "Recreate cohabitation deep analysis" to see two separate prescription cards for ${myName} and ${partnerName}.`,
      upsetGuideTitle: (nickname: string) => `When ${nickname} gets upset`,
      upsetPointLabel: "What tends to set them off",
      resolveLabel: "Try resolving it this way",
      avoidLabel: "Avoid this",
      deEscalationCardUpsetLabel: (nickname: string) => `When ${nickname} is upset`,
      deEscalationCardArrowLabel: (partnerNickname: string) =>
        `→ ${partnerNickname}'s de-escalation prescription`,
      deEscalationPsychStateLabel: (nickname: string) => `${nickname}'s state of mind`,
      deEscalationAvoidLabel: (partnerNickname: string) =>
        `What ${partnerNickname} shouldn't do`,
      deEscalationScriptLabel: (partnerNickname: string, nickname: string) =>
        `${partnerNickname} → ${nickname} script`,
      compareTableCardTitle: "Side-by-Side Comparison",
      compareTableColMe: "Me",
      compareTableColPartner: "Partner",
      compareTableColMeaning: "What it means for your household",
      psychRadarCardTitle: "11-Axis Compatibility Radar",
      prescriptionCardTitle: "Your Household Playbook",
      upsetSectionCardTitle: "How You Each Respond When Upset",
      originStoryCardTitle: "Why You Two, of All People",
      originStoryWhyUsLabel: "Why you were drawn together",
      originStoryPositiveChangeLabel: (nickname: string) => `What ${nickname} gains from this`,
      dailyLifeMirrorCardTitle: "A Glimpse of Your Everyday Life",
      dailyLifeMirrorCharmLabel: (nickname: string) => `${nickname}'s natural charm`,
      dailyLifeMirrorSpouseTraitLabel: (nickname: string) => `The spouse ${nickname} sees`,
      dailyLifeMirrorAuthorityLabel: (nickname: string) => `${nickname}'s style after marriage`,
      deepReadCardTitle: "Perspectives & Advice",
      deepReadVoiceMeLabel: "From my perspective",
      deepReadVoicePartnerLabel: "From their perspective",
      deepReadPatternLabel: "Where instincts diverge",
      deepReadAdviceMeLabel: "Advice for me",
      deepReadAdvicePartnerLabel: "Advice for my partner",
      deepReadTogetherLabel: "Things to try together",
      part1Title: "Part 1. Why You Became a Household",
      part2Title: "Part 2. Your Household, Fully Scored",
      part3Title: "Part 3. Bedroom Chemistry & Attachment",
      part4Title: "Part 4. Home-Life DNA & the Next 3 Years",
      part5Title: "Part 5. Your Fight-Proofing Playbook",
      defaultKindLabel: "Household · Life Partnership",
    },
    layout: {
      conflictPatternLink: "See conflict pattern",
      scoreIndexEyebrow: "At a Glance",
      scoreIndexTitle: "Your scores, at a glance",
      scoreCalcAria: "How these scores are calculated",
      toggleOpenLabel: "Hide details",
      toggleClosedLabel: "See each metric in detail",
      insufficientData: "Not enough data to calculate this",
      chemistryCalcAria: "How the chemistry score is calculated",
      emotionalChemistryLabel: "Emotional chemistry",
      communicationChemistryLabel: "Communication chemistry",
      radarAria: "Two-person overlay radar chart across 11 psych axes",
      tensionAxisLegend: "Where You Clash",
      similarAxisLegend: "Where You Match",
      complementaryAxisLegend: "Where You Balance Each Other",
      radarFootnote:
        "* This is reference material measured from a behavior-based survey. Take it lightly.",
      bigGapTitle: "Axes with the biggest gap",
      similarLabel: "Similar",
      gapPrefix: "Gap ",
      gapSuffix: " pts",
      higherSideSuffix: " is higher",
      tensionAxisTag: "(clash point)",
      psychAxisLabels: {
        stimulation: "Novelty seeking",
        self_control: "Self-control",
        practicality: "Practicality",
        structure: "Planning",
        empathy: "Relational empathy",
        conflict_style: "Conflict coping",
        resilience: "Relationship resilience",
        recognition: "Need for recognition",
        energy_style: "Extraversion",
        thinking_style: "Analytical thinking",
        decision_style: "Prudence",
      },
      actionSpeechTipLabel: "* Real-life phrase tip: ",
      noPatternYet: "There isn't a clear pattern yet.",
      defaultStrengthTitle: "What you gain from this person",
      defaultWeaknessTitle: "Where you feel weaker together",
      psychMatchCardTitle: "🎯 11-axis psych match",
      tensionAxisSuffix: " · An axis you tend to clash on",
      similarAxisSuffix: " · An axis that's comfortable because you're alike",
      complementaryAxisSuffix: " · An axis where splitting roles helps",
      prescriptionWhyLabel: "🧠❤️ Why this prescription",
      prescriptionDoLabel: "✅ Try this right now (Do)",
      prescriptionDontLabel: "🚫 Never do this (Don't)",
      prescriptionCardTitle: "💊 Real-life action prescription",
    },
  },
  blueprint: {
    surveyRequired: "Please complete the survey first to see your blueprint.",
    startSurveyCta: "Start survey",
    loading: "Loading your blueprint…",
    currentTitle: "Current Patterns",
    surveyResultLabel: "(Survey results)",
    axisChartLabel: "6 Core Tendencies",
    backToBlueprint: "Back to Blueprint",
    viewEssenceProfile: "View Natural Tendencies →",
    essenceTitle: "Natural Tendencies",
    essenceBirthTimeUnknownNotice:
      "Birth time not provided — this Lite analysis excludes Saju hour signals.",
    deepExploration: "Deep exploration",
    viewCurrentProfile: "View Current Patterns (Survey Results) →",
    deepAnalysisTitle: "Deep integration analysis",
    deepAnalysisSubtitle:
      "A deep report combining your survey and birth energy.",
    checkingSurveyBirth: "Checking survey and birth info…",
    regenerating: "Generating… (1–2 min)",
    regenerate: "Regenerate",
    deepGenerate: {
      viewLoading: "Checking your saved deep analysis…",
      notGeneratedTitle: "No deep analysis in this language yet",
      notGeneratedBody: "Tap [Generate] to create the report in this language. This uses 1 credit. After that, opening it again in the same language is free.",
      otherLocaleNote: "You have a report in another language. Switch the site language to view it at no extra cost.",
      generateCta: "Generate (uses 1 credit)",
      legacyTitle: "Your earlier report",
      legacyBody: "This report was made before languages were recorded, so it is kept and shown exactly as it was. You can also create a new one in the current language. That uses 1 credit, and the earlier report stays.",
      legacyGenerateCta: "Create one in this language (uses 1 credit)",
      regenerateConfirmTitle: "Generate again?",
      regenerateConfirmBody: "This uses 1 credit. Your current report is kept, not deleted.",
      regenerateConfirmCta: "Use 1 credit and regenerate",
      cancel: "Cancel",
      noSurveyNote: "You did not take the survey, so survey-based parts (current patterns and the gap with your natural tendencies) are left out.",
    },
    backToDashboard: "Back to dashboard",
    editBirthInfo: "Edit birth info (Account)",
    creditNeededCta: "Purchase",
    generatingReportNotice: "Generating your report… this usually takes 1–2 minutes.",
    generatingPersonalTitle: "Generating your Personal Analysis",
    generatingPersonalSubtitle: "Creating your custom report. Please wait a moment.",
    alreadyGeneratingTitle: "Analysis generation already in progress",
    alreadyGeneratingSubtitle: "Your results will be displayed shortly.",
    dontCloseWindow: "Please do not close this window.",
    regeneratingOverlay: "Regenerating…",
    structuredDesignFallbackTitle: "Couldn't load the structured report design",
    structuredDesignFallbackBody:
      "Showing the plain-text version for now. Regenerate to restore the Part 01–05 layout.",
  },
  relationshipMap: {
    title: "My Relationship Map",
    subtitle: "What kinds of people show up most around me?",
    meLabel: "Me",
    emptyTitle: "Invite people and watch your Relationship Map come to life.",
    emptyCta: "Invite someone",
    inviteCtaTitle: "Invite someone",
    inviteCtaSubtitle: "Create invite link",
    addFriendMapCta: "Add friend",
    dayMasterDisclaimer: "Based on Day Masters",
    forMeLabel: "For me:",
    exploreRelationshipCta: "Explore this relationship",
    // Relationship Discovery Flow V1 — shown only for the person the map
    // was opened to focus on (PersonPreviewPanel's onExploreFree), never
    // for ordinary map browsing. No role name is hardcoded here on
    // purpose: a role can change if birth info is later corrected, so the
    // prompt stays generic and the actual role is always read live from
    // the map at view time.
    discoveryFreeAnalysisPrompt: (partnerName: string) =>
      `So what am I to ${partnerName}?`,
    discoveryFreeAnalysisCta: "See our relationship for free",
    // Relationship Discovery Flow — dual-direction role reveal at the
    // discovery step. Only used for the focused person -- both directions
    // shown together, never held back behind a click. Not used for
    // ordinary (non-focused) map browsing.
    discoveryBothRolesTitle: "What are you to each other?",
    discoveryOtherRoleSentence: (partnerName: string, roleLabel: string) =>
      `${partnerName} is your ${roleLabel}.`,
    discoveryViewerRoleSentence: (partnerName: string, roleLabel: string) =>
      `You are ${partnerName}'s ${roleLabel}.`,
    peopleMoreCount: (n: number) => `+${n} more`,
    ariaRolePlanet: (roleLabel: string, countLabel: string) =>
      `${roleLabel}, ${countLabel}`,
    personCount: (n: number) => (n === 1 ? "1 person" : `${n} people`),
    roleDirectoryLabel: (roleLabel: string) => `People in ${roleLabel}`,
    showMoreCta: (n: number) => (n === 1 ? "Show 1 more" : `Show ${n} more`),
    reportShare: {
      sectionTitle: "Want to share this analysis?",
      prompt: (name: string) => `You can share this relationship report with ${name}.`,
      explain: (name: string) =>
        `If you share it, ${name} will be able to open and read the report.`,
      shareButton: (name: string) => `Share with ${name}`,
      reassurance:
        "This report stays private unless you choose to share it.\nThey won't be notified unless you share it.",
      linkReadyTitle: "Shared. It'll show up right on their home screen.",
      copyLinkFallbackHint: "Want to send a link directly instead?",
      stopSharingCta: "Stop sharing",
      stopSharingConfirm:
        "Stop sharing this report? From now on they won't be able to open it again. This doesn't undo what they've already seen.",
      stopSharingDone: "Sharing stopped. They can no longer open this report.",
      accessDeniedTitle: "This report isn't shared with you",
      accessDeniedBody: "Only the person this report was shared with can open it.",
      authRequiredBody: "Please sign in to open this shared report.",
      createFailed: "We couldn't create a share link. Please try again.",
      notOwner: "Only the person who created this report can share it or stop sharing.",
      sourceMine: "My analysis",
      sourceShared: (name: string) => `Shared by ${name}`,
      sourceLegacy: "Earlier analysis",
      legacyNote:
        "This analysis was made before creators were recorded. It is kept and shown as it was until it's sorted out.",
      sharedNote: "You can read a shared analysis without using a credit.",
      createOwnCta: "Create my own analysis (uses 1 credit)",
    },
    mapShare: {
      cta: "Share my Relationship Map",
      previewNote: "No names are included — just role names, counts, and percentages.",
      copied: "Copied to your clipboard.",
      copyFailed: "We couldn't copy that. Please try again.",
    },
  },
  connect: {
    invitedByTitle: (name: string) => `${name} invited you to their Relationship Map.`,
    invitedByBody:
      "Answer a few quick questions and add your birth information to explore your connection.",
    startCta: "Get started",
    invalidTitle: "This link isn't valid",
    invalidBody: "This link may have expired or is incorrect. Ask them for a new one.",
    selfLinkError: "You can't connect using your own invite link.",
    someoneFallbackName: "a friend",
    pendingRequestTitle: (name: string) => `${name} would like to be added to your Relationship Map.`,
    pendingSectionTitle: "Connection requests",
    acceptCta: "Accept",
    declineCta: "Decline",
    connectedJoinerTitle: (name: string) => `You're now connected with ${name}!`,
    connectedJoinerBody: "Ready to start your analysis?",
    connectedJoinerCta: "Start analysis",
    connectedSharerTitle: (name: string) => `You're now connected with ${name}!`,
    connectedSharerBody: "They've been added to your Relationship Map — check it out now?",
    connectedSharerPrimaryCta: "View map",
    connectedSharerSecondaryCta: "Later",
    connectedReadyTitle: (name: string) => `You are connected with ${name}!`,
    connectedReadyBody:
      "You can now view your relationship with them and your own personal analysis, both free.",
    connectedJoinerViewRelationshipCta: "View our free relationship",
    connectedJoinerPersonalAnalysisCta: "My free personal analysis",
    alreadyConnectedTitle: (name: string) => `You're already friends with ${name}`,
    alreadyConnectedBody: "You two are already connected. Check out your relationship or your own analysis.",
    // Relationship Discovery Flow V1
    discoveryReadyTitle: (name: string) => `You came in through ${name}'s invite.`,
    discoveryReadyBody: "Discover what the two of you are to each other.",
    discoverRelationshipCta: "Discover our relationship",
    discoveryTitle: "You've discovered a new relationship.",
    discoveryBody: (name: string) => `Check out your relationship with ${name}.`,
    discoveryConfirmCta: "Check it out",
  },
  signupName: {
    title: "Your name",
    body: "Tell us what to call you in the app. It doesn't need to be your real name — just something that helps you recognize yourself here.",
    placeholder: "e.g. Sera",
    submitCta: "Continue",
    required: "Please enter a name.",
  },
  installApp: {
    title: "Use it like an app",
    subtitle: "Add it to your home screen to open it instantly, like an app.",
    installCta: "Add to Home Screen",
    installedLabel: "Already added to your home screen",
    unsupportedLabel: "Not supported in this browser",
    iosInstructionsTitle: "How to add it to your Home Screen",
    iosInstructionsBody:
      "Tap the Share button at the bottom of Safari, then choose \"Add to Home Screen.\"",
    iosInstructionsClose: "Got it",
  },
  startChoiceModal: {
    tag: "GET STARTED",
    title: "Where would you like to go?",
    subtitle: "Select the analysis or service menu you want.",
    personalTitle: "Personal Analysis (Recommended)",
    personalDesc: "Natural Tendencies & Current Patterns",
    relationshipTitle: "Relationship Analysis",
    relationshipDesc: "Differences & Tailored Communication Guide",
    decisionTitle: "Decision Journal",
    decisionDesc: "Connect with Yourself through Choices & Reflection",
    loginLink: "Log in with an existing account",
    buyTitle: "Browse and buy without logging in",
    buyDesc: "Every product can be bought as a guest · We show whether an account is needed before you pay",
    freeNeedsLogin: "The free trial starts after you log in",
    personalChoiceTitle: "Personal analysis",
    personalChoiceFreeTitle: "Free trial",
    personalChoiceFreeDesc: "See your basic results first with the free survey",
    personalChoiceBuyTitle: "Buy as a guest",
    personalChoiceBuyDesc: "Buy without logging in and use it right away · continue anytime from the email link",
    loginOptional: "Logging in is optional. When you log in, results are saved to your account automatically.",
  },
  decisionSample: {
    dateBadge: "2026. 03. 14 · Daily Journal",
    todayDecisionLabel: "[TODAY'S DECISION]",
    todayDecisionContext: "During an important meeting today when the other party pushed hard, instead of responding emotionally, I paused and asked a question first.",
    feelingsLabel: "[FEELINGS AT THE TIME]",
    feelingsText: "Felt impatient and frustrated at first, but ultimately maintained control of the conversation.",
    patternReflectionLabel: "[SELECTION PATTERN REFLECTION]",
    patternReflectionNote: "Remembering my core profile and slowing down my immediate reaction was the right choice. In future conflicts, I should organize my feelings first and deliver key points in 3 sentences.",
  },
  redeem: {
    metaTitle: "Redeem a code | Aha It's me!",
    pageTitle: "Redeem a code",
    pageSubtitle: "Enter a gift or tester code to unlock an analysis.",
    codeInputLabel: "Code",
    codeInputPlaceholder: "e.g. GIFT-XXXXXXXXXX",
    submitCta: "Redeem",
    submitting: "Redeeming…",
    signInPrompt: "Sign in to redeem this code.",
    successTitle: "Personal Analysis unlocked",
    successSubtitle: "You now have 1 Personal Analysis available.",
    successCta: "Start Personal Analysis",
    errorMissingCode: "Enter a code to redeem.",
    errorNotFound: "We couldn't find that code. Double-check it and try again.",
    errorInactive: "This code is no longer active.",
    errorExpired: "This code has expired.",
    errorExhausted: "This code has already been fully redeemed.",
    errorAlreadyRedeemed: "This code has already been redeemed on your account.",
    errorAlreadyRedeemedOrRevoked: "This code has already been used or is no longer valid.",
    errorCannotClaimOwnGift: "You can't redeem a gift code you created yourself.",
    errorGeneric: "We couldn't redeem this code. Please try again.",
    // Compact inline entry point inside PurchaseSelectorContent's "Have a
    // gift or promo code?" disclosure -- a secondary, small-footprint
    // alternative to the full /redeem page for the same backend. Reuses
    // codeInputPlaceholder and every errorX key above verbatim (see
    // lib/redeem/reasonCopy.ts); only the toggle/apply/applied-success
    // copy below is new, since the fuller /redeem page has no equivalent
    // (it has its own page-level title/subtitle instead).
    haveCodeToggle: "Have a gift or promo code?",
    enterCodeCta: "Enter code",
    applyCta: "Apply",
    appliedSuccessfully: "Your code was applied successfully.",
  },
};

/** Shape-only catalog (values are free strings per locale). */
/** Copy for one regional pricing card (US or KR catalog). */
export type RegionalPlanCopy = {
  name: string;
  price: string;
  period: string;
  tagline: string;
  savingsNote?: string;
  features: string[];
  /** Usage window / renewal notes shown under the feature list (e.g. "Use within 12 months"). */
  validityNotes?: string[];
  cta: string;
};

export type LongTaskNames = { me: string | null; partner: string | null };
export type LongTaskPreset = {
  estimate: string;
  /** Usual duration in seconds; drives the progress bar's pace. */
  estimateSec: number;
  title: (names: LongTaskNames) => string;
  steps: (names: LongTaskNames) => string[];
};

export type MessageCatalog = {
  longTask: {
    usually: (estimate: string) => string;
    slow: string;
    keepOpen: string;
    safeToLeave: string;
    lite: LongTaskPreset;
    liteCurrent: LongTaskPreset;
    personalDeep: LongTaskPreset;
    relationship: LongTaskPreset;
  };
  common: {
    close: string;
    creating: string;
    preparing: string;
    madeWithInfoNote: (date: string) => string;
    madeWithInfoGeneric: string;
    infoChangedSince: string;
  };
  guestInvite: {
    continueWithoutSignup: string;
    continueWithoutSignupHint: string;
    joinTitle: string;
    joinBody: string;
    nameLabel: string;
    ageConsent: string;
    privacyConsent: string;
    surveyRequired: string;
    joinCta: string;
    joining: string;
    errorUnavailable: string;
    errorConsent: string;
    errorGeneric: string;
    noDraft: string;
    connectedTitle: (name: string) => string;
    connectedTitleGeneric: string;
    keepUntil: (date: string) => string;
    saveCta: string;
    signInCta: string;
    linking: string;
    linkCta: string;
    linkFailed: string;
    paidNote: string;
    emailTitle: string;
    emailBody: string;
    emailPlaceholder: string;
    sendCode: string;
    codePlaceholder: string;
    verifyCode: string;
    emailVerified: (masked: string) => string;
    codeSent: string;
    wrongCode: string;
    recoverTitle: string;
    recoverBody: string;
    recoverSent: string;
    recoverDone: string;
  };
  nav: {
    home: string;
    dashboard: string;
    relationLab: string;
    blueprint: string;
    decision: string;
    account: string;
    pricing: string;
    about: string;
    howItWorks: string;
    faq: string;
    contact: string;
    signIn: string;
    signUp: string;
    signOut: string;
  };
  cta: {
    getStarted: string;
    startFree: string;
    continue: string;
    analyze: string;
    viewReport: string;
    back: string;
    save: string;
    cancel: string;
    learnMore: string;
  };
  survey: {
    title: string;
    next: string;
    previous: string;
    submit: string;
    completeTitle: string;
    completeBody: string;
    birthSaveFailed: string;
    birthSaveNetworkError: string;
    organizingPatternsEyebrow: string;
    organizingPatternsTitle: string;
    organizingPatternsSubtitle: string;
    saving: string;
    viewResults: string;
    birthFormIncompleteHint: string;
    goHome: string;
  };
  hub: {
    title: string;
    addFriend: string;
    empty: string;
    analyzeBasic: string;
    analyzePremium: string;
    favoritesOnly: string;
    bannerText: string;
    bannerDismiss: string;
    loadingRecords: string;
    loadFailed: string;
    emptyBlueprintRequired: string;
    emptyBlueprintRequiredSignedInHint: string;
    favoriteSaveFailed: string;
    signInRequiredForFriend: string;
    inviteCreateFailed: string;
    inviteInfoUnavailable: string;
    inviteCancelConfirm: string;
    inviteCancelFailed: string;
    inviteLinkCopied: string;
    inviteLinkCopyFailed: string;
    inviteShareTitle: string;
    inviteShareMessage: string;
    relationshipCreateFailed: string;
    relationshipCreateNetworkError: string;
    ownBirthDateCollisionWarning: string;
    pendingFriendCannotAnalyze: string;
    viewerReportMissing: string;
    friendGateEyebrow: string;
    friendGateSignedOutTitle: string;
    friendGateSignedOutBody: string;
    friendGateSignIn: string;
    friendGateBuyTitle: string;
    friendGateBuyNote: string;
    friendGateBuyCta: string;
    friendGateProfileTitle: string;
    friendGateProfileBody: string;
    friendGateProfileBodySurvey: string;
    friendGateFree: string;
    friendGateSurveyOptional: string;
    friendGateReturnNote: string;
    friendGateStartCta: string;
    profileCheckingBody: string;
    profileLookupFailedTitle: string;
    profileLookupFailedBody: string;
    profileLookupFailedRetry: string;
    friendGateBirthCta: string;
    friendGateSurveyCta: string;
    friendGateCheckFailed: string;
    renameSaveFailed: string;
    removeFriendTitle: string;
    removeFriendConfirm: (name: string) => string;
    removeFriendCta: string;
    removeFriendFailed: string;
    selectFriendFirst: string;
    analyzeCta: string;
    analyzeWithName: (name: string) => string;
    allFriendsTitle: string;
    noFriendsRegistered: string;
    sentRequestsTitle: string;
    noSentRequests: string;
    inviteWaitingTitle: string;
    inviteWaitingHintDefault: string;
    resendInvite: string;
    cancelInvite: string;
    kindPickerTitle: (partnerName: string) => string;
    kindPickerSubtitle: string;
    kindPickerSubtitlePremium: string;
    kindPickerSectionBasic: string;
    kindPickerSectionPremium: string;
    kindPickerBasicFree: string;
    kindPickerFamily: string;
    kindPickerRomantic: string;
    kindPickerFriendship: string;
    kindPickerWork: string;
    kindPickerCohabitation: string;
    perspectiveSelectLabel: string;
    parentPerspectiveTitle: string;
    parentPerspectiveSubtitle: string;
    childPerspectiveTitle: string;
    childPerspectiveSubtitle: string;
    motherLensShort: string;
    fatherLensShort: string;
    renameTitle: string;
    renamePlaceholder: string;
    renameCharCountHint: (count: number) => string;
    allAnalysisTitle: string;
    noAnalysisRecords: string;
    loadMore: string;
    addFriendAria: string;
    addFriendShort: string;
    friendListTitle: string;
    friendListSubtitle: string;
    friendListLoading: string;
    selectFriendBelowListHint: string;
    noFavoriteFriends: string;
    viewAllFriendsAria: string;
    more: string;
    renameCta: string;
    unfavorite: string;
    favorite: string;
    emptyHubAria: string;
    emptyHubBody: string;
    addFirstFriendCta: string;
    addFriendCta: string;
    selectOrAddFriendHint: string;
    recentAnalysisTitle: string;
    recentAnalysisSubtitle: string;
    noAnalysisYetHint: string;
    sharedWithMeTitle: string;
    sharedWithMeSubtitle: string;
    sharedAnalysisTitle: (kindLabel: string) => string;
    sharedAnalysisSubtitle: (partnerName: string) => string;
    reportRowPartnerLabel: (name: string) => string;
    reportRowAria: (name: string) => string;
    viewReportCta: string;
    navigatingToAnalysis: (partnerName: string) => string;
    badgeOutboundWaiting: string;
    badgeOutboundRelationship: string;
    badgeInboundRelationship: string;
    badgeOtherRelationship: string;
    badgeManualRelationship: string;
    premiumBadge: string;
    basicBadge: string;
    defaultTitle: (name: string) => string;
    partnerPrefix: (name: string) => string;
    premiumDoneStatus: string;
    basicDoneStatus: string;
    premiumIncompleteStatus: string;
    preparingStatus: string;
    viewCompletedReport: string;
    viewOtherKinds: string;
    viewOtherKindsFull: string;
    deleting: string;
    delete: string;
    copyLink: string;
    deleteRequestCta: string;
    resendInviteLink: string;
    shareInviteTitle: string;
    shareInviteText: string;
    shareCopiedNotice: string;
    shareFailedNotice: string;
    nativeShareUnavailable: string;
    shareToggleCta: string;
    shareViaKakao: string;
    shareViaSms: string;
    shareViaOtherApp: string;
    kakaoKeyMissing: string;
    kindBadgeRomantic: string;
    kindBadgeWork: string;
    kindBadgeCohabitation: string;
    kindBadgeFriendship: string;
    kindBadgeFamily: string;
    analysisLevelBasic: string;
    analysisLevelPremium: string;
  };
  report: {
    chrome: {
      summary: string;
      details: string;
      actions: string;
      loading: string;
      error: string;
      retry: string;
    };
    analyzing: string;
    analyzingHint: string;
    unknownBirthNotice: string;
    dashboardEyebrow: string;
    dashboardGreetingLead: string;
    dashboardGreetingTrail: string;
    dashboardTitleDefault: string;
    surveyCompleteBadge: string;
    essenceOnlyTitle: string;
    surveyForCurrentTitle: string;
    surveyForCurrentBody: string;
    surveyForCurrentCta: string;
    behavioralBlueprintEyebrow: string;
    actualResultBadge: string;
    chartInfoPopover: string;
    currentVsEssenceTitle: string;
    aboutChartAria: string;
    aboutChartTitle: string;
    currentStateLabel: string;
    essencePotentialLabel: string;
    currentStateAxisSummaryTitle: string;
    overallSummary: string;
    currentStateSubtitle: string;
    essenceBlueprintTitle: string;
    essenceBlueprintSubtitle: string;
    guestOpenAnalysisHint: string;
    openAnalysisHint: string;
    comingSoon: string;
    moreAnalysisTitle: string;
    moreAnalysisBody: string;
    guestNoticeTitle: string;
    guestNoticeP1Lead: string;
    guestNoticeP1Bold1: string;
    guestNoticeP1Mid: string;
    guestNoticeP1Bold2: string;
    guestNoticeP2Lead: string;
    guestNoticeP2Bold: string;
    guestNoticeSignInCta: string;
    relationshipKindNames: {
      romantic: string;
      work: string;
      cohabitation: string;
      friendship: string;
      family: string;
    };
    relationshipAnalysisTitleSuffix: string;
    viewerPartnerSeparator: string;
    partnerNameSuffix: string;
    viewerReportIdRequired: string;
    viewerQueryPlaceholder: string;
    goToRelationHub: string;
    relationshipIdNotFound: string;
    processing: string;
    viewingSavedSnapshot: string;
    viewLatestResult: string;
    createBasicAnalysis: string;
    reportReadyNotice: string;
    continuationTitle: string;
    exploreAnotherLensCta: string;
    exploreAnotherPersonCta: string;
    addSomeoneNewCta: string;
    recipientContinuationTitle: string;
    viewMyMapCta: string;
    chooseKindHint: string;
    analysisHistoryTitle: string;
    loadingReportTitle: string;
    generatingReportTitle: string;
    relationshipGeneratingTitle: string;
    relationshipGeneratingBody: string;
    relationshipAlreadyGeneratingTitle: string;
    relationshipAlreadyGeneratingBody: string;
    generatingSubtitle: (partnerName: string, kindLabel: string) => string;
    axisLabels: {
      emotional_sensitivity: string;
      communication_style: string;
      conflict_response: string;
      energy_pattern: string;
    };
    axisDifferenceHeading: string;
    axisActionHeading: string;
    legacyInsightSecond: {
      emotional_sensitivity: string;
      communication_style: string;
      conflict_response: string;
      energy_pattern: string;
    };
    legacyInsightDefault: string[];
    legacyActions: {
      emotional_sensitivity: string[];
      communication_style: string[];
      conflict_response: string[];
      energy_pattern: string[];
    };
    basicAnalysisEmpty: string;
    meFallbackLabel: string;
    partnerFallbackLabel: string;
    historyLoading: string;
    historyEmpty: string;
    historyViewingNow: string;
    historyTapToView: string;
    favoriteRemove: string;
    favoriteLabel: string;
    heartLabel: string;
    childDnaPlaybookLabel: string;
    motherLens: string;
    fatherLens: string;
    childIsViewerCheckbox: (viewerName: string) => string;
    viewerFallbackLabel: string;
    debugParentTypeLine: (parentType: string, childLabel: string) => string;
    premiumGeneratingSubtitle: string;
    premiumEmptyRomantic: string;
    premiumEmptyWork: string;
    premiumEmptyCohabitation: string;
    premiumEmptyFamily: string;
    premiumEmptyFriendship: string;
    premiumEmptyGenerateHint: string;
    premiumEmptyBuyHint: string;
    premiumEmptyFamilyHint: string;
    familySetupTitle: string;
    familySetupSubtitle: string;
    familySetupParentQuestionSelf: string;
    familySetupParentQuestionPartner: (partnerName: string) => string;
    familyStartAnalysisCta: string;
    premiumGenerateCta: (kindLabel: string) => string;
    premiumGenerating: string;
    premiumRegenerateCta: (kindLabel: string) => string;
    premiumRegenerating: string;
    premiumRegenerateHint: string;
    premiumGenerateFailed: string;
    premiumCreditExhausted: string;
    premiumBuyCta: string;
    premiumEyebrow: string;
    premiumEmptyGeneric: string;
    viewerQueryRequired: string;
    relationshipUrlInvalid: string;
    basicAnalysisFailed: string;
    basicOtherLocaleNotice: string;
    basicCreateInLocaleCta: string;
    premiumAnalysisFailedGeneric: string;
    premiumAnalysisFailedRomantic: string;
    premiumAnalysisFailedWork: string;
    premiumAnalysisFailedCohabitation: string;
    premiumAnalysisFailedFamily: string;
    premiumAnalysisFailedFriendship: string;
    premiumResultMissingGeneric: string;
    requestTimeout: string;
    premiumNetworkError: string;
    regenerateModalTitle: string;
    regenerateModalBody: string;
    regenerateModalViewSaved: string;
    regenerateModalCreateNew: string;
    regenerateModalFooterNotice: string;
    regenerateModalRefundLink: string;
  };
  onboarding: {
    birthTitle: string;
    birthSubtitle: string;
    birthDate: string;
    birthTime: string;
    birthPlace: string;
    timeUnknown: string;
    eyebrow: string;
    dateStepTitle: string;
    timeStepTitle: string;
    dateStepSubtitle: string;
    timeStepSubtitle: string;
    dateLockReasonDefault: string;
    timeConfirmedSuffix: string;
    placeLabel: string;
    placeRequiredError: string;
    skipTimeButtonLabel: string;
    unknownTimeNoticeLabel: string;
    unknownTimeNoticeBody: string;
    back: string;
    resetSuccess: string;
    resetFailed: string;
    resetting: string;
    resetConfirm: string;
    resetCta: string;
  };
  errors: {
    generic: string;
    unauthorized: string;
    notFound: string;
    forbidden: string;
    network: string;
    reportIdRequired: string;
    birthDateRequired: string;
    birthMissing: string;
    analysisFailed: string;
    relationshipSaveFailed: string;
    relationshipAnalysisFailed: string;
    generationInProgress: string;
    insufficientCredit: string;
    relationshipIdsRequired: string;
    personCoreLoadFailed: string;
    relationshipDataMissing: string;
    invalidRequest: string;
    serviceUnavailable: string;
    relationshipManualFieldsRequired: string;
    friendSurveyIncomplete: string;
    relationshipSurveyIncomplete: string;
    partnerReportCreateFailed: string;
    twoReportIdsRequired: string;
    reportsMustDiffer: string;
    birthDateCorrectionUsed: string;
    inviteInvalid: string;
    inviteCompleteFailed: string;
    inviteUnavailable: string;
    inviteExpired: string;
  };
  account: {
    title: string;
    profile: string;
    billing: string;
    eyebrow: string;
    profileLabel: string;
    billingLabel: string;
    profileSubtitle: string;
    billingSubtitle: string;
    loading: string;
    billingComingSoon: string;
    billingPlanLabel: string;
    billingPlanNameAnnual: string;
    billingPriceAnnual: string;
    billingStatusActive: string;
    billingStatusCancelScheduled: string;
    billingNextRenewalLabel: string;
    billingAccessUntilLabel: string;
    billingCancelButton: string;
    billingCancelConfirmTitle: string;
    billingCancelConfirmBody: string;
    billingCancelConfirmAction: string;
    billingCancelConfirmDismiss: string;
    billingCancelling: string;
    billingCancelScheduledNotice: (date: string) => string;
    billingCancelError: string;
    billingNoActiveMembership: string;
    billingStartCta: string;
    billingLoadError: string;
    billingPlanNameOneTime: string;
    billingPriceOneTime: string;
    billingOneTimeValidUntil: (date: string) => string;
    billingOneTimeCancelHelp: string;
    billingRefundPolicyLink: string;
    billingLegacyRecurringNote: string;
    billingRenewsOnNotice: (date: string) => string;
    backToProfile: string;
    settingsTitle: string;
    settingsSubtitle: string;
    deleteAccountHint: string;
    profileMenuLabel: string;
    deleteAccountButton: string;
    deleteAccountConfirmTitle: string;
    deleteAccountConfirmBody: string;
    deleteAccountCancel: string;
    deleteAccountConfirm: string;
    deleteAccountDeleting: string;
    deleteAccountError: string;
    deleteAccountFarewell: string;
    surveyChecking: string;
    surveyTitle: string;
    surveyCompleteBody: string;
    surveyIncompleteBody: string;
    surveyRetake: string;
    surveyStart: string;
    surveyViewResults: string;
    birthTitle: string;
    birthLoadingAccount: string;
    birthLoadingInfo: string;
    birthSessionCorrectedNotice: string;
    profileChoiceTitle: string;
    profileChoiceBirthLead: string;
    profileChoiceSurveyLead: string;
    profileChoiceCurrent: string;
    profileChoiceNone: string;
    profileChoiceUse: string;
    profileChoiceSurveyAnswered: (date: string) => string;
    profileChoiceDone: string;
    profileChoiceFailed: string;
    otherSiteCreditNote: (n: number) => string;
    otherSiteCreditLink: string;
    birthSaveFailed: string;
    birthDateCorrectionUsedNotice: string;
    birthDateSavedNotice: string;
    birthTimePlaceSavedNotice: string;
    birthNoReportSubtitle: string;
    birthGoHome: string;
    birthNoDateSubtitle: string;
    birthEnterInfo: string;
    birthEditableHintLead: string;
    birthEditableHintBold: string;
    birthEditableHintTrail: string;
    birthRegisteredInfo: string;
    birthDateLabel: string;
    birthTimeLabel: string;
    birthPlaceLabel: string;
    birthCorrectionUsedHint: string;
    birthDateEditModeHint: string;
    birthEditDateCta: string;
    birthEditAllTitle: string;
    birthEditTimePlaceTitle: string;
    birthEditHint: string;
    birthCancel: string;
    birthGoToBlueprintPreview: string;
    displayNameTitle: string;
    displayNameSubtitle: string;
    displayNamePlaceholder: string;
    displayNameSave: string;
    displayNameSaving: string;
    displayNameSaved: string;
    displayNameSaveFailed: string;
    displayNameRequired: string;
    displayNameLoading: string;
    birthFormSaveWithDate: string;
    birthFormSaveBirthInfo: string;
    birthFormSaveTimeAndPlace: string;
    birthFormDateChangeWarningLead: string;
    birthFormDateChangeWarningBold: string;
    birthFormDateChangeWarningTrail: string;
    birthFormYear: string;
    birthFormMonth: string;
    birthFormDay: string;
    birthFormDateChangedSuffix: string;
    birthFormDateIncompleteHint: string;
    birthFormAmPmAria: string;
    birthFormHourAria: string;
    birthFormMinuteAria: string;
    birthFormSkipTime: string;
    birthFormSaving: string;
    birthDisplayNotEntered: string;
    birthDisplayTimeUnknown: string;
    birthDisplayPlaceFallbackSuffix: string;
    myAccessTitle: string;
    myAccessSubtitle: string;
    myAccessPersonalLabel: string;
    myAccessRelationshipLabel: string;
    myAccessRemainingCount: (count: number) => string;
    myAccessNoneRemaining: string;
    myAccessExpiresOn: (date: string) => string;
    myAccessExpiringSoon: string;
    myAccessNoExpiry: string;
    myAccessJournalLabel: string;
    myAccessJournalUnlimitedUntil: (date: string) => string;
    myAccessJournalNormalAllowance: string;
    myAccessUsableHere: (n: number) => string;
    myAccessSharedNote: (n: number) => string;
    myAccessOtherLanguage: (n: number) => string;
    myAccessTriple: (remaining: number, total: number) => string;
    myAccessPassUntil: (date: string) => string;
    billingNoPlanKr: string;
    myAccessLoadError: string;
    myAccessGiftsTitle: string;
    myAccessGiftsSubtitle: string;
    myAccessGiftsCountAvailable: (count: number) => string;
    myAccessGiftStatusAvailable: string;
    myAccessGiftStatusClaimed: string;
    myAccessGiftStatusExpired: string;
    myAccessGiftCopyCode: string;
    myAccessGiftCopyLink: string;
    myAccessGiftCopiedCode: string;
    myAccessGiftCopiedLink: string;
    myAccessGiftsTileLabel: string;
    myAccessGiftsSendCta: string;
    myAccessGiftsModalTitle: string;
    myAccessGiftsModalRemaining: (count: number) => string;
  };
  pricing: {
    title: string;
    shellNote: string;
    metaTitle: string;
    metaDescription: string;
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroBody: string;
    popularBadge: string;
    betaNotice: string;
    regionalMetaTitle: string;
    regionalMetaDescription: string;
    regionalHeroTitleLine1: string;
    regionalHeroTitleLine2: string;
    regionalHeroBody: string;
    regionalOneTimeBadge: string;
    regionalAutoRenewBadge: string;
    selectorTitlePersonal: string;
    selectorTitleRelationship: string;
    selectorTitleAccount: string;
    selectorTitleJournal: string;
    selectorPrimaryBadge: string;
    selectorSelectedBadge: string;
    selectorBestValueBadge: string;
    selectorAlternativesHeading: string;
    selectorAlreadyHaveAccessPersonal: string;
    selectorAlreadyHaveAccessRelationship: string;
    plans: {
      personal_premium: {
        name: string;
        price: string;
        period: string;
        tagline: string;
        features: string[];
        cta: string;
      };
      relationship_premium: {
        name: string;
        price: string;
        period: string;
        tagline: string;
        features: string[];
        cta: string;
      };
      membership_beta: {
        name: string;
        price: string;
        period: string;
        tagline: string;
        features: string[];
        cta: string;
      };
      additional_relationship: {
        name: string;
        price: string;
        period: string;
        tagline: string;
        features: string[];
        cta: string;
      };
    };
    regionalPlans: {
      us_personal_premium: RegionalPlanCopy;
      us_relationship_premium: RegionalPlanCopy;
      us_insight_pass_30d: RegionalPlanCopy;
      us_annual_membership: RegionalPlanCopy;
      us_additional_relationship: RegionalPlanCopy;
      kr_personal_premium: RegionalPlanCopy;
      kr_relationship_premium: RegionalPlanCopy;
      kr_insight_pass_30d: RegionalPlanCopy;
      kr_relationship_triple: RegionalPlanCopy;
    };
  };
  faq: {
    title: string;
    body: string;
    metaTitle: string;
    metaDescription: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    title: string;
    body: string;
    metaTitle: string;
    metaDescription: string;
    emailLabel: string;
    instagramLabel: string;
    faqPrompt: string;
    faqLinkLabel: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    heroEyebrow: string;
    heroHeadline1: string;
    heroHeadline2: string;
    heroBody1: string;
    heroQuote: string;
    heroBody2: string;
    heroMission: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    whyLabel: string;
    whyHeadline1: string;
    whyHeadline2: string;
    whyBody1: string;
    whyBody2: string;
    whyStatement: string;
    whyClosingPrefix: string;
    whyClosingHighlight: string;
    whyClosingSuffix: string;
    earlyLabel: string;
    earlyHeadline1: string;
    earlyHeadline2: string;
    earlyBody1: string;
    earlyBody2: string;
    earlyStep1Number: string;
    earlyStep1Title: string;
    earlyStep1Body: string;
    earlyStep2Number: string;
    earlyStep2Title: string;
    earlyStep2Body: string;
    earlyStep3Number: string;
    earlyStep3Title: string;
    earlyStep3Body: string;
    earlyStatement: string;
    earlyBody3: string;
    pillarsLabel: string;
    pillarsHeadline: string;
    pillarsSubcopy: string;
    pillarMeTitle: string;
    pillarMeBody: string;
    pillarRelTitle: string;
    pillarRelBody: string;
    pillarDecisionTitle: string;
    pillarDecisionBody: string;
    fitLabel: string;
    fitHeadline1: string;
    fitHeadline2: string;
    fitIntro: string;
    fitQuoteLine1: string;
    fitQuoteLine2: string;
    fitQuoteLine3: string;
    fitQuestion1: string;
    fitQuestion2: string;
    fitQuestion3: string;
    fitQuestion4: string;
    fitStatement: string;
    frictionLabel: string;
    frictionHeadline1: string;
    frictionHeadline2: string;
    frictionBody1: string;
    frictionStatement1: string;
    frictionStatement2: string;
    principleLabel: string;
    principleHeadline1: string;
    principleHeadline2: string;
    principleBody: string;
    principleQuote: string;
    principleClosing: string;
    buildLabel: string;
    buildHeadline: string;
    buildStatement: string;
    buildBody: string;
    buildLine1: string;
    buildLine2: string;
    buildLine3: string;
    buildLine4: string;
    buildClosing: string;
    originLabel: string;
    originHeadline1: string;
    originHeadline2: string;
    originBody1: string;
    originBody2: string;
    originBody3: string;
    originStatement: string;
    closingBrand: string;
    closingHeadline: string;
    closingCtaPrimary: string;
    closingCtaSecondary: string;
  };
  decision: {
    categories: {
      relationship: string;
      career: string;
      finance: string;
      life: string;
      others: string;
    };
    dateRanges: {
      last7d: string;
      last30d: string;
      last90d: string;
      all: string;
    };
    allCategoriesLabel: string;
    ratingLabel: string;
    stepLabel: (n: number) => string;
    onboardingLogLabel: string;
    onboardingLogDesc: string;
    onboardingReviewLabel: string;
    onboardingReviewDesc: string;
    onboardingAnalyzeLabel: string;
    onboardingAnalyzeDesc: string;
    journalWorkflowAria: string;
    journalTitle: string;
    journalSubtitle: string;
    archiveTitle: string;
    archiveSubtitle: string;
    categoryLabel: string;
    sensitiveInfoNotice: string;
    situationLabel: string;
    situationPlaceholder: string;
    decisionFieldLabel: string;
    decisionFieldPlaceholder: string;
    feelingLabel: string;
    feelingPlaceholder: string;
    feelingHelper: string;
    reviewDateLabel: string;
    reviewDateHelper: string;
    optionalTag: string;
    reviewOutcomesTitle: string;
    reviewOutcomesSubtitle: string;
    noReviewsYet: string;
    noReviewsYetHint: string;
    noReviewsInCategory: string;
    viewAllCount: (count: number) => string;
    smartInsightsTitle: string;
    smartInsightsSubtitle: string;
    aiAnalysisTitle: string;
    aiAnalysisComingSoon: string;
    aiAnalysisComingSoonBody: string;
    reviewSummarySituationLabel: string;
    reviewSummaryDecisionLabel: string;
    reviewSummaryFeelingLabel: string;
    reviewSummaryReviewDateLabel: string;
    backToJournal: string;
    historyTitle: string;
    filterCta: string;
    newCta: string;
    statusLabel: string;
    statusAll: string;
    statusNeedsReview: string;
    statusCompleted: string;
    ratingAll: string;
    ratingHigh: string;
    ratingLow: string;
    clearFilters: string;
    noDecisionsSaved: string;
    logFirstDecision: string;
    noDecisionsMatchFilters: string;
    loadMoreCount: string;
    ratingSectionLabel: string;
    ratingScaleHelper: string;
    reviewNoteLabel: string;
    reviewNotePlaceholder: string;
    reviewedOn: (date: string) => string;
    reviewCta: string;
    statusPending: string;
    statusDotReviewed: string;
    decideWithAiAria: string;
    decideWithAiTitle: string;
    decideWithAiBadge: string;
    decideWithAiBody: string;
    decideWithAiTagline: string;
    starRatingAria: (value: number, max: number) => string;
    journalCapReachedNotice: (cap: number) => string;
    journalCapUpgradeCta: string;
    deviceMoveNotice: (n: number) => string;
    deviceMoveConfirm: string;
    deviceMoveDismiss: string;
  };
  legal: {
    backHome: string;
    eyebrow: string;
    lastUpdatedPrefix: string;
  };
  invite: {
    metaTitle: string;
    metaDescription: string;
    invalidToken: string;
    inviteMessage: string;
    inviteMessageWithInviter: (name: string) => string;
    missingTokenAlert: string;
    title: string;
    startBody: string;
    startCta: string;
    signInPrompt: string;
    signInCta: string;
    loadingFallback: string;
  };
  howItWorks: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    body: string;
    homeCta: string;
  };
  relationshipForm: {
    nameRequired: string;
    birthDateRequired: string;
    birthTimeRequired: string;
    birthPlaceRequired: string;
    surveyIncomplete: (answered: number, total: number) => string;
    fieldsRequired: string;
    responses: (answered: number, total: number) => string;
    nameLabel: string;
    namePlaceholder: string;
    birthPlacePlaceholder: string;
    birthPlaceSkip: string;
    birthDefaultNotice: string;
    calendarTypeLabel: string;
    calendarTypeSolar: string;
    calendarTypeLunar: string;
    surveyTitle: string;
    surveyModeAnswer: string;
    surveyModeSkip: string;
    surveySkippedNote: string;
    createRelationship: string;
  };
  landing: {
    heroTitle: string;
    heroSubtitle: string;
    heroSubtitleLine1: string;
    heroSubtitleLine2: string;
    heroHook: string;
    heroBody1: string;
    heroBody2: string;
    heroCtaText: string;
    philosophyEyebrow: string;
    philosophyHeadline: string;
    philosophySubheadline: string;
    philosophyPoint1: string;
    philosophyPoint1Highlight: string;
    philosophyPoint2: string;
    philosophyPoint2Highlight: string;
    philosophyPoint3: string;
    philosophyPoint3Highlight: string;
    philosophySolution: string;
    philosophyConclusion: string;
    philosophyBridge: string;
    personalEyebrow: string;
    personalExampleEyebrow: string;
    personalExampleNotice: string;
    personalHeadline: string;
    personalInnateEyebrow: string;
    personalInnateTitle: string;
    personalInnateDescLine1: string;
    personalInnateDescLine2: string;
    personalInnateDesc: string;
    personalCurrentEyebrow: string;
    personalCurrentTitle: string;
    personalCurrentDescLine1: string;
    personalCurrentDescLine2: string;
    personalRealizedTitle: string;
    personalRealizedDesc: string;
    personalGapLabel: string;
    personalGapQuote: string;
    personalGapBodyLine1: string;
    personalGapBodyLine2: string;
    personalGapBodyLine2Highlight: string;
    radarLabels: {
      structure: string;
      connection: string;
      stability: string;
      growth: string;
      adaptability: string;
      autonomy: string;
    };
    relBridgeEyebrow: string;
    relBridgeHeadline: string;
    relBridgeSupporting: string;
    relBridgePersonA: string;
    relBridgePersonB: string;
    relBridgeSampleBadge: string;
    relBridgeSampleNote: string;
    relBridgeStatement: string;
    relBridgeStatementSupporting: string;
    relBridgeHighlight: string;
    personalCta: string;
    reportsHeadline: string;
    reportsCtaLabel: string;
    reportsLoverTitle: string;
    reportsLoverDesc: string;
    reportsCoupleTitle: string;
    reportsCoupleDesc: string;
    reportsFamilyTitle: string;
    reportsFamilyDesc: string;
    reportsColleagueTitle: string;
    reportsColleagueDesc: string;
    reportsFriendTitle: string;
    reportsFriendDesc: string;
    reportsStartTitle: string;
    reportsStartDesc: string;
    reportsStartCta: string;
    frameworkEyebrow: string;
    journeyTitle: string;
    frameworkStep1Title: string;
    frameworkStep1Text: string;
    frameworkStep1Cta: string;
    frameworkStep2Title: string;
    frameworkStep2Text: string;
    frameworkStep2Cta: string;
    frameworkStep3Title: string;
    frameworkStep3Text: string;
    frameworkStep3Cta?: string;
    frameworkStep4Title: string;
    frameworkStep4Text: string;
    frameworkStep4Cta: string;
    journalEyebrow: string;
    journalHeadline: string;
    journalBody: string;
    journalCta: string;
    journalClosing: string;
    footerPhilosophy: string;
    footerDesc: string;
    footerTagline: string;
    authModalTitle: string;
    authModalBody: string;
    authModalGuestBuyLead: string;
    authModalGuestBuyCta: string;
  };
  dock: {
    home: string;
    me: string;
    lab: string;
    choice: string;
  };
  header: {
    openMenu: string;
    homeAria: string;
    signInFailedTitle: string;
    signInFailedAlert: string;
  };
  startChoice: {
    titleSignedIn: string;
    titleGuest: string;
    bodySignedIn: string;
    bodyGuest: string;
    goBlueprint: string;
    goRelationships: string;
    goDecision: string;
    startFree: string;
    later: string;
  };
  addFriend: {
    title: string;
    tabInvite: string;
    tabManual: string;
    viewSentRequests: string;
    personalLinkHeading: string;
    personalLinkLoading: string;
    resetLink: string;
    resetLinkConfirm: string;
    resetLinkDone: string;
    resetLinkFailed: string;
    personalLinkLoadFailed: string;
  };
  footer: {
    support: string;
    legal: string;
    terms: string;
    privacy: string;
    refund: string;
    copyrightSuffix: string;
    business: {
      companyLabel: string;
      companyName: string;
      ceoLabel: string;
      ceoName: string;
      bizNumberLabel: string;
      bizNumber: string;
      mailOrderLabel: string;
      mailOrderNumber: string;
      addressLabel: string;
      address: string;
      phoneLabel: string;
      phone: string;
      phoneNote: string;
      emailLabel: string;
      email: string;
      /** When set, phone + email render as one "<label>: phone / email" line. */
      supportLabel?: string;
      bizVerifyLabel: string;
    };
  };
  legalConsent: {
    ageLabel: string;
    termsLink: string;
    privacyLink: string;
    termsCheckboxLabel: string;
    privacyCheckboxLabel: string;
    privacyDetailToggle: string;
    privacyDetailPurposeLabel: string;
    privacyDetailPurpose: string;
    privacyDetailItemsLabel: string;
    privacyDetailItems: string;
    privacyDetailRetentionLabel: string;
    privacyDetailRetention: string;
    privacyDetailRefusalLabel: string;
    privacyDetailRefusal: string;
    gateHint: string;
    pageTitle: string;
    pageSubtitle: string;
    submit: string;
    saving: string;
    loading: string;
    saveError: string;
    marketingLabel: string;
    marketingLabelOptional: string;
    byContinuingPrefix: string;
    byContinuingMiddle: string;
    byContinuingSuffix: string;
  };
  aiDisclaimer: string;
  cookieBanner: {
    ariaLabel: string;
    message: string;
    accept: string;
    reject: string;
    doNotSell: string;
  };
  doNotSellPage: {
    title: string;
    body: string;
    futureChanges: string;
    questionsIntro: string;
    emailLabel: string;
    officerLabel: string;
    officerName: string;
    phoneLabel: string;
    phone: string;
    privacyPolicyLinkLabel: string;
    metaTitle: string;
    metaDescription: string;
  };
  payments: {
    usCheckoutComingSoon: string;
    guestEmailInvalid: string;
    guestCheckoutTitle: string;
    guestEmailLabel: string;
    guestEmailHint: string;
    guestConsentLabel: string;
    guestConsentRequired: string;
    guestPayCta: string;
    signInAndPayCta: string;
    guestSignupNotice: string;
    guestOrSignIn: string;
    signInRequired: string;
    tossAwaitingClaimTitle: string;
    tossAwaitingClaimBody: (email: string) => string;
    tossClaimCta: string;
    claimWorkingTitle: string;
    claimDoneTitle: string;
    claimDoneBody: string;
    claimMismatchTitle: string;
    claimMismatchBody: string;
    claimNothingTitle: string;
    claimNothingBody: string;
    goToAccount: string;
    tossAlreadyMember: string;
    tossNotConfigured: string;
    tossStartError: string;
    tossConfirmingTitle: string;
    tossConfirmingBody: string;
    tossSuccessTitle: string;
    tossSuccessBody: string;
    tossContinue: string;
    tossPendingTitle: string;
    tossPendingBody: string;
    tossBackToPricing: string;
    tossRetry: string;
    tossFailedTitle: string;
    tossFailedBody: string;
    tossCancelledTitle: string;
    tossCancelledBody: string;
    tossAutoRefundedTitle: string;
    tossAutoRefundedBody: string;
    tossAttentionTitle: string;
    tossAttentionBody: string;
    tossInvalidTitle: string;
    tossInvalidBody: string;
    loginPrompt: string;
    quickSignIn: string;
    guestSectionTitle: string;
    accountNeedNone: string;
    accountNeedRequired: string;
    guestEmailLabelGuide: string;
    guestEmailLabelWithReceipt: string;
    guestDescription: string;
    guestRequiredConsent: string;
    guestRequiredConsentMissing: string;
    refundNotice: string;
    resumeTitle: string;
    continueToPayment: string;
    memberGrantedTitle: string;
    memberGrantedBody: string;
    startAnalysisCta: string;
    guestDoneTitle: string;
    guestDoneBodyEmailSent: string;
    guestDoneBodyEmailPending: string;
    guestLinkCta: string;
    testNoGrantTitle: string;
    testNoGrantBody: string;
    claimSignedOutTitle: string;
    claimSignUpCta: string;
    claimSignInCta: string;
    claimNoPrefillBody: string;
    claimTestNotAllowedTitle: string;
    claimTestNotAllowedBody: string;
    claimLinkExpiredNotice: string;
    claimNewLinkCta: string;
    claimNewLinkRequested: string;
    guestPurchaseEmailMasked: (email: string) => string;
    claimSignedOutBody: (email: string) => string;
    accountLink: {
      relationshipTitle: string;
      relationshipBody: string;
      tripleExtra: string;
      passTitle: string;
      passBody: string;
      passEnds: (date: string) => string;
      membershipTitle: string;
      membershipBody: string;
      emailLine: (masked: string) => string;
      emailLineNoMask: string;
      primaryCta: string;
      secondaryCta: string;
      footerNoCharge: string;
      footerFree: string;
      mismatchTitle: string;
      mismatchBody: (masked: string) => string;
      mismatchBodyNoMask: string;
      switchAccountCta: string;
      linkedRelationshipTitle: string;
      linkedRelationshipBody: string;
      linkedPassTitle: string;
      linkedPassBody: string;
      linkedCtaRelationship: string;
      linkedCtaPass: string;
    };
    prePurchase: {
      noticePersonal: string;
      noticeRelationship: string;
      noticeRelationshipSingle: string;
      noticePass: string;
      noticeMembership: string;
      loginRecommend: string;
      loginRecommendPersonal: string;
      emailHint: string;
      backToChoice: string;
      accountProductNotice: string;
      signInAndBuyCta: string;
      guestBuyCta: string;
    };
    guestUse: {
      modalDescription: string;
      successBodySent: string;
      successBodyPending: string;
      successBodyDevice: string;
      useCtaFromSuccess: string;
      useLaterCta: string;
      testPurchaseNote: string;
      mailStatusSent: string;
      mailStatusPending: string;
      mailStatusFailed: string;
      successBodyThanks: string;
      useLaterNote: string;
      mailCheckCode: (code: string) => string;
      verifyTitle: string;
      verifyBody: string;
      startOnDevice: string;
      sendCode: string;
      resendCode: string;
      codeLabel: string;
      verifyCta: string;
      codeMismatch: string;
      codeLocked: string;
      codeExpired: string;
      codeTooMany: string;
      codeSendFailed: string;
      linkExpiredNotice: string;
      lookupTitle: string;
      lookupBody: string;
      lookupCta: string;
      lookupDone: string;
      lookupTooMany: string;
      inputTitle: string;
      inputCta: string;
      surveyEyebrow: string;
      surveyEyebrowRequired: string;
      surveyIntroTitle: string;
      surveyIntroBody: string;
      surveyIntroBodyRequired: string;
      surveyStart: string;
      surveySkip: string;
      surveySkipWarning: string;
      surveyKeep: string;
      surveyBackToBirth: string;
      surveySkippedNote: string;
      surveyTakeNow: string;
      inputBody: string;
      surveyNeeded: string;
      generateTitle: string;
      generateBody: string;
      generateCta: string;
      editInput: string;
      generateFailed: string;
      generateInProgress: string;
      saveBanner: string;
      saveSignUp: string;
      saveSignIn: string;
      saveNow: string;
      saveMismatch: string;
      savedTitle: string;
      savedBody: string;
      openReport: string;
      linkedTitle: string;
      linkedBody: string;
      expiredTitle: string;
      expiredBody: string;
      notAvailableTitle: string;
      notAvailableBody: string;
      codeSentTo: (email: string) => string;
      linkReadyBody: (email: string) => string;
      retentionNote: (email: string) => string;
    };
    guestRelationship: {
      meTitle: string;
      meNameLabel: string;
      partnerTitle: string;
      partnerNameLabel: string;
      partnerBody: string;
      kindLabel: string;
      kinds: Record<"romantic" | "cohabitation" | "friendship" | "work" | "family", string>;
      familyParentLabel: string;
      familyMother: string;
      familyFather: string;
      familyChildLabel: string;
      familyChildMe: string;
      familyChildPartner: string;
      consentLabel: string;
      consentBody: string;
      consentRequired: string;
      nextCta: string;
      saveCta: string;
      back: string;
      invalidInput: string;
      generateTitle: string;
      generateBody: string;
      summaryMe: string;
      summaryPartner: string;
      summaryKind: string;
      surveyNone: string;
      surveyDone: string;
      generateCta: string;
      editInput: string;
      generatingBody: string;
      generateFailed: string;
      generateInProgress: string;
      saveBanner: string;
      savedBody: string;
      openReport: string;
      inviteNote: string;
      retentionNote: (date: string) => string;
    };
    guestEmail: {
      useNext: string;
      useNextRelationship: string;
      subject: string;
      testSubjectPrefix: string;
      testBanner: string;
      testAmountSuffix: string;
      heading: string;
      greeting: string;
      productLabel: string;
      amountLabel: string;
      purchasedAtLabel: string;
      validityLabel: string;
      validityFallback: string;
      notYetGranted: string;
      accountRequired: string;
      claimCta: string;
      linkExpiry: string;
      refundLabel: string;
      receiptLabel: string;
      footer: string;
      stepsTitle: string;
      refundTitle: string;
      useIntro: string;
      useCta: string;
      useSteps: string[];
      useStorage: string;
      useStorageRelationship: string;
      useLinkExpiry: string;
      accountIntro: string;
      accountCta: string;
      accountStep1: string;
      accountStep2: string;
      accountOnce: string;
      plans: Record<string, { next: string; refund: string }>;
    };
  };
  paymentRefund: {
    checkboxLabel: string;
    refundPolicyLinkLabel: string;
    requiredHint: string;
    processing: string;
    betaSandboxSuccess: string;
    betaSandboxError: string;
    checkoutNeedsReview: string;
  };
  birthForm: {
    heading: string;
    subtitle: string;
    eyebrow: string;
    dateLabel: string;
    timeLabel: string;
    placeLabel: string;
    yearLabel: string;
    monthLabel: string;
    dayLabel: string;
    dateConfirmed: (date: string) => string;
    dateIncomplete: string;
    timeUnknownNotice: string;
    amLabel: string;
    pmLabel: string;
    timeRangeHint: string;
    skipTime: string;
    placeUnknownNoticeLabel: string;
    placeUnknownNoticeBody: string;
    placeNeededHint: string;
    enterPlaceManually: string;
    skipPlace: string;
    placePlaceholder: string;
    placeSelectPrompt: string;
    placeSearchPrompt: string;
    placeSearchNoResults: string;
  };
  relationshipDrilldown: {
    romantic: {
      eyebrow: string;
      gradeBadge: (grade: string) => string;
      scoreSourceNote: string;
      chemistryCardTitle: string;
      compareCardTitleFallback: string;
      compareCardIntro: string;
      comparisonAspectColumn: string;
      comparisonAspectLabels: {
        "감정 표현": string;
        "갈등 반응": string;
        "애정 언어": string;
        "스트레스 패턴": string;
        "의사결정": string;
        "소통 방식": string;
      };
      fallbackActionTitleDefault: string;
      fallbackActionTitlesA: readonly string[];
      fallbackActionTitlesB: readonly string[];
      natureCardTitle: string;
      psychMatchCardTitle: string;
      psychMatchIntro: string;
      part1Title: string;
      part2Title: string;
      part3Title: string;
      part4Title: string;
      part5Title: string;
      dynamicsCardTitle: string;
      dynamicsBalanceLabel: string;
      dynamicsRecoveryLabel: string;
      framesCardTitle: string;
      framesReassuranceLabel: string;
      framesRolePlayLabel: string;
      specialCardTitle: string;
      specialWhyLabel: string;
      strengthWeaknessCardTitle: string;
      hiddenHeartsCardTitle: string;
      hiddenHeartsMutualGiftLabel: string;
      hiddenHeartPanelLabel: (name: string) => string;
      conflictCardTitleFallback: string;
      conflictColumnLabel: string;
      conflictBadLineColumn: string;
      conflictGoodLineColumn: string;
      actionCardTitle: string;
      actionGuideLabel: (name: string) => string;
      actionDiaryLabel: string;
      actionStarterPrefix: string;
      timelineCardTitle: string;
      shareFormulaFallback: string;
      scoreLabelAffinity: string;
      scoreLabelChemistry: string;
      scoreLabelSensitivity: string;
    };
    work: {
      eyebrow: string;
      gradeBadge: (grade: string) => string;
      scoreLabelFit: string;
      scoreLabelSynergy: string;
      scoreLabelRisk: string;
      dnaCardTitle: string;
      dnaWorkStyleLabel: string;
      dnaInnerStandardLabel: string;
      dnaCharacterLabel: string;
      contributionStyleLabel: string;
      mixFitCardTitle: string;
      workStyleLabel: (name: string) => string;
      communicationFitLabel: string;
      reportingStyleFitLabel: string;
      respectCardTitle: string;
      boundaryLabel: (name: string) => string;
      breakBoundaryFitLabel: string;
      rolesCardTitle: string;
      myWeaponsLabel: (name: string) => string;
      roleWeaponsLabel: (nickname: string) => string;
      handoffLabel: (nickname: string) => string;
      noHandoffNote: string;
      idealRolesCardTitle: string;
      idealRolesLabel: string;
      idealDeptsLabel: string;
      upsetCardTitle: string;
      upsetTitle: (nickname: string) => string;
      upsetSignalLabel: string;
      upsetDoLabel: string;
      upsetAvoidLabel: string;
      feedbackCushionLabel: string;
      warningCardTitle: string;
      conflictTriggerLabel: string;
      compareTableCardTitle: string;
      compareTableColMe: string;
      compareTableColPartner: string;
      compareTableColMeaning: string;
      loopStrengthLabel: string;
      loopFrictionLabel: string;
      weeklyCheckInTitle: string;
      deepReadVoiceMeLabel: string;
      deepReadVoicePartnerLabel: string;
      deepReadPatternLabel: string;
      deepReadAdviceMeLabel: string;
      deepReadAdvicePartnerLabel: string;
      deepReadTogetherLabel: string;
      defaultKindLabel: string;
      part1Title: string;
      part2Title: string;
      part3Title: string;
      part4Title: string;
      part5Title: string;
    };
    family: {
      gradeBadge: (grade: string) => string;
      scoreLabelBond: string;
      scoreLabelSynergy: string;
      scoreLabelFriction: string;
      relationshipIndexCardTitle: string;
      relationshipIndexSafeDistanceLabel: string;
      talentStudyTypeLabel: string;
      talentWealthVesselLabel: string;
      dnaCardTitle: string;
      dnaLayerLabel: string;
      dnaLayerHint: string;
      dnaCommunicationLabel: string;
      dnaHiddenSensitivityLabel: string;
      dnaEnergyLabel: string;
      dnaHiddenGeniusLabel: string;
      destinyCardTitle: string;
      destinyLayerLabel: string;
      destinyLayerHint: string;
      harmonyLabel: string;
      favoritismRiskLabel: string;
      parentLensLayerLabel: string;
      parentLensLayerHint: string;
      growthTunnelCardTitle: string;
      growthLayerLabel: string;
      growthLayerHint: string;
      familyRoleCardTitle: string;
      familyRoleDescriptionLabel: string;
      filialFrequencyCardTitle: string;
      focusAreasPrefix: string;
      filialRewardCardTitle: string;
      filialLayerLabel: string;
      filialLayerHint: string;
      deEscalationCardTitle: string;
      deEscalationLayerLabel: string;
      deEscalationLayerHint: string;
      whenAngryLabel: string;
      avoidLabel: string;
      contactWaitLabel: string;
      childFallback: string;
      parentFallback: string;
      compareTableCardTitle: string;
      compareTableColParent: string;
      compareTableColChild: string;
      compareTableColMeaning: string;
      householdRolesCardTitle: string;
      householdRolesSelfLabel: (name: string) => string;
      householdRolesPartnerLabel: (name: string) => string;
      householdRolesComplementLabel: string;
      householdRolesTensionLabel: string;
      psychRadarCardTitle: string;
      deepReadCardTitle: string;
      deepReadVoiceParentLabel: string;
      deepReadVoiceChildLabel: string;
      deepReadPatternLabel: string;
      deepReadAdviceParentLabel: string;
      deepReadAdviceChildLabel: string;
      deepReadTogetherLabel: string;
      prescriptionCardTitle: string;
      prescriptionLayerLabel: string;
      prescriptionLayerHint: string;
      part2Title: string;
      part3Title: string;
      part4Title: string;
      part5Title: string;
      defaultKindLabel: string;
    };
    friendship: {
      gradeBadge: (grade: string) => string;
      scoreLabelChemistry: string;
      scoreLabelBanter: string;
      scoreLabelRisk: string;
      dnaCardTitle: string;
      positionLabel: string;
      guardianCharacterLabel: string;
      banterLabel: string;
      batteryLabel: string;
      privateSideLabel: string;
      soulmateCardTitle: string;
      playMoneyCardTitle: string;
      treasurerLabel: string;
      optimalHangoutLabel: string;
      hiddenFlowCardTitle: string;
      travelStyleLabel: string;
      travelPlannerLabel: string;
      travelFlexibleLabel: string;
      counselingStyleLabel: string;
      breakupGuideCardTitle: string;
      deEscalationCardTitle: string;
      compareTableCardTitle: string;
      compareTableColMe: string;
      compareTableColPartner: string;
      compareTableColMeaning: string;
      psychRadarCardTitle: string;
      deepReadCardTitle: string;
      deepReadVoiceMeLabel: string;
      deepReadVoicePartnerLabel: string;
      deepReadPatternLabel: string;
      deepReadAdviceMeLabel: string;
      deepReadAdvicePartnerLabel: string;
      deepReadTogetherLabel: string;
      part1Title: string;
      part2Title: string;
      part3Title: string;
      part4Title: string;
      part5Title: string;
      defaultKindLabel: string;
    };
    cohabitation: {
      eyebrow: string;
      gradeBadge: (grade: string) => string;
      scoreLabelRomanticFit: string;
      scoreLabelLifeSynergy: string;
      scoreLabelHomeRisk: string;
      dnaCardTitle: string;
      dnaValuesLabel: string;
      dnaPrivateSelfLabel: string;
      dnaEnergyLabel: string;
      dnaEnergyAxisNoteLabel: string;
      dnaFamilyIdentityLabel: string;
      weatherCardTitle: string;
      bedroomCardTitle: string;
      bedroomChemistryLabel: string;
      bedroomMatrixLabel: string;
      bedroomProfileTitle: (nickname: string) => string;
      bedroomStaminaLabel: string;
      bedroomStaminaPrecisionNoteLabel: string;
      bedroomFantasyLabel: string;
      bedroomMannerLabel: string;
      bedroomFrequencyLabel: string;
      sleepPrescriptionLabel: string;
      attachmentStyleLabel: string;
      rejectionScriptLabel: (nickname: string) => string;
      rejectionAxisNoteLabel: string;
      moneyChoresCardTitle: string;
      coupleActionPlanCardTitle: string;
      coupleActionPlanForMeLabel: string;
      coupleActionPlanForPartnerLabel: string;
      coupleActionPlanTogetherLabel: string;
      cfoQuestionLabel: string;
      choresLabel: string;
      spendingStyleLabel: string;
      cfoAxisNoteLabel: string;
      familyBoundaryCardTitle: string;
      inlawStressLabel: string;
      parentingCardTitle: string;
      parentingRoleNoteLabel: string;
      privacyCardTitle: string;
      myPrivacyLineLabel: string;
      partnerPrivacyLineLabel: string;
      warningCardTitle: string;
      conflictTriggerLabel: string;
      neglectRiskLabel: string;
      coldWarGoldenTimeLabel: string;
      reconciliationCueLabel: string;
      dePrescriptionHeading: string;
      deIntro: (myName: string, partnerName: string) => string;
      deSameTypeSuffix: string;
      deDifferentTypeSuffix: string;
      deSharedNoteFallback: (myName: string, partnerName: string) => string;
      deLegacyNotice: (myName: string, partnerName: string) => string;
      upsetGuideTitle: (nickname: string) => string;
      upsetPointLabel: string;
      resolveLabel: string;
      avoidLabel: string;
      deEscalationCardUpsetLabel: (nickname: string) => string;
      deEscalationCardArrowLabel: (partnerNickname: string) => string;
      deEscalationPsychStateLabel: (nickname: string) => string;
      deEscalationAvoidLabel: (partnerNickname: string) => string;
      deEscalationScriptLabel: (partnerNickname: string, nickname: string) => string;
      compareTableCardTitle: string;
      compareTableColMe: string;
      compareTableColPartner: string;
      compareTableColMeaning: string;
      psychRadarCardTitle: string;
      prescriptionCardTitle: string;
      upsetSectionCardTitle: string;
      originStoryCardTitle: string;
      originStoryWhyUsLabel: string;
      originStoryPositiveChangeLabel: (nickname: string) => string;
      dailyLifeMirrorCardTitle: string;
      dailyLifeMirrorCharmLabel: (nickname: string) => string;
      dailyLifeMirrorSpouseTraitLabel: (nickname: string) => string;
      dailyLifeMirrorAuthorityLabel: (nickname: string) => string;
      deepReadCardTitle: string;
      deepReadVoiceMeLabel: string;
      deepReadVoicePartnerLabel: string;
      deepReadPatternLabel: string;
      deepReadAdviceMeLabel: string;
      deepReadAdvicePartnerLabel: string;
      deepReadTogetherLabel: string;
      part1Title: string;
      part2Title: string;
      part3Title: string;
      part4Title: string;
      part5Title: string;
      defaultKindLabel: string;
    };
    layout: {
      conflictPatternLink: string;
      scoreIndexEyebrow: string;
      scoreIndexTitle: string;
      scoreCalcAria: string;
      toggleOpenLabel: string;
      toggleClosedLabel: string;
      insufficientData: string;
      chemistryCalcAria: string;
      emotionalChemistryLabel: string;
      communicationChemistryLabel: string;
      radarAria: string;
      tensionAxisLegend: string;
      similarAxisLegend: string;
      complementaryAxisLegend: string;
      radarFootnote: string;
      bigGapTitle: string;
      similarLabel: string;
      gapPrefix: string;
      gapSuffix: string;
      higherSideSuffix: string;
      tensionAxisTag: string;
      psychAxisLabels: {
        stimulation: string;
        self_control: string;
        practicality: string;
        structure: string;
        empathy: string;
        conflict_style: string;
        resilience: string;
        recognition: string;
        energy_style: string;
        thinking_style: string;
        decision_style: string;
      };
      actionSpeechTipLabel: string;
      noPatternYet: string;
      defaultStrengthTitle: string;
      defaultWeaknessTitle: string;
      psychMatchCardTitle: string;
      tensionAxisSuffix: string;
      similarAxisSuffix: string;
      complementaryAxisSuffix: string;
      prescriptionWhyLabel: string;
      prescriptionDoLabel: string;
      prescriptionDontLabel: string;
      prescriptionCardTitle: string;
    };
  };
  blueprint: {
    surveyRequired: string;
    startSurveyCta: string;
    loading: string;
    currentTitle: string;
    surveyResultLabel: string;
    axisChartLabel: string;
    backToBlueprint: string;
    viewEssenceProfile: string;
    essenceTitle: string;
    essenceBirthTimeUnknownNotice: string;
    deepExploration: string;
    viewCurrentProfile: string;
    deepAnalysisTitle: string;
    deepAnalysisSubtitle: string;
    checkingSurveyBirth: string;
    regenerating: string;
    regenerate: string;
    deepGenerate: {
      viewLoading: string;
      notGeneratedTitle: string;
      notGeneratedBody: string;
      otherLocaleNote: string;
      generateCta: string;
      legacyTitle: string;
      legacyBody: string;
      legacyGenerateCta: string;
      regenerateConfirmTitle: string;
      regenerateConfirmBody: string;
      regenerateConfirmCta: string;
      cancel: string;
      noSurveyNote: string;
    };
    backToDashboard: string;
    editBirthInfo: string;
    creditNeededCta: string;
    generatingReportNotice: string;
    generatingPersonalTitle: string;
    generatingPersonalSubtitle: string;
    alreadyGeneratingTitle: string;
    alreadyGeneratingSubtitle: string;
    dontCloseWindow: string;
    regeneratingOverlay: string;
    structuredDesignFallbackTitle: string;
    structuredDesignFallbackBody: string;
  };
  relationshipMap: {
    title: string;
    subtitle: string;
    meLabel: string;
    emptyTitle: string;
    emptyCta: string;
    inviteCtaTitle: string;
    inviteCtaSubtitle: string;
    addFriendMapCta: string;
    dayMasterDisclaimer: string;
    forMeLabel: string;
    exploreRelationshipCta: string;
    discoveryFreeAnalysisPrompt: (partnerName: string) => string;
    discoveryFreeAnalysisCta: string;
    discoveryBothRolesTitle: string;
    discoveryOtherRoleSentence: (partnerName: string, roleLabel: string) => string;
    discoveryViewerRoleSentence: (partnerName: string, roleLabel: string) => string;
    peopleMoreCount: (n: number) => string;
    ariaRolePlanet: (roleLabel: string, countLabel: string) => string;
    personCount: (n: number) => string;
    roleDirectoryLabel: (roleLabel: string) => string;
    showMoreCta: (n: number) => string;
    reportShare: {
      sectionTitle: string;
      prompt: (name: string) => string;
      explain: (name: string) => string;
      shareButton: (name: string) => string;
      reassurance: string;
      linkReadyTitle: string;
      copyLinkFallbackHint: string;
      stopSharingCta: string;
      stopSharingConfirm: string;
      stopSharingDone: string;
      accessDeniedTitle: string;
      accessDeniedBody: string;
      authRequiredBody: string;
      createFailed: string;
      notOwner: string;
      sourceMine: string;
      sourceShared: (name: string) => string;
      sourceLegacy: string;
      legacyNote: string;
      sharedNote: string;
      createOwnCta: string;
    };
    mapShare: {
      cta: string;
      previewNote: string;
      copied: string;
      copyFailed: string;
    };
  };
  connect: {
    invitedByTitle: (name: string) => string;
    invitedByBody: string;
    startCta: string;
    invalidTitle: string;
    invalidBody: string;
    selfLinkError: string;
    someoneFallbackName: string;
    pendingRequestTitle: (name: string) => string;
    pendingSectionTitle: string;
    acceptCta: string;
    declineCta: string;
    connectedJoinerTitle: (name: string) => string;
    connectedJoinerBody: string;
    connectedJoinerCta: string;
    connectedSharerTitle: (name: string) => string;
    connectedSharerBody: string;
    connectedSharerPrimaryCta: string;
    connectedSharerSecondaryCta: string;
    connectedReadyTitle: (name: string) => string;
    connectedReadyBody: string;
    connectedJoinerViewRelationshipCta: string;
    connectedJoinerPersonalAnalysisCta: string;
    alreadyConnectedTitle: (name: string) => string;
    alreadyConnectedBody: string;
    discoveryReadyTitle: (name: string) => string;
    discoveryReadyBody: string;
    discoverRelationshipCta: string;
    discoveryTitle: string;
    discoveryBody: (name: string) => string;
    discoveryConfirmCta: string;
  };
  signupName: {
    title: string;
    body: string;
    placeholder: string;
    submitCta: string;
    required: string;
  };
  installApp: {
    title: string;
    subtitle: string;
    installCta: string;
    installedLabel: string;
    unsupportedLabel: string;
    iosInstructionsTitle: string;
    iosInstructionsBody: string;
    iosInstructionsClose: string;
  };
  startChoiceModal: {
    tag: string;
    title: string;
    subtitle: string;
    personalTitle: string;
    personalDesc: string;
    relationshipTitle: string;
    relationshipDesc: string;
    decisionTitle: string;
    decisionDesc: string;
    loginLink: string;
    buyTitle: string;
    buyDesc: string;
    freeNeedsLogin: string;
    personalChoiceTitle: string;
    personalChoiceFreeTitle: string;
    personalChoiceFreeDesc: string;
    personalChoiceBuyTitle: string;
    personalChoiceBuyDesc: string;
    loginOptional: string;
  };
  decisionSample: {
    dateBadge: string;
    todayDecisionLabel: string;
    todayDecisionContext: string;
    feelingsLabel: string;
    feelingsText: string;
    patternReflectionLabel: string;
    patternReflectionNote: string;
  };
  redeem: {
    metaTitle: string;
    pageTitle: string;
    pageSubtitle: string;
    codeInputLabel: string;
    codeInputPlaceholder: string;
    submitCta: string;
    submitting: string;
    signInPrompt: string;
    successTitle: string;
    successSubtitle: string;
    successCta: string;
    errorMissingCode: string;
    errorNotFound: string;
    errorInactive: string;
    errorExpired: string;
    errorExhausted: string;
    errorAlreadyRedeemed: string;
    errorAlreadyRedeemedOrRevoked: string;
    errorCannotClaimOwnGift: string;
    errorGeneric: string;
    haveCodeToggle: string;
    enterCodeCta: string;
    applyCta: string;
    appliedSuccessfully: string;
  };
};
