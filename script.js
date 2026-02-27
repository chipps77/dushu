let timeLeft = parseInt(localStorage.getItem("timeLeft") || "1500");
let timer = null;
let walkFrames = ["walk1.PNG", "walk2.PNG"];
let currentFrame = 0;
let isWalking = false;
let moveInterval = null;
let frameInterval = null;
let autoTalkInterval = null;
let activeSeconds = 0;
let isAutoPaused = false;
let typingInterval = null;
let hakuFrames = ["haku_walk1.PNG", "haku_walk2.PNG"];
let mataFrames = ["mata_walk1.PNG", "mata_walk2.PNG"];
let moyaFrames = ["moya_walk1.PNG", "moya_walk2.PNG"];
let miyeonFrames = ["miyeon_walk1.PNG", "miyeon_walk2.PNG"];
let minnieFrames = ["minnie_walk1.PNG", "minnie_walk2.PNG"];
let soyeonFrames = ["soyeon_walk1.PNG", "soyeon_walk2.PNG"];
let yuqiFrames = ["yuqi_walk1.PNG", "yuqi_walk2.PNG"];

let hakuFrame = 0;
let mataFrame = 0;
let moyaFrame = 0;
let miyeonFrame = 0;
let minnieFrame = 0;
let soyeonFrame = 0;
let yuqiFrame = 0;



const idol = document.getElementById("idol");
const timeDisplay = document.getElementById("time");
const bubble = document.getElementById("idolText");
const title = document.getElementById("idolTitle");

const idolWidth = 64;
const totalDuration = 1500; // 25分鐘
const screenWidth = window.innerWidth;
const targetLeft = screenWidth - idolWidth;
const speedPerSecond = targetLeft / totalDuration;

