import { supabase } from './supabaseClient';
import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  Trophy,
  Lock,
  Unlock,
  Map as MapIcon,
  List,
  Heart,
  Sparkles,
  X,
  Camera,
  Send,
  Trash2,
  Move,
  ArrowUp,
  ArrowDown,
  Globe,
  Download,
  Award,
  ChevronRight,
  LogOut,
  Users,
  Edit3,
  ZoomIn
} from 'lucide-react';

// ============================================================================
// 1. BILINGUAL DICTIONARY & STORYTELLING STEPS (Default: English)
// ============================================================================
const I18N = {
  en: {
    appName: 'Whispering Things',
    storySteps: [
      {
        badge: '01 • Origin',
        lines: [
          'Every worn object holds a quiet memory.',
          'Scratches and faded edges are proof of a life lived together.'
        ]
      },
      {
        badge: '02 • Philosophy',
        lines: [
          'Here, things are not priced in money.',
          'They find their next home through a heartfelt 50-word vow.'
        ]
      },
      {
        badge: '03 • How to Use',
        lines: [
          '1. Offer a keepsake and share its story & wear.',
          '2. Whisper a 50-word vow to adopt someone else’s item.'
        ]
      },
      {
        badge: '04 • Gentle Reminder',
        lines: [
          'Identities stay anonymous until an owner chooses to entrust.',
          'Please participate with genuine sincerity and care.'
        ]
      }
    ],
    nextStep: 'Next',
    enterVillage: 'Enter the Village',
    skipIntro: 'Skip',
    selectResidentTitle: 'Who is walking into the village?',
    continueAs: 'Continue as',
    existingResidents: 'Returning Villagers',
    orCreateNew: 'Or create a new villager',
    yourName: 'Your Name (Secret until entrusted)',
    yourAge: 'Age',
    yourBio: 'A quiet note about yourself (optional)',
    chooseAvatar: 'Choose your villager portrait',
    joinVillage: 'Join Village',
    mapTab: 'Village Map',
    listTab: 'All Keepsakes',
    listItemBtn: '+ Offer Keepsake',
    liveBoard: 'Entrusted',
    adminMode: 'Admin',
    profileTitle: 'My Villager Journal',
    myKeepsakes: 'My Offered Keepsakes',
    myVows: 'My Written Vows',
    switchVillager: 'Switch Villager',
    priceZero: '$0 • Vow Only',
    vowsCount: 'vows',
    entrustedBadge: 'Entrusted',
    openBadge: 'Open for Vows',
    wearCloseUp: 'Wear & Story Close-up',
    storyLabel: 'Why it is looking for a new home',
    seeTranslation: 'See translation',
    hideTranslation: 'Hide translation',
    translating: 'Translating...',
    vowsHeader: 'Anonymous Vows',
    noVowsYet: 'No vows whispered yet. Be the first to leave a 50-word promise.',
    writeVowPlaceholder: 'Write a sincere 50-word vow or story for how you will care for this item...',
    addPhotoOptional: 'Add photo (optional)',
    submitVow: 'Whisper Vow',
    ownerCannotBidNote: 'You offered this keepsake. Read the vows below or edit your post anytime.',
    editKeepsakeBtn: 'Edit Post',
    saveChangesBtn: 'Save Changes',
    cancelBtn: 'Cancel',
    entrustBtn: 'Entrust Keepsake',
    entrustedTo: 'Entrusted to',
    anonymousBidder: 'Villager',
    ageLabel: 'Age',
    resonate: 'Resonate',
    winnerBanner: 'Keepsake Entrusted & Identity Revealed',
    entrustModalTitle: 'Entrust This Keepsake',
    entrustModalDesc: 'Once entrusted, it leaves the map and stays archived in All Keepsakes with both identities revealed.',
    whyChooseLabel: 'What moved you most? (For UX research log)',
    reasons: [
      'Sincere emotional promise',
      'They truly need this item',
      'The attached photo spoke to me',
      'Shared appreciation for its wear'
    ],
    confirmEntrust: 'Confirm & Reveal Identity',
    reopenEntrustBtn: 'Reopen (Admin)',
    newModalTitle: 'Offer a Cherished Item',
    editModalTitle: 'Edit Your Keepsake',
    itemTitleLabel: 'Item Name',
    itemTitlePlaceholder: 'e.g., 1998 Olympus Film Camera',
    companionTimeLabel: 'Time Spent Together',
    companionTimePlaceholder: 'e.g., 3 years of rainy commutes',
    itemStoryLabel: 'Its Story & Wear (50 words max)',
    itemStoryPlaceholder: 'Tell the village about its scratches, memories, and why you are passing it on...',
    mainPhotoLabel: 'Main Photo',
    scarPhotoLabel: 'Wear / Scar Close-up (Optional)',
    publishBtn: 'Place in Village',
    leaderboardTitle: 'Entrusted Keepsakes Log',
    leaderboardEmpty: 'No keepsakes have been entrusted yet.',
    researchBtn: 'Research Data',
    researchTitle: 'UX Experiment Telemetry & Logs',
    exportCsv: 'Export CSV',
    adminPinTitle: 'Admin Access',
    adminPinDesc: 'Enter 4-digit passcode to move or remove items.',
    unlockBtn: 'Unlock',
    adminBanner: 'Admin Mode Active: Tap Move on a keepsake, then tap anywhere on the map to relocate it.',
    moveHereHint: 'Tap anywhere on the village map to place this keepsake here.',
    statusPending: 'Awaiting Owner',
    statusWon: 'Entrusted to You!',
    statusClosed: 'Entrusted to Another'
  },
  zh: {
    appName: 'Whispering Things 低語之物',
    storySteps: [
      {
        badge: '01 • 起源',
        lines: [
          '每一件陪伴許久的舊物，都藏著一段安靜的記憶。',
          '身上的刮痕與磨損，是你們一起生活過的證明。'
        ]
      },
      {
        badge: '02 • 理念',
        lines: [
          '在這裡，物品不用金錢標價。',
          '它們透過一則 50 字以內的真摯誓言，尋找下一位主人。'
        ]
      },
      {
        badge: '03 • 使用方式',
        lines: [
          '1. 刊登一件舊物，分享它的故事與歲月痕跡。',
          '2. 匿名寫下 50 字誓言，向物主承諾你會如何珍惜它。'
        ]
      },
      {
        badge: '04 • 溫柔提醒',
        lines: [
          '在物主決定託付之前，所有競標者都保持匿名。',
          '請帶著真心誠意參與這場器物交接。'
        ]
      }
    ],
    nextStep: '下一步',
    enterVillage: '走進村莊',
    skipIntro: '略過',
    selectResidentTitle: '今天是哪位村民來到村莊？',
    continueAs: '繼續以原本身分進入：',
    existingResidents: '已入住的村民',
    orCreateNew: '或建立一位新村民',
    yourName: '你的名字（託付前保持匿名）',
    yourAge: '年齡',
    yourBio: '一句話形容現在的自己（選填）',
    chooseAvatar: '選擇你的村民頭像',
    joinVillage: '加入村莊',
    mapTab: '村莊地圖',
    listTab: '所有舊物',
    listItemBtn: '＋ 刊登舊物',
    liveBoard: '託付榜單',
    adminMode: '管理員',
    profileTitle: '我的村民日誌',
    myKeepsakes: '我刊登的舊物',
    myVows: '我留下的誓言',
    switchVillager: '切換村民角色',
    priceZero: '$0 • 僅限誓言交換',
    vowsCount: '則誓言',
    entrustedBadge: '已託付',
    openBadge: '開放競標中',
    wearCloseUp: '磨損與故事特寫',
    storyLabel: '為什麼想為它尋找新主人',
    seeTranslation: '查看翻譯',
    hideTranslation: '隱藏翻譯',
    translating: '翻譯中...',
    vowsHeader: '匿名誓言留言',
    noVowsYet: '還沒有人留下誓言，成為第一個為它寫下 50 字承諾的人吧。',
    writeVowPlaceholder: '寫下 50 字以內的真摯誓言，告訴物主你會如何珍惜它...',
    addPhotoOptional: '附上照片（選填）',
    submitVow: '送出誓言',
    ownerCannotBidNote: '這是你刊登的舊物，你可以閱讀下方誓言，或隨時編輯內容與照片。',
    editKeepsakeBtn: '編輯貼文',
    saveChangesBtn: '儲存修改',
    cancelBtn: '取消',
    entrustBtn: '託付給他',
    entrustedTo: '已託付給',
    anonymousBidder: '匿名村民',
    ageLabel: '歲',
    resonate: '共鳴',
    winnerBanner: '舊物已正式託付 • 身分揭曉',
    entrustModalTitle: '確認託付這件舊物',
    entrustModalDesc: '確認託付後，舊物會從地圖上隱去，但仍保存在「所有舊物」清單中供大家隨時回顧。',
    whyChooseLabel: '是什麼打動了你？（UX 實驗紀錄用）',
    reasons: [
      '對方的承諾最真誠動人',
      '他看起來最需要這件物品',
      '他附上的照片打動了我',
      '他懂得欣賞這件物品的歲月痕跡'
    ],
    confirmEntrust: '確認託付並揭曉身分',
    reopenEntrustBtn: '撤銷結算（管理員）',
    newModalTitle: '刊登一件有故事的舊物',
    editModalTitle: '編輯你的舊物貼文',
    itemTitleLabel: '物品名稱',
    itemTitlePlaceholder: '例如：1998 富士底片相機',
    companionTimeLabel: '陪伴時間',
    companionTimePlaceholder: '例如：陪我走過 3 年通勤路',
    itemStoryLabel: '它的故事與磨損（50 字以內）',
    itemStoryPlaceholder: '聊聊它身上的刮痕、回憶，以及為什麼想送出它...',
    mainPhotoLabel: '物品主照片',
    scarPhotoLabel: '磨損／瑕疵特寫（選填）',
    publishBtn: '放進村莊市集',
    leaderboardTitle: '已託付舊物即時榜單',
    leaderboardEmpty: '目前還沒有舊物完成託付。',
    researchBtn: '研究數據',
    researchTitle: 'UX 實驗行為數據後台',
    exportCsv: '匯出 CSV',
    adminPinTitle: '管理員權限',
    adminPinDesc: '輸入 4 位數密碼以移動或刪除刊登項目。',
    unlockBtn: '解鎖',
    adminBanner: '管理員模式已開啟：點擊舊物上的移動按鈕，再點擊地圖任意處即可重新擺放位置。',
    moveHereHint: '請點擊村莊地圖上的任意位置來放置這件舊物。',
    statusPending: '等待物主決定',
    statusWon: '已託付給你！',
    statusClosed: '已託付給其他村民'
  }
};

// ============================================================================
// 2. MINIMALIST BOTANICAL VILLAGER PORTRAITS (16 SVG AVATARS)
// ============================================================================
const AVATARS = [
  { id: 0, bg: '#E6F4EA', skin: '#FDE6D8', hair: '#2D3748', style: 'short' },
  { id: 1, bg: '#FEF3C7', skin: '#F6D5B8', hair: '#744210', style: 'bun' },
  { id: 2, bg: '#E0E7FF', skin: '#E2B49A', hair: '#1A202C', style: 'curly' },
  { id: 3, bg: '#FCE7F3', skin: '#FDE6D8', hair: '#9B2C2C', style: 'bob' },
  { id: 4, bg: '#CCFBF1', skin: '#C68B6B', hair: '#1A202C', style: 'short' },
  { id: 5, bg: '#F3E8FF', skin: '#FDE6D8', hair: '#4A5568', style: 'glasses' },
  { id: 6, bg: '#FFEDD5', skin: '#F6D5B8', hair: '#2D3748', style: 'cap' },
  { id: 7, bg: '#E0F2FE', skin: '#A0694B', hair: '#1A202C', style: 'curly' },
  { id: 8, bg: '#ECFCCB', skin: '#FDE6D8', hair: '#5F370E', style: 'bob' },
  { id: 9, bg: '#FAE8FF', skin: '#E2B49A', hair: '#2D3748', style: 'bun' },
  { id: 10, bg: '#F1F5F9', skin: '#F6D5B8', hair: '#718096', style: 'glasses' },
  { id: 11, bg: '#FEF9C3', skin: '#8D5538', hair: '#1A202C', style: 'short' },
  { id: 12, bg: '#FFE4E6', skin: '#FDE6D8', hair: '#742A2A', style: 'cap' },
  { id: 13, bg: '#D1FAE5', skin: '#C68B6B', hair: '#2D3748', style: 'bob' },
  { id: 14, bg: '#E0E7FF', skin: '#F6D5B8', hair: '#2B6CB0', style: 'bun' },
  { id: 15, bg: '#F5F5F4', skin: '#FDE6D8', hair: '#1C1917', style: 'glasses' }
];

