import { Post, User } from "./types";

export const MOCK_USER: User = {
  id: "u1",
  name: "Elena Vance",
  handle: "elenav_studio",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDI6lere7cWYdoKRzRfbhsja2eKrCxeXxeyH04bNmKDe0VEdMvclzVNUZ_vB8ZN-myv47jGKF-ydknuapi0eOf3kyv_hHvpC3tPtZ96fYiiGLesvDtTiUMn1rzSpiyTw1o7rdxk08lehKkREjDqDXqp-n5mnUFJBpgu5PZ2gOeMW2fSKbTH-AcDVxMyv44Ssa0A4nSOkTJftmRsHUNYUnLGsGPOjYs0jJgmxmsRB-PUU74ZAs6UqXIO-morR_EpO33QJMWtV-vOwN6",
  bio: "Creative Director & Digital Artist. Exploring the intersection of brutalist architecture and organic minimalism. Sharing moments of inspiration from Berlin and beyond. ✨",
  followers: "12.4k",
  following: "842",
  likes: "98.5k",
  verified: true,
};

export const MOCK_POSTS: Post[] = [
  {
    id: "p1",
    title: "10 Minimalist Architecture spots in Tokyo you can't miss",
    content: "Tokyo's architecture is a masterclass in precision and negative space...",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA41JMgrw5alVTLbn2Zrh1E_CipTIx427hGgKrtDCdfYhn6x-Lt4qydQBccf6Syf-FCtn38yg2y4xKMtZH85J9cEFqlYqQr3y-6Q5o00AwosYNzdfRnngQYN018dB2L50uzqYTcxFWwdwCBYvQ7_DviowAetX8kOfRm2kg52SceIGua-0cDtH7TawyjXdIu8lgINNoZz0Pp_IGf1_bfnU915PTBHDNDs6G8PnEiwF7vSaQOTJs7bvKoqEDA4hyBGxgn82IeU1OiYkKY",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA41JMgrw5alVTLbn2Zrh1E_CipTIx427hGgKrtDCdfYhn6x-Lt4qydQBccf6Syf-FCtn38yg2y4xKMtZH85J9cEFqlYqQr3y-6Q5o00AwosYNzdfRnngQYN018dB2L50uzqYTcxFWwdwCBYvQ7_DviowAetX8kOfRm2kg52SceIGua-0cDtH7TawyjXdIu8lgINNoZz0Pp_IGf1_bfnU915PTBHDNDs6G8PnEiwF7vSaQOTJs7bvKoqEDA4hyBGxgn82IeU1OiYkKY",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDNsSdNgm-0Vypu5s94ZARzuUYNr77qmCu9_MNroBGXtBzog8bvsb5ZQL1HanAkj3DKTs_sQrjFvhmCOv0hC_tYJ-7jm-Cqy6c9vUlWNZPDapbIZFua7pRmCHDa9g3-rCzo_0kiF43DLbdw_ucILPQzfBxEOetANjnK8NTSxCW-rIfR7aTZWLxQbuHwn_hDLteeJgM87a08OQgAHDWAaQ9DB3tDehPGu_cpaXwAlCXDD-h2sJNQVagfmUu-A-eq1bUu82PVQXVW7ov8",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzaX8zGBMiIY4HUZCxebGilEV-jWIyWntEZ7b81acCjf2l8TnrVjmawHq6WLiRIi1Vj6oV-QyILnv-yyjLBGtLYbGG4qEtHD0JhqpR5N-t56FjMRMJoNs5wfVdRaDiAQ4JHyLkWS8focVJJGOVVrcrBo_D0Lp4zu35pFycnfeVptscnMJbI2CC0z7yliATCrNuL7gvSVc54KTZYgLnVT175yFcncreFdT3QiseSgGsFboFA-_yyvztc-VMlltz1wSEopN-4m5f6-Mw"
    ],
    author: {
      id: "u2",
      name: "DesignExplorer",
      handle: "design_explorer",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXX9NHRzDOejCZAh_C1K7VSH5IOdB9csOcoWPH4SHnCk5SUOsVNGgjE2LdsXuLpMesFyXEUhPSFWa64wweh1cPWKaVH21bUsrBOH4qDOEI7D6NkGEzhjsvjsil8xUX5nxaKSLGTMAb55Rhj9L05I2pHsv-DC_lvYLPDKW9_JOH7TlGiUAQ5cVQmj4NtYVA3SBCQqvuBhOg5ELuIk98C3XmJmeZfIHelAXH4vnjStt98cJUt2xDHq2Uaqkd4wJdpkjNdTryEuk8FMwo",
      followers: "5k",
      following: "200",
      likes: "10k",
      isFollowing: true
    },
    likes: "1.2k",
    comments: 42,
    tags: ["architecture", "minimalism", "tokyo"],
    timestamp: "2h ago",
    location: "Tokyo, Japan"
  },
  {
    id: "p2",
    title: "Misty Mornings in the Cascades",
    content: "The fog was so thick you could almost touch it. A truly spiritual experience.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNsSdNgm-0Vypu5s94ZARzuUYNr77qmCu9_MNroBGXtBzog8bvsb5ZQL1HanAkj3DKTs_sQrjFvhmCOv0hC_tYJ-7jm-Cqy6c9vUlWNZPDapbIZFua7pRmCHDa9g3-rCzo_0kiF43DLbdw_ucILPQzfBxEOetANjnK8NTSxCW-rIfR7aTZWLxQbuHwn_hDLteeJgM87a08OQgAHDWAaQ9DB3tDehPGu_cpaXwAlCXDD-h2sJNQVagfmUu-A-eq1bUu82PVQXVW7ov8",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDNsSdNgm-0Vypu5s94ZARzuUYNr77qmCu9_MNroBGXtBzog8bvsb5ZQL1HanAkj3DKTs_sQrjFvhmCOv0hC_tYJ-7jm-Cqy6c9vUlWNZPDapbIZFua7pRmCHDa9g3-rCzo_0kiF43DLbdw_ucILPQzfBxEOetANjnK8NTSxCW-rIfR7aTZWLxQbuHwn_hDLteeJgM87a08OQgAHDWAaQ9DB3tDehPGu_cpaXwAlCXDD-h2sJNQVagfmUu-A-eq1bUu82PVQXVW7ov8",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzaX8zGBMiIY4HUZCxebGilEV-jWIyWntEZ7b81acCjf2l8TnrVjmawHq6WLiRIi1Vj6oV-QyILnv-yyjLBGtLYbGG4qEtHD0JhqpR5N-t56FjMRMJoNs5wfVdRaDiAQ4JHyLkWS8focVJJGOVVrcrBo_D0Lp4zu35pFycnfeVptscnMJbI2CC0z7yliATCrNuL7gvSVc54KTZYgLnVT175yFcncreFdT3QiseSgGsFboFA-_yyvztc-VMlltz1wSEopN-4m5f6-Mw"
    ],
    author: {
      id: "u3",
      name: "Clara_Travels",
      handle: "clara_travels",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdo4bAJTRA4l6Oc1P_hNUnT0A7Eo4U9FA0qdhxnwThVisQHRWA34-MwYrO7SD0FqKb2jspc9CXeoh8JGYaLulE-U1R1tlHr2GM4kbMll9WChgqHmSOnAZ8AkzAVSiI42M0E-lfwvlInE_76xw3vFhuhCZ0Fzi8EUeh2lC5I0XY5OEViRwg7-5756Uxuzy0r3g5gRmSmJqlTwrnh7q8Bx_IAfBpYtQAH7or9ZIw44ELzgZJYEZ5UWO_O_cTAY9iFG03Hb2bDOuLAkWL",
      followers: "8k",
      following: "400",
      likes: "25k",
      isFollowing: true
    },
    likes: "3.4k",
    comments: 108,
    tags: ["travel", "nature", "misty"],
    timestamp: "5h ago",
    location: "Cascades, WA"
  },
  {
    id: "p3",
    title: "Minimalist Study: Curated Pulses",
    content: "Each item on my desk serves a dual purpose: functional necessity and visual calm.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-1lLhBT06gXtOjBO5rhK0GGXxGZeeCVO0_J3zbFHEYSuOdA-ln-HkWIsXo_OlNKkvxl3UukX8J_yf9P-PX6_Nc-7OaBhaAZvonozQk1Nr3NyfVXQg7sdgDW4O7CJl-01iGABdO37yrF5ZxWjAuxrfqeQyipZYNnx6cicNgGLEcKGnlJ9ppbgbQmynkY1M8cZnti3g6FwB_7zGS_p7g98EDTALI0R3bMmtzmG_vSjKrshcNuUD-3qjPhnPhLFXIwOhxzCP0MbxzcFk",
    author: MOCK_USER,
    likes: "1.2k",
    comments: 42,
    tags: ["design", "minimalism", "workspace"],
    timestamp: "1d ago",
    location: "Berlin, Germany"
  },
  {
    id: "p4",
    title: "Alpine Silence",
    content: "Jagged snow-capped mountain peaks against a clear blue sky.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8dqT1JVY53MCjySTUJPuik_ONQn2kC41tlHYqIUC3VGTyEHGOzJaW92xH7tVSRvQIeFLafmXZsxGfVZ8ldYzyp8cL4i5T-pxJny12MdA8QwqTVPZoofdglV9JG_dRqPrEwlZI3Rmsz67JnY18pBejLBMNXp0p-at-vZaVb49J04hJ7u8jZZ_xqXz12_ETuFZtz-A-z_64kqeIwRXJ7FLc3tDXvTrpKG42VQmsHWkqxVWRnjR4niv1torBeQyn08_HQGG7hp8pb3C1",
    author: MOCK_USER,
    likes: "892",
    comments: 15,
    tags: ["mountains", "nature", "alpine"],
    timestamp: "2d ago"
  },
  {
    id: "p5",
    title: "Neon Nights: Cyberpunk Tokyo",
    content: "Tokyo at night with glowing neon signs and vibrant colors.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzaX8zGBMiIY4HUZCxebGilEV-jWIyWntEZ7b81acCjf2l8TnrVjmawHq6WLiRIi1Vj6oV-QyILnv-yyjLBGtLYbGG4qEtHD0JhqpR5N-t56FjMRMJoNs5wfVdRaDiAQ4JHyLkWS8focVJJGOVVrcrBo_D0Lp4zu35pFycnfeVptscnMJbI2CC0z7yliATCrNuL7gvSVc54KTZYgLnVT175yFcncreFdT3QiseSgGsFboFA-_yyvztc-VMlltz1wSEopN-4m5f6-Mw",
    author: {
      id: "u4",
      name: "MetaV_Studio",
      handle: "metav_studio",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9s8bNirI4jJKyeucczvkZjfqtCNYpnRM7-x0fANDMBSaL_kIjJMjRwSEENVk9DFoMtrO0KEQWoadusi0bYhEm8jadnzrBD47VeqxRyFzmTMJqa2Apmyr_yTJWUNTm2TG8RNaW4XMkCA02Kky0OTZxMqRJTd5q2yiwZN0ogMAM-rEZbd2FcXojQPXTbrARa9UmxZSnJiFYzL-Ci9XgKOkqYK0w-UW7HoYWGJ_fm3k1ssYHZ6RpC4UPDHseH1AdoHUIO4LJkvNF7qaN",
      followers: "12k",
      following: "100",
      likes: "50k"
    },
    likes: "4.5k",
    comments: 89,
    tags: ["cyberpunk", "tokyo", "neon"],
    timestamp: "3h ago"
  }
];