function updateDisplay() {
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  let timeStr = "";

  if (hours > 0) {
    timeStr = `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  } else {
    timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  timeDisplay.textContent = timeStr;
  localStorage.setItem("timeLeft", timeLeft);
  updateProgressBar();
}



function speak(text, sticky = false) {

  if (typingInterval) {
    clearInterval(typingInterval);
    typingInterval = null;
  }

  bubble.textContent = "";
  bubble.style.opacity = "1";

  const name = localStorage.getItem("idolName") || "Shu";
  const fullText = `${name}：${text}`;
  let index = 0;

  typingInterval = setInterval(() => {
    bubble.textContent += fullText[index];
    index++;

    if (index >= fullText.length) {
      clearInterval(typingInterval);
      typingInterval = null;

      if (!sticky) {
        setTimeout(() => {
          bubble.textContent = "";
          bubble.style.opacity = "0";
        }, 5000);
      }
    }
  }, 50);
}


function startTimer() {
  clearInterval(frameInterval);

  if (!autoTalkInterval) {
    autoTalkInterval = setInterval(() => {
      if (document.visibilityState === "visible") {
        activeSeconds++;
        if (activeSeconds >= 10) {
          activeSeconds = 0;
          const idleLines = [
            "我的狗會說三國語言喔～",
            "記得喝水喔～",
            "有拔過門牙嗎？",
            "總有一天我們會見面的 ",
            "我會陪你一起唷 💗",
            "你還在嗎...？嘿嘿",
            "肚子有點餓了 🍙",
            "你應該有專心吧？",
            "給每件事都賦予意義就會很累，懂嗎？",
            "認真讀shu～",
            "唸完再去看我的綜藝吧，我可是主持人喔",
            "油囉奔！～油囉奔！～",
            "哎一古...",
            "我是葉波舒舒～",
            "專心點，少來煩姐哈～",
            "安妞～",
            "我是葉波舒舒～",
            "如果不過好現在，怎麼會有好的未來",
            "我知道我很漂亮，但不用一直盯著我吧...",
            "莎朗嘿呦～",
          ];
          const line = idleLines[Math.floor(Math.random() * idleLines.length)];
          speak(line);
        }
      }
    }, 1000);
  }

  if (timer) return;

  speak("我們開始囉！");
  timer = setInterval(() => {
    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(timer);
      timer = null;
      // 不再讓時間變成負的，直接在結算後重置為 25 分鐘

      // 🎁 給盤子邏輯
      const totalDuration = parseInt(localStorage.getItem("totalDuration") || "1500");
      const minutes = Math.floor(totalDuration / 60);
      let plates = Math.floor(minutes / 25) * 3;
      const remaining = minutes % 25;
      if (remaining >= 10) {
        plates += Math.floor(remaining / 10);
      }

      const oldCount = parseInt(localStorage.getItem("plates") || "0");
      const newCount = oldCount + plates;
      localStorage.setItem("plates", newCount.toString());
      document.getElementById("plateCount").textContent = newCount;

      // 🎉 說話
      speak(`恭喜完成 ${minutes} 分鐘，獲得 ${plates} 個盤子！`, true);
      speak("完成了誒，想不到吧！盤子拿去啦～休息一下！", true);

      // 💫 重設畫面
      idol.src = "sit.PNG";

      const chars = ["dogHaku", "dogMata", "dogMoya", "charMiyeon", "charMinnie", "charSoyeon", "charYuqi"];
      chars.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.style.display === "block") {
          // 簡單處理：用 id 去掉 "dog"/"char" 前綴轉小寫 + "_sit.PNG" (或 .png)
          // 也可以寫死 map
          const map = {
            dogHaku: "haku_sit.PNG", dogMata: "mata_sit.PNG", dogMoya: "moya_sit.PNG",
            charMiyeon: "miyeon_sit.PNG", charMinnie: "minnie_sit.PNG",
            charSoyeon: "soyeon_sit.PNG", charYuqi: "yuqi_sit.PNG"
          };
          if (map[id]) el.src = map[id];
        }
      });

      isWalking = false;
      clearInterval(frameInterval);
      clearInterval(autoTalkInterval);
      autoTalkInterval = null;
      activeSeconds = 0;

      // ✅ 直接視為自動重置：時間恢復 25:00，進度條清空
      timeLeft = 1500;
      localStorage.setItem("timeLeft", "1500");
      localStorage.setItem("totalDuration", "1500");
      updateDisplay();     // 顯示 25:00
      updateProgressBar(); // 進度條歸零 & 角色回到最左邊
    }
  }, 1000);

  if (!isWalking) {
    startWalking();
  }
}


function pauseTimer() {

  clearInterval(timer);
  timer = null;
  clearInterval(moveInterval);
  clearInterval(frameInterval);
  clearInterval(autoTalkInterval);
  autoTalkInterval = null;
  activeSeconds = 0;

  idol.src = "sit_angry.PNG";

  const chars = ["dogHaku", "dogMata", "dogMoya", "charMiyeon", "charMinnie", "charSoyeon", "charYuqi"];
  chars.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.style.display === "block") {
      const map = {
        dogHaku: "haku_sit.PNG", dogMata: "mata_sit.PNG", dogMoya: "moya_sit.PNG",
        charMiyeon: "miyeon_sit.PNG", charMinnie: "minnie_sit.PNG",
        charSoyeon: "soyeon_sit.PNG", charYuqi: "yuqi_sit.PNG"
      };
      if (map[id]) el.src = map[id];
    }
  });

  if (!isAutoPaused) {
    speak("幹嘛暫停，又要休息嗎？", true);
  }
  isAutoPaused = false;

  isWalking = false;
  clearInterval(frameInterval);

}

function resetTimer() {
  clearInterval(autoTalkInterval);
  autoTalkInterval = null;
  activeSeconds = 0;

  clearInterval(timer);
  timer = null;

  // ✅ 正確設定 timeLeft 與 totalDuration
  timeLeft = 1500;
  localStorage.setItem("timeLeft", "1500");
  localStorage.setItem("totalDuration", "1500");

  updateDisplay();         // 會顯示 25:00
  updateProgressBar();     // 會讓進度條回到最左邊
  speak("重新來一次也沒關係！");
  isWalking = false;
  clearInterval(frameInterval);
}


function startWalking() {
  isWalking = true;
  frameInterval = setInterval(() => {

    // 偶像走路動畫
    currentFrame = (currentFrame + 1) % walkFrames.length;
    idol.src = walkFrames[currentFrame];

    // Haku 動畫

    // Haku
    if (document.getElementById("dogHaku").style.display === "block") {
      hakuFrame = (hakuFrame + 1) % hakuFrames.length;
      document.getElementById("dogHaku").src = hakuFrames[hakuFrame];
    }
    // Mata
    if (document.getElementById("dogMata").style.display === "block") {
      mataFrame = (mataFrame + 1) % mataFrames.length;
      document.getElementById("dogMata").src = mataFrames[mataFrame];
    }
    // Moya
    if (document.getElementById("dogMoya").style.display === "block") {
      moyaFrame = (moyaFrame + 1) % moyaFrames.length;
      document.getElementById("dogMoya").src = moyaFrames[moyaFrame];
    }

    // New Characters 走路動畫
    if (document.getElementById("charMiyeon").style.display === "block") {
      miyeonFrame = (miyeonFrame + 1) % miyeonFrames.length;
      document.getElementById("charMiyeon").src = miyeonFrames[miyeonFrame];
    }
    if (document.getElementById("charMinnie").style.display === "block") {
      minnieFrame = (minnieFrame + 1) % minnieFrames.length;
      document.getElementById("charMinnie").src = minnieFrames[minnieFrame];
    }
    if (document.getElementById("charSoyeon").style.display === "block") {
      soyeonFrame = (soyeonFrame + 1) % soyeonFrames.length;
      document.getElementById("charSoyeon").src = soyeonFrames[soyeonFrame];
    }
    if (document.getElementById("charYuqi").style.display === "block") {
      yuqiFrame = (yuqiFrame + 1) % yuqiFrames.length;
      document.getElementById("charYuqi").src = yuqiFrames[yuqiFrame];
    }
  }, 500);
}



function initPlateDisplay() {
  const count = parseInt(localStorage.getItem("plates") || "0");
  document.getElementById("plateCount").textContent = count;
}

function addPlate() {
  const newTotal = parseInt(localStorage.getItem("plates") || "0") + 3;
  localStorage.setItem("plates", newTotal);
  document.getElementById("plateCount").textContent = newTotal;
}

function toggleMenu() {
  const menu = document.getElementById("sideMenu");
  menu.classList.toggle("open");
}

function updateProgressBar() {
  const idolWidth = 73;
  const idolHeight = 73;
  const characterBottomMargin = 2; // 微調間距確保對齊

  const totalDuration = parseInt(localStorage.getItem("totalDuration") || "1500");
  const progress = ((totalDuration - timeLeft) / totalDuration);

  const wrapper = document.getElementById("progressWrapper");
  if (!wrapper) return;

  const wrapperRect = wrapper.getBoundingClientRect();
  const wrapperStart = wrapperRect.left;
  const wrapperWidth = wrapperRect.width;
  const wrapperTop = wrapperRect.top;

  // 統一對齊進度條的頂部邊緣減去人物高度
  const idolTop = wrapperTop - idolHeight - characterBottomMargin;

  // 更新進度條寬度
  const progressBar = document.getElementById("progressBar");
  if (progressBar) {
    progressBar.style.width = `${progress * 100}%`;
  }

  // 確保 idol 顯示
  idol.style.display = "block";
  idol.style.opacity = "1";

  // 偶像位置
  let idolX = (progress === 0)
    ? wrapperStart
    : wrapperStart + wrapperWidth * progress;

  // Safety check for layout issues
  if (wrapperWidth <= 0) {
    setTimeout(updateProgressBar, 100);
    return;
  }

  idolX = Math.max(wrapperStart, Math.min(wrapperStart + wrapperWidth - idolWidth, idolX));
  idol.style.left = `${idolX}px`;
  idol.style.top = `${idolTop}px`;

  // 狗狗與夥伴從 idol 左邊開始排
  const spacing = 4; // 間距
  const startObjX = idolX - spacing;

  const charList = [
    { id: "dogMoya", width: 48, height: 48 },
    { id: "dogHaku", width: 48, height: 48 },
    { id: "dogMata", width: 48, height: 48 },
    { id: "charMiyeon", width: 69, height: 69 },
    { id: "charMinnie", width: 69, height: 69 },
    { id: "charSoyeon", width: 66, height: 66 },
    { id: "charYuqi", width: 69, height: 69 }
  ];

  let currentX = startObjX;

  for (const char of charList) {
    const el = document.getElementById(char.id);
    if (el && el.style.display === "block") {
      // 動態設定大小以確保不同角色的比例正確
      el.style.width = `${char.width}px`;
      el.style.height = `${char.height}px`;

      currentX -= char.width;
      el.style.left = `${currentX}px`;
      // 根據每個角色的高度計算 top，確保底部對齊
      const charTop = wrapperTop - char.height - characterBottomMargin;
      el.style.top = `${charTop}px`;
      currentX -= spacing;
    }
  }
}




function customizeTimer() {
  pauseTimer();

  const input = prompt("請輸入新的倒數時間（分鐘，至少 25）");
  if (!input) return;

  const minutes = parseInt(input);
  if (isNaN(minutes) || minutes < 25) {
    alert("請輸入大於或等於 25 的數字（單位：分鐘）");
    return;
  }

  const newTime = minutes * 60;
  timeLeft = newTime;
  localStorage.setItem("totalDuration", newTime.toString());
  localStorage.setItem("timeLeft", newTime.toString());

  updateDisplay();
  updateProgressBar();

  speak(`設定成 ${minutes} 分鐘啦～完成後會給你盤子唷 💗`, true);
}



function toggleFullscreen() {
  const elem = document.documentElement;

  const isFull = document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement;

  if (!isFull) {
    // 進入全螢幕
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  } else {
    // 離開全螢幕
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }
}

// 自動切換圖示
function updateFullscreenButton() {
  const btn = document.getElementById("fullscreenBtn");
  const isFull = document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement;

  btn.textContent = isFull ? "❎" : "full screen";
}

// 監聽全螢幕狀態變化
document.addEventListener("fullscreenchange", updateFullscreenButton);
document.addEventListener("webkitfullscreenchange", updateFullscreenButton);
document.addEventListener("mozfullscreenchange", updateFullscreenButton);
document.addEventListener("MSFullscreenChange", updateFullscreenButton);


function showDogsIfOwned() {
  const list = [
    { key: "dog_haku", id: "dogHaku" },
    { key: "dog_mata", id: "dogMata" },
    { key: "dog_moya", id: "dogMoya" },
    { key: "char_miyeon", id: "charMiyeon" },
    { key: "char_minnie", id: "charMinnie" },
    { key: "char_soyeon", id: "charSoyeon" },
    { key: "char_yuqi", id: "charYuqi" }
  ];

  list.forEach(item => {
    const show = localStorage.getItem("display_" + item.key) === "true"; // 注意這裡 key 統一
    const el = document.getElementById(item.id);
    if (el) el.style.display = show ? "block" : "none";
  });

  // 立刻重新定位，避免「顯示了但位置沒更新」或「插在 wrapper 內導致 top/left 錯誤」的狀況
  setTimeout(updateProgressBar, 0);
}




function goPage(url) {
  const menu = document.getElementById("sideMenu");
  if (menu) menu.classList.remove("open");

  if (url === "bag.html") {
    pauseTimer();
    localStorage.setItem("fromBag", "true");
  }
  if (url === "store.html") {
    localStorage.setItem("fromStore", "true");
  }

  window.location.href = url;
}

window.onload = () => {
  updateFullscreenButton();

  // Show the selected avatar instead of always defaulting to Shu
  syncIdolAvatar();

  // 建立新角色的 DOM 元素 (如果 HTML 裡還沒有)
  // 為了方便，我們動態檢查並插入
  const wrapper = document.getElementById("progressWrapper");
  if (wrapper) {
    const newIds = ["charMiyeon", "charMinnie", "charSoyeon", "charYuqi"];
    newIds.forEach(id => {
      if (!document.getElementById(id)) {
        const img = document.createElement("img");
        img.id = id;
        // 預設圖
        const map = {
          charMiyeon: "miyeon_sit.PNG", charMinnie: "minnie_sit.PNG",
          charSoyeon: "soyeon_sit.PNG", charYuqi: "yuqi_sit.PNG"
        };
        img.src = map[id];
        img.className = "pixel-dog"; // 共用 css
        img.style.display = "none";
        // 插在 body：因為 updateProgressBar() 用的是「視窗座標」在算 top/left
        // 插在 wrapper 會變成「相對 wrapper」導致完全跑位，看起來像沒出現
        document.body.appendChild(img);
      }
    });
  }

  showDogsIfOwned();

  if (!localStorage.getItem("totalDuration")) {
    localStorage.setItem("totalDuration", "1500");
  }

  const savedName = localStorage.getItem("idolName") || "Shu";
  title.textContent = `${savedName}陪你讀SHU`;

  updateDisplay();
  initPlateDisplay();

  if (localStorage.getItem("fromStore") === "true") {
    speak("去買禮物給我了嗎？～按下開始，我們繼續吧！", true);
    localStorage.removeItem("fromStore");
  } else if (localStorage.getItem("fromBag") === "true") {
    speak("你去哪裡了啊？回來就好～按下開始吧！", true);
    localStorage.removeItem("fromBag");
  } else {
    speak("我會陪你一起唷！", true);
  }
  idol.style.opacity = "1";
  updateProgressBar();

};

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    if (timer) {
      isAutoPaused = true;
      pauseTimer();
    }
    clearInterval(autoTalkInterval);
    autoTalkInterval = null;
    activeSeconds = 0;
  } else if (document.visibilityState === "visible") {
    setTimeout(() => {
      if (document.visibilityState === "visible") {
        speak("喂喂～你剛剛去哪了？我都有在等你唷 💢", true);
      }
    }, 1000);
  }
});

document.addEventListener("fullscreenchange", () => {
  setTimeout(updateProgressBar, 100);
});
document.addEventListener("webkitfullscreenchange", () => {
  setTimeout(updateProgressBar, 100);
});
window.addEventListener("resize", () => {
  setTimeout(updateProgressBar, 100);
});




// Fix for disappearing idol on back navigation
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    // Page restored from bfcache
    setTimeout(updateProgressBar, 100);
  }
  // Force update anyway
  setTimeout(() => {
    updateProgressBar();
    const idol = document.getElementById('idol');
    if (idol) idol.style.display = 'block';
  }, 200);
});

/* SPA Overlay Logic */
function openOverlay(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;

  // Pause main timer logic visually or functionally?
  // Old behavior was navigating away, so timer paused.
  // We can pause timer here.
  if (timer) {
    pauseTimer();
  }

  overlay.style.display = "flex";

  // Init logic based on overlay
  if (id === 'backpackOverlay') {
    initBackpack();
  } else if (id === 'storeOverlay') {
    initStore();
  }

  const menu = document.getElementById("sideMenu");
  if (menu) menu.classList.remove("open");
}

function closeOverlay(id) {
  const overlay = document.getElementById(id);
  if (overlay) overlay.style.display = "none";

  // Update main display things that might have changed
  updateDisplay();
  updateProgressBar();

  const savedName = localStorage.getItem("idolName") || "Shu";
  const title = document.getElementById("idolTitle");
  if (title) title.textContent = `${savedName}陪你讀SHU`;
}

/* Backpack Logic Merged */
function initBackpack() {
  // Update Idol Card in Backpack
  const name = localStorage.getItem("idolName") || "Shu";
  const nameEl = document.getElementById("bagIdolNameText");
  if (nameEl) nameEl.textContent = name;

  const level = parseInt(localStorage.getItem("idol_level") || "1");
  const exp = parseInt(localStorage.getItem("idol_exp") || "0");
  const expTable = { 1: 89, 2: 106, 3: 520, 4: 1314, 5: 2000, 6: 2018 };
  const needed = expTable[level] || 99999;

  const lvlEl = document.getElementById("bagIdolLevel");
  if (lvlEl) lvlEl.textContent = level;
  const expEl = document.getElementById("bagIdolExp");
  if (expEl) expEl.textContent = exp;
  const nextEl = document.getElementById("bagExpToNext");
  if (nextEl) nextEl.textContent = needed;

  // Exp Bar
  const container = document.getElementById("bagExpBarContainer");
  if (container) {
    container.innerHTML = "";
    const total = 10;
    const filled = Math.floor((exp / needed) * total);
    for (let i = 0; i < total; i++) {
      const block = document.createElement("div");
      block.style.backgroundColor = i < filled ? "#e0e0e0" : "#fff";
      container.appendChild(block);
    }
  }

  // Food counts
  ["cake", "vege", "kimchi_rice", "rice"].forEach(item => {
    const el = document.getElementById(item);
    if (el) el.textContent = localStorage.getItem("item_" + item) || "0";
  });

  // Init tabs
  switchTab('food');

  // Update Partners
  updateBagPartners();

  // Visuals
  updateDogVisualInBag();

  // Avatars
  renderAvatars();
  updateAvatarDisplay(); // for bag static image
}

function switchTab(tab) {
  document.querySelectorAll('.tab').forEach(el => {
    el.classList.toggle('active', el.dataset.tab === tab);
  });
  document.querySelectorAll('.tab-panel').forEach(el => {
    el.classList.toggle('active', el.id === 'tab_' + tab);
  });
}

function updateBagPartners() {
  const allKeys = ["dog_haku", "dog_mata", "dog_moya", "char_miyeon", "char_minnie", "char_soyeon", "char_yuqi"];
  allKeys.forEach(key => {

    const owned = localStorage.getItem("item_" + key) === "true";
    const show = localStorage.getItem("display_" + key) === "true";
    const spanId = "bag_" + key;

    const span = document.getElementById(spanId);
    if (!span) return;
    const button = span.closest(".item-button");

    if (!owned) {
      if (button) button.style.display = "none";
    } else {
      if (button) button.style.display = "flex";
      if (show) {
        span.textContent = "✔ 顯示";
        if (button) button.classList.add("in-use");
      } else {
        span.textContent = "✔";
        if (button) button.classList.remove("in-use");
      }
    }
  });
}

function toggleDog(key) {
  const owned = localStorage.getItem("item_" + key) === "true";
  if (!owned) {
    alert("你還沒有這個夥伴唷！");
    return;
  }
  const current = localStorage.getItem("display_" + key) === "true";
  localStorage.setItem("display_" + key, (!current).toString());

  const nameMap = {
    dog_haku: "Haku", dog_mata: "Mata", dog_moya: "Moya",
    char_miyeon: "Miyeon", char_minnie: "Minnie", char_soyeon: "Soyeon", char_yuqi: "Yuqi"
  };
  const name = nameMap[key] || "夥伴";

  // Use bag speech bubble
  speakBag((!current ? `${name} 來陪你走走囉～` : `${name} 回去休息了唷～`));

  updateBagPartners();
  updateDogVisualInBag();

  showDogsIfOwned();
}

function speakBag(text) {
  // Speak in the backpack overlay bubble
  const bubble = document.getElementById("bagIdolText");
  if (!bubble) return;
  const name = localStorage.getItem("idolName") || "Shu";

  // Simple show
  bubble.textContent = name + "：" + text;
  // Clear after 3s
  setTimeout(() => {
    bubble.textContent = "";
  }, 3000);
}

function updateDogVisualInBag() {
  const container = document.getElementById("dogDisplayContainer");
  if (!container) return;
  container.innerHTML = "";

  const dogs = [
    { key: "dog_moya", img: "moya_sit.PNG", name: "Moya" },
    { key: "dog_haku", img: "haku_sit.PNG", name: "Haku" },
    { key: "dog_mata", img: "mata_sit.PNG", name: "Mata" },
    { key: "char_miyeon", img: "miyeon_sit.PNG", name: "Miyeon" },
    { key: "char_minnie", img: "minnie_sit.PNG", name: "Minnie" },
    { key: "char_soyeon", img: "soyeon_sit.PNG", name: "Soyeon" },
    { key: "char_yuqi", img: "yuqi_sit.PNG", name: "Yuqi" },
  ];

  dogs.forEach(dog => {
    const show = localStorage.getItem("display_" + dog.key) === "true";
    if (show) {
      const wrapper = document.createElement("div");
      wrapper.style.display = "flex";
      wrapper.style.flexDirection = "column";
      wrapper.style.alignItems = "center";
      wrapper.style.width = "auto";
      wrapper.style.margin = "0 6px";
      wrapper.style.marginBottom = "8px";

      const img = document.createElement("img");
      img.src = dog.img;
      img.style.width = "50px";
      img.style.height = "50px";
      img.style.imageRendering = "pixelated";

      const label = document.createElement("div");
      label.textContent = dog.name;
      label.style.fontSize = "12px";
      label.style.marginTop = "2px";
      label.style.textAlign = "center";

      wrapper.appendChild(img);
      wrapper.appendChild(label);
      container.appendChild(wrapper);
    }
  });
}

function renderAvatars() {
  const grid = document.getElementById("avatarGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const avatars = [
    { key: "dog_moya", name: "Moya", img: "avatar_dog_moya.PNG" },
    { key: "dog_haku", name: "Haku", img: "avatar_dog_haku.png" },
    { key: "dog_mata", name: "Mata", img: "avatar_dog_mata.png" },
    { key: "char_miyeon", name: "Miyeon", img: "avatar_char_miyeon.PNG" },
    { key: "char_minnie", name: "Minnie", img: "avatar_char_minnie.PNG" },
    { key: "char_soyeon", name: "Soyeon", img: "avatar_char_soyeon.PNG" },
    { key: "char_yuqi", name: "Yuqi", img: "avatar_char_yuqi.PNG" },
  ];

  const current = localStorage.getItem("current_avatar");

  avatars.forEach(av => {
    const owned = localStorage.getItem("avatar_" + av.key) === "true";
    if (!owned) return;

    const btn = document.createElement("div");
    btn.className = "avatar-btn";
    if (current === av.key) btn.classList.add("in-use");

    btn.onclick = () => toggleAvatar(av.key, av.name);

    const img = document.createElement("img");
    img.src = av.img;
    img.className = "avatar-img";
    img.onerror = function () { this.src = "sit.PNG"; };

    const lbl = document.createElement("div");
    lbl.textContent = current === av.key ? "使用中" : av.name;
    lbl.style.fontSize = "12px";

    btn.appendChild(img);
    btn.appendChild(lbl);
    grid.appendChild(btn);
  });
}

function toggleAvatar(key, name) {
  const owned = localStorage.getItem("avatar_" + key) === "true";
  if (!owned) return;
  const current = localStorage.getItem("current_avatar");

  if (current === key) {
    if (confirm(`是否要取下 ${name} 頭像，換回初始頭像？`)) {
      localStorage.removeItem("current_avatar");
      updateAvatarDisplay();
    }
  } else {
    const msg = current ? `是否將頭像更換為 ${name}？` : `是否將頭像更換為 ${name}？`;
    if (confirm(msg)) {
      localStorage.setItem("current_avatar", key);
      updateAvatarDisplay();
    }
  }
}

function updateAvatarDisplay() {
  renderAvatars();
  // Update local static image
  const current = localStorage.getItem("current_avatar");
  const img = document.getElementById("bagIdolStatic");
  if (!img) return; // if bag overlay not open

  if (current) {
    const map = {
      dog_haku: "avatar_dog_haku.png",
      dog_mata: "avatar_dog_mata.png",
      dog_moya: "avatar_dog_moya.PNG",
      char_miyeon: "avatar_char_miyeon.PNG",
      char_minnie: "avatar_char_minnie.PNG",
      char_soyeon: "avatar_char_soyeon.PNG",
      char_yuqi: "avatar_char_yuqi.PNG",
    };
    if (map[current]) img.src = map[current];
  } else {
    img.src = "sit.PNG";
  }
}

function feedIdol(itemKey) {
  const name = localStorage.getItem("idolName") || "Shu";
  const nameMap = { "cake": "蛋糕", "vege": "蔬菜", "kimchi_rice": "泡菜炒飯", "rice": "白飯" };
  const expMap = { "cake": 16, "vege": 6, "kimchi_rice": 20, "rice": 6 };

  let raw = localStorage.getItem("item_" + itemKey);
  let count = parseInt(raw);
  if (isNaN(count) || count <= 0) {
    alert("你沒有這個食物唷！");
    return;
  }

  if (confirm(`要餵${name}吃${nameMap[itemKey]}嗎？`)) {
    count -= 1;
    localStorage.setItem("item_" + itemKey, count.toString());

    let level = parseInt(localStorage.getItem("idol_level") || "1");
    let exp = parseInt(localStorage.getItem("idol_exp") || "0");
    exp += expMap[itemKey] || 0;

    const expTable = { 1: 89, 2: 106, 3: 520, 4: 1314, 5: 2000, 6: 2018 };
    const expNeeded = (lvl) => expTable[lvl] || 99999;

    let leveledUp = false;
    while (exp >= expNeeded(level)) {
      exp -= expNeeded(level);
      level++;
      leveledUp = true;
    }
    localStorage.setItem("idol_exp", exp);
    localStorage.setItem("idol_level", level);
    initBackpack(); // Refresh exp view

    if (leveledUp) {
      alert(`🎉 ${name}升級了！目前等級 ${level}！`);
    }

    speakBag(`${name}好像吃得很開心 💗`);
  }
}


/* Store Logic Merged */
function initStore() {
  const el = document.getElementById("storePlateCount");
  if (el) el.textContent = localStorage.getItem("plates") || "0";
  checkAllOwned();
}

function buyItem(itemKey, cost) {
  const quantityItems = ["cake", "vege", "kimchi_rice", "rice"];
  const plates = parseInt(localStorage.getItem("plates") || "0");

  if (plates < cost) {
    alert("你的盤子不夠唷！");
    return;
  }

  // 偶像蛋：先檢查是否已全部擁有
  if (itemKey === "idol_egg") {
    const alreadyAllOwned = checkAllOwned();
    if (alreadyAllOwned) {
      if (!localStorage.getItem("idol_all_owned_notified")) {
        alert("🎉 恭喜您已擁有所有偶像！");
        localStorage.setItem("idol_all_owned_notified", "true");
      }
      // 直接不扣盤子
      return;
    }
  }

  // 扣盤子
  localStorage.setItem("plates", (plates - cost).toString());

  if (quantityItems.includes(itemKey)) {
    const current = parseInt(localStorage.getItem("item_" + itemKey) || "0");
    localStorage.setItem("item_" + itemKey, (current + 1).toString());
  } else {
    localStorage.setItem("item_" + itemKey, "true");
  }

  if (itemKey === "idol_egg") {
    const chars = [
      { key: "dog_haku", name: "狗狗 Haku", prob: 0.15 },
      { key: "dog_mata", name: "狗狗 Mata", prob: 0.15 },
      { key: "dog_moya", name: "狗狗 Moya", prob: 0.15 },
      { key: "char_miyeon", name: "Miyeon", prob: 0.08 },
      { key: "char_minnie", name: "Minnie", prob: 0.08 },
      { key: "char_soyeon", name: "Soyeon", prob: 0.08 },
      { key: "char_yuqi", name: "Yuqi", prob: 0.08 }
    ];

    function giveRice(count = 3) {
      const current = parseInt(localStorage.getItem("item_rice") || "0");
      localStorage.setItem("item_rice", (current + count).toString());
      alert("🍚 沒抽到/已擁有，獲得了 " + count + " 碗白飯");
    }

    function giveCake(count = 1) {
      const current = parseInt(localStorage.getItem("item_cake") || "0");
      localStorage.setItem("item_cake", (current + count).toString());
      alert("🍰 已擁有該夥伴，改送蛋糕！");
    }

    // pity 計數
    let pity = parseInt(localStorage.getItem("idol_egg_pity") || "0");
    pity += 1;

    // 尚未擁有的角色
    const notOwned = chars.filter(c => localStorage.getItem("item_" + c.key) !== "true");
    let wonChar = null;

    if (notOwned.length > 0 && pity >= 10) {
      // 保底：從未擁有的中選一個
      wonChar = notOwned[Math.floor(Math.random() * notOwned.length)];
    } else {
      // 正常隨機
      const roll = Math.random();
      let accumulated = 0;
      for (let c of chars) {
        accumulated += c.prob;
        if (roll < accumulated) {
          wonChar = c;
          break;
        }
      }
    }

    if (wonChar) {
      const hasIt = localStorage.getItem("item_" + wonChar.key) === "true";
      if (!hasIt) {
        localStorage.setItem("item_" + wonChar.key, "true");
        localStorage.setItem("avatar_" + wonChar.key, "true");
        alert("🎉 恭喜抽到了 " + wonChar.name + "！\n獲得了夥伴也獲得了對應頭像！");
        pity = 0; // 有抽到新偶像就重置保底
      } else {
        giveCake();
      }
    } else {
      giveRice();
    }

    localStorage.setItem("idol_egg_pity", pity.toString());
    checkAllOwned();
  }

  initStore(); // Refresh visual
  alert("購買成功：" + itemKey);
}

function checkAllOwned() {
  const keys = [
    "item_dog_haku", "item_dog_mata", "item_dog_moya",
    "item_char_miyeon", "item_char_minnie", "item_char_soyeon", "item_char_yuqi"
  ];
  const allOwned = keys.every(k => localStorage.getItem(k) === "true");
  const btn = document.getElementById("btn_idol_egg");
  if (btn) {
    btn.style.display = allOwned ? "none" : "inline-block";
  }
  return allOwned;
}

/* Todo List Logic */
function initTodoList() {
  renderTodo();
}

function addTodo() {
  const input = document.getElementById("todoInput");
  const text = input.value.trim();
  if (!text) return;

  const item = { text, done: false };
  const list = JSON.parse(localStorage.getItem("todoList") || "[]");
  list.push(item);
  localStorage.setItem("todoList", JSON.stringify(list));
  input.value = "";
  renderTodo();
}

function deleteSelected() {
  const list = JSON.parse(localStorage.getItem("todoList") || "[]");
  const doneItems = list.filter(item => item.done);
  if (doneItems.length === 0) {
    alert("目前沒有已完成項目可刪除。");
    return;
  }
  if (confirm(`將刪除 ${doneItems.length} 項已完成事項，是否繼續？`)) {
    const newList = list.filter(item => !item.done);
    localStorage.setItem("todoList", JSON.stringify(newList));
    renderTodo();
  }
}

function renderTodo() {
  const list = JSON.parse(localStorage.getItem("todoList") || "[]");
  const ul = document.getElementById("todoList");
  if (!ul) return;
  ul.innerHTML = "";

  list.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = item.done ? "todo-item done" : "todo-item";

    // Toggle done
    li.onclick = () => {
      list[index].done = !list[index].done;
      localStorage.setItem("todoList", JSON.stringify(list));
      renderTodo();
    };

    const span = document.createElement("span");
    span.textContent = item.text;

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.onclick = (e) => {
      e.stopPropagation();
      const newText = prompt("修改內容：", item.text);
      if (newText !== null) {
        list[index].text = newText.trim();
        localStorage.setItem("todoList", JSON.stringify(list));
        renderTodo();
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      if (confirm("確定要刪除這一項嗎？")) {
        list.splice(index, 1);
        localStorage.setItem("todoList", JSON.stringify(list));
        renderTodo();
      }
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    ul.appendChild(li);
  });
}


/* Name Logic */
function saveName() {
  const inp = document.getElementById("idolNameInput");
  const name = inp.value.trim();
  if (name.length === 0) {
    alert("請輸入名字唷！");
    return;
  }
  localStorage.setItem("idolName", name);
  closeOverlay('nameOverlay');

  // Update main screen title immediately
  const title = document.getElementById("idolTitle");
  if (title) title.textContent = `${name}陪你讀SHU`;
}

function syncIdolAvatar() {
  const current = localStorage.getItem("current_avatar");
  const avatarImg = document.getElementById("userAvatar");
  const idol = document.getElementById("idol");

  // 1. 確保步行的角色「永遠是舒華」
  if (idol) {
    idol.src = "sit.PNG";
    // 走路動畫影格也固定為舒華
    walkFrames = ["walk1.PNG", "walk2.PNG"];
  }

  // 2. 更新右上角/標題旁的「頭像」
  if (avatarImg) {
    if (current) {
      const map = {
        dog_haku: "avatar_dog_haku.png",
        dog_mata: "avatar_dog_mata.png",
        dog_moya: "avatar_dog_moya.PNG",
        char_miyeon: "avatar_char_miyeon.PNG",
        char_minnie: "avatar_char_minnie.PNG",
        char_soyeon: "avatar_char_soyeon.PNG",
        char_yuqi: "avatar_char_yuqi.PNG",
      };
      if (map[current]) {
        avatarImg.src = map[current];
      } else {
        avatarImg.src = "sit.PNG";
      }
    } else {
      // 若無設定頭像，預設顯示舒華
      avatarImg.src = "sit.PNG";
    }
  }
}