function VillagerAvatar({ index = 0, size = 40, className = '' }) {
  const a = AVATARS[index % AVATARS.length];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={`rounded-full shrink-0 border border-stone-200 shadow-2xs ${className}`}
    >
      <rect width="48" height="48" fill={a.bg} />
      <path d="M10 46 C10 36, 38 36, 38 46" fill="#FFFFFF" opacity="0.85" />
      <circle cx="24" cy="23" r="10" fill={a.skin} />
      {a.style === 'short' && (
        <path d="M14 21 C14 12, 34 12, 34 21 C32 16, 16 16, 14 21 Z" fill={a.hair} />
      )}
      {a.style === 'bun' && (
        <>
          <circle cx="24" cy="10" r="5" fill={a.hair} />
          <path d="M14 21 C14 13, 34 13, 34 21 C30 17, 18 17, 14 21 Z" fill={a.hair} />
        </>
      )}
      {a.style === 'bob' && (
        <path d="M12 27 C12 12, 36 12, 36 27 L33 27 C33 17, 15 17, 15 27 Z" fill={a.hair} />
      )}
      {a.style === 'curly' && (
        <path
          d="M13 22 C11 18, 14 12, 19 12 C22 10, 26 10, 29 12 C34 12, 37 18, 35 22 C33 17, 15 17, 13 22 Z"
          fill={a.hair}
        />
      )}
      {a.style === 'cap' && (
        <>
          <path d="M14 19 C14 12, 34 12, 34 19 Z" fill="#2F855A" />
          <rect x="14" y="18" width="24" height="2.5" rx="1.2" fill="#22543D" />
        </>
      )}
      {a.style === 'glasses' && (
        <>
          <path d="M14 20 C14 13, 34 13, 34 20 Z" fill={a.hair} />
          <circle cx="20" cy="23" r="3.2" fill="none" stroke="#1C1917" strokeWidth="1.3" />
          <circle cx="28" cy="23" r="3.2" fill="none" stroke="#1C1917" strokeWidth="1.3" />
          <line x1="23.2" y1="23" x2="24.8" y2="23" stroke="#1C1917" strokeWidth="1.3" />
        </>
      )}
      <circle cx="20" cy="23" r="1.3" fill="#1C1917" />
      <circle cx="28" cy="23" r="1.3" fill="#1C1917" />
      <path d="M21.5 27.5 Q24 29.5 26.5 27.5" fill="none" stroke="#1C1917" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

// ============================================================================
// 3. RANDOMIZED VILLAGE NPC POOL (3-7 per visit) + ROAMING CATS & DOGS
// ============================================================================
const NPC_POOL = [
  {
    id: 'npc-1',
    name: 'Elder Pip',
    avatar: 10,
    lines: {
      en: ['Excited to see what stories arrive today!', 'Every scratch remembers a journey.'],
      zh: ['好期待今天會有什麼新舊物出現啊！', '每一道刮痕都記得一段旅程。']
    }
  },
  {
    id: 'npc-2',
    name: 'Weaver Mochi',
    avatar: 3,
    lines: {
      en: ['A 50-word promise weighs more than gold.', 'Take your time reading each keepsake story.'],
      zh: ['五十個字的真心承諾比黃金還重呢。', '慢慢讀一讀每件舊物背後的故事吧。']
    }
  },
  {
    id: 'npc-3',
    name: 'Courier Bean',
    avatar: 6,
    lines: {
      en: ['Ready to deliver a keepsake to its new home!', 'I wonder who will adopt the next treasure?'],
      zh: ['隨時準備好把信物送到新主人手上！', '不曉得下一件寶物會託付給誰呢？']
    }
  },
  {
    id: 'npc-4',
    name: 'Potter Olive',
    avatar: 1,
    lines: {
      en: ['Mended cracks make a cup even warmer.', 'Have you left a vow yet?'],
      zh: ['修補過的裂痕讓杯子變得更有溫度。', '你今天留下誓言了嗎？']
    }
  },
  {
    id: 'npc-5',
    name: 'Archivist Reed',
    avatar: 5,
    lines: {
      en: ['I love seeing old things find second lives.', 'Sincerity always shines through 50 words.'],
      zh: ['最喜歡看到舊東西找到第二段生命了。', '真誠的心意在五十字裡藏不住。']
    }
  },
  {
    id: 'npc-6',
    name: 'Baker Clover',
    avatar: 13,
    lines: {
      en: ['Fresh bread and warm stories in the plaza!', 'Say hi to the village cats and dogs!'],
      zh: ['廣場上有剛出爐的麵包和溫暖的故事！', '記得跟村裡的小貓小狗打聲招呼喔！']
    }
  },
  {
    id: 'npc-7',
    name: 'Botanist Fern',
    avatar: 8,
    lines: {
      en: ['The trees grow greener with every kind vow.', 'Something heartfelt is waiting under the oaks.'],
      zh: ['每多一則善良的誓言，村裡的樹就更綠了。', '橡樹下好像有很有故事的信物呢。']
    }
  }
];

function CatSprite({ color = '#44403C' }) {
  return (
    <svg width="26" height="22" viewBox="0 0 26 22" className="drop-shadow-2xs">
      {/* Tail */}
      <path d="M4 14 Q1 8 5 6" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="12" cy="14" rx="7" ry="5" fill={color} />
      {/* Head & Ears */}
      <circle cx="18" cy="10" r="4.5" fill={color} />
      <polygon points="14.5,7 15.5,2.5 18,6" fill={color} />
      <polygon points="18.5,6 21,2.5 21.8,7" fill={color} />
      {/* Eyes */}
      <circle cx="17" cy="9.8" r="0.8" fill="#FEF3C7" />
      <circle cx="19.8" cy="9.8" r="0.8" fill="#FEF3C7" />
    </svg>
  );
}

function DogSprite({ color = '#D97706' }) {
  return (
    <svg width="28" height="22" viewBox="0 0 28 22" className="drop-shadow-2xs">
      {/* Wagging tail */}
      <path d="M5 12 L2 7" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      {/* Body */}
      <rect x="6" y="10" width="13" height="7" rx="3.5" fill={color} />
      {/* Legs */}
      <line x1="9" y1="16" x2="9" y2="20" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="16" x2="16" y2="20" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      {/* Head & Floppy Ear */}
      <circle cx="20" cy="9" r="4.8" fill={color} />
      <ellipse cx="18" cy="10" rx="1.6" ry="3.2" fill="#78350F" />
      <circle cx="21.5" cy="8.2" r="0.9" fill="#1C1917" />
      <circle cx="24.2" cy="9.5" r="1.1" fill="#1C1917" />
    </svg>
  );
}

// ============================================================================
// 4. SAMPLE ARTIFACT ILLUSTRATION
// ============================================================================
const SAMPLE_CAMERA_MAIN =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
  <rect width="600" height="400" fill="#EFECE6"/>
  <rect x="140" y="115" width="320" height="190" rx="22" fill="#292524"/>
  <rect x="140" y="115" width="320" height="52" rx="14" fill="#D6D3D1"/>
  <rect x="180" y="96" width="54" height="22" rx="6" fill="#A8A29E"/>
  <circle cx="300" cy="215" r="68" fill="#1C1917" stroke="#E7E5E4" stroke-width="10"/>
  <circle cx="300" cy="215" r="42" fill="#0C4A6E" opacity="0.85"/>
  <circle cx="286" cy="201" r="12" fill="#FFFFFF" opacity="0.35"/>
  <rect x="385" y="130" width="44" height="22" rx="4" fill="#44403C"/>
  <path d="M162 270 L195 288" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
  <text x="300" y="355" font-family="sans-serif" font-size="16" fill="#78716C" text-anchor="middle">1998 Vintage 35mm Film Camera (Brass Scuff on Bottom Left)</text>
</svg>`);

const SAMPLE_CAMERA_SCAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#292524"/>
  <path d="M70 190 L260 110 L330 145" stroke="#D97706" stroke-width="8" fill="none" stroke-linecap="round"/>
  <circle cx="200" cy="150" r="95" fill="none" stroke="#FBBF24" stroke-width="3" stroke-dasharray="10 8"/>
  <text x="200" y="268" font-family="sans-serif" font-size="14" fill="#FDE68A" text-anchor="middle">Close-up: Brass edge exposed from 3 years of travel</text>
</svg>`);

const INITIAL_ARTIFACTS = [
  {
    id: 'art-sample-1',
    title: '1998 Vintage 35mm Film Camera',
    companionTime: '3 years of rainy commutes & train trips',
    story:
      'Found this brass-body camera at a flea market in Kyoto. The bottom corner has a warm brass scuff from hitting stone steps, and the shutter still clicks like a heartbeat. Hoping someone will keep shooting film with it.',
    mainPhoto: SAMPLE_CAMERA_MAIN,
    scarPhoto: SAMPLE_CAMERA_SCAR,
    ownerId: 'user-founder',
    ownerName: 'Hana',
    ownerAge: 24,
    ownerAvatar: 1,
    x: 48,
    y: 48,
    createdAt: Date.now() - 86400000,
    entrustedToVowId: null,
    entrustReason: '',
    vows: [
      {
        id: 'vow-sample-1',
        bidderId: 'user-demo-2',
        bidderName: 'Leo',
        bidderAge: 23,
        bidderAvatar: 4,
        text: 'I am taking a solo train trip across the coast next month and want to document quiet morning stations on real film instead of my phone.',
        photo: null,
        resonates: 4,
        createdAt: Date.now() - 43200000
      },
      {
        id: 'vow-sample-2',
        bidderId: 'user-demo-3',
        bidderName: 'Maya',
        bidderAge: 25,
        bidderAvatar: 8,
        text: '我一直想幫外婆的花園拍一卷底片，這道黃銅刮痕非常有溫度，我會好好清潔鏡頭並把洗出來的第一張照片寄給你！',
        photo: null,
        resonates: 6,
        createdAt: Date.now() - 21600000
      }
    ]
  }
];

// ============================================================================
// 5. IMAGE COMPRESSION & TRANSLATION HELPERS
// ============================================================================
function compressImageFile(file, maxDim = 800) {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

async function translateText(text, targetLang) {
  const pair = targetLang === 'zh' ? 'en|zh-TW' : 'zh-TW|en';
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${pair}`
    );
    const data = await res.json();
    if (data?.responseData?.translatedText) {
      return data.responseData.translatedText;
    }
  } catch (err) {
    // Offline fallback
  }
  return targetLang === 'zh' ? `[翻譯預覽] ${text}` : `[Translated] ${text}`;
}

function countWords(str) {
  const trimmed = str.trim();
  if (!trimmed) return 0;
  const cjk = (trimmed.match(/[\u4e00-\u9fa5]/g) || []).length;
  const nonCjk = trimmed
    .replace(/[\u4e00-\u9fa5]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return cjk + nonCjk;
}

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Default Language: English
  const [lang, setLang] = useState('en');
  const t = I18N[lang];

  // Screen flow: 'start' (step-by-step origin & guide) | 'character' | 'village'
  const [screen, setScreen] = useState('start');
  const [storyStepIdx, setStoryStepIdx] = useState(0);

  // Persistent Villagers & Active User (Synced with Supabase Cloud)
  const [villagers, setVillagers] = useState(() => {
    try {
      const saved = localStorage.getItem('wt_villagers_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('wt_current_user_v1');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // New villager form state
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');
  const [newBio, setNewBio] = useState('');
  const [newAvatar, setNewAvatar] = useState(0);

  // Artifacts state (Synced with Supabase Cloud)
  const [artifacts, setArtifacts] = useState(() => {
    try {
      const saved = localStorage.getItem('wt_artifacts_v1');
      return saved ? JSON.parse(saved) : INITIAL_ARTIFACTS;
    } catch {
      return INITIAL_ARTIFACTS;
    }
  });

  const [cloudStatus, setCloudStatus] = useState('syncing'); // 'syncing' | 'connected' | 'offline'
  const [cloudErrorMsg, setCloudErrorMsg] = useState('');
  const isRemoteUpdateRef = React.useRef(false);
  const hasLoadedCloudRef = React.useRef(false);
  const lastUpdatedAtRef = React.useRef('');
  const isPushingRef = React.useRef(false);
  const deletedArtifactIdsRef = React.useRef(new Set());
  const deletedVowIdsRef = React.useRef(new Set());
  const activeUserIdRef = React.useRef(currentUser?.id || '');
  const isAdminRef = React.useRef(false);
  const explicitEntrustMutationsRef = React.useRef(new Map()); // artifactId -> { entrustedToVowId, entrustReason }

  useEffect(() => {
    activeUserIdRef.current = currentUser?.id || '';
  }, [currentUser]);

  // Strict Non-Destructive Merge:
  // 1) Never lets one user overwrite another user's post fields, coordinates, or status.
  // 2) Never auto-entrusts an open post from stale local cache — cloud entrustment status is authoritative
  //    unless the owner/admin explicitly triggered an entrust/reopen action in this session.
  // 3) Vows are union-merged by ID so concurrent comments never vanish or overwrite each other.
  const mergeArtifactsSafe = (
    cloudList,
    localList,
    deletedArts = new Set(),
    deletedVows = new Set(),
    explicitEntrustMap = new Map()
  ) => {
    const map = new Map();
    const order = [];

    (Array.isArray(cloudList) ? cloudList : []).forEach((item) => {
      if (!item || !item.id || deletedArts.has(item.id)) return;
      map.set(item.id, { ...item, vows: Array.isArray(item.vows) ? [...item.vows] : [] });
      order.push(item.id);
    });

    (Array.isArray(localList) ? localList : []).forEach((localItem) => {
      if (!localItem || !localItem.id || deletedArts.has(localItem.id)) return;
      if (!map.has(localItem.id)) {
        // Brand-new post created locally that hasn't reached cloud yet
        map.set(localItem.id, {
          ...localItem,
          vows: Array.isArray(localItem.vows) ? [...localItem.vows] : []
        });
        order.unshift(localItem.id);
      } else {
        const cloudItem = map.get(localItem.id);

        // Union-merge vows by ID (append-only unless explicitly deleted by Admin)
        const vowMap = new Map();
        const vowOrder = [];
        (Array.isArray(cloudItem.vows) ? cloudItem.vows : []).forEach((v) => {
          if (!v || !v.id || deletedVows.has(v.id)) return;
          vowMap.set(v.id, { ...v });
          vowOrder.push(v.id);
        });
        (Array.isArray(localItem.vows) ? localItem.vows : []).forEach((lv) => {
          if (!lv || !lv.id || deletedVows.has(lv.id)) return;
          if (!vowMap.has(lv.id)) {
            vowMap.set(lv.id, { ...lv });
            vowOrder.unshift(lv.id);
          } else {
            const ev = vowMap.get(lv.id);
            vowMap.set(lv.id, {
              ...ev,
              resonates: Math.max(ev.resonates || 0, lv.resonates || 0)
            });
          }
        });

        // Only allow local post edits if current user is the post's owner or active Admin
        const canEditContent =
          (activeUserIdRef.current && cloudItem.ownerId === activeUserIdRef.current) ||
          isAdminRef.current;

        // Entrustment state: cloud is authoritative unless explicitly changed in this session
        let finalEntrustedId = cloudItem.entrustedToVowId || null;
        let finalEntrustReason = cloudItem.entrustReason || '';
        if (explicitEntrustMap.has(localItem.id)) {
          const override = explicitEntrustMap.get(localItem.id);
          finalEntrustedId = override.entrustedToVowId;
          finalEntrustReason = override.entrustReason;
        }

        map.set(localItem.id, {
          ...cloudItem,
          ...(canEditContent
            ? {
                title: localItem.title,
                companionTime: localItem.companionTime,
                story: localItem.story,
                mainPhoto: localItem.mainPhoto,
                scarPhoto: localItem.scarPhoto,
                x: localItem.x,
                y: localItem.y
              }
            : {}),
          entrustedToVowId: finalEntrustedId,
          entrustReason: finalEntrustReason,
          vows: vowOrder.map((vid) => vowMap.get(vid))
        });
      }
    });

    return order.map((id) => map.get(id)).filter(Boolean);
  };

  const mergeVillagersSafe = (cloudList, localList) => {
    const map = new Map();
    (Array.isArray(cloudList) ? cloudList : []).forEach((v) => {
      if (v && v.id) map.set(v.id, v);
    });
    (Array.isArray(localList) ? localList : []).forEach((v) => {
      if (v && v.id && !map.has(v.id)) map.set(v.id, v);
    });
    return Array.from(map.values());
  };

  // 1. Initial Fetch + Realtime + 4-second Auto-Polling Fallback from Supabase
  useEffect(() => {
    let channel;
    let pollTimer;

    async function syncFromCloud(isInitial = false) {
      if (isPushingRef.current) return;
      try {
        const { data, error } = await supabase
          .from('village_state')
          .select('artifacts, villagers, updated_at')
          .eq('id', 'main')
          .maybeSingle();

        if (error) {
          setCloudStatus('offline');
          setCloudErrorMsg(error.message || 'Connection blocked');
          hasLoadedCloudRef.current = true;
          return;
        }

        if (!data) {
          const seedArts = artifacts.length > 0 ? artifacts : INITIAL_ARTIFACTS;
          const { error: insertErr } = await supabase
            .from('village_state')
            .upsert({
              id: 'main',
              artifacts: seedArts,
              villagers: villagers,
              updated_at: new Date().toISOString()
            });
          if (!insertErr) {
            setCloudStatus('connected');
            setCloudErrorMsg('');
          } else {
            setCloudStatus('offline');
            setCloudErrorMsg(insertErr.message || 'Insert blocked');
          }
          hasLoadedCloudRef.current = true;
          return;
        }

        setCloudStatus('connected');
        setCloudErrorMsg('');

        if (isInitial || (data.updated_at && data.updated_at !== lastUpdatedAtRef.current)) {
          lastUpdatedAtRef.current = data.updated_at || '';
          isRemoteUpdateRef.current = true;
          const cloudArts = Array.isArray(data.artifacts) ? data.artifacts : [];
          const cloudVils = Array.isArray(data.villagers) ? data.villagers : [];

          if (cloudArts.length > 0) {
            setArtifacts((prevLocal) =>
              isInitial
                ? cloudArts
                : mergeArtifactsSafe(
                    cloudArts,
                    prevLocal,
                    deletedArtifactIdsRef.current,
                    deletedVowIdsRef.current,
                    explicitEntrustMutationsRef.current
                  )
            );
          } else if (isInitial) {
            const fallbackArts = artifacts.length > 0 ? artifacts : INITIAL_ARTIFACTS;
            await supabase.from('village_state').upsert({
              id: 'main',
              artifacts: fallbackArts,
              villagers: cloudVils.length > 0 ? cloudVils : villagers,
              updated_at: new Date().toISOString()
            });
            setArtifacts(fallbackArts);
          }

          if (cloudVils.length > 0) {
            setVillagers((prevVils) => (isInitial ? cloudVils : mergeVillagersSafe(cloudVils, prevVils)));
          }

          setTimeout(() => {
            isRemoteUpdateRef.current = false;
          }, 250);
        }

        hasLoadedCloudRef.current = true;
      } catch (err) {
        setCloudStatus('offline');
        setCloudErrorMsg(err?.message || 'Network error');
        hasLoadedCloudRef.current = true;
      }
    }

    syncFromCloud(true);

    pollTimer = setInterval(() => {
      if (!document.hidden) syncFromCloud(false);
    }, 4000);

    channel = supabase
      .channel('village_state_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'village_state', filter: 'id=eq.main' },
        (payload) => {
          if (payload.new && !isPushingRef.current) {
            lastUpdatedAtRef.current = payload.new.updated_at || '';
            isRemoteUpdateRef.current = true;
            if (Array.isArray(payload.new.artifacts)) {
              setArtifacts((prevLocal) =>
                mergeArtifactsSafe(
                  payload.new.artifacts,
                  prevLocal,
                  deletedArtifactIdsRef.current,
                  deletedVowIdsRef.current,
                  explicitEntrustMutationsRef.current
                )
              );
            }
            if (Array.isArray(payload.new.villagers)) {
              setVillagers((prevVils) => mergeVillagersSafe(payload.new.villagers, prevVils));
            }
            setCloudStatus('connected');
            setCloudErrorMsg('');
            setTimeout(() => {
              isRemoteUpdateRef.current = false;
            }, 250);
          }
        }
      )
      .subscribe();

    return () => {
      if (pollTimer) clearInterval(pollTimer);
      if (channel) supabase.removeChannel(channel);
    };
  }, []);

  // 2. Read-Before-Write Safe Push: fetches latest cloud state & merges before saving so concurrent posts never vanish or overwrite others
  const pushStateToCloud = async (nextArtifacts, nextVillagers) => {
    isPushingRef.current = true;
    try {
      const { data: latestCloud, error: fetchErr } = await supabase
        .from('village_state')
        .select('artifacts, villagers')
        .eq('id', 'main')
        .maybeSingle();

      // Abort push if network/permission failed so we never overwrite cloud with stale offline state
      if (fetchErr) {
        setCloudStatus('offline');
        setCloudErrorMsg(fetchErr.message || 'Sync read failed');
        return;
      }

      const safeArtifacts = latestCloud
        ? mergeArtifactsSafe(
            latestCloud.artifacts,
            nextArtifacts,
            deletedArtifactIdsRef.current,
            deletedVowIdsRef.current,
            explicitEntrustMutationsRef.current
          )
        : nextArtifacts;

      const safeVillagers = latestCloud
        ? mergeVillagersSafe(latestCloud.villagers, nextVillagers)
        : nextVillagers;

      const ts = new Date().toISOString();
      lastUpdatedAtRef.current = ts;

      const { error } = await supabase
        .from('village_state')
        .upsert({ id: 'main', artifacts: safeArtifacts, villagers: safeVillagers, updated_at: ts });

      if (!error) {
        setCloudStatus('connected');
        setCloudErrorMsg('');
        explicitEntrustMutationsRef.current.clear();
        if (latestCloud && safeArtifacts.length !== nextArtifacts.length) {
          isRemoteUpdateRef.current = true;
          setArtifacts(safeArtifacts);
          setTimeout(() => {
            isRemoteUpdateRef.current = false;
          }, 200);
        }
      } else {
        setCloudStatus('offline');
        setCloudErrorMsg(error.message || 'Write failed');
      }
    } finally {
      isPushingRef.current = false;
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('wt_villagers_v1', JSON.stringify(villagers));
    } catch {}
    if (!hasLoadedCloudRef.current || isRemoteUpdateRef.current) return;
    pushStateToCloud(artifacts, villagers);
  }, [villagers]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('wt_current_user_v1', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('wt_current_user_v1');
      }
    } catch {}
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('wt_artifacts_v1', JSON.stringify(artifacts));
    } catch {}
    if (!hasLoadedCloudRef.current || isRemoteUpdateRef.current) return;
    pushStateToCloud(artifacts, villagers);
  }, [artifacts]);

  // Village View Mode: 'map' | 'list'
  const [viewMode, setViewMode] = useState('map');

  // Randomized Village Ecosystem (3-7 NPCs, random cats & dogs, generated on map entry)
  const [mapSeed, setMapSeed] = useState(1);

  const generateVillageLife = () => {
    const npcCount = Math.floor(Math.random() * 5) + 3; // 3 to 7 NPCs
    const shuffled = [...NPC_POOL].sort(() => Math.random() - 0.5).slice(0, npcCount);
    const activeNpcs = shuffled.map((npc, i) => ({
      ...npc,
      x: 18 + ((i * 23 + Math.floor(Math.random() * 14)) % 66),
      y: 22 + ((i * 19 + Math.floor(Math.random() * 16)) % 58)
    }));

    const catCount = Math.floor(Math.random() * 3) + 1; // 1 to 3 cats
    const cats = Array.from({ length: catCount }, (_, i) => ({
      id: `cat-${i}`,
      color: ['#44403C', '#D97706', '#78716C'][i % 3],
      x: 16 + Math.floor(Math.random() * 68),
      y: 20 + Math.floor(Math.random() * 62)
    }));

    const dogCount = Math.floor(Math.random() * 2) + 1; // 1 to 2 dogs
    const dogs = Array.from({ length: dogCount }, (_, i) => ({
      id: `dog-${i}`,
      color: ['#B45309', '#92400E', '#D97706'][i % 3],
      x: 18 + Math.floor(Math.random() * 64),
      y: 24 + Math.floor(Math.random() * 56)
    }));

    return { activeNpcs, cats, dogs };
  };

  const [villageLife, setVillageLife] = useState(() => generateVillageLife());

  useEffect(() => {
    if (screen === 'village' && viewMode === 'map') {
      setVillageLife(generateVillageLife());
    }
  }, [screen, viewMode, mapSeed]);

  // Gentle roaming movement tick
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setTick((prev) => prev + 1), 3200);
    return () => clearInterval(interval);
  }, []);

  // Modals & Lightbox
  const [selectedArtifactId, setSelectedArtifactId] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [isEditingArtifact, setIsEditingArtifact] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [profileTab, setProfileTab] = useState('keepsakes');
  const [showResearch, setShowResearch] = useState(false);

  // Entrustment confirmation modal
  const [entrustTarget, setEntrustTarget] = useState(null);
  const [entrustReason, setEntrustReason] = useState('');

  // Admin mode (PIN: 8476)
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [movingArtifactId, setMovingArtifactId] = useState(null);

  // Translation cache
  const [translations, setTranslations] = useState({});

  const handleToggleTranslation = async (key, originalText) => {
    const existing = translations[key];
    if (existing?.text) {
      setTranslations((prev) => ({
        ...prev,
        [key]: { ...prev[key], visible: !prev[key].visible }
      }));
      return;
    }
    setTranslations((prev) => ({
      ...prev,
      [key]: { text: '', visible: true, loading: true }
    }));
    const translated = await translateText(originalText, lang);
    setTranslations((prev) => ({
      ...prev,
      [key]: { text: translated, visible: true, loading: false }
    }));
  };

  // New Keepsake Form State
  const [itemTitle, setItemTitle] = useState('');
  const [itemCompanion, setItemCompanion] = useState('');
  const [itemStory, setItemStory] = useState('');
  const [itemMainPhoto, setItemMainPhoto] = useState(null);
  const [itemScarPhoto, setItemScarPhoto] = useState(null);

  // Edit Keepsake Form State (for owner)
  const [editTitle, setEditTitle] = useState('');
  const [editCompanion, setEditCompanion] = useState('');
  const [editStory, setEditStory] = useState('');
  const [editMainPhoto, setEditMainPhoto] = useState(null);
  const [editScarPhoto, setEditScarPhoto] = useState(null);

  // New Vow Form State
  const [vowText, setVowText] = useState('');
  const [vowPhoto, setVowPhoto] = useState(null);

  const selectedArtifact = useMemo(
    () => artifacts.find((a) => a.id === selectedArtifactId) || null,
    [artifacts, selectedArtifactId]
  );

  // Reset edit mode whenever selected artifact changes
  useEffect(() => {
    setIsEditingArtifact(false);
  }, [selectedArtifactId]);

  const startEditingSelectedArtifact = () => {
    if (!selectedArtifact) return;
    setEditTitle(selectedArtifact.title);
    setEditCompanion(selectedArtifact.companionTime);
    setEditStory(selectedArtifact.story);
    setEditMainPhoto(selectedArtifact.mainPhoto);
    setEditScarPhoto(selectedArtifact.scarPhoto || null);
    setIsEditingArtifact(true);
  };

  const handleSaveEditedArtifact = (e) => {
    e.preventDefault();
    if (!selectedArtifact || !editTitle.trim() || !editStory.trim()) return;
    // Strict ownership guard: only the post owner or Admin can modify a keepsake
    if (selectedArtifact.ownerId !== currentUser?.id && !isAdmin) return;
    setArtifacts((prev) =>
      prev.map((a) =>
        a.id === selectedArtifact.id
          ? {
              ...a,
              title: editTitle.trim(),
              companionTime: editCompanion.trim() || a.companionTime,
              story: editStory.trim(),
              mainPhoto: editMainPhoto || a.mainPhoto,
              scarPhoto: editScarPhoto
            }
          : a
      )
    );
    setIsEditingArtifact(false);
  };

  // ==========================================================================
  // HANDLERS: CHARACTER & ONBOARDING
  // ==========================================================================
  const handleCreateVillager = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newAge.trim()) return;
    const villager = {
      id: 'user-' + Date.now(),
      name: newName.trim(),
      age: parseInt(newAge, 10) || 22,
      bio: newBio.trim(),
      avatar: newAvatar,
      x: 30 + Math.floor(Math.random() * 40),
      y: 35 + Math.floor(Math.random() * 35),
      joinedAt: Date.now()
    };
    setVillagers((prev) => [villager, ...prev]);
    setCurrentUser(villager);
    setNewName('');
    setNewAge('');
    setNewBio('');
    setMapSeed((s) => s + 1);
    setScreen('village');
  };

  const handleSelectExistingVillager = (v) => {
    setCurrentUser(v);
    setMapSeed((s) => s + 1);
    setScreen('village');
  };

  // ==========================================================================
  // HANDLERS: ARTIFACTS & VOWS
  // ==========================================================================
  const handleCreateArtifact = (e) => {
    e.preventDefault();
    if (!itemTitle.trim() || !itemStory.trim() || !currentUser) return;
    const newArt = {
      id: 'art-' + Date.now(),
      title: itemTitle.trim(),
      companionTime: itemCompanion.trim() || 'A cherished companion',
      story: itemStory.trim(),
      mainPhoto: itemMainPhoto || SAMPLE_CAMERA_MAIN,
      scarPhoto: itemScarPhoto || null,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerAge: currentUser.age,
      ownerAvatar: currentUser.avatar,
      x: 22 + Math.floor(Math.random() * 56),
      y: 25 + Math.floor(Math.random() * 50),
      createdAt: Date.now(),
      entrustedToVowId: null,
      entrustReason: '',
      vows: []
    };
    setArtifacts((prev) => [newArt, ...prev]);
    setItemTitle('');
    setItemCompanion('');
    setItemStory('');
    setItemMainPhoto(null);
    setItemScarPhoto(null);
    setShowNewModal(false);
    setSelectedArtifactId(newArt.id);
  };

  const handleAddVow = (e) => {
    e.preventDefault();
    if (!vowText.trim() || !selectedArtifact || !currentUser) return;
    // Prevent owner from bidding on their own item
    if (selectedArtifact.ownerId === currentUser.id) return;
    if (countWords(vowText) > 50) return;

    const newVow = {
      id: 'vow-' + Date.now(),
      bidderId: currentUser.id,
      bidderName: currentUser.name,
      bidderAge: currentUser.age,
      bidderAvatar: currentUser.avatar,
      text: vowText.trim(),
      photo: vowPhoto || null,
      resonates: 0,
      createdAt: Date.now()
    };

    setArtifacts((prev) =>
      prev.map((a) => (a.id === selectedArtifact.id ? { ...a, vows: [newVow, ...a.vows] } : a))
    );
    setVowText('');
    setVowPhoto(null);
  };

  const handleToggleResonate = (artifactId, vowId) => {
    setArtifacts((prev) =>
      prev.map((a) => {
        if (a.id !== artifactId) return a;
        return {
          ...a,
          vows: a.vows.map((v) => (v.id === vowId ? { ...v, resonates: (v.resonates || 0) + 1 } : v))
        };
      })
    );
  };

  const handleConfirmEntrust = () => {
    if (!entrustTarget || !currentUser) return;
    const { artifactId, vow } = entrustTarget;
    const targetArt = artifacts.find((a) => a.id === artifactId);
    // Strict owner verification: prevents accidental or non-owner entrustment
    if (!targetArt || targetArt.ownerId !== currentUser.id || targetArt.entrustedToVowId) {
      setEntrustTarget(null);
      return;
    }
    const chosenReason = entrustReason || t.reasons[0];
    explicitEntrustMutationsRef.current.set(artifactId, {
      entrustedToVowId: vow.id,
      entrustReason: chosenReason
    });
    setArtifacts((prev) =>
      prev.map((a) =>
        a.id === artifactId
          ? {
              ...a,
              entrustedToVowId: vow.id,
              entrustReason: chosenReason
            }
          : a
      )
    );
    setEntrustTarget(null);
    setEntrustReason('');
  };

  const handleAdminReopenArtifact = (artifactId) => {
    if (!isAdmin) return;
    explicitEntrustMutationsRef.current.set(artifactId, {
      entrustedToVowId: null,
      entrustReason: ''
    });
    setArtifacts((prev) =>
      prev.map((a) =>
        a.id === artifactId ? { ...a, entrustedToVowId: null, entrustReason: '' } : a
      )
    );
  };

  // ==========================================================================
  // HANDLERS: ADMIN (PIN 8476)
  // ==========================================================================
  const handleAdminButtonClick = () => {
    if (isAdmin) {
      setIsAdmin(false);
      isAdminRef.current = false;
      setMovingArtifactId(null);
    } else {
      setPinInput('');
      setPinError(false);
      setShowPinModal(true);
    }
  };

  const handleVerifyAdminPin = (e) => {
    e.preventDefault();
    if (pinInput === '8476') {
      setIsAdmin(true);
      isAdminRef.current = true;
      setShowPinModal(false);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleMapClick = (e) => {
    if (!isAdmin || !movingArtifactId) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(14, Math.min(86, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    setArtifacts((prev) => prev.map((a) => (a.id === movingArtifactId ? { ...a, x, y } : a)));
    setMovingArtifactId(null);
  };

  const handleMoveListOrder = (index, dir) => {
    if (!isAdmin) return;
    const target = index + dir;
    if (target < 0 || target >= artifacts.length) return;
    const copy = [...artifacts];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    setArtifacts(copy);
  };

  const handleDeleteArtifact = (artifactId) => {
    if (!isAdmin) return;
    deletedArtifactIdsRef.current.add(artifactId);
    setArtifacts((prev) => prev.filter((a) => a.id !== artifactId));
    if (selectedArtifactId === artifactId) setSelectedArtifactId(null);
  };

  const handleDeleteVow = (artifactId, vowId) => {
    if (!isAdmin) return;
    deletedVowIdsRef.current.add(vowId);
    setArtifacts((prev) =>
      prev.map((a) =>
        a.id === artifactId ? { ...a, vows: a.vows.filter((v) => v.id !== vowId) } : a
      )
    );
  };

  // ==========================================================================
  // CSV EXPORT FOR UX RESEARCH
  // ==========================================================================
  const handleExportCsv = () => {
    const rows = [
      [
        'Artifact_ID',
        'Artifact_Title',
        'Owner_Name',
        'Owner_Age',
        'Status',
        'Entrust_Reason',
        'Vow_ID',
        'Bidder_Name',
        'Bidder_Age',
        'Vow_Word_Count',
        'Has_Photo',
        'Resonates',
        'Is_Winner',
        'Vow_Text'
      ]
    ];
    artifacts.forEach((a) => {
      if (a.vows.length === 0) {
        rows.push([
          a.id,
          `"${a.title.replace(/"/g, '""')}"`,
          `"${a.ownerName}"`,
          a.ownerAge,
          a.entrustedToVowId ? 'Entrusted' : 'Open',
          `"${a.entrustReason}"`,
          '',
          '',
          '',
          0,
          'No',
          0,
          'No',
          ''
        ]);
      } else {
        a.vows.forEach((v) => {
          rows.push([
            a.id,
            `"${a.title.replace(/"/g, '""')}"`,
            `"${a.ownerName}"`,
            a.ownerAge,
            a.entrustedToVowId ? 'Entrusted' : 'Open',
            `"${a.entrustReason}"`,
            v.id,
            `"${v.bidderName}"`,
            v.bidderAge,
            countWords(v.text),
            v.photo ? 'Yes' : 'No',
            v.resonates || 0,
            a.entrustedToVowId === v.id ? 'Yes' : 'No',
            `"${v.text.replace(/"/g, '""')}"`
          ]);
        });
      }
    });
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + rows.map((r) => r.join(',')).join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `whispering-things-ux-data-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ==========================================================================
  // DERIVED DATA
  // ==========================================================================
  // Open artifacts stay on the village map; entrusted artifacts disappear from map but remain in All Keepsakes list
  const openMapArtifacts = useMemo(
    () => artifacts.filter((a) => !a.entrustedToVowId),
    [artifacts]
  );

  const entrustedList = useMemo(
    () =>
      artifacts
        .filter((a) => a.entrustedToVowId)
        .map((a) => ({
          artifact: a,
          winnerVow: a.vows.find((v) => v.id === a.entrustedToVowId)
        })),
    [artifacts]
  );

  const myListedArtifacts = useMemo(
    () => (currentUser ? artifacts.filter((a) => a.ownerId === currentUser.id) : []),
    [artifacts, currentUser]
  );

  const myWrittenVows = useMemo(() => {
    if (!currentUser) return [];
    const list = [];
    artifacts.forEach((a) => {
      a.vows.forEach((v) => {
        if (v.bidderId === currentUser.id) {
          list.push({ artifact: a, vow: v });
        }
      });
    });
    return list;
  }, [artifacts, currentUser]);

  // ==========================================================================
  // SCREEN 1: STEP-BY-STEP ORIGIN STORY & SINCERITY INTRO (1-2 lines per click)
  // ==========================================================================
  if (screen === 'start') {
    const steps = t.storySteps;
    const currentStep = steps[storyStepIdx] || steps[0];
    const isLastStep = storyStepIdx >= steps.length - 1;

    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] flex flex-col justify-between p-6 sm:p-8 max-w-md mx-auto">
        {/* Top Language Switcher & Skip */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            className="flex items-center gap-1.5 text-xs font-medium text-stone-600 bg-white border border-stone-200 px-3 py-1.5 rounded-full shadow-2xs hover:border-stone-300 transition"
          >
            <Globe className="w-3.5 h-3.5 text-[#2F855A]" />
            {lang === 'en' ? '繁體中文' : 'English'}
          </button>

          {!isLastStep && (
            <button
              onClick={() => setScreen('character')}
              className="text-xs font-medium text-stone-400 hover:text-stone-700 px-2 py-1"
            >
              {t.skipIntro} →
            </button>
          )}
        </div>

        {/* Center Stacked Logo + Progressive 1-2 Line Story Card */}
        <div className="my-auto py-6 flex flex-col items-center text-center space-y-8">
          <img
            src="/logo-stacked.png"
            alt="Whispering Things 低語之物"
            className="w-48 sm:w-56 h-auto object-contain select-none"
          />

          <div
            key={`${lang}-${storyStepIdx}`}
            className="w-full bg-white border border-stone-200/80 rounded-3xl p-6 shadow-xs space-y-3 min-h-[156px] flex flex-col justify-center transition-all"
          >
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#2F855A]">
              {currentStep.badge}
            </div>
            <div className="space-y-1.5">
              {currentStep.lines.map((line, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base font-medium text-stone-800 leading-relaxed"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          {/* Step Dots */}
          <div className="flex items-center gap-2">
            {steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setStoryStepIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === storyStepIdx ? 'w-6 bg-[#2F855A]' : 'w-2 bg-stone-300'
                }`}
                aria-label={`Step ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Next / Enter Village CTA */}
        <div>
          {!isLastStep ? (
            <button
              onClick={() => setStoryStepIdx((prev) => prev + 1)}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-base shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.99]"
            >
              {t.nextStep}
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => setScreen('character')}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#2F855A] hover:bg-[#276749] text-white font-semibold text-base shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.99]"
            >
              {t.enterVillage}
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // ==========================================================================
  // SCREEN 2: VILLAGER SELECTION & CHARACTER CREATION
  // ==========================================================================
  if (screen === 'character') {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] p-5 sm:p-6 max-w-md mx-auto flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => {
                setStoryStepIdx(0);
                setScreen('start');
              }}
              className="text-xs font-medium text-stone-500 hover:text-stone-800"
            >
              ← {t.appName}
            </button>
            <button
              onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
              className="flex items-center gap-1 text-xs font-medium text-stone-600 bg-white border border-stone-200 px-2.5 py-1 rounded-full"
            >
              <Globe className="w-3 h-3 text-[#2F855A]" />
              {lang === 'en' ? '繁體中文' : 'English'}
            </button>
          </div>

          <h2 className="text-2xl font-bold tracking-tight mb-4">{t.selectResidentTitle}</h2>

          {currentUser && (
            <div className="mb-5">
              <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
                {t.continueAs}
              </div>
              <button
                onClick={() => {
                  setMapSeed((s) => s + 1);
                  setScreen('village');
                }}
                className="w-full bg-[#E6F4EA] border border-[#2F855A]/30 rounded-2xl p-3.5 flex items-center justify-between hover:bg-[#d8eedf] transition"
              >
                <div className="flex items-center gap-3">
                  <VillagerAvatar index={currentUser.avatar} size={44} />
                  <div className="text-left">
                    <div className="font-bold text-[#1C1917]">{currentUser.name}</div>
                    <div className="text-xs text-[#2F855A]">
                      {t.ageLabel} {currentUser.age}
                      {currentUser.bio ? ` • ${currentUser.bio}` : ''}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#2F855A]" />
              </button>
            </div>
          )}

          {villagers.length > 0 && (
            <div className="mb-6">
              <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                {t.existingResidents} ({villagers.length})
              </div>
              <div className="flex gap-2.5 overflow-x-auto pb-2">
                {villagers.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => handleSelectExistingVillager(v)}
                    className={`shrink-0 flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left transition ${
                      currentUser?.id === v.id
                        ? 'bg-white border-[#2F855A] shadow-2xs'
                        : 'bg-white border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <VillagerAvatar index={v.avatar} size={34} />
                    <div>
                      <div className="text-xs font-bold text-stone-800">{v.name}</div>
                      <div className="text-[11px] text-stone-500">
                        {t.ageLabel} {v.age}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <form
            onSubmit={handleCreateVillager}
            className="bg-white border border-stone-200 rounded-2xl p-4 space-y-4 shadow-2xs"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-[#2F855A]">
              {t.orCreateNew}
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-2">
                <label className="block text-xs font-medium text-stone-600 mb-1">{t.yourName}</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g., Sunny"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 bg-[#FAF9F6] focus:outline-none focus:border-[#2F855A]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">{t.yourAge}</label>
                <input
                  type="number"
                  required
                  min="10"
                  max="99"
                  value={newAge}
                  onChange={(e) => setNewAge(e.target.value)}
                  placeholder="24"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 bg-[#FAF9F6] focus:outline-none focus:border-[#2F855A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">{t.yourBio}</label>
              <input
                type="text"
                value={newBio}
                onChange={(e) => setNewBio(e.target.value)}
                placeholder="e.g., Industrial Design grad student"
                className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 bg-[#FAF9F6] focus:outline-none focus:border-[#2F855A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 mb-2">{t.chooseAvatar}</label>
              <div className="grid grid-cols-8 gap-1.5">
                {AVATARS.map((av) => (
                  <button
                    type="button"
                    key={av.id}
                    onClick={() => setNewAvatar(av.id)}
                    className={`p-0.5 rounded-full transition ${
                      newAvatar === av.id ? 'ring-2 ring-[#2F855A] scale-105' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <VillagerAvatar index={av.id} size={32} />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#2F855A] hover:bg-[#276749] text-white font-semibold text-sm shadow-xs transition"
            >
              {t.joinVillage}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // SCREEN 3: MAIN VILLAGE SANCTUARY
  // ==========================================================================
  const vowWords = countWords(vowText);
  const isOwnerOfSelected = selectedArtifact && currentUser?.id === selectedArtifact.ownerId;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] flex flex-col max-w-lg mx-auto relative pb-20">
      {/* Sticky Header with Horizontal Transparent Logo */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-stone-200/80 px-4 py-2 flex items-center justify-between gap-2">
        <button
          onClick={() => {
            setStoryStepIdx(0);
            setScreen('start');
          }}
          className="text-left flex items-center shrink-0"
        >
          <img
            src="/logo-horizontal.png"
            alt="Whispering Things 低語之物"
            className="h-8 sm:h-9 w-auto object-contain select-none"
          />
        </button>

        <div className="flex items-center gap-1.5">
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            className="p-2 rounded-full bg-white border border-stone-200 text-stone-600 hover:border-stone-300"
            title="Switch Language"
          >
            <Globe className="w-4 h-4 text-[#2F855A]" />
          </button>

          {/* Live Entrusted Leaderboard */}
          <button
            onClick={() => setShowLeaderboard(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-semibold border border-[#FDE68A]"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>{entrustedList.length}</span>
          </button>

          {/* Admin Lock Button (PIN: 8476) */}
          <button
            onClick={handleAdminButtonClick}
            className={`p-2 rounded-full border transition ${
              isAdmin
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-white text-stone-500 border-stone-200 hover:text-stone-800'
            }`}
            title={t.adminMode}
          >
            {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          </button>

          {/* Personal Profile Avatar */}
          {currentUser && (
            <button
              onClick={() => setShowProfile(true)}
              className="flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full bg-white border border-stone-200 hover:border-[#2F855A] transition"
            >
              <VillagerAvatar index={currentUser.avatar} size={26} />
              <span className="text-xs font-semibold text-stone-700 max-w-[60px] truncate">
                {currentUser.name}
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Admin Active Banner */}
      {isAdmin && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-900 flex items-center justify-between">
          <span>{movingArtifactId ? t.moveHereHint : t.adminBanner}</span>
          <button onClick={() => setIsAdmin(false)} className="font-bold underline ml-2">
            Exit
          </button>
        </div>
      )}

      {/* View Mode Switcher & Offer Keepsake CTA */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between gap-2">
        <div className="inline-flex bg-stone-200/70 p-1 rounded-xl">
          <button
            onClick={() => {
              setViewMode('map');
              setMapSeed((s) => s + 1);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              viewMode === 'map' ? 'bg-white text-[#1C1917] shadow-2xs' : 'text-stone-600'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5 text-[#2F855A]" />
            {t.mapTab}
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              viewMode === 'list' ? 'bg-white text-[#1C1917] shadow-2xs' : 'text-stone-600'
            }`}
          >
            <List className="w-3.5 h-3.5 text-[#2F855A]" />
            {t.listTab} ({artifacts.length})
          </button>
        </div>

        <button
          onClick={() => setShowNewModal(true)}
          className="px-3.5 py-2 rounded-xl bg-[#2F855A] hover:bg-[#276749] text-white text-xs font-semibold shadow-xs flex items-center gap-1 transition"
        >
          <Plus className="w-4 h-4" />
          {t.listItemBtn.replace('＋ ', '').replace('+ ', '')}
        </button>
      </div>

      {/* ====================================================================
          VIEW A: LIVING VILLAGE MAP (3-7 RANDOM NPCS, CATS, DOGS, LUSH TREES)
          * Entrusted keepsakes disappear from the map automatically!
      ==================================================================== */}
      {viewMode === 'map' && (
        <div className="px-4 flex-1 flex flex-col">
          <div
            onClick={handleMapClick}
            className={`relative w-full h-[530px] rounded-3xl border border-stone-200 overflow-hidden shadow-xs select-none ${
              movingArtifactId ? 'cursor-crosshair ring-2 ring-amber-500' : ''
            }`}
            style={{
              background: 'linear-gradient(180deg, #F2F6EF 0%, #E8F1E4 55%, #DFEAD9 100%)'
            }}
          >
            {/* Lush Village Landscape SVG with Extra Botanical Trees */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 530">
              {/* Winding village paths */}
              <path
                d="M 55 530 Q 140 390, 200 280 T 325 75"
                fill="none"
                stroke="#FAF9F6"
                strokeWidth="26"
                strokeLinecap="round"
              />
              <path
                d="M 25 225 Q 185 265, 375 245"
                fill="none"
                stroke="#FAF9F6"
                strokeWidth="20"
                strokeLinecap="round"
              />
              {/* Central Village Fountain */}
              <circle cx="200" cy="268" r="25" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="4" />
              <circle cx="200" cy="268" r="9" fill="#7DD3FC" opacity="0.75" />

              {/* Cozy Village Cottages */}
              <g transform="translate(46, 66)">
                <rect x="4" y="18" width="44" height="30" rx="4" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
                <polygon points="0,20 26,2 52,20" fill="#D97706" opacity="0.82" />
                <rect x="20" y="30" width="12" height="18" rx="2" fill="#92400E" />
              </g>
              <g transform="translate(296, 112)">
                <rect x="4" y="18" width="44" height="30" rx="4" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
                <polygon points="0,20 26,2 52,20" fill="#2F855A" opacity="0.85" />
                <rect x="20" y="30" width="12" height="18" rx="2" fill="#78350F" />
              </g>

              {/* Lush Grove of Trees across the Village */}
              {[
                [28, 150, 14],
                [112, 58, 12],
                [162, 102, 15],
                [252, 68, 13],
                [362, 195, 14],
                [356, 305, 15],
                [42, 315, 13],
                [76, 430, 16],
                [148, 468, 12],
                [275, 415, 14],
                [336, 458, 15],
                [235, 175, 11]
              ].map(([tx, ty, r], i) => (
                <g key={i} transform={`translate(${tx}, ${ty})`}>
                  <rect x="-2" y={r * 0.6} width="4" height="11" fill="#78350F" />
                  <circle cx="0" cy="0" r={r} fill={i % 2 === 0 ? '#86EFAC' : '#6EE7B7'} opacity="0.88" />
                  <circle cx={-r * 0.35} cy={r * 0.25} r={r * 0.72} fill="#4ADE80" opacity="0.55" />
                </g>
              ))}
            </svg>

            {/* Roaming Cats */}
            {villageLife.cats.map((cat, idx) => {
              const dx = Math.sin(tick * 1.1 + idx * 3) * 7;
              const dy = Math.cos(tick * 0.9 + idx * 2) * 5;
              return (
                <div
                  key={cat.id}
                  style={{
                    left: `${Math.max(10, Math.min(90, cat.x + dx))}%`,
                    top: `${Math.max(14, Math.min(88, cat.y + dy))}%`,
                    transition: 'all 2.6s ease-in-out'
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none flex flex-col items-center"
                >
                  <CatSprite color={cat.color} />
                </div>
              );
            })}

            {/* Roaming Dogs */}
            {villageLife.dogs.map((dog, idx) => {
              const dx = Math.cos(tick * 1.0 + idx * 2.5) * 8;
              const dy = Math.sin(tick * 1.2 + idx * 1.8) * 6;
              return (
                <div
                  key={dog.id}
                  style={{
                    left: `${Math.max(10, Math.min(90, dog.x + dx))}%`,
                    top: `${Math.max(14, Math.min(88, dog.y + dy))}%`,
                    transition: 'all 2.5s ease-in-out'
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none flex flex-col items-center"
                >
                  <DogSprite color={dog.color} />
                </div>
              );
            })}

            {/* Randomized Village NPCs (3 to 7 per visit) */}
            {villageLife.activeNpcs.map((npc, idx) => {
              const offsetX = Math.sin(tick * 0.8 + idx * 2) * 5;
              const offsetY = Math.cos(tick * 0.7 + idx * 1.5) * 4;
              const lineIdx = (tick + idx) % npc.lines[lang].length;
              return (
                <div
                  key={npc.id}
                  style={{
                    left: `${Math.max(14, Math.min(86, npc.x + offsetX))}%`,
                    top: `${Math.max(16, Math.min(86, npc.y + offsetY))}%`,
                    transition: 'all 2.8s ease-in-out'
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none flex flex-col items-center"
                >
                  <div className="mb-1 px-2.5 py-1 rounded-2xl bg-white/95 border border-stone-200 shadow-2xs text-[10px] text-stone-700 font-medium max-w-[140px] text-center leading-tight">
                    {npc.lines[lang][lineIdx]}
                  </div>
                  <VillagerAvatar index={npc.avatar} size={28} />
                  <span className="mt-0.5 text-[9px] font-semibold text-stone-600 bg-white/85 px-1.5 rounded-full">
                    {npc.name}
                  </span>
                </div>
              );
            })}

            {/* Roaming Logged-In Villagers */}
            {villagers.map((v, idx) => {
              const offsetX = Math.cos(tick * 0.6 + idx * 1.7) * 6;
              const offsetY = Math.sin(tick * 0.5 + idx * 2.1) * 5;
              return (
                <div
                  key={v.id}
                  style={{
                    left: `${Math.max(12, Math.min(88, v.x + offsetX))}%`,
                    top: `${Math.max(15, Math.min(85, v.y + offsetY))}%`,
                    transition: 'all 3s ease-in-out'
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none flex flex-col items-center"
                >
                  <VillagerAvatar
                    index={v.avatar}
                    size={26}
                    className={currentUser?.id === v.id ? 'ring-2 ring-[#2F855A]' : ''}
                  />
                  <span className="mt-0.5 text-[9px] font-semibold text-[#2F855A] bg-white/90 px-1.5 rounded-full shadow-2xs">
                    {v.name}
                  </span>
                </div>
              );
            })}

            {/* Open Keepsake Pins on the Map (Entrusted items are hidden from map) */}
            {openMapArtifacts.map((art) => (
              <div
                key={art.id}
                style={{ left: `${art.x}%`, top: `${art.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
              >
                {isAdmin && (
                  <div className="flex items-center gap-1 mb-1 bg-white/95 px-1.5 py-0.5 rounded-full shadow border border-stone-200">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setMovingArtifactId(art.id);
                      }}
                      className="p-1 text-amber-600 hover:bg-amber-50 rounded-full"
                      title="Move"
                    >
                      <Move className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteArtifact(art.id);
                      }}
                      className="p-1 text-rose-600 hover:bg-rose-50 rounded-full"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedArtifactId(art.id);
                  }}
                  className="group relative bg-white p-1.5 rounded-2xl shadow-md border border-[#2F855A]/40 transition transform hover:scale-105 active:scale-95"
                >
                  <img
                    src={art.mainPhoto}
                    alt={art.title}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <span className="absolute -top-2 -right-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-2xs bg-[#2F855A] text-white">
                    {art.vows.length}
                  </span>
                </button>
                <span className="mt-1 px-2 py-0.5 rounded-full bg-white/95 border border-stone-200/80 text-[10px] font-bold text-stone-800 shadow-2xs max-w-[115px] truncate">
                  {art.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ====================================================================
          VIEW B: ALL KEEPSAKES LIST (Retains BOTH Open & Entrusted Keepsakes!)
      ==================================================================== */}
      {viewMode === 'list' && (
        <div className="px-4 space-y-3">
          {artifacts.map((art, index) => {
            const isEntrusted = Boolean(art.entrustedToVowId);
            return (
              <div
                key={art.id}
                onClick={() => setSelectedArtifactId(art.id)}
                className={`bg-white border rounded-2xl p-3 flex items-center gap-3.5 shadow-2xs transition cursor-pointer ${
                  isEntrusted
                    ? 'border-amber-200/90 bg-amber-50/20'
                    : 'border-stone-200/90 hover:border-[#2F855A]/50'
                }`}
              >
                <img
                  src={art.mainPhoto}
                  alt={art.title}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-stone-100"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#1C1917] truncate">{art.title}</h3>
                    <span
                      className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isEntrusted
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-[#E6F4EA] text-[#2F855A]'
                      }`}
                    >
                      {isEntrusted ? t.entrustedBadge : `${art.vows.length} ${t.vowsCount}`}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">{art.story}</p>
                  <div className="flex items-center gap-2 mt-1.5 text-[11px] text-stone-400">
                    <VillagerAvatar index={art.ownerAvatar} size={18} />
                    <span>
                      {art.ownerName} • {art.companionTime}
                    </span>
                  </div>
                </div>

                {isAdmin && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex flex-col gap-1 border-l border-stone-100 pl-2"
                  >
                    <button
                      onClick={() => handleMoveListOrder(index, -1)}
                      className="p-1 text-stone-500 hover:text-stone-900"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleMoveListOrder(index, 1)}
                      className="p-1 text-stone-500 hover:text-stone-900"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteArtifact(art.id)}
                      className="p-1 text-rose-500 hover:text-rose-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Subtle Research Footer */}
      <footer className="mt-6 px-4 flex justify-center">
        <button
          onClick={() => setShowResearch(true)}
          className="text-[11px] text-stone-400 hover:text-stone-600 underline underline-offset-4"
        >
          {t.researchBtn} ({artifacts.length} items •{' '}
          {artifacts.reduce((acc, a) => acc + a.vows.length, 0)} vows)
        </button>
      </footer>

      {/* ====================================================================
          COMPACT FLOATING MODAL: ARTIFACT DETAIL
          - Click photos to zoom in full-screen Lightbox
          - Owner cannot leave a vow on their own item, but can Edit Post!
          - Entrusted items stay viewable in read-only archive mode
      ==================================================================== */}
      {selectedArtifact && (
        <div
          onClick={() => setSelectedArtifactId(null)}
          className="fixed inset-0 z-40 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[75vh] bg-white rounded-3xl shadow-xl border border-stone-200 flex flex-col overflow-hidden"
          >
            {/* Compact Header Bar */}
            <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h2 className="text-base font-extrabold text-[#1C1917] truncate">
                  {selectedArtifact.title}
                </h2>
                <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                  <VillagerAvatar index={selectedArtifact.ownerAvatar} size={16} />
                  <span>
                    {selectedArtifact.ownerName} ({t.ageLabel} {selectedArtifact.ownerAge}) •{' '}
                    {selectedArtifact.companionTime}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {isOwnerOfSelected && !selectedArtifact.entrustedToVowId && !isEditingArtifact && (
                  <button
                    onClick={startEditingSelectedArtifact}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-semibold transition"
                  >
                    <Edit3 className="w-3 h-3" />
                    {t.editKeepsakeBtn}
                  </button>
                )}
                <button
                  onClick={() => setSelectedArtifactId(null)}
                  className="p-1.5 rounded-full bg-stone-100 text-stone-500 hover:text-stone-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {isEditingArtifact ? (
                /* Owner Inline Edit Form */
                <form onSubmit={handleSaveEditedArtifact} className="space-y-3 bg-[#FAF9F6] p-3.5 rounded-2xl border border-stone-200">
                  <div className="text-xs font-bold text-[#2F855A] uppercase tracking-wider">
                    {t.editModalTitle}
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-stone-600 mb-1">
                      {t.itemTitleLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-xl border border-stone-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-stone-600 mb-1">
                      {t.companionTimeLabel}
                    </label>
                    <input
                      type="text"
                      value={editCompanion}
                      onChange={(e) => setEditCompanion(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-xl border border-stone-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-stone-600 mb-1">
                      {t.itemStoryLabel}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={editStory}
                      onChange={(e) => setEditStory(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-xl border border-stone-200 bg-white resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center justify-center gap-1.5 p-2 rounded-xl border border-dashed border-stone-300 bg-white cursor-pointer text-[11px] font-medium text-stone-700">
                      <Camera className="w-3.5 h-3.5 text-[#2F855A]" />
                      <span>{t.mainPhotoLabel}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const c = await compressImageFile(e.target.files?.[0]);
                          if (c) setEditMainPhoto(c);
                        }}
                      />
                    </label>
                    <label className="flex items-center justify-center gap-1.5 p-2 rounded-xl border border-dashed border-stone-300 bg-white cursor-pointer text-[11px] font-medium text-stone-700">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>{t.scarPhotoLabel}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const c = await compressImageFile(e.target.files?.[0]);
                          if (c) setEditScarPhoto(c);
                        }}
                      />
                    </label>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setIsEditingArtifact(false)}
                      className="flex-1 py-2 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-600"
                    >
                      {t.cancelBtn}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-xl bg-[#2F855A] text-white text-xs font-semibold"
                    >
                      {t.saveChangesBtn}
                    </button>
                  </div>
                </form>
              ) : (
                /* Normal View: Zoomable Photos + Story */
                <div className="flex gap-3 items-start">
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setLightboxImage(selectedArtifact.mainPhoto)}
                      className="relative group rounded-2xl overflow-hidden border border-stone-200 focus:outline-none"
                    >
                      <img
                        src={selectedArtifact.mainPhoto}
                        alt={selectedArtifact.title}
                        className="w-24 h-24 object-cover group-hover:scale-105 transition"
                      />
                      <span className="absolute bottom-1 right-1 p-1 rounded-full bg-black/55 text-white">
                        <ZoomIn className="w-3 h-3" />
                      </span>
                    </button>

                    {selectedArtifact.scarPhoto && (
                      <button
                        type="button"
                        onClick={() => setLightboxImage(selectedArtifact.scarPhoto)}
                        className="relative group rounded-xl overflow-hidden border border-amber-200 focus:outline-none"
                      >
                        <img
                          src={selectedArtifact.scarPhoto}
                          alt="Wear close-up"
                          className="w-24 h-16 object-cover group-hover:scale-105 transition"
                        />
                        <span className="absolute bottom-1 right-1 p-1 rounded-full bg-black/55 text-white">
                          <ZoomIn className="w-2.5 h-2.5" />
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 bg-[#FAF9F6] rounded-2xl p-3 border border-stone-100">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">
                      {t.storyLabel}
                    </div>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {selectedArtifact.story}
                    </p>

                    <button
                      onClick={() =>
                        handleToggleTranslation(`post-${selectedArtifact.id}`, selectedArtifact.story)
                      }
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 hover:text-[#2F855A] transition"
                    >
                      <Globe className="w-3 h-3" />
                      {translations[`post-${selectedArtifact.id}`]?.visible
                        ? t.hideTranslation
                        : t.seeTranslation}
                    </button>

                    {translations[`post-${selectedArtifact.id}`]?.visible && (
                      <div className="mt-1.5 pt-1.5 border-t border-stone-200/70 text-xs text-[#2F855A] leading-relaxed">
                        {translations[`post-${selectedArtifact.id}`]?.loading
                          ? t.translating
                          : translations[`post-${selectedArtifact.id}`]?.text}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Entrusted Status Banner */}
              {selectedArtifact.entrustedToVowId && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <Award className="w-5 h-5 text-amber-600 shrink-0" />
                    <div className="text-xs text-amber-900">
                      <span className="font-bold">{t.winnerBanner}: </span>
                      {
                        selectedArtifact.vows.find((v) => v.id === selectedArtifact.entrustedToVowId)
                          ?.bidderName
                      }
                    </div>
                  </div>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => handleAdminReopenArtifact(selectedArtifact.id)}
                      className="shrink-0 px-2.5 py-1 rounded-full bg-white border border-amber-300 text-[10px] font-bold text-amber-800 hover:bg-amber-100"
                    >
                      {t.reopenEntrustBtn}
                    </button>
                  )}
                </div>
              )}

              {/* Vows Review List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    {t.vowsHeader} ({selectedArtifact.vows.length})
                  </span>
                  <span className="text-[11px] font-semibold text-[#2F855A] bg-[#E6F4EA] px-2 py-0.5 rounded-full">
                    {selectedArtifact.entrustedToVowId ? t.entrustedBadge : t.priceZero}
                  </span>
                </div>

                {selectedArtifact.vows.length === 0 ? (
                  <p className="text-xs text-stone-400 text-center py-4 bg-[#FAF9F6] rounded-2xl">
                    {t.noVowsYet}
                  </p>
                ) : (
                  selectedArtifact.vows.map((vow, idx) => {
                    const isWinner = selectedArtifact.entrustedToVowId === vow.id;
                    const displayIdentity = isWinner
                      ? `${vow.bidderName} (${t.ageLabel} ${vow.bidderAge})`
                      : `${t.anonymousBidder} #${String(selectedArtifact.vows.length - idx).padStart(
                          2,
                          '0'
                        )} • ${t.ageLabel} ${vow.bidderAge}`;

                    const trKey = `vow-${vow.id}`;
                    const trState = translations[trKey];

                    return (
                      <div
                        key={vow.id}
                        className={`rounded-2xl p-3 border transition ${
                          isWinner
                            ? 'bg-amber-50/70 border-amber-300 shadow-2xs'
                            : 'bg-[#FAF9F6] border-stone-200/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <VillagerAvatar index={vow.bidderAvatar} size={24} />
                            <div className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                              {displayIdentity}
                              {isWinner && (
                                <span className="text-[10px] bg-amber-500 text-white px-1.5 py-0.2 rounded-full">
                                  ★ {t.entrustedBadge}
                                </span>
                              )}
                            </div>
                          </div>

                          {isAdmin && (
                            <button
                              onClick={() => handleDeleteVow(selectedArtifact.id, vow.id)}
                              className="text-rose-500 hover:text-rose-700 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                          {vow.text}
                        </p>

                        {vow.photo && (
                          <button
                            type="button"
                            onClick={() => setLightboxImage(vow.photo)}
                            className="mt-2 relative group w-full rounded-xl overflow-hidden border border-stone-200"
                          >
                            <img
                              src={vow.photo}
                              alt="Bidder attachment"
                              className="w-full max-h-32 object-cover"
                            />
                            <span className="absolute bottom-1.5 right-1.5 p-1 rounded-full bg-black/55 text-white">
                              <ZoomIn className="w-3 h-3" />
                            </span>
                          </button>
                        )}

                        {trState?.visible && (
                          <div className="mt-1.5 pt-1.5 border-t border-stone-200/70 text-xs text-[#2F855A]">
                            {trState.loading ? t.translating : trState.text}
                          </div>
                        )}

                        <div className="mt-2.5 pt-2 border-t border-stone-200/50 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => handleToggleTranslation(trKey, vow.text)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 hover:text-[#2F855A]"
                            >
                              <Globe className="w-3 h-3" />
                              {trState?.visible ? t.hideTranslation : t.seeTranslation}
                            </button>

                            <button
                              onClick={() => handleToggleResonate(selectedArtifact.id, vow.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-500 hover:text-rose-600"
                            >
                              <Heart className="w-3 h-3" />
                              <span>{vow.resonates || 0}</span>
                            </button>
                          </div>

                          {isOwnerOfSelected && !selectedArtifact.entrustedToVowId && (
                            <button
                              onClick={() => {
                                setEntrustTarget({ artifactId: selectedArtifact.id, vow });
                                setEntrustReason(t.reasons[0]);
                              }}
                              className="px-2.5 py-1 rounded-full bg-[#2F855A] hover:bg-[#276749] text-white text-[11px] font-semibold shadow-2xs transition"
                            >
                              {t.entrustBtn}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Footer: If Owner, show gentle note instead of vow box; if Entrusted, read-only; otherwise Vow Form */}
            {!selectedArtifact.entrustedToVowId &&
              (isOwnerOfSelected ? (
                <div className="px-4 py-3 bg-[#FAF9F6] border-t border-stone-200 text-[11px] text-stone-500 text-center shrink-0">
                  {t.ownerCannotBidNote}
                </div>
              ) : (
                <form
                  onSubmit={handleAddVow}
                  className="p-3 bg-[#FAF9F6] border-t border-stone-200 shrink-0 space-y-2"
                >
                  <div className="relative">
                    <textarea
                      rows={2}
                      value={vowText}
                      onChange={(e) => setVowText(e.target.value)}
                      placeholder={t.writeVowPlaceholder}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-[#2F855A] resize-none pr-14"
                    />
                    <span
                      className={`absolute bottom-2 right-2.5 text-[10px] font-bold ${
                        vowWords > 50 ? 'text-rose-600' : 'text-stone-400'
                      }`}
                    >
                      {vowWords}/50
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1.5 text-xs text-stone-600 bg-white border border-stone-200 px-2.5 py-1.5 rounded-xl cursor-pointer hover:border-stone-300">
                      <Camera className="w-3.5 h-3.5 text-[#2F855A]" />
                      <span className="truncate max-w-[120px]">
                        {vowPhoto ? '✓ Photo attached' : t.addPhotoOptional}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const compressed = await compressImageFile(e.target.files?.[0]);
                          setVowPhoto(compressed);
                        }}
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={!vowText.trim() || vowWords > 50}
                      className="px-4 py-1.5 rounded-xl bg-[#2F855A] disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-1.5 shadow-2xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {t.submitVow}
                    </button>
                  </div>
                </form>
              ))}
          </div>
        </div>
      )}

      {/* ====================================================================
          FULLSCREEN PHOTO LIGHTBOX (Click image to enlarge, click X or backdrop to close)
      ==================================================================== */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
            aria-label="Close image"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Enlarged view"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}

      {/* ====================================================================
          MODAL: ENTRUSTMENT DECISION & IDENTITY REVEAL
      ==================================================================== */}
      {entrustTarget && (
        <div className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-xl border border-stone-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1C1917]">{t.entrustModalTitle}</h3>
              <button onClick={() => setEntrustTarget(null)} className="text-stone-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">{t.entrustModalDesc}</p>

            <div className="bg-[#FAF9F6] p-3 rounded-2xl border border-stone-200/70 text-xs text-stone-700 italic">
              “{entrustTarget.vow.text}”
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                {t.whyChooseLabel}
              </label>
              <div className="space-y-1.5">
                {t.reasons.map((r) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setEntrustReason(r)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs border transition ${
                      entrustReason === r
                        ? 'bg-[#E6F4EA] border-[#2F855A] text-[#2F855A] font-semibold'
                        : 'bg-white border-stone-200 text-stone-600'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleConfirmEntrust}
              className="w-full py-3 rounded-xl bg-[#2F855A] text-white font-semibold text-sm shadow-xs"
            >
              {t.confirmEntrust}
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: OFFER NEW KEEPSAKE
      ==================================================================== */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateArtifact}
            className="w-full max-w-md max-h-[82vh] overflow-y-auto bg-white rounded-3xl p-5 shadow-xl border border-stone-200 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1C1917]">{t.newModalTitle}</h3>
              <button type="button" onClick={() => setShowNewModal(false)} className="text-stone-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">{t.itemTitleLabel}</label>
              <input
                type="text"
                required
                value={itemTitle}
                onChange={(e) => setItemTitle(e.target.value)}
                placeholder={t.itemTitlePlaceholder}
                className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 bg-[#FAF9F6]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">
                {t.companionTimeLabel}
              </label>
              <input
                type="text"
                value={itemCompanion}
                onChange={(e) => setItemCompanion(e.target.value)}
                placeholder={t.companionTimePlaceholder}
                className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 bg-[#FAF9F6]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">{t.itemStoryLabel}</label>
              <textarea
                rows={3}
                required
                value={itemStory}
                onChange={(e) => setItemStory(e.target.value)}
                placeholder={t.itemStoryPlaceholder}
                className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 bg-[#FAF9F6] resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex flex-col items-center justify-center p-3 rounded-2xl border border-dashed border-stone-300 bg-[#FAF9F6] cursor-pointer hover:border-[#2F855A] text-center">
                <Camera className="w-5 h-5 text-[#2F855A] mb-1" />
                <span className="text-[11px] font-medium text-stone-700">
                  {itemMainPhoto ? '✓ Main Photo Ready' : t.mainPhotoLabel}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const c = await compressImageFile(e.target.files?.[0]);
                    setItemMainPhoto(c);
                  }}
                />
              </label>

              <label className="flex flex-col items-center justify-center p-3 rounded-2xl border border-dashed border-stone-300 bg-[#FAF9F6] cursor-pointer hover:border-amber-500 text-center">
                <Sparkles className="w-5 h-5 text-amber-600 mb-1" />
                <span className="text-[11px] font-medium text-stone-700">
                  {itemScarPhoto ? '✓ Scar Photo Ready' : t.scarPhotoLabel}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const c = await compressImageFile(e.target.files?.[0]);
                    setItemScarPhoto(c);
                  }}
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#2F855A] text-white font-semibold text-sm shadow-xs"
            >
              {t.publishBtn}
            </button>
          </form>
        </div>
      )}

      {/* ====================================================================
          MODAL: PERSONAL VILLAGER PROFILE
      ==================================================================== */}
      {showProfile && currentUser && (
        <div
          onClick={() => setShowProfile(false)}
          className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[78vh] bg-white rounded-3xl shadow-xl border border-stone-200 flex flex-col overflow-hidden"
          >
            <div className="p-4 border-b border-stone-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <VillagerAvatar index={currentUser.avatar} size={44} />
                <div>
                  <h3 className="text-base font-bold text-[#1C1917]">{currentUser.name}</h3>
                  <p className="text-xs text-stone-500">
                    {t.ageLabel} {currentUser.age}
                    {currentUser.bio ? ` • ${currentUser.bio}` : ''}
                  </p>
                </div>
              </div>
              <button onClick={() => setShowProfile(false)} className="text-stone-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-4 pt-3 flex gap-2">
              <button
                onClick={() => setProfileTab('keepsakes')}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition ${
                  profileTab === 'keepsakes'
                    ? 'bg-[#E6F4EA] border-[#2F855A] text-[#2F855A]'
                    : 'bg-[#FAF9F6] border-stone-200 text-stone-600'
                }`}
              >
                {t.myKeepsakes} ({myListedArtifacts.length})
              </button>
              <button
                onClick={() => setProfileTab('vows')}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition ${
                  profileTab === 'vows'
                    ? 'bg-[#E6F4EA] border-[#2F855A] text-[#2F855A]'
                    : 'bg-[#FAF9F6] border-stone-200 text-stone-600'
                }`}
              >
                {t.myVows} ({myWrittenVows.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {profileTab === 'keepsakes' ? (
                myListedArtifacts.length === 0 ? (
                  <p className="text-xs text-stone-400 text-center py-8">—</p>
                ) : (
                  myListedArtifacts.map((art) => (
                    <div
                      key={art.id}
                      onClick={() => {
                        setShowProfile(false);
                        setSelectedArtifactId(art.id);
                      }}
                      className="p-3 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 flex items-center justify-between cursor-pointer hover:border-[#2F855A]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={art.mainPhoto}
                          alt={art.title}
                          className="w-11 h-11 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-stone-800 truncate">{art.title}</div>
                          <div className="text-[11px] text-stone-500">
                            {art.vows.length} {t.vowsCount}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
                    </div>
                  ))
                )
              ) : myWrittenVows.length === 0 ? (
                <p className="text-xs text-stone-400 text-center py-8">—</p>
              ) : (
                myWrittenVows.map(({ artifact, vow }) => {
                  const won = artifact.entrustedToVowId === vow.id;
                  const closed = Boolean(artifact.entrustedToVowId) && !won;
                  return (
                    <div
                      key={vow.id}
                      onClick={() => {
                        setShowProfile(false);
                        setSelectedArtifactId(artifact.id);
                      }}
                      className="p-3 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 space-y-1.5 cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-800">{artifact.title}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            won
                              ? 'bg-amber-100 text-amber-800'
                              : closed
                              ? 'bg-stone-200 text-stone-600'
                              : 'bg-[#E6F4EA] text-[#2F855A]'
                          }`}
                        >
                          {won ? t.statusWon : closed ? t.statusClosed : t.statusPending}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 line-clamp-2">“{vow.text}”</p>
                    </div>
                  );
                })
              )}
            </div>

            <div className="p-3 border-t border-stone-100">
              <button
                onClick={() => {
                  setShowProfile(false);
                  setScreen('character');
                }}
                className="w-full py-2.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-600 hover:bg-stone-50 flex items-center justify-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.switchVillager}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: LIVE ENTRUSTED LEADERBOARD
      ==================================================================== */}
      {showLeaderboard && (
        <div
          onClick={() => setShowLeaderboard(false)}
          className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[75vh] bg-white rounded-3xl p-5 shadow-xl border border-stone-200 flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <h3 className="text-base font-bold text-[#1C1917]">{t.leaderboardTitle}</h3>
              </div>
              <button onClick={() => setShowLeaderboard(false)} className="text-stone-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5">
              {entrustedList.length === 0 ? (
                <p className="text-xs text-stone-400 text-center py-8">{t.leaderboardEmpty}</p>
              ) : (
                entrustedList.map(({ artifact, winnerVow }) => (
                  <div
                    key={artifact.id}
                    onClick={() => {
                      setShowLeaderboard(false);
                      setSelectedArtifactId(artifact.id);
                    }}
                    className="p-3 rounded-2xl bg-[#FAF9F6] border border-amber-200/80 space-y-1.5 cursor-pointer hover:border-amber-400"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-stone-800">
                      <span>{artifact.title}</span>
                      <span className="text-amber-700">
                        {artifact.ownerName} → {winnerVow?.bidderName}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 italic">“{winnerVow?.text}”</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: ADMIN PIN (8476)
      ==================================================================== */}
      {showPinModal && (
        <div
          onClick={() => setShowPinModal(false)}
          className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleVerifyAdminPin}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs bg-white rounded-3xl p-5 shadow-xl border border-stone-200 space-y-3 text-center"
          >
            <h3 className="text-base font-bold">{t.adminPinTitle}</h3>
            <p className="text-xs text-stone-500">{t.adminPinDesc}</p>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="••••"
              className="w-full text-center tracking-[0.5em] text-lg font-bold py-2 rounded-xl border border-stone-200 bg-[#FAF9F6]"
            />
            {pinError && <p className="text-xs text-rose-600">Incorrect PIN</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1C1917] text-white text-xs font-semibold"
            >
              {t.unlockBtn}
            </button>
          </form>
        </div>
      )}

      {/* ====================================================================
          MODAL: UX RESEARCH DATA & CSV EXPORT
      ==================================================================== */}
      {showResearch && (
        <div
          onClick={() => setShowResearch(false)}
          className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[78vh] bg-white rounded-3xl p-5 shadow-xl border border-stone-200 flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold">{t.researchTitle}</h3>
              <button onClick={() => setShowResearch(false)} className="text-stone-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3 text-center">
              <div className="p-2.5 rounded-2xl bg-[#FAF9F6] border border-stone-200">
                <div className="text-lg font-extrabold text-[#2F855A]">{villagers.length}</div>
                <div className="text-[10px] text-stone-500">Villagers</div>
              </div>
              <div className="p-2.5 rounded-2xl bg-[#FAF9F6] border border-stone-200">
                <div className="text-lg font-extrabold text-[#1C1917]">{artifacts.length}</div>
                <div className="text-[10px] text-stone-500">Keepsakes</div>
              </div>
              <div className="p-2.5 rounded-2xl bg-[#FAF9F6] border border-stone-200">
                <div className="text-lg font-extrabold text-amber-600">
                  {artifacts.reduce((acc, a) => acc + a.vows.length, 0)}
                </div>
                <div className="text-[10px] text-stone-500">Total Vows</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 text-xs mb-3">
              {artifacts.map((a) => (
                <div key={a.id} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-stone-200/70">
                  <div className="font-bold text-stone-800">
                    {a.title} (Owner: {a.ownerName}, {a.ownerAge})
                  </div>
                  <div className="text-stone-500 mt-0.5">
                    Vows: {a.vows.length} • Status:{' '}
                    {a.entrustedToVowId ? `Entrusted (${a.entrustReason})` : 'Open'}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] text-stone-500 mb-2 px-1">
              <span>
                Cloud Sync:{' '}
                <strong className={cloudStatus === 'connected' ? 'text-[#2F855A]' : 'text-amber-600'}>
                  {cloudStatus === 'connected'
                    ? '● Connected (Supabase)'
                    : `○ Local Fallback${cloudErrorMsg ? ` (${cloudErrorMsg})` : ''}`}
                </strong>
              </span>
              <button
                type="button"
                onClick={async () => {
                  try {
                    const localArts = JSON.parse(localStorage.getItem('wt_artifacts_v1') || '[]');
                    const localVils = JSON.parse(localStorage.getItem('wt_villagers_v1') || '[]');
                    if (localArts.length > 0) {
                      const mergedArts = [...localArts];
                      artifacts.forEach((ca) => {
                        if (!mergedArts.some((la) => la.id === ca.id)) mergedArts.push(ca);
                      });
                      const mergedVils = [...localVils];
                      villagers.forEach((cv) => {
                        if (!mergedVils.some((lv) => lv.id === cv.id)) mergedVils.push(cv);
                      });
                      setArtifacts(mergedArts);
                      setVillagers(mergedVils);
                      await supabase
                        .from('village_state')
                        .upsert({ id: 'main', artifacts: mergedArts, villagers: mergedVils, updated_at: new Date().toISOString() });
                      alert('Local keepsakes synced to cloud!');
                    }
                  } catch {}
                }}
                className="underline text-[#2F855A] font-medium"
              >
                Sync Local Backup ↑
              </button>
            </div>

            <button
              onClick={handleExportCsv}
              className="w-full py-3 rounded-xl bg-[#2F855A] text-white font-semibold text-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              {t.exportCsv}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
