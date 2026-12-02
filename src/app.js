// The styling fork is export-only; imports must use the patched reader.
if (window.XLSX) XLSX.read = XLSX.readFile = XLSX.readFileSync = () => { throw new Error(ui('Excel 匯入請使用內嵌的新版讀取元件。')); };
let language = 'zh-TW';
try { if (localStorage.getItem('ezrehab-language') === 'en') language = 'en'; } catch (_) {}
const UI_EN = {
  "主觀": "Subjective",
  "客觀": "Objective",
  "計畫": "Plan",
  "片語": "Phrases",
  "{0} 片語": "{0} phrases",
  "內建片語": "Built-in phrases",
  "我的片語": "My phrases",
  "管理片語": "Manage phrases",
  "新增片語": "Add phrase",
  "片語設定格式錯誤": "Invalid phrase settings",
  "新增第一筆 SOAP 病歷。": "Add the first SOAP note.",
  "{0}（0–10 分）：": "{0} (0–10): ",
  "示範網站使用虛構個案。資料保留在這個瀏覽器中，請勿輸入真實病人資料。": "This demo uses fictional clients. Data stays in this browser. Do not enter real patient data.",
  "下載 EzEMR.html 的說明": "How to download EzEMR.html",
  "說明": "Help",
  "快速上手": "Quick start",
  "鍵盤快速鍵": "Keyboard shortcuts",
  "開始記錄病歷": "Start keeping records",
  "病歷保存在這台電腦的資料夾中，不會透過網路傳送。": "Records stay in a folder on this computer and are never sent over the internet.",
  "選擇要存放病歷的資料夾。": "Choose where to keep your records.",
  "瀏覽器詢問時，允許編輯資料夾。": "Allow editing when the browser asks.",
  "新增個案，開始填寫紀錄。": "Add a client and start a record.",
  "我已經有病歷資料夾": "I already have a record folder",
  "選擇原有資料夾，繼續使用裡面的個案與紀錄。": "Choose your existing folder to continue with its clients and records.",
  "第一次使用，幫我建立": "First time: help me set up",
  "新增個案並儲存時，再選擇要建立病歷資料夾的位置。": "When you save your first client, choose where to create the record folder.",
  "每次開啟都要先連接病歷資料夾，才能讀取和儲存病歷。": "Connect your record folder each time you open the app to read and save records.",
  "換電腦時，先備份全部資料，將備份與程式複製到另一台電腦，再匯入還原。": "To move to another computer, back up all data, copy the backup and the app to that computer, then import the backup to restore it.",
  "檔案存在哪裡（進階）": "Where files are kept (advanced)",
  "將這筆紀錄與可列印的副本儲存至個案資料夾（CSV、PDF、TXT）。": "Save this record and a printable copy in the client's folder (CSV, PDF, TXT).",
  "將這筆紀錄留在此瀏覽器，並下載一份含可列印副本的檔案，請自行保存（ZIP，內含 CSV、PDF）。": "Keep this record in this browser and download a file with a printable copy for you to keep (ZIP containing CSV and PDF).",
  "快速鍵：Ctrl+S／⌘S": "Shortcut: Ctrl+S / Cmd+S",
  "查看或更換病歷存放的資料夾。": "View or change the folder where records are kept.",
  "重新載入資料夾內的個案與病歷，讀取你在程式外做的修改。": "Read the clients and records in the folder again, including changes made outside the app.",
  "匯出個案名單": "Export client list",
  "下載個案名單（CSV），不含每次病歷。": "Download the client list (CSV), without visit records.",
  "備份全部資料": "Back up all data",
  "備份全部資料（加上密碼）": "Back up all data (with a password)",
  "下載所有已儲存的個案、病歷與欄位設定，供日後還原（JSON）。": "Download all saved clients, records and field settings to restore later (JSON).",
  "下載需密碼才能還原的完整備份（加密 JSON）。請另存密碼。": "Download a full backup that needs a password to restore (encrypted JSON). Keep the password separately.",
  "設定同步副本資料夾": "Set up a synced copy folder",
  "同步副本資料夾": "Synced copy folder",
  "同步副本：": "Synced copy: ",
  "重新連接同步副本資料夾": "Reconnect synced copy folder",
  "選擇同步副本資料夾": "Choose a synced copy folder",
  "副本會跟著主資料夾更新，包含刪除，不能用來保留過去版本；請另做備份。": "This second copy follows changes in the main folder, including deletions. Make separate backups to keep past versions.",
  "已將病歷與可列印副本存入「{0}」（CSV、PDF、TXT）。": "Saved the record and printable copies in {0} (CSV, PDF, TXT).",
  "已開始下載病歷與可列印副本，請在下載位置確認並保存（ZIP，內含 CSV、PDF）。": "Started downloading the record and a printable copy. Check your download location and keep the file (ZIP containing CSV and PDF).",
  "已將 Excel 儲存至「{0}」：{1}": "Saved the Excel file in {0}: {1}",
  "已開始下載 Excel，請在下載位置確認並保存。": "Started downloading the Excel file. Check your download location and keep it.",
  "已開始下載個案名單，請在下載位置確認並保存（CSV）。": "Started downloading the client list. Check your download location and keep it (CSV).",
  "已開始下載完整備份，請在下載位置確認並保存（JSON）。": "Started downloading a full backup. Check your download location and keep it (JSON).",
  "已開始下載密碼保護的完整備份，請在下載位置確認並保存（加密 JSON）。": "Started downloading a password-protected full backup. Check your download location and keep it (encrypted JSON).",
  "從「檔案」連接病歷資料夾，並在瀏覽器詢問時允許編輯。": "Connect a record folder from File and allow editing when the browser asks.",
  "按「新增個案」，填寫姓名與病歷號，再儲存個案。": "Choose New client, enter the name and medical record number, then save the client.",
  "在個案畫面按「新增紀錄」，填寫日期與本次情況。": "Choose New record on the client's page, then enter the date and visit details.",
  "在各欄日期下方填寫 SOAP，或從「片語」插入常用文字。": "Write below the date in each SOAP section or choose Phrases to insert frequently used text.",
  "按「儲存」保存這筆病歷；若瀏覽器下載檔案，請確認並保存。": "Choose Save to keep the record. If your browser downloads a file, check and keep it.",
  "下次在上方搜尋姓名或病歷號；點入空白搜尋可選「最近開啟」的個案。": "Later, search by name or medical record number at the top. Focus the empty search to choose a recently opened client.",
  "先儲存病歷，再從「匯出」選「備份全部資料」，並保存下載的備份。": "Save your record, then choose Export > Back up all data and keep the downloaded backup.",
  "Ctrl／⌘+S：儲存正在填寫的紀錄。": "Ctrl / Cmd+S: Save the record you are writing.",
  "Ctrl／⌘+O：選擇並開啟病歷資料夾。": "Ctrl / Cmd+O: Choose and open a record folder.",
  "搜尋個案時，用上下方向鍵選取，Enter 開啟，Escape 關閉搜尋結果。": "In client search, use the up and down arrows to select, Enter to open, and Escape to close the results.",
  "Escape 可關閉對話框；若正在查看 ? 說明，會先隱藏說明。": "Escape closes dialogs. If a ? tooltip is showing, it hides that tooltip first.",
  "尚未備份": "No backup yet",
  "上次備份：{0} 天前（{1}）": "Last backup: {0} days ago ({1})",
  "上次備份：1 天前（{0}）": "Last backup: 1 day ago ({0})",
  "僅記錄從此瀏覽器開始下載備份的時間，請自行確認檔案已保存。": "This records only when a backup download was started from this browser. Check that you kept the file.",
  "病歷已存在「{0}」資料夾。尚未另存完整備份，可下載一份備份檔。": "Records are saved in the “{0}” folder. No full backup has been saved yet. You can download a backup file.",
  "病歷已存在「{0}」資料夾。上次完整備份已超過 14 天，可再下載一份備份檔。": "Records are saved in the “{0}” folder. The last full backup is more than 14 days old. You can download a new backup file.",
  "病歷暫存在此瀏覽器，清除瀏覽器資料會一併刪除。尚未另存完整備份，請下載一份備份檔。": "Records are kept in this browser's storage and are deleted if browser data is cleared. No full backup has been saved yet. Download a backup file.",
  "病歷暫存在此瀏覽器，清除瀏覽器資料會一併刪除。上次完整備份已超過 14 天，請再下載一份備份檔。": "Records are kept in this browser's storage and are deleted if browser data is cleared. The last full backup is more than 14 days old. Download a new backup file.",
  "7 天後再提醒": "Remind me in 7 days",
  "完成": "Done",
  "視野": "Visual field",
  "說明：{0}": "Help: {0}",
  "找到上次沒有儲存的紀錄": "Found an unsaved record from last time",
  "繼續填寫": "Continue writing",
  "不需要，捨棄": "Discard this copy",
  "自動暫存時間：{0}": "Safety copy kept: {0}",
  "這份暫存只在此裝置的瀏覽器中，尚未儲存為病歷。": "This safety copy is only in this browser on this device. It has not been saved as a record.",
  "原本的病歷後來有更新。繼續填寫會開啟這份暫存，請先核對內容，再決定是否儲存。": "The saved record has changed since this copy was started. Continue writing opens the safety copy. Check its contents before saving.",
  "已自動暫存 {0}": "Safety copy kept at {0}",
  "無法自動暫存，請定期儲存。": "Automatic safekeeping is unavailable. Please save regularly.",
  "最近開啟": "Recently opened",
  "操作未完成": "The action did not finish",
  "技術細節": "Technical details",
  "關閉錯誤訊息": "Dismiss error message",
  "請重新連接病歷資料夾，並允許編輯，再試一次。": "Reconnect the record folder and allow editing, then try again.",
  "資料夾或檔案可能已移動、改名或刪除。請重新連接或選擇病歷資料夾。": "The folder or file may have been moved, renamed or deleted. Reconnect or choose the record folder again.",
  "檔案可能正由 Excel 或其他程式開啟。請關閉該檔案，再儲存一次。": "The file may be open in Excel or another program. Close that file, then save again.",
  "裝置或瀏覽器的儲存空間已滿。請先騰出空間，再試一次。": "The device or browser storage is full. Free some space, then try again.",
  "請再試一次；若仍未成功，請保留此視窗，並備份資料。": "Try again. If it still fails, keep this window open and make a backup.",
  "你填寫的內容仍在畫面上，沒有遺失。": "What you typed is still on screen and has not been lost.",
  "重新連接病歷資料夾": "Reconnect record folder",
  "副本資料夾未更新": "The copy folder was not updated",
  "無法複製資料夾": "The folder could not be copied",
  "無法開啟資料夾": "The folder could not be opened",
  "無法儲存設定": "Settings could not be saved",
  "無法解鎖備份": "The backup could not be unlocked",
  "匯入失敗": "Import failed",
  "無法儲存 Excel": "Excel could not be saved",
  "無法匯出資料": "The data could not be exported",
  "無法建立備份": "The backup could not be created",
  "尚未修改": "No changes",
  "未儲存變更": "Unsaved changes",
  "CSV、PDF 與 TXT": "CSV, PDF and TXT",
  "clients.csv 個案總表；每位個案的復健紀錄以 CSV、PDF 與 TXT 儲存。": "clients.csv client roster; each client's rehabilitation records are saved as CSV, PDF and TXT.",
  "其他基本資料（選填）": "Other profile details (optional)",
  "勾選的欄位為所有病人的必填資料；其他欄位可在個案表單選填，既有內容會保留。": "Checked fields are required for every patient. Other fields remain optional in the client form, and existing values are retained.",
  "此列已有日期或備註，請填寫手術名稱，或移除此列。": "This row has a date or notes. Enter the surgery name or remove the row.",
  "沿用內容來源格式錯誤": "Invalid reused-context source",
  "已評 {0}/5": "Rated {0}/5",
  "評分項目不同，未計算合計差異。": "Rated symptoms differ; total change was not calculated.",
  "活動或評分項目不一致，未計算基準差異。": "Activities or rated items differ; baseline change was not calculated.",
  "來源已移除或本次未施測": "Source removed or not assessed this visit",
  "引用：{0}／{1}": "Source: {0} / {1}",
  "引用的量測來源無法使用，請重新選擇來源或改為自行填寫。": "The linked measurement is unavailable. Choose a source or switch to manual entry.",
  "量測引用格式錯誤": "Invalid measurement reference",
  "引用閱讀速度前，請確認來源使用字／分；words/min 請使用相同單位的自訂指標。": "Before linking reading speed, confirm the source uses characters/min; use a matching custom measure for words/min.",
  "自行填寫": "Manual entry",
  "引用測驗紀錄 {0}": "Linked test run {0}",
  "此活動的來源測驗已移除，請重新選擇或改為自行填寫。": "This activity's source run was removed. Choose a source or switch to manual entry.",
  "指標期程": "Outcome period",
  "功能分類": "Function category",
  "動作功能": "Motor function",
  "日常生活功能": "Daily living function",
  "認知功能": "Cognitive function",
  "功能分類或指標期程格式錯誤。": "Invalid function category or outcome period.",
  "新增手術紀錄": "Add surgery record",
  "自訂介入方案格式錯誤": "Invalid custom intervention plan",
  "本次反應": "Session response",
  "儲存紀錄": "Save record",
  "匯入資料": "Import data",
  "功能表現": "Functional performance",
  "評估分類必須為視覺功能或功能表現。": "Assessment category must be visual function or functional performance.",
  "{0}：{1}": "{0}: {1}",
  "Excel 匯出元件無法使用，請重新開啟完整的 EzEMR.html。": "The embedded Excel exporter is unavailable. Reopen the complete EzEMR.html file.",
  "基本資料欄位": "Profile fields",
  "套用於目前病歷資料夾的所有病人。": "Applies to every patient in this record folder.",
  "套用於此瀏覽器的所有病人。": "Applies to every patient stored in this browser.",
  "儲存設定": "Save settings",
  "取消設定": "Cancel",
  "基本資料設定已儲存": "Profile settings saved",
  "身分證字號": "National ID number",
  "性別": "Sex",
  "女性": "Female",
  "男性": "Male",
  "不詳": "Unknown",
  "抽菸習慣": "Smoking",
  "飲酒習慣": "Alcohol use",
  "嚼檳榔習慣": "Betel nut use",
  "從不": "Never",
  "目前有": "Current",
  "以前有": "Former",
  "職業": "Occupation",
  "宗教": "Religion",
  "慢性病": "Chronic conditions",
  "聯絡電話": "Phone",
  "聯絡地址": "Address",
  "過敏史": "Allergies",
  "未具名個案 {0}": "Unnamed client {0}",
  "基本資料未齊全": "Incomplete profile",
  "尚缺：{0}": "Missing: {0}",
  "補齊資料": "Complete profile",
  "請先補齊必填基本資料。": "Complete the required profile fields first.",
  "基本資料": "Profile",
  "必填欄位": "Required fields",
  "請填寫{0}": "Enter {0}",
  "基本資料欄位設定格式錯誤": "Invalid basic-profile field settings",
  "個案基本資料欄位格式錯誤": "Invalid client profile field data",
  "個案識別碼": "Client identifier",
  "編輯資料": "Edit details",
  "開啟紀錄": "Open record",
  "匯出檔案": "Export files",
  "CSV 與 PDF": "CSV and PDF",
  "刪除紀錄": "Delete record",
  "新增紀錄": "New record",
  "搜尋個案": "Find a client",
  "搜尋結果": "Search results",
  "原因": "Reason",
  "通知": "Notified",
  "恢復時間": "Recovery time",
  "找到 {0} 位個案": "Matches: {0}",
  "顯示前 {0} 筆，共 {1} 筆；請縮小搜尋範圍。": "Showing {0} of {1} matches. Refine your search.",
  "病史與基本資料": "History and details",
  "推理與依據": "Reasoning and evidence",
  "滿意度": "Satisfaction",
  "病人總覽": "Patient dashboard",
  "臨床推理與依據": "Clinical reasoning and evidence",
  "介入處置": "Interventions",
  "症狀連結 {0}": "Symptom link {0}",
  "主要症狀／功能困難": "Main symptom / functional difficulty",
  "推理面向": "Reasoning domains",
  "其他依據與觀察": "Other evidence and observations",
  "尚未填寫推理": "Reasoning not documented",
  "尚未記錄介入處置": "Interventions not documented",
  "本次未勾選施測": "Not marked as assessed in this record",
  "尚未填寫結果": "No results recorded",
  "本次紀錄找不到此評估": "Assessment not found in this record",
  "本次紀錄": "Record shown",
  "眼球動作訓練（Sol）": "Oculomotor training (Sol)",
  "視覺知覺": "Visual perception",
  "紙本視覺練習": "Paper-based visual exercises",
  "眼球動作訓練（Tobii／網路攝影機）": "Oculomotor training (Tobii / webcam)",
  "視覺處理訓練": "Visual processing training",
  "居家視覺練習模組": "Home-based practice modules",
  "視覺功能": "Visual function",
  "功能性視覺": "Functional vision",
  "分類": "Category",
  "服務型態": "Service mode",
  "面對面": "In-person",
  "遠距復健": "Telerehab",
  "未指定": "Not specified",
  "服務型態格式錯誤": "Invalid service mode",
  "PEO 架構欄位格式錯誤": "Invalid PEO framework fields",
  "介入策略欄位格式錯誤": "Invalid intervention strategy fields",
  "臨床連結欄位格式錯誤": "Invalid clinical link fields",
  "評估": "Assessment",
  "個人": "Person",
  "環境": "Environment",
  "作業": "Occupation",
  "復能": "Remediation",
  "調適": "Adaptation",
  "代償": "Compensation",
  "Excel 匯入元件無法使用，請重新開啟完整的 EzEMR.html。": "The Excel import component is unavailable. Reopen the complete EzEMR.html file.",
  "目前顯示病歷副本。連接病歷資料夾後可讀取最新檔案並直接儲存。": "You are viewing a copy of the records. Connect the record folder to read the latest files and save changes directly.",
  "連接病歷資料夾": "Connect record folder",
  "病歷副本 · 尚未連接資料夾": "Record copy · Folder not connected",
  "這個資料夾沒有個案總表 clients.csv，瀏覽器中的紀錄尚未存入。請連接存放病歷的資料夾。": "This folder has no clients.csv roster, so the records kept in this browser were not saved. Connect the folder that holds your records.",
  "瀏覽器中的紀錄已存入病歷資料夾": "Records kept in this browser were saved to the record folder",
  "瀏覽器中的紀錄尚未存入病歷資料夾": "Records kept in this browser are not in the record folder yet",
  "以下個案的紀錄未能存入，仍保留在此瀏覽器，下次連接資料夾時會再試一次：": "These clients' records could not be saved. They stay in this browser and will be tried again the next time you connect the folder:",
  "每次開啟 EzEMR 都要先連接「{0}」。連接後，按「儲存」就會直接寫入該個案的資料夾，不會下載檔案。": "Each time you open EzEMR, connect \"{0}\" first. After that, Save writes straight into the client's folder; nothing is downloaded.",
  "此瀏覽器有先前在瀏覽器模式儲存的紀錄。連接病歷資料夾後會自動存入對應個案的資料夾；資料夾中較新的版本不會被覆蓋。": "This browser holds records saved in browser mode. Connecting the record folder saves them to each client's folder; newer versions already in the folder are kept.",
  "每次開啟 EzEMR 都要先連接病歷資料夾。連接後，按「儲存」就會直接寫入該個案的資料夾，不會下載檔案。": "Each time you open EzEMR, connect your record folder first. After that, Save writes straight into the client's folder; nothing is downloaded.",
  "這些個案不在此資料夾，紀錄未存入（已保留在瀏覽器備份）：": "These clients are not in this folder, so their records were not saved (kept in a browser backup):",
  "選擇適合您的儲存方式": "Choose where to keep your records",
  "本機資料夾結構": "Your local folder",
  "資料夾中的檔案可直接開啟、複製與備份。": "Open, copy and back up the files directly from your folder.",
  "從這裡開始記錄復健歷程。": "Start a rehabilitation record here.",
  "個案資料與病歷": "Clients and clinical notes",
  "建立個案、填寫 SOAP，將每次評估與訓練留在同一份歷程。": "Create a client and write SOAP notes to keep assessments and training together over time.",
  "症狀與進度": "Symptoms and progress",
  "依日期與關鍵字查看 SOAP 紀錄。": "Search SOAP entries by date and keyword.",
  "個案工作區": "Client workspace",
  "最近紀錄": "Latest record",
  "尚無紀錄": "No records yet",
  "，恢復時間": ", recovery time",
  "，相較": ", compared with",
  "，滿意度": ", satisfaction",
  "，總分": ", total",
  "；未完成的寫入已還原，請重試。": "; the incomplete write was rolled back. Please retry.",
  "；請檢查此筆 CSV 與 PDF 是否完整後重試。": "; check that this record's CSV and PDF are complete, then retry.",
  "：表現": ": performance",
  "。原有 JSON 病歷仍可讀取。": ". Legacy JSON records can still be read.",
  "。編輯、重新命名及刪除也會套用至副本。": ". Edits, renames, and deletions also apply to the copy.",
  "· 缺席": "- Absent",
  "（與首次差異": " (change from first rating",
  "（選填）": " (optional)",
  "（職能活動）": " (occupation)",
  "」已存在，請使用不同的病歷號，以免混入其他人的資料。": "\" already exists. Use a different medical record number to keep clients' records separate.",
  "」已屬於其他個案，未匯入。": "\" belongs to another client and was not imported.",
  "1 分鐘": "1 minute",
  "2 分鐘": "2 minutes",
  "3 分鐘": "3 minutes",
  "30 秒": "30 seconds",
  "八字形": "Figure 8",
  "下次復健": "Next session",
  "下次復健：": "Next session: ",
  "大 · 18px": "Large - 18px",
  "小 · 8px": "Small - 8px",
  "工作因素": "Work commitments",
  "工作相關功能性視覺": "Work-related functional vision",
  "工作相關功能性視覺作業": "Work-related functional vision task",
  "工作與日常生活中的功能問題": "Difficulties at work and in daily activities",
  "ZIP 檔案名稱不合法": "Invalid ZIP member name",
  "已停止更新副本，既有副本檔案仍保留。": "Copy updates stopped. Existing copied files remain in place.",
  "已將": "Copied",
  "已匯入": "Imported",
  "已新增範例個案（示範資料），可在「編輯個案」中刪除。": "Example client added using demonstration data. Delete it through Edit client.",
  "已儲存": "Saved",
  "已還原": "Restored",
  "干擾物搜尋": "Search with distractors",
  "不確定": "Unsure",
  "中": "Medium",
  "中 · 1.2 秒": "Medium - 1.2 seconds",
  "中 · 12px": "Medium - 12px",
  "中 · 7 秒": "Medium - 7 seconds",
  "中央與周邊雙重作業": "Central-peripheral dual task",
  "中斷次數": "Interruptions",
  "分配性注意力": "Divided attention",
  "分配性注意力（ms）": "Divided attention (ms)",
  "分鐘": "minutes",
  "分鐘）": "minutes)",
  "切換位置後，從新位置讀取個案。原位置的檔案會保留；需要搬移時，請先備份，再於新位置還原。": "Switching locations loads clients from the new folder and leaves the old files in place. To move records, back up the data first and restore it at the new location.",
  "切換為深色": "Switch to dark mode",
  "切換為淺色": "Switch to light mode",
  "反向跳視": "Anti-saccades",
  "反應時間（ms）": "Response time (ms)",
  "天候": "Weather",
  "手術日期": "Surgery date",
  "手術名稱": "Surgery name",
  "手術眼別": "Eye operated on",
  "手術備註": "Surgery notes",
  "文字": "Text",
  "方向": "Direction",
  "日期": "Date",
  "日期：": "Date: ",
  "出生日期": "Date of birth",
  "出席": "Attended",
  "右眼（OD）": "Right eye (OD)",
  "外觀已切換，但此瀏覽器無法記住設定。": "Appearance changed, but this browser cannot remember the setting.",
  "左眼（OS）": "Left eye (OS)",
  "平均": "Average",
  "平均：表現": "Average: performance",
  "平滑追視": "Smooth pursuit",
  "平滑追視控制": "Smooth-pursuit control",
  "未記錄": "Not recorded",
  "未通知": "No notification",
  "未通知、未出席（no-show）": "No notice, did not attend (no-show)",
  "正在連接資料夾…": "Connecting to folder...",
  "正在載入病歷…": "Loading records...",
  "正在儲存…": "Saving...",
  "正在讀取個案…": "Reading clients...",
  "正在讀取個案總表與病歷…": "Reading client roster and records...",
  "正確率（%）": "Accuracy (%)",
  "正融像輻輳（Δ）": "Positive fusional vergence (prism diopters)",
  "白內障手術（超音波乳化＋人工水晶體）": "Cataract surgery (phaco + IOL)",
  "目前：": "Current: ",
  "目前的病歷尚未儲存，確定放棄修改嗎？": "The current record has unsaved changes. Discard them?",
  "目前個案": "Current client",
  "目標": "targets",
  "目標數": "Target count",
  "立即複製全部資料": "Copy all data now",
  "交通因素": "Transport difficulties",
  "交替性注意力": "Alternating attention",
  "全部個案": "All clients",
  "全部類型": "All types",
  "全螢幕": "Full screen",
  "字母／數字刪除": "Letter / number cancellation",
  "年份或年月": "Year or year-month",
  "有效視野": "Useful field of view",
  "次": "times",
  "次數": "Count",
  "次數：": "Session number: ",
  "此病歷號已被使用，請輸入不同的病歷號。": "This medical record number is already in use. Enter a different number.",
  "此瀏覽器無法直接建立資料夾，請使用 Chrome 或 Edge。": "This browser cannot create folders directly. Use Chrome or Edge.",
  "此瀏覽器無法直接選擇資料夾，請使用 Chrome 或 Edge。": "This browser cannot select folders directly. Use Chrome or Edge.",
  "自訂結果欄位格式錯誤": "Invalid custom result field format",
  "至": "to",
  "位個案。": "clients.",
  "位個案的資料夾複製到「": "client folders to",
  "作業／量測指標": "Task / measure",
  "刪除": "Delete",
  "刪除個案": "Delete client",
  "否": "No",
  "快": "Fast",
  "快 · 0.8 秒": "Fast - 0.8 seconds",
  "快 · 4 秒": "Fast - 4 seconds",
  "每次復健": "Every session",
  "每次評估": "Every assessment",
  "沒有符合條件的個案，請修改搜尋文字。": "No matching clients. Change your search text.",
  "沒有符合條件的復健紀錄": "No matching rehabilitation records",
  "角膜交聯術": "Corneal cross-linking",
  "角膜表層雷射手術（PRK／LASEK）": "PRK / LASEK",
  "角膜移植（PK／DSAEK／DMEK）": "Corneal transplant (PK / DSAEK / DMEK)",
  "身體不適": "Unwell",
  "事先請假": "Leave requested in advance",
  "使用 HTML 旁的 Data": "Use Data beside the HTML",
  "其他": "Other",
  "其他治療／居家計畫": "Other treatment / home program",
  "其他治療／居家計畫：": "Other treatment / home program: ",
  "取消": "Cancel",
  "取消編輯": "Cancel editing",
  "受傷／發病日期": "Date of injury / onset",
  "周邊目標偵測": "Peripheral target detection",
  "周邊提示與動作反應": "Peripheral cue with motor response",
  "周邊燈板": "Peripheral light board",
  "姓名": "Name",
  "姓名／病歷號／生日": "Name/ID/DOB",
  "{0}（{1} 歲）": "{0} ({1} y)",
  "已儲存：{0}": "Saved: {0}",
  "尚未取得權限，請重新選擇副本資料夾。": "Permission has not been granted. Select the copy folder again.",
  "尚未指定": "Not selected",
  "尚未設定儲存位置": "Storage location not configured",
  "尚無可匯出的個案。": "No clients available to export.",
  "尚無復健紀錄": "No rehabilitation records yet",
  "放棄修改": "Discard changes",
  "治療師": "Therapist",
  "治療師：": "Therapist: ",
  "的個案資料夾與病歷，也會以相同結構複製到": "will have its client folders and records copied with the same structure to",
  "的復健紀錄嗎？刪除後無法復原。": "rehabilitation record? This cannot be undone.",
  "表現": "Performance",
  "表現：": "Performance: ",
  "長文字": "Long text",
  "青光眼手術（小樑切除／引流管／MIGS）": "Glaucoma surgery (trabeculectomy / tube / MIGS)",
  "建立個案": "Create client",
  "後": "after",
  "恢復後": "After recovery",
  "持續": "Continuous",
  "持續性注意力": "Sustained attention",
  "是": "Yes",
  "是，事先通知": "Yes, notified in advance",
  "活動": "Activity",
  "活動：": "Activity: ",
  "玻璃體內注射": "Intravitreal injections",
  "玻璃體切除術": "Vitrectomy",
  "紀錄類型": "Record type",
  "耐受度": "Tolerance",
  "耐受度須為 0 至 10 的數字": "Tolerance must be a number from 0 to 10",
  "軌跡": "Trail",
  "重新連接「": "Reconnect to \"",
  "重新讀取資料夾": "Reload folder",
  "重複的復健紀錄：": "Duplicate rehabilitation record: ",
  "首次使用 Data 時，儲存前請選擇 HTML 所在的本機資料夾，程式會在其中建立 Data。已有病歷時，請選擇包含 clients.csv 的資料夾；也可指定其他本機位置。": "When first using Data, select the local folder containing the HTML before saving. The app creates Data inside it. For existing records, select the folder containing clients.csv, or choose another local location.",
  "個案": "Client",
  "個案已刪除": "Client deleted",
  "個案已建立": "Client created",
  "個案名單": "Client list",
  "個案回饋：": "Client feedback: ",
  "個案自評整體耐受度：": "Client-rated overall tolerance: ",
  "個案自評難度：": "Client-rated difficulty: ",
  "個案基本資料或評估計畫格式錯誤": "Invalid client information or assessment plan format",
  "個案資料已儲存": "Client information saved",
  "時間": "Duration",
  "時間：": "Duration: ",
  "時間（分鐘）": "Duration (minutes)",
  "病歷已複製": "Note copied",
  "病歷內容": "Note content",
  "病歷文字欄位格式錯誤": "Invalid note text field format",
  "病歷會直接儲存在選定的本機資料夾。請選取包含 clients.csv 的病歷資料夾，或在 HTML 旁使用 Data。": "Records are saved directly in the selected local folder. Select the record folder containing clients.csv, or use Data beside the HTML.",
  "病歷號": "Medical record number",
  "個案資料夾 / 每次紀錄的 CSV、PDF 與 TXT": "Client folder / CSV, PDF and TXT for each record",
  "病歷號「": "Medical record number \"",
  "病歷號已被其他個案使用。": "This medical record number is already used by another client.",
  "病歷資料夾 ·": "Record folder - ",
  "病歷儲存失敗": "Failed to save record",
  "症狀自評（0 至 10）：": "Symptom self-ratings (0 to 10): ",
  "症狀自評（0 至 10）": "Symptom self-ratings (0 to 10)",
  "症狀評分格式錯誤": "Invalid symptom rating format",
  "級別／設定": "Level / settings",
  "級別／設定：": "Level / settings: ",
  "缺席": "Absent",
  "訓練紀錄格式錯誤": "Invalid training record format",
  "訓練項目": "Training item",
  "記錄 NPC、正融像輻輳與雙眼眼動指標": "Record NPC, positive fusional vergence, and binocular eye-tracking measures",
  "記錄相同優先職能活動的表現、滿意度及分數變化": "Rate performance and satisfaction for the same priority occupations and record score changes",
  "記錄追視正確率與中斷次數": "Record pursuit accuracy and interruptions",
  "記錄偵測正確率、反應時間與凝視遵從率": "Record detection accuracy, response time, and fixation compliance",
  "記錄視線轉移時間、正確率與錯誤次數": "Record gaze-shift timing, accuracy, and task errors",
  "記錄凝視穩定度與偏離目標次數": "Record fixation stability and departures from target",
  "起始日期": "Start date",
  "追視": "Pursuit",
  "追視正確率": "Tracking accuracy",
  "逆時針": "Counterclockwise",
  "偏離目標次數": "Departures from target",
  "停止更新副本": "Stop updating copy",
  "偵測正確率（%）": "Detection accuracy (%)",
  "副本：": "Copy: ",
  "副本資料夾": "Copy folder",
  "副本資料夾必須與主要病歷資料夾不同。": "The copy folder must differ from the main record folder.",
  "圈": "laps",
  "基本視覺功能": "Basic visual function",
  "基本視覺功能：輻輳": "Basic visual function: convergence",
  "初評、進展及結案紀錄": "Initial, Progress, and Discharge Notes",
  "初評紀錄與結案紀錄": "Initial and Discharge Notes",
  "將 EzEMR.html 放在電腦的本機資料夾，直接用 Chrome 或 Edge 開啟。選擇病歷儲存位置後，個案總表會儲存為 clients.csv，每次紀錄會以 CSV、PDF 與 TXT 存入該個案的資料夾。": "Put EzEMR.html in a local folder on your computer and open it in Chrome or Edge. After you choose where records are stored, the client roster is saved as clients.csv and each record is saved to the client's folder as CSV, PDF and TXT.",
  "常用工具": "Common tools",
  "您現在有多想吐？0 到 10 分，您會給幾分？": "How nauseous do you feel now? What score would you give from 0 to 10?",
  "您現在有多頭暈？0 到 10 分，您會給幾分？沒有頭暈就給 0 分。": "How dizzy do you feel now? What score would you give from 0 to 10? Use 0 if you have no dizziness.",
  "您現在看東西有多模糊？0 到 10 分，您會給幾分？": "How blurred is your vision now? What score would you give from 0 to 10?",
  "您現在眼睛有多累？0 到 10 分，您會給幾分？": "How tired do your eyes feel now? What score would you give from 0 to 10?",
  "您現在頭有多痛？0 到 10 分，您會給幾分？": "How bad is your headache now? What score would you give from 0 to 10?",
  "啟用": "Enable",
  "斜視手術": "Strabismus surgery",
  "淚道手術（DCR）": "Lacrimal surgery (DCR)",
  "清除篩選": "Clear filters",
  "清除瀏覽器資料會移除暫存紀錄，請保留下載檔。": "Clearing browser data removes cached records. Keep the downloaded files.",
  "眼科手術史": "Eye surgery history",
  "醫療史": "Medical history",
  "眼動儀：移動目標追視測驗": "Eye tracker: moving-target pursuit task",
  "眼動儀：結構化周邊刺激測驗": "Eye tracker: structured peripheral-stimulus task",
  "眼動儀：結構化跳視測驗": "Eye tracker: structured saccade task",
  "眼動儀：凝視測驗": "Eye tracker: fixation task",
  "眼眶骨折修復": "Orbital fracture repair",
  "眼睛疲勞": "Eye fatigue",
  "眼瞼／眼瞼下垂手術": "Eyelid / ptosis surgery",
  "視網膜剝離修復": "Retinal detachment repair",
  "視網膜雷射（PRP／局部）": "Retinal laser (PRP / focal)",
  "視線模糊": "Blurred vision",
  "視線轉移潛時（ms）": "Gaze-shift latency (ms)",
  "視覺注意力": "Visual attention",
  "視覺搜尋": "Visual search",
  "視覺廣度／速示訓練": "Visual span / tachistoscope",
  "移除": "Remove",
  "移除此手術紀錄": "Remove this surgery record",
  "第": "No. ",
  "處理速度（ms）": "Processing speed (ms)",
  "設定": "Settings",
  "這不是 EzEMR 的 CSV 紀錄": "This is not an EzEMR CSV record",
  "這不是 EzEMR 的備份檔。": "This is not an EzEMR backup file.",
  "這不是有效的 JSON 備份。": "This is not a valid JSON backup.",
  "速度": "Speed",
  "備份中的復健紀錄格式錯誤": "Invalid rehabilitation record format in backup",
  "備註": "Notes",
  "備註、併發症": "Notes, complications",
  "備註：": "Notes: ",
  "最大值": "Maximum",
  "最小值": "Minimum",
  "最佳表現": "Best performance",
  "復健": "Treatment",
  "復健日期": "Session date",
  "復健次數": "Session number",
  "復健次數須為 0 以上的數字": "Session number must be a number of 0 or more",
  "復健前": "Before session",
  "復健後": "After session",
  "復健活動清單格式錯誤": "Invalid rehabilitation activity list format",
  "復健紀錄 (": "Rehabilitation records (",
  "復健紀錄已刪除": "Rehabilitation record deleted",
  "復健紀錄缺少有效的日期、類型或評估資料": "The rehabilitation record needs a valid date, type, and assessment data",
  "復健時間（分鐘）": "Session duration (minutes)",
  "復健時間須為 0 以上的數字": "Session length must be a number of 0 or more",
  "復健病歷：": "Rehabilitation note: ",
  "復健項目": "Rehabilitation item",
  "植入式隱形眼鏡（ICL）": "Implantable contact lens (ICL)",
  "測驗前": "before test",
  "無法刪除個案": "Cannot delete client",
  "無法刪除復健紀錄": "Cannot delete rehabilitation record",
  "無法建立 PDF，瀏覽器不支援 Canvas": "Cannot create PDF: this browser does not support Canvas",
  "無法建立範例紀錄": "Cannot create example record",
  "無法建立範例個案": "Cannot create example client",
  "無法載入復健紀錄": "Cannot load rehabilitation records",
  "無法儲存個案": "Cannot save client",
  "無法讀取": "Cannot read",
  "無法讀取病歷": "Cannot read records",
  "無眼科手術史": "No eye surgery history",
  "程式／設備": "Program / equipment",
  "程式／設備：": "Program / equipment: ",
  "筆": "records",
  "筆 CSV，": "CSV files,",
  "筆復健紀錄嗎？刪除後無法復原。": "rehabilitation records? This cannot be undone.",
  "結束日期": "End date",
  "結束日期不可早於起始日期": "The end date cannot be before the start date",
  "結果": "Result",
  "結果欄位": "Result fields",
  "結果欄位名稱或類型格式錯誤": "Invalid result field name or type",
  "結果欄位重複": "Duplicate result field",
  "結果欄位格式錯誤": "Invalid result field format",
  "結構化視覺掃描": "Structured visual scanning",
  "診斷": "Diagnosis",
  "評估或復健項目識別碼格式錯誤": "Invalid assessment or rehabilitation item identifier",
  "評估時機": "Assessment timing",
  "評估時機或 COPM 模板格式錯誤": "Invalid assessment timing or COPM template format",
  "評估結果格式錯誤": "Invalid assessment result format",
  "評估項目": "Assessment items",
  "進度追蹤": "Progress tracking",
  "開放性眼球傷修復": "Open globe repair",
  "開啟": "Open",
  "開啟病歷資料夾": "Open record folder",
  "間隔": "Step",
  "項目": "Item",
  "項目名稱": "Item name",
  "項目名稱或識別碼格式錯誤": "Invalid item name or identifier",
  "項目模板必須為清單": "Item templates must be a list",
  "項目模板格式錯誤": "Invalid item template format",
  "順時針": "Clockwise",
  "匯入": "Import",
  "匯入紀錄失敗": "Failed to import records",
  "匯入個案失敗": "Failed to import client",
  "匯出": "Export",
  "匯出全部個案 Excel": "Export all clients Excel",
  "匯出個案 Excel": "Export client Excel",
  "圓形": "Circle",
  "微創角膜透鏡取出術（SMILE）": "SMILE",
  "新增": "Add",
  "新增個案": "New client",
  "新增個案後，即可填寫 SOAP 病歷，並依日期查看復健歷程。": "Create a client to write SOAP notes and review visits by date.",
  "新增復健紀錄": "New rehabilitation record",
  "當天通知": "Notified on the day",
  "當天臨時取消": "Cancelled on the day",
  "資料夾「": "Folder \"",
  "路徑": "Path",
  "跳視": "Saccade",
  "跳視控制": "Saccadic control",
  "跳視與凝視": "Saccadic fixation",
  "載入範例個案（示範資料）": "Load example client (demonstration data)",
  "雷射原位角膜重塑術（LASIK）": "LASIK",
  "圖地辨識／視覺完形": "Figure-ground / visual closure",
  "慢": "Slow",
  "慢 · 1.8 秒": "Slow - 1.8 seconds",
  "慢 · 10 秒": "Slow - 10 seconds",
  "聚散運動（輻輳／開散）": "Vergence (convergence / divergence)",
  "與全部": "and all",
  "與首次": "compared with first",
  "與首次差異": "Change from first",
  "噁心": "Nausea",
  "數": " count",
  "數值": "Number",
  "暫用瀏覽器與 ZIP 下載": "Use browser storage and ZIP downloads",
  "模式": "Mode",
  "確定刪除": "Delete",
  "確認操作": "Confirm action",
  "編輯": "Edit",
  "編輯目前個案": "Edit current client",
  "編輯個案": "Edit client",
  "複製": "Duplicate",
  "複製病歷": "Copy note",
  "調節靈活度": "Accommodative facility",
  "請允許編輯副本資料夾。": "Please allow editing of the copy folder.",
  "請先選擇病歷資料夾，或使用瀏覽器模式。": "Select a record folder first, or use browser mode.",
  "請全選並按 Ctrl+C／⌘C 複製。": "Select all and press Ctrl+C / Cmd+C to copy.",
  "請確認資料夾權限或檔案內容後重新讀取。現有檔案未被修改。": "Check folder permissions or file contents, then reload. Existing files have not been changed.",
  "請確認數值範圍：最小值不可大於最大值，間隔須大於 0。": "Check the numeric range: the minimum cannot exceed the maximum, and the step must be greater than 0.",
  "請選擇": "Please select",
  "請選擇多份 CSV，或單一 JSON 備份。": "Select multiple CSV files or a single JSON backup.",
  "閱讀行追蹤": "Reading line tracking",
  "凝視": "Fixation",
  "凝視控制": "Fixation control",
  "凝視遵從率（%）": "Fixation compliance (%)",
  "凝視穩定（VOR ×1）": "Gaze stabilisation (VOR x1)",
  "凝視穩定度": "Fixation stability",
  "歷史復健項目（": "Historical rehabilitation item (",
  "歷史評估項目（": "Historical assessment item (",
  "篩選復健紀錄": "Filter rehabilitation records",
  "選單": "Dropdown",
  "選單至少需要一個非空白選項。": "A dropdown needs at least one nonempty option.",
  "選擇另一個本機資料夾保存副本。現有個案資料會立即複製，之後每次儲存也會更新副本。": "Choose another local folder for a copy. Existing client data is copied immediately, and each subsequent save updates the copy.",
  "選擇其他資料夾": "Choose another folder",
  "選擇性注意力": "Selective attention",
  "選擇性注意力（ms）": "Selective attention (ms)",
  "選擇病歷資料夾": "Choose record folder",
  "選擇副本資料夾": "Choose copy folder",
  "錯誤次數": "Task errors",
  "隨機路徑": "Random Path",
  "頭痛": "Headache",
  "頭暈": "Dizziness",
  "優先職能活動": "Priority occupations",
  "儲存": "Save",
  "儲存在": "Saved in",
  "儲存位置": "Storage location",
  "儲存病歷需要資料夾編輯權限。": "Saving records requires permission to edit the folder.",
  "應用程式選單": "Application menu",
  "檔案": "File",
  "初評紀錄": "Initial Note",
  "每日紀錄": "Daily Note",
  "進展紀錄": "Progress Note",
  "結案紀錄": "Discharge Note",
  "總分": "Total",
  "翼狀贅肉切除": "Pterygium excision",
  "臨床輻輳評估（NPC）": "Clinical convergence assessment (NPC)",
  "還原已停止": "Restore stopped",
  "瀏覽器出現權限提示時，請允許編輯檔案。": "Allow file editing when the browser requests permission.",
  "瀏覽器需要你選擇一次資料夾並允許編輯。需要換電腦時，先匯出完整 JSON 備份，再將備份與 HTML 複製到另一台電腦還原。": "The browser needs you to select a folder and allow editing once. To move to another computer, export a full JSON backup, then copy the backup and HTML to that computer and restore it there.",
  "瀏覽器暫存 · 儲存時下載 ZIP": "Browser storage - Save downloads ZIP",
  "瀏覽器模式：儲存後會下載 ZIP，內含個案資料夾與本次 CSV、PDF。若要直接寫入固定資料夾，請使用支援資料夾存取的 Chrome／Edge。": "Browser mode: saving downloads a ZIP containing the client folder and this session's CSV and PDF. To write directly to a fixed folder, use Chrome or Edge with folder access support.",
  "職能表現與滿意度": "Occupational performance and satisfaction",
  "轉介原因": "Referral reason",
  "轉介原因／目前困難": "Referral reason / current difficulties",
  "雙眼（OU）": "Both eyes (OU)",
  "雙眼眼動量測": "Binocular eye-tracking measures",
  "關閉": "Close",
  "難度": "Difficulty",
  "類型": "Type",
  "類型：": "Type: ",
  "欄位名稱": "Field name",
  "變化": "Change",
  "顯示": "Show",
  "觀察": "Observation",
  "觀察：": "Observation: ",
  "clients.csv 含有不合法或重複的個案／資料夾": "clients.csv contains invalid or duplicate clients or folders",
  "clients.csv 額外資訊格式錯誤": "Invalid extra information in clients.csv",
  "clients.csv 欄位格式不正確": "Invalid clients.csv columns",
  "clients.csv 欄位數量不正確": "Incorrect number of columns in clients.csv",
  "CSV 上層欄位格式錯誤": "Invalid parent field in CSV",
  "CSV 引號格式錯誤": "Invalid CSV quotation format",
  "CSV 含有重複欄位": "CSV contains duplicate fields",
  "CSV 版本或欄位格式錯誤": "Unsupported CSV version or invalid field format",
  "CSV 的個案與所在資料夾不一致": "The client in the CSV does not match the containing folder",
  "CSV 根節點必須為物件": "The CSV root must be an object",
  "CSV 缺少上層欄位": "CSV is missing a parent field",
  "CSV 陣列索引錯誤": "Invalid CSV array index",
  "CSV 資料型別錯誤": "Invalid CSV data type",
  "CSV 欄位缺少結束引號": "CSV field has no closing quotation mark",
  "CSV 欄位路徑錯誤": "Invalid CSV field path",
  "CSV／PDF 匯出失敗": "CSV / PDF export failed",
  "Data（首次儲存時建立）": "Data (created on first save)",
  "EzEMR · 復健紀錄": "EzEMR - Rehabilitation record",
  "NPC 分離點（cm）": "NPC break (cm)",
  "NPC 恢復點（cm）": "NPC recovery (cm)",
  "PDF 頁面建立失敗": "Failed to create PDF page",
  "SLT／YAG 雷射": "SLT / YAG laser",
  "語言": "Language",
  "EzEMR | 復健病歷": "EzEMR | Rehabilitation records",
  "語言已切換，但此瀏覽器無法記住設定。": "Language changed, but this browser cannot remember the setting.",
  "：": ": ",
  "，": ", ",
  "。": ". ",
  "（": " (",
  "）": ")",
  "／": " / ",
  "、": ", ",
  "「": "\"",
  "」": "\"",
  "第 {0} 次": "Session {0}",
  "{0}後": "After {0}",
  "已將 {0} 位個案的資料夾複製到「{1}」。": "Copied {0} client folders to \"{1}\".",
  "儲存在 {0} 的個案資料夾與病歷，也會以相同結構複製到 {1}。編輯、重新命名及刪除也會套用至副本。": "Client folders and records in {0} are copied with the same structure to {1}. Edits, renames, and deletions also apply to the copy.",
  "匯入 CSV、Excel 或 JSON 備份": "Import CSV, Excel or JSON backups",
  "匯入舊版 SOAP 資料夾": "Import legacy SOAP folder",
  "第 {0} 列": "row {0}",
  "第 {0} 頁": "page {0}",
  "無法辨識 Excel 日期：{0}": "Unrecognized Excel date: {0}",
  "需要包含「評估及復能收案名單、評估紀錄、復能紀錄」的資料表；舊版 SOAP 請使用「匯入舊版 SOAP 資料夾」。": "The workbook must contain the intake roster, assessment records and rehabilitation records sheets. For legacy SOAP records, use Import legacy SOAP folder.",
  "個案編號 {0} 對應不同姓名，已停止匯入。": "Client ID {0} is linked to different names. Import stopped.",
  "個案編號或姓名無效：{0}": "Invalid client ID or name: {0}",
  "找不到收案名單欄位。": "Intake roster columns not found.",
  "{0}：年齡原值 {1}，未代為修正。": "{0}: the original age value {1} was kept unchanged.",
  "{0} 缺少看診日期。": "{0} is missing a visit date.",
  "找不到評估紀錄欄位。": "Assessment record columns not found.",
  "{0} {1}：已讀取評估頁右側無標題資料區；收案資料未記載。": "{0} {1}: read from the untitled block to the right of the assessment sheet; no intake data is recorded.",
  "找不到復能紀錄欄位。": "Rehabilitation record columns not found.",
  "JSON 格式錯誤：{0}": "Invalid JSON: {0}",
  "無法辨識舊版 SOAP JSON：{0}": "Unrecognized legacy SOAP JSON: {0}",
  "找不到舊版 SOAP JSON，請選擇包含個案子資料夾及 client.json 的資料夾。": "No legacy SOAP JSON found. Select the folder that contains the client subfolders and their client.json files.",
  "SOAP 復健紀錄缺少同資料夾的 client.json，無法核對個案。": "A SOAP record is missing client.json in the same folder, so its client cannot be verified.",
  "已略過 _archive 封存版本，未計為目前就診紀錄。": "Archived versions in _archive were skipped and not counted as current visits.",
  "{0} 對應多位個案，無法自動合併。": "{0} matches more than one client and cannot be merged automatically.",
  "{0} 的姓名或出生日期與既有個案不一致，已停止匯入。": "The name or date of birth of {0} differs from the existing client. Import stopped.",
  "{0} 的病歷號與既有個案不一致，已停止匯入。": "The medical record number of {0} differs from the existing client. Import stopped.",
  "備份含有重複的個案識別碼：{0}": "The backup contains a duplicate client ID: {0}",
  "備份含有重複的紀錄識別碼：{0}": "The backup contains a duplicate record ID: {0}",
  "病歷號重複：{0}": "Duplicate medical record number: {0}",
  "{0} {1} {2}：兩份記載已並列保留。": "{0} {1} {2}: both entries were kept together.",
  "相同病歷識別碼的日期不同：{0} {1}": "Records with the same ID have different dates: {0} {1}",
  "{0} {1} 的 {2} 有不同結果，已停止匯入。": "{0} {1}: {2} has different results. Import stopped.",
  "正在儲存資料，請等候完成後再匯入。": "Saving is in progress. Import again after it finishes.",
  "正在整合 {0} 位個案，產生 CSV 與 PDF…": "Merging {0} clients and creating CSV and PDF files...",
  "已整合 {0} 位個案。": "Merged {0} clients.",
  "請分別匯入 Excel、CSV 或 JSON 備份。": "Import Excel, CSV and JSON backups separately.",
  "測驗設定": "Test settings",
  "；": "; ",
  "測驗紀錄：": "Test record: ",
  "測驗紀錄": "Test record",
  "（{0}）": " ({0})",
  "搜尋病歷文字": "Search record text",
  "主訴、評估、介入或計畫": "Symptoms, assessments, interventions or plans",
  "請調整搜尋文字、類型或日期，或清除篩選以查看所有紀錄。": "Change the search text, type or dates, or clear the filters to see all records.",
  "設定備份密碼": "Set a backup password",
  "解鎖備份": "Unlock backup",
  "備份密碼": "Backup password",
  "再次輸入密碼": "Confirm password",
  "請使用至少 12 個字元的密碼，並另行妥善保存。密碼遺失後無法還原這份備份。": "Use at least 12 characters and keep the password separately. This backup cannot be restored if the password is lost.",
  "密碼只用於這份備份，程式不會保存密碼。本機 CSV、PDF、TXT 與一般 JSON 備份仍是未加密檔案。": "The app uses the password only for this backup and does not save it. Local CSV, PDF, TXT and regular JSON backups remain unencrypted.",
  "請輸入建立這份備份時的密碼。": "Enter the password used to create this backup.",
  "密碼至少需要 12 個字元。": "The password must contain at least 12 characters.",
  "兩次輸入的密碼不同。": "The passwords do not match.",
  "請輸入備份密碼。": "Enter the backup password.",
  "加密並下載": "Encrypt and download",
  "解鎖並核對": "Unlock and review",
  "正在加密備份…": "Encrypting backup...",
  "正在解鎖備份…": "Unlocking backup...",
  "此瀏覽器無法加密或解鎖備份，請使用新版桌面 Chrome 或 Edge。": "This browser cannot encrypt or unlock backups. Use a current desktop version of Chrome or Edge.",
  "加密備份格式或版本不受支援。": "Unsupported encrypted backup format or version.",
  "密碼不正確或備份已損壞，請檢查後重試。": "The password is incorrect or the backup is damaged. Check and try again.",
  "備份版本不受支援。": "Unsupported backup version.",
  "備份個案識別碼與現有病歷號不符：{0}": "The backup client ID belongs to a different medical record number: {0}",
  "還原前核對": "Review before restoring",
  "備份檔案": "Backup file",
  "備份內有 {0} 位個案、{1} 筆紀錄。": "Clients in backup: {0}. Records: {1}.",
  "將覆寫 {0} 位現有個案的基本資料及 {1} 筆同識別碼紀錄。": "This will overwrite {0} existing client profiles and {1} records with matching IDs.",
  "備份以外的現有紀錄仍會保留。": "Existing records outside this backup will be retained.",
  "這份備份也會還原基本資料欄位設定。": "This backup will also restore profile field settings.",
  "此備份沒有個案或紀錄。": "This backup has no clients or records.",
  "我已核對並同意覆寫上述資料": "I have reviewed and agree to overwrite the data above",
  "確認還原": "Restore backup",
  "正在還原備份…": "Restoring backup...",
  "資料已變更，請重新匯入備份並核對。": "The data has changed. Import the backup again and review it.",
  "請先儲存或取消目前的病歷編輯，再還原備份。": "Save or cancel the current record edit before restoring a backup.",
  "目前有資料正在處理，請稍後再試。": "Data is being processed. Try again when it finishes.",
  "Excel 匯入請使用內嵌的新版讀取元件。": "Use the embedded updated reader for Excel imports."
};
const uiPattern = new RegExp(Object.keys(UI_EN).sort((a, b) => b.length - a.length).map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') || '(?!)', 'g');
// Translate source literals only; interpolated names, notes and result values stay untouched.
function ui(source, ...values) {
  const translate = text => language === 'en' ? text.replace(uiPattern, key => UI_EN[key]) : text;
  return Array.isArray(source) ? source.reduce((out, part, i) => out + translate(part) + (i < values.length ? values[i] : ''), '')
    : translate(source).replace(/\{(\d+)\}/g, (match, index) => index < values.length ? values[index] : match);
}
// Symptom wording follows 症狀評分說明.
const SYMS = [
  { k: 'ef', en: 'Eye fatigue', zh: '眼睛疲勞', q: '您現在眼睛有多累？0 到 10 分，您會給幾分？' },
  { k: 'bv', en: 'Blurred vision', zh: '視線模糊', q: '您現在看東西有多模糊？0 到 10 分，您會給幾分？' },
  { k: 'dz', en: 'Dizziness', zh: '頭暈', q: '您現在有多頭暈？0 到 10 分，您會給幾分？沒有頭暈就給 0 分。' },
  { k: 'ha', en: 'Headache', zh: '頭痛', q: '您現在頭有多痛？0 到 10 分，您會給幾分？' },
  { k: 'na', en: 'Nausea', zh: '噁心', q: '您現在有多想吐？0 到 10 分，您會給幾分？' }
];
const PROFILE_FIELDS = [
  { key: 'name', label: () => ui('姓名') },
  { key: 'ref', label: () => ui('病歷號') },
  { key: 'nationalId', label: () => ui('身分證字號') },
  { key: 'dob', label: () => ui('出生日期'), type: 'date' },
  { key: 'sex', label: () => ui('性別'), options: () => [['female', ui('女性')], ['male', ui('男性')], ['other', ui('其他')], ['unknown', ui('不詳')]] },
  ...['smoking', 'alcohol', 'betel'].map((key, index) => ({ key, label: [() => ui('抽菸習慣'), () => ui('飲酒習慣'), () => ui('嚼檳榔習慣')][index],
    options: () => [['never', ui('從不')], ['current', ui('目前有')], ['former', ui('以前有')], ['unknown', ui('不詳')]] })),
  { key: 'occupation', label: () => ui('職業') },
  { key: 'religion', label: () => ui('宗教') },
  { key: 'chronicConditions', label: () => ui('慢性病'), type: 'textarea' },
  { key: 'phone', label: () => ui('聯絡電話'), type: 'tel' },
  { key: 'address', label: () => ui('聯絡地址'), type: 'textarea' },
  { key: 'allergies', label: () => ui('過敏史'), type: 'textarea' }
];
const DEFAULT_APP_SETTINGS = { version: 1, requiredFields: ['name', 'ref'] };
let appSettings = { version: 1, requiredFields: ['name', 'ref'] };
const clientLabel = c => c.name || c.ref || ui('未具名個案 {0}', c.id);
const requiredProfileFields = () => PROFILE_FIELDS.filter(field => appSettings.requiredFields.includes(field.key));
const missingProfileFields = c => requiredProfileFields().filter(field => !String(c[field.key] ?? '').trim());
function profileFieldHTML(field, c) {
  const id = 'cf-' + field.key, value = c[field.key] ?? '';
  const inputType = field.type === 'date' && value && !/^\d{4}-\d{2}-\d{2}$/.test(value) ? 'text' : field.type || 'text';
  const attributes = `id="${id}" ${appSettings.requiredFields.includes(field.key) ? 'required' : ''} aria-label="${esc(field.label())}"`;
  const control = field.options ? `<select ${attributes}><option value="">${ui('請選擇')}</option>${value && !field.options().some(([key]) => key === value) ? `<option value="${val(value)}" selected>${esc(value)}</option>` : ''}${field.options().map(([key, label]) => `<option value="${key}" ${value === key ? 'selected' : ''}>${esc(label)}</option>`).join('')}</select>`
    : field.type === 'textarea' ? `<textarea ${attributes}>${val(value)}</textarea>` : `<input type="${inputType}" ${attributes} value="${val(value)}">`;
  return `<label class="f" for="${id}">${esc(field.label())}${control}${field.key === 'ref' ? '<span id="cf-ref-status" role="status"></span>' : ''}</label>`;
}
function profileIncompleteHTML(c) {
  const missing = missingProfileFields(c);
  return missing.length ? ui`<section class="profile-incomplete" id="profileIncomplete" role="status"><div><strong>基本資料未齊全</strong><span>${esc(ui('尚缺：{0}', missing.map(field => field.label()).join(ui('、'))))}</span></div><button type="button" class="btn small" data-action="edit-client">補齊資料</button></section>` : '';
}
function birthIdentity(dob) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || dob > today()) return '';
  const date = new Date(dob + 'T00:00:00Z');
  if (isNaN(date) || !date.toISOString().startsWith(dob + 'T')) return '';
  const now = today();
  const years = Number(now.slice(0, 4)) - Number(dob.slice(0, 4)) - Number(now.slice(5) < dob.slice(5));
  return ui('{0}（{1} 歲）', fmtDate(dob), years);
}
function patientRefDOBHTML(c) {
  const dob = birthIdentity(c.dob);
  return `<span translate="no">${esc(c.ref || c.id)}</span>${dob ? ' · ' + esc(dob) : ''}`;
}
function patientStripHTML(c) {
  if (!c) return '';
  return `<div class="patient-strip"><strong translate="no">${esc(clientLabel(c))}</strong> · ${patientRefDOBHTML(c)}</div>`;
}
function profileDetailsHTML(c, identity = false) {
  const fields = PROFILE_FIELDS.filter(field => (identity ? ['dob', 'sex'].includes(field.key) : !['name', 'ref', 'dob', 'sex'].includes(field.key)) && String(c[field.key] ?? '').trim());
  return fields.length ? `<dl class="${identity ? 'client-demographics' : 'profile-facts'}">${fields.map(field => {
    const value = field.options ? field.options().find(([key]) => key === c[field.key])?.[1] || c[field.key] : field.key === 'dob' ? birthIdentity(c.dob) : field.type === 'date' ? fmtDate(c[field.key]) : c[field.key];
    return `<div><dt>${esc(field.label())}</dt><dd>${esc(value)}</dd></div>`;
  }).join('')}</dl>` : '';
}
const SK = SYMS.map(s => s.k);
const TP_LABEL = { pre: '復健前', end: '復健後', rec: '恢復後' };
// Assessment visits: rate before each eye-tracking subtest, in this order.
const SUBTESTS = [{ k: 'pursuit', en: 'Pursuit', zh: '追視' }, { k: 'fixation', en: 'Fixation', zh: '凝視' }, { k: 'saccade', en: 'Saccade', zh: '跳視' }];
const isAssessVisit = v => ['baseline', 'assessment', 'post'].includes(v);
const ABSENCE_REASONS = ['未通知、未出席（no-show）', '事先請假', '當天臨時取消', '身體不適', '工作因素', '交通因素', '天候', '其他'];
const NOTIFIED = ['是，事先通知', '當天通知', '未通知', '不確定'];
const absenceLabel = (value, options) => options.includes(value) ? ui(value) : value || '';
function tpName(r, withMin = true) {
  if (r.kind === 'sub') { const t = SUBTESTS.find(x => x.k === r.test); return language === 'en' ? 'Before ' + (t ? t.en.toLowerCase() : r.test) : (t ? t.zh : r.test) + ui('測驗前'); }
  if (r.kind === 'blk') return ui('{0}後', r.label || ui('訓練項目'));
  return ui(TP_LABEL[r.kind] || r.kind) + (withMin && r.kind === 'rec' && r.recMin != null ? ui`（${r.recMin} 分鐘）` : '');
}
const ratedRows = rows => (rows || []).filter(r => r.kind !== 'rec' && rowTotal(r) != null);
const firstRated = rows => ratedRows(rows)[0] || (rows || []).find(r => r.kind !== 'rec') || null;
// Every session: Before session … After session. Assessment visits also rate before each eye-tracking subtest.
// Rows that already hold ratings are always kept.
function shapeSym(rows, visit) {
  rows = rows || [];
  if (visit === 'absent') return rows.filter(r => rowTotal(r) != null);   // no ratings for a missed appointment; keep any already entered
  const pre = rows.find(r => r.kind === 'pre') || { id: uid('r'), kind: 'pre', scores: {} };
  const end = rows.find(r => r.kind === 'end') || { id: uid('r'), kind: 'end', scores: {} };
  const subs = isAssessVisit(visit)
    ? SUBTESTS.map(t => rows.find(r => r.kind === 'sub' && r.test === t.k) || { id: uid('r'), kind: 'sub', test: t.k, scores: {} })
    : rows.filter(r => r.kind === 'sub' && rowTotal(r) != null);
  const fixed = new Set([pre.id, end.id, ...subs.map(r => r.id)]);
  const others = rows.filter(r => !fixed.has(r.id) && r.kind !== 'rec' && rowTotal(r) != null);
  const rec = rows.filter(r => r.kind === 'rec');
  return [pre, ...subs, ...others, end, ...rec];
}

const TIMING = {
  session: '每次復健',
  assessment: '每次評估',
  bp: '初評紀錄與結案紀錄',
  milestone: '初評、進展及結案紀錄'
};
const VISITS = [
  { k: 'baseline', label: '初評紀錄' },
  { k: 'treatment', label: '每日紀錄' },
  { k: 'assessment', label: '進展紀錄' },
  { k: 'post', label: '結案紀錄' },
  { k: 'absent', label: '缺席' }
];
const canonicalVisit = visit => visit === 'followup' ? 'assessment' : visit;
const visitLabel = k => {
  const visit = VISITS.find(v => v.k === canonicalVisit(k));
  return visit ? ui(visit.label) : ui('每日紀錄');
};
// OcuTrain modules and UFOV subtests: one item per module or subtest, each with its own settings.
// Field ids follow the keys in the programs' exported files so imported scores land in the same boxes.
const numField = (id, label, extra = {}) => ({ id, label, type: 'number', ...extra });
const asSetting = field => ({ ...field, group: 'setting' });
const OT_OPTIONS = {
  mode: ['Evaluation', 'Predictable', 'Random'],
  stimulus: ['White dot', 'Red in White', 'Numbers dot'],
  tracker: ['Tobii', 'WebGazer', 'None'],
  vorAxis: ['Horizontal', 'Vertical']
};
const otResults = (extra = []) => [
  numField('accuracy_rate', 'Gaze accuracy rate (%)', { min: 0, max: 100 }), ...extra,
  numField('in_threshold_sec', 'On-target time (s)', { min: 0 }), numField('valid_sec', 'Valid gaze time (s)', { min: 0 }),
  numField('actual_duration_sec', 'Test duration (s)', { min: 0 }),
  { id: 'diplopia', label: 'Diplopia onset by direction (× = none)', type: 'text' }
];
const otSettings = (extra = []) => [
  { id: 'mode', label: 'Test mode', type: 'select', options: OT_OPTIONS.mode },
  { id: 'stimulusType', label: 'Stimulus type', type: 'select', options: OT_OPTIONS.stimulus },
  numField('ballArcmin', 'Stimulus size (arcmin)', { min: 0 }), ...extra,
  numField('horizontalSpanArcmin', 'Horizontal target span (arcmin)', { min: 0 }), numField('verticalSpanArcmin', 'Vertical target span (arcmin)', { min: 0 }),
  { id: 'directions', label: 'Enabled directions', type: 'text' },
  numField('threshold_deg', 'Hit distance threshold (deg)', { min: 0 }), numField('viewingDistanceCm', 'Viewing distance (cm)', { min: 0 }),
  { id: 'eye_tracker', label: 'Eye tracker', type: 'select', options: OT_OPTIONS.tracker }
].map(asSetting);
const completedTargets = numField('completed_targets', 'Completed targets (n)', { min: 0 });
const ufovFields = peripheral => [
  numField('final_threshold_rt_ms', 'Threshold at 80% correct (ms)', { min: 0 }),
  numField('accuracy_rate_percent', 'Overall accuracy (%)', { min: 0, max: 100 }),
  ...(peripheral ? [numField('central_accuracy_percent', 'Central accuracy (%)', { min: 0, max: 100 }), numField('peripheral_accuracy_percent', 'Peripheral accuracy (%)', { min: 0, max: 100 })] : []),
  numField('mean_response_time_ms', 'Mean response time (ms)', { min: 0 }),
  numField('formal_trials_total', 'Formal trials (n)', { min: 0 }), numField('formal_trials_correct', 'Correct trials (n)', { min: 0 }),
  numField('fastest_correct_duration_ms', 'Fastest correct duration (ms)', { min: 0 }),
  ...(peripheral ? [{ id: 'direction_accuracy', label: 'Accuracy by direction', type: 'text' }] : []),
  ...[{ id: 'stop_condition', label: 'Stop condition', type: 'select', options: ['Adaptive 80%', 'Fixed trials'] },
    numField('contrast_percent', 'Contrast (%)', { min: 0, max: 100 }),
    ...(peripheral ? [numField('target_visual_angle_deg', 'Peripheral eccentricity (deg)', { min: 0 })] : []),
    numField('vehicle_visual_angle_deg', 'Vehicle size (deg)', { min: 0 }), numField('viewing_distance_cm', 'Viewing distance (cm)', { min: 0 }),
    ...(peripheral ? [{ id: 'enabled_direction_list', label: 'Enabled directions', type: 'text' }] : []),
    numField('refresh_rate_hz', 'Refresh rate (Hz)', { min: 0 })].map(asSetting)
];
const UFOV_OUTCOME = 'Presentation-time threshold at 80% correct from the adaptive staircase.';
const DEVICE_ITEMS = [
  { id: 'pursuit', domain: 'Smooth-pursuit control', name: 'Smooth pursuit (OcuTrain PURSUIT)', timing: 'assessment',
    outcome: 'Accuracy counts the outward and return movement only; the central cross is excluded.',
    fields: [...otResults([completedTargets]), ...otSettings([asSetting(numField('speedArcminSec', 'Movement speed (arcmin/s)', { min: 0 }))])] },
  { id: 'fixation', domain: 'Fixation control', name: 'Fixation (OcuTrain FIXATION)', timing: 'assessment',
    outcome: 'Accuracy counts the edge hold only; the central cross and movement are excluded.',
    fields: [...otResults([completedTargets]), ...otSettings([asSetting(numField('speedArcminSec', 'Movement speed (arcmin/s)', { min: 0 })), asSetting(numField('holdSec', 'Edge hold time (s)', { min: 0 }))])] },
  { id: 'saccade', domain: 'Saccadic control', name: 'Saccade (OcuTrain SACCADE)', timing: 'assessment',
    outcome: 'Accuracy excludes the first 200 ms of each target; time to first fixation (TFF) is recorded separately.',
    fields: [...otResults([numField('tff_mean_ms', 'Mean time to first fixation (ms)', { min: 0 }), numField('tff_detected_targets', 'TFF detected targets (n)', { min: 0 }), numField('tff_total_targets', 'TFF total targets (n)', { min: 0 }), completedTargets]),
      ...otSettings([asSetting(numField('dwellMs', 'Target dwell time (ms)', { min: 0 }))])] },
  { id: 'vor', domain: 'Vestibulo-ocular control', name: 'Vestibulo-ocular reflex (OcuTrain VOR)', timing: 'assessment',
    outcome: 'Accuracy counts all valid tracking time while the head moves.',
    fields: [...otResults(), ...[numField('vorGain', 'VOR multiplier (×)', { min: 1, max: 2, step: 0.1 }), { id: 'vorAxis', label: 'VOR direction', type: 'select', options: OT_OPTIONS.vorAxis },
      numField('ballArcmin', 'Stimulus size (arcmin)', { min: 0 }), numField('threshold_deg', 'Hit distance threshold (deg)', { min: 0 }),
      numField('viewingDistanceCm', 'Viewing distance (cm)', { min: 0 }), { id: 'eye_tracker', label: 'Eye tracker', type: 'select', options: OT_OPTIONS.tracker }].map(asSetting)] },
  { id: 'ufov_speed', domain: 'Useful field of view', name: 'UFOV subtest 1 – processing speed', timing: 'milestone', outcome: UFOV_OUTCOME, fields: ufovFields(false) },
  { id: 'ufov_divided', domain: 'Useful field of view', name: 'UFOV subtest 2 – divided attention', timing: 'milestone', outcome: UFOV_OUTCOME, fields: ufovFields(true) },
  { id: 'ufov_selective', domain: 'Useful field of view', name: 'UFOV subtest 3 – selective attention', timing: 'milestone', outcome: UFOV_OUTCOME, fields: ufovFields(true) }
];
const deviceItem = id => DEVICE_ITEMS.find(item => item.id === id);
// Test runs recorded under a training item: OcuTrain modules under oculomotor training, UFOV subtests under peripheral training.
const RUN_ITEMS = { ocular: ['pursuit', 'fixation', 'saccade', 'vor'], periph: ['ufov_speed', 'ufov_divided', 'ufov_selective'] };
// The training activity each test run counts toward; the activity keeps the latest run's main score.
const RUN_ACTS = { pursuit: 'Smooth pursuit tracking', fixation: 'Fixation', saccade: 'Saccades', vor: 'Gaze stabilisation (VOR)',
  ufov_speed: 'UFOV subtest 1 – processing speed', ufov_divided: 'UFOV subtest 2 – divided attention', ufov_selective: 'UFOV subtest 3 – selective attention' };
const SHORT_PHASES = { pre: 'Pre 1', pre2: 'Pre 2 (optional)', post: 'Immediate post', recovery: 'Recovery (optional)', followup: '24–72 h follow-up (optional)' };
const shortFields = measures => [
  ...Object.entries(SHORT_PHASES).flatMap(([phase]) => [
    { id: phase + '_context', label: 'Measurement time / equivalent form', type: 'text', phase },
    ...measures.map(field => ({ ...field, id: phase + '_' + field.id, phase }))
  ]),
  ...[{ id: 'protocol', label: 'Tool / procedure / scoring / test conditions', type: 'textarea' },
    { id: 'primary', label: 'Primary outcome (choose one)', type: 'text' },
    { id: 'intervention', label: 'Training / duration / difficulty / breaks / comparison condition', type: 'textarea' }
  ].map(asSetting)
];
const SHORT_TERM_ITEMS = [
  { id: 'st_search', category: 'visual', domain: 'Short-term functional outcomes', name: 'Visual search (short-term)',
    outcome: 'Generally seek less time, more accuracy and fewer omissions/errors. Report time and accuracy together. Keep difficulty fixed and use equivalent stimuli to reduce recall and speed–accuracy trade-offs.',
    measures: [numField('time_s', 'Completion time (s)', { min: 0 }), numField('correct', 'Correct targets (n)', { min: 0, step: 1 }),
      numField('omissions', 'Omissions (n)', { min: 0, step: 1 }), numField('errors', 'Errors (n)', { min: 0, step: 1 }), numField('accuracy', 'Accuracy (%)', { min: 0, max: 100 })] },
  { id: 'st_neglect', category: 'visual', domain: 'Short-term functional outcomes', name: 'Spatial neglect / attention (short-term)',
    outcome: 'Record cancellation omissions, left/right distribution and time. Record signed bisection deviation and its direction; less absolute deviation is generally better. Bisection alone does not describe all neglect.',
    measures: [numField('omissions', 'Omissions (n)', { min: 0, step: 1 }), numField('left', 'Left-side omissions (n)', { min: 0, step: 1 }),
      numField('right', 'Right-side omissions (n)', { min: 0, step: 1 }), numField('time_s', 'Completion time (s)', { min: 0 }), numField('bisection_mm', 'Signed line-bisection deviation (mm)')] },
  { id: 'st_reading', category: 'functional', domain: 'Short-term functional outcomes', name: 'Reading performance (short-term)',
    outcome: 'Use MNREAD or equivalent passages. Specify characters/min or words/min; keep font, size, contrast and lighting constant. Generally seek faster reading with fewer errors; report both.',
    measures: [numField('speed', 'Reading speed (characters/min or words/min)', { min: 0 }), numField('errors', 'Reading errors (n)', { min: 0, step: 1 }),
      numField('error_rate', 'Reading error rate (%)', { min: 0, max: 100 }), numField('comprehension', 'Comprehension (%)', { min: 0, max: 100 })] },
  { id: 'st_npc', category: 'visual', domain: 'Short-term functional outcomes', name: 'Near point of convergence (short-term NPC)',
    outcome: 'Record repeated NPC trials and their mean with symptoms. A shorter distance is generally better for convergence goals; use a consistent target and procedure.',
    measures: [{ id: 'trials', label: 'Repeated trials / procedure', type: 'text' }, numField('break_cm', 'Mean NPC break (cm)', { min: 0 }), numField('recovery_cm', 'Mean NPC recovery (cm)', { min: 0 })] },
  { id: 'st_pfv', category: 'visual', domain: 'Short-term functional outcomes', name: 'Positive fusional vergence (short-term PFV)',
    outcome: 'Keep test distance and blur, break and recovery criteria consistent. Greater PFV may be better when it matches the training goal; monitor symptoms separately.',
    measures: [numField('blur', 'PFV blur (Δ)', { min: 0 }), numField('break', 'PFV break (Δ)', { min: 0 }), numField('recovery', 'PFV recovery (Δ)', { min: 0 })] },
  { id: 'st_coordination', category: 'functional', domain: 'Short-term functional outcomes', name: 'Visual–motor coordination (short-term)',
    outcome: 'Use the same relevant pointing or eye–hand task. Generally seek shorter time, fewer errors and more hits; control familiarisation and device latency.',
    measures: [numField('time_s', 'Completion time (s)', { min: 0 }), numField('rt_ms', 'Reaction time (ms)', { min: 0 }),
      numField('hit_rate', 'Hit rate (%)', { min: 0, max: 100 }), numField('error', 'Task error (specify unit)', { min: 0 })] },
  { id: 'st_gaze', category: 'visual', domain: 'Short-term functional outcomes', name: 'Fixation / saccade control (short-term)',
    outcome: 'Eye-tracker measures require suitable equipment and need not be the first outpatient choice. Record parameter definitions and units; improvement depends on the chosen parameter.',
    measures: [{ id: 'stability', label: 'Fixation stability (specify parameter / unit)', type: 'text' }, numField('latency_ms', 'Saccade latency (ms)', { min: 0 }),
      { id: 'precision', label: 'Saccade precision (specify parameter / unit)', type: 'text' }] },
  ...[
    ['st_tug', 'Timed Up and Go (short-term TUG)', 'Generally seek a shorter completion time; keep chair, walking aid, assistance and procedure consistent.', [numField('time_s', 'Completion time (s)', { min: 0 })]],
    ['st_10mwt', '10-Meter Walk Test (short-term 10MWT)', 'Generally seek faster walking speed. Keep pace instructions, timed distance, walking aid and assistance consistent.', [numField('speed_ms', 'Walking speed (m/s)', { min: 0 })]],
    ['st_bbt', 'Box and Block Test (short-term BBT)', 'Record blocks transferred in 60 seconds and the tested hand. More blocks is generally better; keep the protocol consistent.', [numField('blocks', 'Blocks transferred in 60 s (n)', { min: 0, step: 1 }), { id: 'hand', label: 'Tested hand', type: 'text' }]],
    ['st_9hpt', 'Nine-Hole Peg Test (short-term 9HPT)', 'Record completion time and the tested hand. A shorter time is generally better; keep the protocol consistent.', [numField('time_s', 'Completion time (s)', { min: 0 }), { id: 'hand', label: 'Tested hand', type: 'text' }]],
    ['st_cop', 'Postural control (short-term COP)', 'Requires measurement equipment. Define the task, device, units and parameter; improvement direction depends on the task.', [numField('distance', 'COP sway distance (specify unit)', { min: 0 }), numField('velocity', 'COP sway velocity (specify unit)', { min: 0 })]]
  ].map(([id, name, outcome, measures]) => ({ id, name, outcome, measures, category: 'functional', domain: 'Short-term functional outcomes' })),
  { id: 'st_tolerance', category: 'visual', domain: 'Short-term tolerability / safety', name: 'Symptoms / recovery (short-term tolerability)',
    outcome: 'Rate each current symptom from 0–10 for tolerability/safety, separately from functional efficacy. Symptoms can rise while function improves. Record baseline symptoms, adverse events and recovery to a predefined baseline range; VOMS is screening, not a validated single-session efficacy test.',
    measures: ['Eye fatigue', 'Headache', 'Eye soreness', 'Dizziness', 'Nausea', 'Pain'].map((label, i) => numField('symptom_' + i, label, { min: 0, max: 10 })),
    extra: [{ id: 'baseline_range', label: 'Predefined symptom baseline range', type: 'text' }, numField('recovery_min', 'Time to baseline range (min)', { min: 0 }), { id: 'events', label: 'Adverse events / symptom context', type: 'textarea' }] },
  { id: 'st_load', category: 'visual', domain: 'Short-term tolerability / safety', name: 'Fixed-load symptom provocation (short-term tolerability)',
    outcome: 'Provocation = symptom score after a fixed load minus score before that load. Specify the symptom and identical load. A smaller increase alone does not prove efficacy; consider baseline, ceiling, natural recovery and retesting.',
    measures: [numField('before_load', 'Symptom before fixed load (0–10)', { min: 0, max: 10 }), numField('after_load', 'Symptom after fixed load (0–10)', { min: 0, max: 10 })],
    extra: [{ id: 'symptom', label: 'Symptom and fixed-load protocol', type: 'textarea' }] }
].map(({ measures, extra = [], ...item }) => ({ ...item, timing: 'session', fields: [...shortFields(measures), ...extra] }));
const LEGACY_FUNCTIONAL_ITEM = { id: 'func', category: 'functional', domain: 'Functional vision (work related)', name: 'Work-related functional vision task', timing: 'milestone', fields: ['Task / measure', 'Result'], outcome: '' };
const FUNCTIONAL_ASSESSMENTS = [
  { id: 'reading_speed', name: 'Reading speed', fields: [numField('value', 'Reading speed (characters/min)', { min: 0 })] },
  { id: 'search_time', name: 'Visual search completion time', fields: [numField('value', 'Completion time (s)', { min: 0 })] },
  { id: 'coordination_time', name: 'Eye–hand reaction time', fields: [numField('value', 'Reaction time (ms)', { min: 0 })] }
].map(item => ({ ...item, category: 'functional', domain: 'Functional vision', timing: 'milestone' }));
const DEFAULT_PLAN = [
  { id: 'copm', category: 'functional', domain: 'Occupational performance & satisfaction', name: 'COPM', timing: 'bp', copm: true,
    outcome: 'Performance and satisfaction ratings for the same priority occupations; change scores' },
  ...DEVICE_ITEMS.slice(0, 4),
  { id: 'npc', domain: 'Basic visual function – convergence', name: 'Clinical convergence assessment (NPC)', timing: 'milestone',
    fields: ['NPC break (cm)', 'NPC recovery (cm)', 'Positive fusional vergence (Δ)', 'Binocular eye-tracking measures'], outcome: 'NPC, positive fusional vergence and selected binocular eye-tracking measures' },
  ...DEVICE_ITEMS.slice(4).map(item => ({ ...item, category: 'functional' })),
  ...FUNCTIONAL_ASSESSMENTS,
  ...[{ id: 'record_review', name: 'Medical record review' }, { id: 'optometry_record', name: 'Optometry record' }, { id: 'ot_record', name: 'OT assessment record' }].map(item => ({ ...item, category: 'visual', domain: 'Visual function', timing: 'milestone',
    fields: [{ id: 'source_date', label: 'Source / date', type: 'text' }, { id: 'summary', label: 'Summary', type: 'textarea' }] })),
  ...[{ id: 'va', name: 'Visual acuity' }, { id: 'near_va', name: 'Near visual acuity' }].map((item, i) => ({ ...item, category: 'visual', domain: 'Visual function', timing: 'assessment',
    fields: ['OD', 'OS', 'OU'].map(eye => ({ id: eye.toLowerCase(), label: eye, type: 'text' })).concat([
      { id: 'notation', label: 'Chart / notation', type: 'text' },
      { id: 'correction', label: 'Correction', type: 'select', options: ['Uncorrected', 'Habitual', 'Best corrected'] },
      ...(i ? [{ id: 'distance_cm', label: 'Test distance (cm)', type: 'number', min: 0 }] : [])]) })),
  { id: 'refraction', category: 'visual', domain: 'Visual function', name: 'Refraction', timing: 'assessment',
    fields: ['OD', 'OS', 'Add', 'Source'].map(label => ({ id: label.toLowerCase(), label, type: 'text' })) },
  { id: 'vf', category: 'visual', domain: 'Visual function', name: 'Visual field', timing: 'assessment',
    fields: [{ id: 'method', label: 'Test / method', type: 'text' }, ...['OD', 'OS'].map(eye => ({ id: eye.toLowerCase(), label: eye, type: 'text' })),
      { id: 'summary', label: 'Summary', type: 'textarea' }] },
  ...[{ id: 'cs', name: 'Contrast sensitivity' }, { id: 'color', name: 'Color vision' }].map(item => ({ ...item, category: 'visual', domain: 'Visual function', timing: 'assessment',
    fields: [...['OU', 'OD', 'OS'].map(eye => ({ id: eye.toLowerCase(), label: eye, type: 'text' })), { id: 'test', label: 'Test type (as recorded)', type: 'text' }] })),
  { id: 'stereo', category: 'visual', domain: 'Visual function', name: 'Stereopsis', timing: 'assessment',
    fields: [{ id: 'arcsec', label: 'Result (arcsec)', type: 'number', min: 0 }, { id: 'test', label: 'Test type (as recorded)', type: 'text' }] },
  { id: 'self_report', category: 'functional', domain: 'Functional performance', name: 'Self-report questionnaire', timing: 'milestone',
    fields: [{ id: 'questionnaire', label: 'Questionnaire', type: 'text' }, { id: 'score', label: 'Score', type: 'text' }, { id: 'findings', label: 'Key findings', type: 'textarea' }] },
  { id: 'ot_assessment', category: 'functional', domain: 'Functional performance', name: 'OT assessment', timing: 'assessment',
    fields: [{ id: 'method', label: 'Tool / method', type: 'text' }, { id: 'findings', label: 'Findings', type: 'textarea' }] },
  { id: 'daily_task', category: 'functional', domain: 'Functional performance', name: 'Daily task performance', timing: 'assessment',
    fields: [{ id: 'task', label: 'Task / measure', type: 'text' }, { id: 'performance', label: 'Performance / observation', type: 'textarea' }] },
  { id: 'participation', category: 'functional', domain: 'Functional performance', name: 'Participation needs', timing: 'assessment',
    fields: [{ id: 'needs', label: 'Needs and roles', type: 'textarea' }, { id: 'priority', label: 'Priority', type: 'text' }] },
  ...SHORT_TERM_ITEMS
];
const OLD_DEFAULT_NAMES = ['VOMS (Vestibular/Ocular Motor Screening)', 'Near point of convergence (NPC)', 'King-Devick test', 'DEM (Developmental Eye Movement)'];
const ASSESSMENT_TITLES = {
  pursuit: 'Pursuit assessment', fixation: 'Fixation assessment', saccade: 'Saccade assessment', vor: 'Vestibulo-ocular reflex assessment', periph: 'Peripheral field assessment',
  npc: 'Convergence assessment', ufov: 'UFOV', ufov_speed: 'UFOV processing speed assessment', ufov_divided: 'UFOV divided attention assessment', ufov_selective: 'UFOV selective attention assessment',
  func: 'Legacy functional vision assessment', ot_record: 'OT record review', va: 'Distance visual acuity',
  src_va: 'Distance visual acuity', src_near: 'Near visual acuity', src_vf: 'Visual field', src_cs: 'Contrast sensitivity', src_color: 'Color vision', src_stereo: 'Stereopsis', src_ufov: 'UFOV',
  st_search: 'Visual search', st_neglect: 'Spatial attention', st_reading: 'Reading performance', st_npc: 'Convergence assessment (NPC)', st_pfv: 'Positive fusional vergence (PFV)',
  st_coordination: 'Visuomotor coordination', st_gaze: 'Eye movement control', st_tug: 'Mobility (TUG)', st_10mwt: 'Walking speed (10MWT)',
  st_bbt: 'Gross dexterity (BBT)', st_9hpt: 'Fine dexterity (9HPT)', st_cop: 'Postural control (COP)', st_tolerance: 'Symptoms and recovery', st_load: 'Fixed-load tolerance'
};
const LEGACY_ASSESSMENTS = {
  saccade: 'Eye tracker – structured saccade task (computer based)', fixation: 'Eye tracker – fixation task (computer based)',
  pursuit: 'Eye tracker – moving-target pursuit task (computer based)', periph: 'Structured peripheral-stimulus task with eye tracking (computer based)', ufov: 'UFOV'
};
const LEGACY_ASSESSMENT_IDS = { sacc: 'saccade', fix: 'fixation', purs: 'pursuit' };
const TRAIN_TITLES = {
  'Computer-based oculomotor training': 'Eye movement training', 'Peripheral awareness': 'Peripheral field training',
  'Smooth pursuit tracking': 'Pursuit training', 'Fixation': 'Fixation training', 'Saccades': 'Saccade training'
};

const TRAIN = [
  { k: 'ocular', label: 'Computer-based oculomotor training',
    acts: ['Smooth pursuit tracking', 'Fixation', 'Saccades', 'Gaze stabilisation (VOR)', 'Vergence (convergence / divergence)', 'Accommodative facility', 'Anti-saccades'] },
  { k: 'periph', label: 'Peripheral awareness',
    acts: ['UFOV subtest 1 – processing speed', 'UFOV subtest 2 – divided attention', 'UFOV subtest 3 – selective attention', 'Peripheral light board', 'Central–peripheral dual task', 'Peripheral target detection', 'Peripheral cue with motor response'] },
  { k: 'attn', label: 'Visual attention',
    acts: ['Sustained attention', 'Selective attention', 'Divided attention', 'Alternating attention', 'Visual span / tachistoscope'] },
  { k: 'search', label: 'Visual search',
    acts: ['Letter / number cancellation', 'Structured visual scanning', 'Search with distractors', 'Figure-ground / visual closure', 'Reading line tracking'] }
];
const LABELS = {
  'Functional vision': '功能性視覺', 'Reading speed': '閱讀速度', 'Reading speed (characters/min)': '閱讀速度（字／分）',
  'Visual search completion time': '視覺搜尋完成時間', 'Eye–hand reaction time': '手眼反應時間',
  'Legacy functional vision assessment': '舊版功能性視覺評估',
  'Pursuit assessment': '追視評估', 'Fixation assessment': '凝視評估', 'Saccade assessment': '跳視評估',
  'Vestibulo-ocular reflex assessment': '前庭眼反射評估', 'Peripheral field assessment': '周邊視野評估', 'Convergence assessment': '輻輳評估',
  'UFOV processing speed assessment': 'UFOV 處理速度', 'UFOV divided attention assessment': 'UFOV 分散注意力', 'UFOV selective attention assessment': 'UFOV 選擇性注意力',
  'Distance visual acuity': '遠距離視力', 'Reading, search and eye–hand tasks': '閱讀、搜尋與手眼協調作業',
  'Task type': '作業類型', 'Reading task': '閱讀作業', 'Visual search task': '視覺搜尋作業', 'Eye–hand coordination task': '手眼協調作業',
  'Eye movement training': '眼動訓練', 'Peripheral field training': '周邊視野訓練', 'Pursuit training': '追視訓練', 'Fixation training': '凝視訓練', 'Saccade training': '跳視訓練',
  'Work-related vision task': '工作視覺作業', 'OT record review': '職能評估紀錄',
  'Smooth pursuit (OcuTrain)': '追視控制（OcuTrain）', 'Fixation control (OcuTrain)': '凝視控制（OcuTrain）', 'Saccade control (OcuTrain)': '跳視控制（OcuTrain）', 'Vestibulo-ocular reflex (OcuTrain)': '前庭眼反射（OcuTrain）',
  'Convergence assessment (NPC)': '集合功能（NPC）', 'Processing speed (UFOV 1)': '處理速度（UFOV 1）', 'Divided attention (UFOV 2)': '分散注意（UFOV 2）', 'Selective attention (UFOV 3)': '選擇注意（UFOV 3）',
  'Spatial attention': '空間注意', 'Reading performance': '閱讀表現', 'Positive fusional vergence (PFV)': '正融像輻輳（PFV）', 'Visuomotor coordination': '視動協調', 'Eye movement control': '眼動控制',
  'Mobility (TUG)': '起身行走（TUG）', 'Walking speed (10MWT)': '步行速度（10MWT）', 'Gross dexterity (BBT)': '手部靈巧（BBT）', 'Fine dexterity (9HPT)': '手指靈巧（9HPT）',
  'Postural control (COP)': '姿勢控制（COP）', 'Symptoms and recovery': '症狀恢復', 'Fixed-load tolerance': '負荷耐受',
  'Pre 1': '訓練前 1', 'Pre 2 (optional)': '訓練前 2（選用）', 'Immediate post': '訓練後立即', 'Recovery (optional)': '恢復期（選用）', '24–72 h follow-up (optional)': '24–72 小時追蹤（選用）',
  'Short-term functional outcomes': '短期功能成效', 'Short-term tolerability / safety': '短期耐受性／安全性',
  'Visual search (short-term)': '視覺搜尋（短期）', 'Spatial neglect / attention (short-term)': '空間忽略／注意（短期）',
  'Reading performance (short-term)': '閱讀表現（短期）', 'Near point of convergence (short-term NPC)': '集合近點（短期 NPC）',
  'Positive fusional vergence (short-term PFV)': '正融像輻輳（短期 PFV）', 'Visual–motor coordination (short-term)': '視覺動作協調（短期）',
  'Fixation / saccade control (short-term)': '注視／掃視控制（短期）', 'Timed Up and Go (short-term TUG)': '計時起走測試（短期 TUG）',
  '10-Meter Walk Test (short-term 10MWT)': '十公尺步行測試（短期 10MWT）', 'Box and Block Test (short-term BBT)': '盒子與積木測試（短期 BBT）',
  'Nine-Hole Peg Test (short-term 9HPT)': '九孔插棒測試（短期 9HPT）', 'Postural control (short-term COP)': '姿勢控制（短期 COP）',
  'Symptoms / recovery (short-term tolerability)': '症狀／恢復（短期耐受性）', 'Fixed-load symptom provocation (short-term tolerability)': '固定負荷症狀誘發（短期耐受性）',
  'Measurement time / equivalent form': '實際測量時間／等值題型', 'Tool / procedure / scoring / test conditions': '工具／流程／計分規則／測試條件',
  'Primary outcome (choose one)': '主要結果指標（擇一）', 'Training / duration / difficulty / breaks / comparison condition': '訓練內容／時間／難度／休息／對照條件',
  'Completion time (s)': '完成時間（秒）', 'Correct targets (n)': '正確目標數', 'Omissions (n)': '漏答數', 'Errors (n)': '錯誤數',
  'Accuracy (%)': '正確率（%）', 'Left-side omissions (n)': '左側漏答數', 'Right-side omissions (n)': '右側漏答數', 'Signed line-bisection deviation (mm)': '線段平分偏移（mm，含正負方向）',
  'Reading speed (characters/min or words/min)': '閱讀速度（字／分或 words/min）', 'Reading errors (n)': '閱讀錯誤數', 'Reading error rate (%)': '閱讀錯誤率（%）', 'Comprehension (%)': '理解正確率（%）',
  'Repeated trials / procedure': '重複測量各次結果／流程', 'Mean NPC break (cm)': 'NPC 破裂點平均（cm）', 'Mean NPC recovery (cm)': 'NPC 恢復點平均（cm）',
  'PFV blur (Δ)': 'PFV 模糊點（Δ）', 'PFV break (Δ)': 'PFV 破裂點（Δ）', 'PFV recovery (Δ)': 'PFV 恢復點（Δ）',
  'Reaction time (ms)': '反應時間（ms）', 'Hit rate (%)': '命中率（%）', 'Task error (specify unit)': '任務誤差（請註明單位）',
  'Fixation stability (specify parameter / unit)': '注視穩定度（請註明參數／單位）', 'Saccade latency (ms)': '掃視潛時（ms）', 'Saccade precision (specify parameter / unit)': '掃視精準度（請註明參數／單位）',
  'Walking speed (m/s)': '步行速度（m/s）', 'Blocks transferred in 60 s (n)': '60 秒搬移方塊數', 'Tested hand': '施測手側',
  'COP sway distance (specify unit)': 'COP 擺動距離（請註明單位）', 'COP sway velocity (specify unit)': 'COP 擺動速度（請註明單位）',
  'Eye fatigue': '眼睛疲勞', 'Headache': '頭痛', 'Eye soreness': '眼睛痠痛', 'Dizziness': '暈眩', 'Nausea': '噁心', 'Pain': '疼痛',
  'Predefined symptom baseline range': '預設症狀基線範圍', 'Time to baseline range (min)': '回到基線範圍的時間（分鐘）', 'Adverse events / symptom context': '不適事件／症狀背景',
  'Symptom before fixed load (0–10)': '固定負荷前症狀（0–10）', 'Symptom after fixed load (0–10)': '固定負荷後症狀（0–10）', 'Symptom and fixed-load protocol': '症狀名稱與固定負荷施測流程',
  'Generally seek less time, more accuracy and fewer omissions/errors. Report time and accuracy together. Keep difficulty fixed and use equivalent stimuli to reduce recall and speed–accuracy trade-offs.': '完成時間通常下降、正確率上升、漏答／錯誤下降；時間與準確性應一起報告。固定難度並使用等值刺激，減少記憶與速度、準確度取捨的影響。',
  'Record cancellation omissions, left/right distribution and time. Record signed bisection deviation and its direction; less absolute deviation is generally better. Bisection alone does not describe all neglect.': '記錄刪除測驗的漏答數、左右分布與完成時間。線段平分記錄含方向的偏移，通常絕對偏移減少較佳；不能單獨代表所有忽略症狀。',
  'Use MNREAD or equivalent passages. Specify characters/min or words/min; keep font, size, contrast and lighting constant. Generally seek faster reading with fewer errors; report both.': '使用 MNREAD 或等難度短文，註明字／分或 words/min；固定字體、字級、對比與照明。速度通常上升、錯誤下降，兩者一起記錄。',
  'Record repeated NPC trials and their mean with symptoms. A shorter distance is generally better for convergence goals; use a consistent target and procedure.': '記錄 NPC 多次測量及平均，搭配症狀評分。集合訓練通常以距離縮短為改善方向；固定目標及測量流程。',
  'Keep test distance and blur, break and recovery criteria consistent. Greater PFV may be better when it matches the training goal; monitor symptoms separately.': '固定測試距離與模糊、破裂、恢復判定標準。符合訓練目標時 PFV 增加可能較佳；症狀另作耐受性監測。',
  'Use the same relevant pointing or eye–hand task. Generally seek shorter time, fewer errors and more hits; control familiarisation and device latency.': '使用相同且與訓練相關的點按或眼手協調任務。通常時間／誤差下降、命中率上升；控制熟悉度與設備延遲。',
  'Eye-tracker measures require suitable equipment and need not be the first outpatient choice. Record parameter definitions and units; improvement depends on the chosen parameter.': '眼動儀指標需要適合的設備；記錄參數定義與單位，改善方向依參數而定，一般門診不必優先選用。',
  'Generally seek a shorter completion time; keep chair, walking aid, assistance and procedure consistent.': '完成時間通常下降；固定椅子、輔具、協助程度與施測流程。',
  'Generally seek faster walking speed. Keep pace instructions, timed distance, walking aid and assistance consistent.': '步行速度通常上升；固定速度指示、計時距離、輔具與協助程度。',
  'Record blocks transferred in 60 seconds and the tested hand. More blocks is generally better; keep the protocol consistent.': '記錄 60 秒搬移方塊數與施測手側；數量通常上升較佳，固定施測流程。',
  'Record completion time and the tested hand. A shorter time is generally better; keep the protocol consistent.': '記錄完成時間與施測手側；時間通常下降較佳，固定施測流程。',
  'Requires measurement equipment. Define the task, device, units and parameter; improvement direction depends on the task.': '需量測設備；註明任務、設備、單位與參數，改善方向依任務而定。',
  'Rate each current symptom from 0–10 for tolerability/safety, separately from functional efficacy. Symptoms can rise while function improves. Record baseline symptoms, adverse events and recovery to a predefined baseline range; VOMS is screening, not a validated single-session efficacy test.': '各症狀以 0–10 分別記錄，作為耐受性／安全性而非功能療效。功能改善時症狀仍可能暫增；記錄原有症狀、不適事件與回到預設基線範圍的時間。VOMS 屬篩檢，不能直接視為已驗證的單次療效測試。',
  'Provocation = symptom score after a fixed load minus score before that load. Specify the symptom and identical load. A smaller increase alone does not prove efficacy; consider baseline, ceiling, natural recovery and retesting.': '症狀誘發量＝固定負荷後分數－該次負荷前分數。註明症狀並固定相同負荷；誘發量較小不能單獨證明療效，須考量基線、天花板效應、自然恢復與重測。',
  'Oculomotor training (Sol)': '眼球動作訓練（Sol）', 'Visual perception': '視覺知覺', 'Paper-based visual exercises': '紙本視覺練習',
  'Oculomotor training (Tobii / webcam)': '眼球動作訓練（Tobii／網路攝影機）', 'Visual processing training': '視覺處理訓練', 'Home-based practice modules': '居家視覺練習模組',
  'Visual function': '視覺功能', 'Functional vision': '功能性視覺', 'Functional performance': '功能表現',
  'Medical record review': '病歷資料', 'Optometry record': '視光紀錄', 'OT assessment record': '職能治療評估紀錄',
  'Visual acuity': '視力', 'Near visual acuity': '近距離視力', 'Refraction': '屈光', 'Visual field': '視野',
  'Contrast sensitivity': '對比敏感度', 'Color vision': '色覺', 'Stereopsis': '立體視覺',
  'Self-report questionnaire': '自填問卷', 'OT assessment': '職能治療評估', 'Daily task performance': '日常作業表現', 'Participation needs': '參與需求',
  'Source / date': '來源／日期', 'Summary': '摘要', 'Chart / notation': '視力表／記法', 'Correction': '矯正狀態',
  'Uncorrected': '未矯正', 'Habitual': '慣用矯正', 'Best corrected': '最佳矯正', 'Test distance (cm)': '測驗距離（cm）',
  'Add': '近用附加度數', 'Source': '來源', 'Test / method': '測驗／方法', 'Result (arcsec)': '結果（角秒）',
  'Questionnaire': '問卷', 'Score': '分數', 'Key findings': '主要發現', 'Tool / method': '工具／方法', 'Findings': '評估發現',
  'Performance / observation': '表現／觀察', 'Needs and roles': '需求與角色', 'Priority': '優先順序',
  'Workstation setup': '桌椅與螢幕調整',
  'Environmental modification': '環境調整',
  'Task setup adjustment': '作業任務型態調整',
  'Scanning strategies': '掃視搜尋策略',
  'Head-turning strategies': '頭部動態調整',
  'Pacing and rest breaks': '活動節律與休息安排',
  'Home/work environment consultation': '居家／工作環境諮詢',
  'Remote task modification': '遠距作業任務調整',
  'Digital support tools': '數位輔具工具應用',
  'Self-management strategies': '自我管理策略',
  'Pacing and fatigue management': '活動節律與任務管理',
  'Stepwise task strategies': '分階段作業策略',
  'Occupational performance & satisfaction': '職能表現與滿意度',
  'Smooth pursuit (OcuTrain PURSUIT)': '平滑追視（OcuTrain PURSUIT）', 'Fixation (OcuTrain FIXATION)': '凝視（OcuTrain FIXATION）',
  'Saccade (OcuTrain SACCADE)': '跳視（OcuTrain SACCADE）', 'Vestibulo-ocular reflex (OcuTrain VOR)': '前庭眼反射（OcuTrain VOR）',
  'Vestibulo-ocular control': '前庭眼動控制',
  'UFOV subtest 1 – processing speed': 'UFOV 子測驗 1：處理速度', 'UFOV subtest 2 – divided attention': 'UFOV 子測驗 2：分散注意力',
  'UFOV subtest 3 – selective attention': 'UFOV 子測驗 3：選擇性注意力',
  'Accuracy counts the outward and return movement only; the central cross is excluded.': '正確率只計算往外與返回的移動段，不含中央十字。',
  'Accuracy counts the edge hold only; the central cross and movement are excluded.': '正確率只計算邊緣停留段，不含中央十字與移動段。',
  'Accuracy excludes the first 200 ms of each target; time to first fixation (TFF) is recorded separately.': '正確率不計每個目標的前 200 ms；首次凝視時間（TFF）另外記錄。',
  'Accuracy counts all valid tracking time while the head moves.': '正確率計算頭部轉動期間的全部有效追蹤時間。',
  'Presentation-time threshold at 80% correct from the adaptive staircase.': '以自適應階梯求得答對率 80% 的呈現時間門檻。',
  'Gaze accuracy rate (%)': '注視正確率（%）', 'On-target time (s)': '落在目標內時間（秒）', 'Valid gaze time (s)': '有效注視時間（秒）',
  'Test duration (s)': '測驗時間（秒）', 'Diplopia onset by direction (× = none)': '各方向複視起始角度（× 表示無複視）',
  'Completed targets (n)': '完成目標數', 'Mean time to first fixation (ms)': '平均首次凝視時間（ms）',
  'TFF detected targets (n)': 'TFF 偵測到的目標數', 'TFF total targets (n)': 'TFF 目標總數',
  'Test mode': '測驗模式', 'Stimulus type': '刺激種類', 'Stimulus size (arcmin)': '刺激大小（arcmin）',
  'Movement speed (arcmin/s)': '移動速度（arcmin/s）', 'Edge hold time (s)': '邊緣停留時間（秒）', 'Target dwell time (ms)': '目標停留時間（ms）',
  'Horizontal target span (arcmin)': '水平目標間距（arcmin）', 'Vertical target span (arcmin)': '垂直目標間距（arcmin）',
  'Enabled directions': '啟用方向', 'Hit distance threshold (deg)': '命中距離門檻（度）', 'Viewing distance (cm)': '觀看距離（cm）',
  'Eye tracker': '眼動儀', 'VOR multiplier (×)': 'VOR 倍率（×）', 'VOR direction': 'VOR 方向',
  'Evaluation': '評估', 'Predictable': '可預期', 'Random': '隨機', 'White dot': '白點', 'Red in White': '白圈紅心', 'Numbers dot': '數字點',
  'None': '無', 'Horizontal': '水平', 'Vertical': '垂直',
  'Threshold at 80% correct (ms)': '80% 正確門檻（ms）', 'Overall accuracy (%)': '整體正確率（%）', 'Central accuracy (%)': '中央目標正確率（%）',
  'Peripheral accuracy (%)': '周邊目標正確率（%）', 'Mean response time (ms)': '平均作答反應時間（ms）', 'Formal trials (n)': '正式題數',
  'Correct trials (n)': '答對題數', 'Fastest correct duration (ms)': '最快正確呈現時間（ms）', 'Accuracy by direction': '各方向正確率',
  'Stop condition': '終止條件', 'Adaptive 80%': '80% 自適應階梯', 'Fixed trials': '固定題數', 'Contrast (%)': '對比度（%）',
  'Peripheral eccentricity (deg)': '周邊偏心視角（度）', 'Vehicle size (deg)': '車輛大小視角（度）', 'Refresh rate (Hz)': '螢幕更新率（Hz）',
  'Fixation': '凝視訓練', 'Saccades': '跳視訓練', 'Gaze stabilisation (VOR)': '凝視穩定（VOR）',
  'Saccadic control': '跳視控制', 'Fixation control': '凝視控制', 'Smooth-pursuit control': '平滑追視控制',
  'Peripheral awareness': '周邊視野訓練', 'Basic visual function – convergence': '基本視覺功能：輻輳',
  'Basic visual function': '基本視覺功能', 'Functional vision (work related)': '工作相關功能性視覺',
  'Eye tracker – structured saccade task (computer based)': '眼動儀：結構化跳視測驗',
  'Eye tracker – fixation task (computer based)': '眼動儀：凝視測驗',
  'Eye tracker – moving-target pursuit task (computer based)': '眼動儀：移動目標追視測驗',
  'Structured peripheral-stimulus task with eye tracking (computer based)': '眼動儀：結構化周邊刺激測驗',
  'Clinical convergence assessment (NPC)': '臨床輻輳評估（NPC）',
  'Work-related functional vision task': '工作相關功能性視覺作業',
  'Gaze-shift latency (ms)': '視線轉移潛時（ms）', 'Accuracy (%)': '正確率（%）', 'Task errors (n)': '錯誤次數',
  'Fixation stability': '凝視穩定度', 'Departures from target (n)': '偏離目標次數',
  'Tracking accuracy': '追視正確率', 'Interruptions (n)': '中斷次數', 'Detection accuracy (%)': '偵測正確率（%）',
  'Response time (ms)': '反應時間（ms）', 'Fixation compliance (%)': '凝視遵從率（%）',
  'NPC break (cm)': 'NPC 分離點（cm）', 'NPC recovery (cm)': 'NPC 恢復點（cm）',
  'Positive fusional vergence (Δ)': '正融像輻輳（Δ）', 'Binocular eye-tracking measures': '雙眼眼動量測',
  'Processing speed (ms)': '處理速度（ms）', 'Divided attention (ms)': '分配性注意力（ms）',
  'Selective attention (ms)': '選擇性注意力（ms）', 'Task / measure': '作業／量測指標', 'Result': '結果',
  'Performance and satisfaction ratings for the same priority occupations; change scores': '記錄相同優先職能活動的表現、滿意度及分數變化',
  'Gaze-shift timing, accuracy and task-error measures': '記錄視線轉移時間、正確率與錯誤次數',
  'Fixation-stability and departures-from-target measures': '記錄凝視穩定度與偏離目標次數',
  'Tracking-accuracy and interruption measures': '記錄追視正確率與中斷次數',
  'Detection accuracy, response time and fixation compliance': '記錄偵測正確率、反應時間與凝視遵從率',
  'NPC, positive fusional vergence and selected binocular eye-tracking measures': '記錄 NPC、正融像輻輳與雙眼眼動指標',
  'Computer-based oculomotor training': '眼動訓練', 'Visual attention': '視覺注意力', 'Visual search': '視覺搜尋',
  'Saccadic fixation': '跳視與凝視', 'Smooth pursuit tracking': '追視訓練',
  'Vergence (convergence / divergence)': '聚散運動（輻輳／開散）', 'Accommodative facility': '調節靈活度',
  'Anti-saccades': '反向跳視', 'Gaze stabilisation (VOR ×1)': '凝視穩定（VOR ×1）',
  'Peripheral light board': '周邊燈板', 'Central–peripheral dual task': '中央與周邊雙重作業',
  'Peripheral target detection': '周邊目標偵測', 'Useful field of view': '有效視野',
  'Peripheral cue with motor response': '周邊提示與動作反應', 'Sustained attention': '持續性注意力',
  'Selective attention': '選擇性注意力', 'Divided attention': '分配性注意力', 'Alternating attention': '交替性注意力',
  'Visual span / tachistoscope': '視覺廣度／速示訓練', 'Letter / number cancellation': '字母／數字刪除',
  'Structured visual scanning': '結構化視覺掃描', 'Search with distractors': '干擾物搜尋',
  'Figure-ground / visual closure': '圖地辨識／視覺完形', 'Reading line tracking': '閱讀行追蹤',
  'Circle': '圓形', 'Figure 8': '八字形', 'Saccade': '跳視', 'Smooth Pursuit': '平滑追視', 'Random Path': '隨機路徑',
  '30 seconds': '30 秒', '1 minute': '1 分鐘', '2 minutes': '2 分鐘', '3 minutes': '3 分鐘', 'Continuous': '持續',
  'Slow': '慢', 'Medium': '中', 'Fast': '快', 'Clockwise': '順時針', 'Counterclockwise': '逆時針',
  'On': '開啟', 'Off': '關閉', 'No': '否', 'Yes': '是',
  'Small · 8px': '小 · 8px', 'Medium · 12px': '中 · 12px', 'Large · 18px': '大 · 18px',
  'Cataract surgery (phaco + IOL)': '白內障手術（超音波乳化＋人工水晶體）',
  'LASIK': '雷射原位角膜重塑術（LASIK）', 'PRK / LASEK': '角膜表層雷射手術（PRK／LASEK）',
  'SMILE': '微創角膜透鏡取出術（SMILE）', 'ICL (implantable contact lens)': '植入式隱形眼鏡（ICL）',
  'Strabismus surgery': '斜視手術', 'Retinal detachment repair': '視網膜剝離修復', 'Vitrectomy': '玻璃體切除術',
  'Intravitreal injection(s)': '玻璃體內注射', 'Retinal laser (PRP / focal)': '視網膜雷射（PRP／局部）',
  'Glaucoma surgery (trabeculectomy / tube / MIGS)': '青光眼手術（小樑切除／引流管／MIGS）',
  'SLT / YAG laser': 'SLT／YAG 雷射', 'Corneal transplant (PK / DSAEK / DMEK)': '角膜移植（PK／DSAEK／DMEK）',
  'Corneal cross-linking': '角膜交聯術', 'Pterygium excision': '翼狀贅肉切除', 'Orbital fracture repair': '眼眶骨折修復',
  'Eyelid / ptosis surgery': '眼瞼／眼瞼下垂手術', 'Open globe repair': '開放性眼球傷修復', 'Lacrimal surgery (DCR)': '淚道手術（DCR）',
  'Distance visual acuity (source workbook)': '遠距離視力（資料表）', 'Near visual acuity (source workbook)': '近距離視力（資料表）', 'Visual field (source workbook)': '視野（資料表）',
  'Contrast sensitivity (source workbook)': '對比敏感度（資料表）', 'Color vision (source workbook)': '色覺（資料表）', 'Stereopsis (source workbook)': '立體視覺（資料表）',
  'UFOV (source workbook)': 'UFOV（資料表）', 'Other assessment results (source workbook)': '其他評估結果（資料表）', 'Source visual function assessment': '原始視覺功能評估',
  'Acuity type (as recorded)': '視力種類（原文）', 'Test distance / original entry': '測驗距離／原始記載', 'Test type (as recorded)': '測驗種類（原文）',
  'Result (as recorded)': '結果（原文）', 'Original entry': '原始記載', 'OU superior': 'OU 上',
  'OU inferior': 'OU 下', 'OU left': 'OU 左', 'OU right': 'OU 右',
  'OD superior': 'OD 上', 'OD inferior': 'OD 下', 'OD nasal': 'OD 鼻側',
  'OD temporal': 'OD 顳側', 'OS superior': 'OS 上', 'OS inferior': 'OS 下',
  'OS temporal': 'OS 顳側', 'OS nasal': 'OS 鼻側', 'UFOV processing speed': '處理速度',
  'UFOV divided attention': '分散注意', 'UFOV selective attention': '選擇注意'
};
const labelText = text => language === 'zh-TW' && Object.hasOwn(LABELS, text) ? LABELS[text] : Object.hasOwn(TRAIN_TITLES, text) ? TRAIN_TITLES[text] : text || '';
const ADD_ICON = '<svg class="add-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 2v12M2 8h12"/></svg>';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const val = v => v == null ? '' : esc(v);
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
let helpSequence = 0, activeHelp = null, helpLeaveTimer = 0;
const helpTooltipHTML = (id, text) => `<span class="help-tooltip" id="${id}" role="tooltip" popover="manual" hidden>${esc(text)}</span>`;
function helpHTML(subject, text) {
  const id = 'help-' + ++helpSequence;
  return `<span class="help"><button type="button" class="btn help-trigger" aria-label="${esc(ui('說明：{0}', subject))}" aria-describedby="${id}" data-help="${id}">?</button>${helpTooltipHTML(id, text)}</span>`;
}
function commandHelp(button, text) {
  let tooltip = document.getElementById(button.dataset.help);
  if (!tooltip) {
    const id = 'help-' + ++helpSequence;
    button.dataset.help = id; button.setAttribute('aria-describedby', id);
    button.insertAdjacentHTML('afterend', helpTooltipHTML(id, text));
    tooltip = document.getElementById(id);
  }
  tooltip.textContent = text;
}
function hideHelp() {
  clearTimeout(helpLeaveTimer);
  if (!activeHelp) return;
  const { tooltip } = activeHelp;
  if (tooltip.matches(':popover-open')) tooltip.hidePopover();
  tooltip.hidden = true; activeHelp = null;
}
function positionHelp() {
  if (!activeHelp) return;
  const { trigger, tooltip } = activeHelp;
  if (!trigger.isConnected || !trigger.getClientRects().length) { hideHelp(); return; }
  const rect = trigger.getBoundingClientRect(), bounds = tooltip.getBoundingClientRect(), edge = 8;
  const viewport = window.visualViewport, width = viewport?.width || innerWidth, height = viewport?.height || innerHeight;
  const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
  tooltip.style.left = Math.max(left + edge, Math.min(rect.left, left + width - bounds.width - edge)) + 'px';
  tooltip.style.top = Math.max(top + edge, Math.min(rect.bottom + 2 + bounds.height <= top + height - edge ? rect.bottom + 2 : rect.top - bounds.height - 2, top + height - bounds.height - edge)) + 'px';
}
function showHelp(trigger, pinned = false) {
  clearTimeout(helpLeaveTimer);
  if (activeHelp?.trigger !== trigger) {
    hideHelp();
    const tooltip = document.getElementById(trigger.dataset.help); if (!tooltip) return;
    tooltip.hidden = false;
    if (tooltip.showPopover) tooltip.showPopover();
    activeHelp = { trigger, tooltip, pinned: false };
  }
  activeHelp.pinned ||= pinned; positionHelp();
}
function leaveHelp() {
  clearTimeout(helpLeaveTimer);
  helpLeaveTimer = setTimeout(() => {
    if (activeHelp && !activeHelp.trigger.matches(':hover, :focus') && !activeHelp.tooltip.matches(':hover')) hideHelp();
  }, 140);
}
document.addEventListener('pointerover', event => {
  const trigger = event.target.closest('[data-help]');
  if (trigger && !trigger.contains(event.relatedTarget)) showHelp(trigger);
  if (event.target.closest('.help-tooltip')) clearTimeout(helpLeaveTimer);
});
document.addEventListener('pointerout', event => { if (event.target.closest('.help, [data-help], .help-tooltip')) leaveHelp(); });
document.addEventListener('focusin', event => {
  const trigger = event.target.closest('[data-help]');
  if (trigger) showHelp(trigger);
  else if (activeHelp && !activeHelp.trigger.matches(':hover') && !activeHelp.tooltip.matches(':hover')) hideHelp();
  else leaveHelp();
});
document.addEventListener('focusout', leaveHelp);
document.addEventListener('click', event => {
  const trigger = event.target.closest('.help-trigger'); if (!trigger) return;
  event.preventDefault(); event.stopImmediatePropagation();
  if (activeHelp?.trigger === trigger && activeHelp.pinned) hideHelp(); else showHelp(trigger, true);
}, true);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && activeHelp) {
    const command = activeHelp.trigger.matches('[role^="menuitem"]');
    hideHelp();
    if (!command) { event.preventDefault(); event.stopImmediatePropagation(); }
  }
}, true);
window.addEventListener('scroll', positionHelp, true);
window.addEventListener('resize', positionHelp);
const clone = o => JSON.parse(JSON.stringify(o));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const fmtDate = d => { if (!d) return '-'; const t = new Date(d + 'T00:00:00'); return isNaN(t) ? esc(d) : t.toLocaleDateString(language, { day: 'numeric', month: 'numeric', year: 'numeric' }); };
const signed = d => (d > 0 ? '+' : '') + (Math.round(d * 10) / 10);
let toastTimer = 0;
function toast(msg) {
  const host = $('#toastHost'); host.replaceChildren();
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; host.appendChild(t);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { if (t.isConnected) t.remove(); }, 5000);
}
let failureSequence = 0;
const failures = [];
function errorGuidance(error) {
  const text = [error?.name, error?.message, String(error)].join(' ');
  const kind = ['NotAllowedError', 'SecurityError'].includes(error?.name) ? 'permission' : error?.name === 'NotFoundError' ? 'missing'
    : ['NoModificationAllowedError', 'InvalidStateError'].includes(error?.name) ? 'locked' : error?.name === 'QuotaExceededError' ? 'quota' : '';
  if (kind === 'locked' || !kind && /NoModificationAllowedError|InvalidStateError|invalid state|\blocked\b|in use|being used|cannot be modified|can not be modified|modifications are not allowed|EBUSY|鎖定/i.test(text)) return { text: ui('檔案可能正由 Excel 或其他程式開啟。請關閉該檔案，再儲存一次。') };
  if (kind === 'permission' || !kind && /NotAllowedError|SecurityError|permission|not allowed|insecure|access.*denied|denied.*access|EACCES|EPERM|權限|拒絕存取/i.test(text)) return { text: ui('請重新連接病歷資料夾，並允許編輯，再試一次。'), reconnect: true };
  if (kind === 'missing' || !kind && /NotFoundError|ENOENT|not found|could not be found|does not exist|找不到|不存在/i.test(text)) return { text: ui('資料夾或檔案可能已移動、改名或刪除。請重新連接或選擇病歷資料夾。'), reconnect: true };
  if (kind === 'quota' || !kind && /QuotaExceededError|ENOSPC|quota|disk.*full|storage.*full/i.test(text)) return { text: ui('裝置或瀏覽器的儲存空間已滿。請先騰出空間，再試一次。') };
  return { text: ui('請再試一次；若仍未成功，請保留此視窗，並備份資料。') };
}
const failureSource = text => Object.keys(UI_EN).find(key => UI_EN[key] === text) || text;
function showFailure(error, headline = ui('操作未完成'), options = {}) {
  const raw = error?.message || String(error), source = failureSource(headline);
  let failure = failures.find(item => item.headline === source && item.raw === raw);
  if (!failure) { failure = { id: ++failureSequence, error, raw, headline: source, ...options }; failures.push(failure); }
  renderFailures();
  const node = [...document.querySelectorAll('.failure-message')][failures.indexOf(failure)];
  node?.scrollIntoView({ block: 'start', behavior: 'instant' });
}
function renderFailures() {
  document.querySelectorAll('.failure-message').forEach(node => node.remove());
  const host = $('#layer .modal') || $('#failureHost');
  if (!host) return;
  for (const failure of failures) {
    const guidance = errorGuidance(failure.error), node = document.createElement('section');
    node.className = 'failure-message'; node.setAttribute('role', 'alert');
    node.innerHTML = `<strong>${esc(ui(failure.headline))}</strong><p>${esc(guidance.text)}</p>
      ${failure.recordSave ? `<p>${esc(ui('你填寫的內容仍在畫面上，沒有遺失。'))}</p>` : ''}
      <details><summary>${ui('技術細節')}</summary><pre>${esc(failure.raw)}</pre></details>
      <div class="row">${guidance.reconnect && window.showDirectoryPicker ? `<button type="button" class="btn" data-failure-reconnect ${failure.reconnecting ? 'disabled' : ''}>${failure.copy ? ui('重新連接同步副本資料夾') : ui('重新連接病歷資料夾')}</button>` : ''}<button type="button" class="btn" data-failure-dismiss>${ui('關閉錯誤訊息')}</button></div>`;
    const dismiss = () => {
      failures.splice(failures.indexOf(failure), 1);
      const nextFocus = $('#layer .modal') || ($('#toolbarSave')?.getClientRects().length ? $('#toolbarSave') : $('#clientSearch'));
      node.remove(); nextFocus?.focus({ preventScroll: true });
    };
    node.querySelector('[data-failure-dismiss]').onclick = dismiss;
    node.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); dismiss(); } });
    const reconnect = node.querySelector('[data-failure-reconnect]');
    if (reconnect) reconnect.onclick = async () => {
      failure.reconnecting = true; reconnect.disabled = true;
      try {
        if (failure.copy) await pickCopyFolder();
        else await connectFolder(pendingHandle || (store?.root?.requestPermission ? store.root : null), true);
      } catch (error) { showFailure(error, ui('無法開啟資料夾')); }
      finally { failure.reconnecting = false; renderFailures(); }
    };
    host.appendChild(node);
  }
}
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : systemTheme.matches;
function renderTheme() {
  const button = $('#themeToggle');
  button.textContent = isDark() ? ui('切換為淺色') : ui('切換為深色');
  button.setAttribute('aria-checked', String(isDark()));
}
systemTheme.addEventListener('change', renderTheme);
renderTheme();
let modalDismiss = null, modalFocus = null, modalBackground = [];
const modalControls = m => [...m.querySelectorAll('button, input, select, textarea, a[href], summary, [tabindex]')].filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
function modal(html, onDismiss = null) {
  hideHelp();
  const layer = $('#layer');
  if (layer.firstChild) closeModal();
  modalDismiss = onDismiss; modalFocus = document.activeElement;
  layer.innerHTML = `<div class="overlay"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  modalBackground = [...document.body.children].filter(el => el !== layer).map(el => ({ el, inert: el.inert }));
  for (const { el } of modalBackground) el.inert = true;
  document.body.style.setProperty('--modal-scrollbar-width', (innerWidth - document.documentElement.clientWidth) + 'px');
  document.body.classList.add('modal-open');
  $('#languageSelect').disabled = true;
  const heading = layer.querySelector('h3');
  if (heading) { heading.id = 'dialogTitle'; layer.querySelector('.modal').setAttribute('aria-labelledby', heading.id); }
  const dialog = layer.querySelector('.modal'); dialog.tabIndex = -1;
  renderFailures();
  (modalControls(dialog)[0] || dialog).focus({ preventScroll: true });
  return layer.querySelector('.modal');
}
const closeModal = (result = false) => {
  hideHelp();
  const done = modalDismiss; modalDismiss = null; $('#layer').innerHTML = '';
  for (const { el, inert } of modalBackground) el.inert = inert;
  modalBackground = []; document.body.classList.remove('modal-open');
  $('#languageSelect').disabled = savingSession || savingItems;
  modalFocus?.focus({ preventScroll: true }); if (done) done(result);
  renderFailures();
};
document.addEventListener('keydown', e => {
  const m = $('#layer .modal'); if (!m) return;
  if (e.key === 'Escape') { e.preventDefault(); if (!savingItems) closeModal(); }
  if (e.key === 'Tab') {
    const controls = modalControls(m);
    const first = controls[0], last = controls[controls.length - 1];
    if (!first) { e.preventDefault(); m.focus(); }
    else if (e.shiftKey && (document.activeElement === first || document.activeElement === m)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || document.activeElement === m)) { e.preventDefault(); first.focus(); }
  }
});
function ask(message, okLabel = ui('刪除')) {
  return new Promise(res => {
    const m = modal(ui`${patientStripHTML(cur())}<h3>確認操作</h3><p style="margin:0">${esc(message)}</p>
      <div class="row" style="justify-content:flex-end"><button class="btn" id="askNo">取消</button><button class="btn danger solid" id="askYes">${esc(okLabel)}</button></div>`, res);
    m.querySelector('#askNo').onclick = () => closeModal(false);
    m.querySelector('#askYes').onclick = () => closeModal(true);
  });
}

function validateAppSettings(raw) {
  const fields = PROFILE_FIELDS.map(field => field.key);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.version !== 1 || !Array.isArray(raw.requiredFields) ||
    raw.requiredFields.some(key => typeof key !== 'string' || !fields.includes(key)) || new Set(raw.requiredFields).size !== raw.requiredFields.length) throw new Error(ui('基本資料欄位設定格式錯誤'));
  if (raw.phrases !== undefined && (!raw.phrases || typeof raw.phrases !== 'object' || Array.isArray(raw.phrases) ||
    Object.entries(raw.phrases).some(([key, values]) => !SOAP_FIELDS.some(f => f.key === key) || !Array.isArray(values) ||
      values.some(value => typeof value !== 'string' || !value.trim())))) throw new Error(ui('片語設定格式錯誤'));
  return { version: 1, requiredFields: [...raw.requiredFields], ...(raw.phrases ? { phrases: clone(raw.phrases) } : {}) };
}
function localStore() {
  const KEY = $('#integratedRecords[data-demo]') ? 'ezemr-pages-demo-v1' : 'vision-rehab-notes-v1';
  let mem = { clients: {}, sessions: {} };
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch (_) {}
  if (raw) mem = JSON.parse(raw);
  if ((!raw || (!Object.keys(mem.clients).length && !mem.initialRecordsLoaded)) && $('#integratedRecords')) {
    const initial = JSON.parse($('#integratedRecords').textContent);
    for (const { sessions: ss = [], ...c } of initial.clients) {
      mem.clients[c.id] = c;
      mem.sessions[c.id] = Object.fromEntries(ss.map(s => [s.id, s]));
    }
    mem.initialRecordsLoaded = true;
  }
  if ($('#integratedRecords')) {
    const initial = JSON.parse($('#integratedRecords').textContent);
    if (initial.revision && mem.initialRecordsRevision !== initial.revision) {
      for (const update of initial.updates || []) {
        const c = mem.clients[update.id]; if (!c) continue;
        for (const [field, value] of Object.entries(update.after)) {
          if (JSON.stringify(c[field]) === JSON.stringify(update.before[field])) c[field] = clone(value);
        }
      }
      mem.initialRecordsRevision = initial.revision;
      try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (_) {}
    }
  }
  const persist = change => { const next = clone(mem); change(next); localStorage.setItem(KEY, JSON.stringify(next)); mem = next; };
  return {
    kind: 'local',
    async getSettings() { return validateAppSettings(mem.settings === undefined ? DEFAULT_APP_SETTINGS : mem.settings); },
    async saveSettings(settings) { const next = validateAppSettings(settings); persist(m => { m.settings = next; }); },
    async listClients() { return Object.values(mem.clients); },
    async saveClient(c) { persist(m => { m.clients[c.id] = clone(c); }); },
    async deleteClient(cid) { persist(m => { delete m.clients[cid]; delete m.sessions[cid]; }); },
    async listSessions(cid) {
      return Object.values(mem.sessions[cid] || {}).map(s => {
        const visit = canonicalVisit(s.visit);
        return visit === s.visit ? s : { ...s, visit };
      });
    },
    async saveSession(cid, s) { persist(m => { (m.sessions[cid] = m.sessions[cid] || {})[s.id] = clone(s); }); },
    async deleteSession(cid, sid) { persist(m => { if (m.sessions[cid]) delete m.sessions[cid][sid]; }); }
  };
}
// clients.csv is the roster; legacy client.json and session JSON remain readable.
function idbOpen() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('vision-rehab-notes', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function idbGet(k) {
  try { const db = await idbOpen(); return await new Promise(res => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); }
  catch (e) { return null; }
}
async function idbSet(k, v) {
  try { const db = await idbOpen(); await new Promise(res => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = res; }); }
  catch (e) {}
}
const safeName = s => {
  let name = String(s || '').normalize('NFC').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim().slice(0, 80).replace(/[. ]+$/, '') || 'client';
  return /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name) ? '_' + name : name;
};
async function readJSON(dir, name) {
  try { const fh = await dir.getFileHandle(name); return JSON.parse((await (await fh.getFile()).text()).replace(/^\ufeff/, '')); }
  catch (e) { if (e.name === 'NotFoundError') return null; throw new Error(ui`無法讀取 ${dir.name + '/' + name}: ${e.message || e}`); }
}
async function writeFile(dir, name, data) {
  const fh = await dir.getFileHandle(name, { create: true }); const w = await fh.createWritable();
  try { await w.write(data); await w.close(); }
  catch (e) { try { await w.abort(); } catch (_) {} throw e; }
}
async function writeSessionPair(dir, base, csv, pdf, txt) {
  const files = [[base + '.pdf', pdf], ...(txt == null ? [] : [[base + '.txt', txt]]), [base + '.csv', csv]], before = new Map(), attempted = [];
  for (const [name] of files) {
    try {
      const file = await (await dir.getFileHandle(name)).getFile();
      before.set(name, new Blob([await file.arrayBuffer()], { type: file.type }));
    }
    catch (e) { if (e.name !== 'NotFoundError') throw e; before.set(name, null); }
  }
  try {
    for (const [name, data] of files) { attempted.push(name); await writeFile(dir, name, data); }
  } catch (error) {
    let restored = true;
    for (const name of attempted) {
      try { if (before.get(name)) await writeFile(dir, name, before.get(name)); else await dir.removeEntry(name); }
      catch (e) { if (e.name !== 'NotFoundError' || before.get(name)) restored = false; }
    }
    throw new Error(`${error.message || error}${restored ? ui('；未完成的寫入已還原，請重試。') : ui('；請檢查此筆 CSV 與 PDF 是否完整後重試。')}`);
  }
}
function sessionCSV(client, session) {
  const rows = [['schema_version', 'section', 'field', 'type', 'value']];
  const walk = (section, path, value) => {
    const type = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
    if (type === 'undefined') return;
    let text = type === 'object' || type === 'array' || type === 'null' ? '' : String(value);
    // Excel must treat user text as text; the reader removes this reversible prefix.
    if (type === 'string' && (/^[\s]*[=+\-@']/.test(text) || /^[\t\r\n]/.test(text))) text = "'" + text;
    rows.push(['1', section, path, type, text]);
    if (type === 'object' || type === 'array') {
      for (const [key, child] of Object.entries(value)) walk(section, path + '/' + key.replace(/~/g, '~0').replace(/\//g, '~1'), child);
    }
  };
  walk('client', '', client); walk('session', '', { ...session, visit: canonicalVisit(session.visit) });
  const cell = value => /[",\r\n]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value;
  return '\ufeff' + rows.map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
}
function parseCSV(text) {
  text = text.replace(/^\ufeff/, '');
  const rows = []; let row = [], cell = '', quoted = false, closed = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else { quoted = false; closed = true; } }
      else cell += char;
    } else if (char === ',' || char === '\r' || char === '\n') {
      row.push(cell); cell = ''; closed = false;
      if (char !== ',') { if (char === '\r' && text[i + 1] === '\n') i++; rows.push(row); row = []; }
    } else if (char === '"' && !cell && !closed) quoted = true;
    else { if (closed || char === '"') throw new Error(ui('CSV 引號格式錯誤')); cell += char; }
  }
  if (quoted) throw new Error(ui('CSV 欄位缺少結束引號'));
  if (cell || closed || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const CLIENT_COLUMNS = ['schema_version', 'id', 'folder', 'name', 'ref', 'dob', 'doi', 'dx', 'referral', 'eye_surgery', 'assessment_plan', 'training_plan', 'legacy_templates', 'created', 'extra_fields'];
function clientsCSV(rows) {
  const cell = value => {
    let text = String(value ?? '');
    if (/^[\s]*[=+\-@']/.test(text) || /^[\t\r\n]/.test(text)) text = "'" + text;
    return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
  };
  return '\ufeff' + [CLIENT_COLUMNS, ...rows.map(({ client: c, folder }) => {
    const { id, name, ref, dob, doi, dx, referral, eyeSurgery, plan, trainingPlan, legacyTemplates, created, ...extra } = c;
    return ['1', id, folder, name, ref, dob, doi, dx, referral, JSON.stringify(eyeSurgery ?? null), JSON.stringify(plan), JSON.stringify(trainingPlan ?? null), JSON.stringify(legacyTemplates ?? null), created, JSON.stringify(extra)];
  })].map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
}
function readClientsCSV(text) {
  const rows = parseCSV(text), header = rows.shift(), ids = new Set(), folders = new Set();
  if (header?.join(',') !== CLIENT_COLUMNS.join(',')) throw new Error(ui('clients.csv 欄位格式不正確'));
  return rows.filter(row => !(row.length === 1 && row[0] === '')).map(row => {
    if (row.length !== CLIENT_COLUMNS.length) throw new Error(ui('clients.csv 欄位數量不正確'));
    const [version, id, folder, name, ref, dob, doi, dx, referral, eye, plan, training, legacy, created, extra] = row.map(value => value.startsWith("'") ? value.slice(1) : value);
    if (version !== '1' || !folder || /[/\\\x00-\x1f]/.test(folder) || ['.', '..'].includes(folder) || ids.has(id) || folders.has(folder.toLocaleLowerCase())) throw new Error(ui('clients.csv 含有不合法或重複的個案／資料夾'));
    const other = JSON.parse(extra);
    if (!other || typeof other !== 'object' || Array.isArray(other)) throw new Error(ui('clients.csv 額外資訊格式錯誤'));
    const client = { ...other, id, name, ref, dob, doi, dx, referral, eyeSurgery: JSON.parse(eye), plan: JSON.parse(plan), created };
    if (training !== 'null') client.trainingPlan = JSON.parse(training);
    if (legacy !== 'null') client.legacyTemplates = JSON.parse(legacy);
    validateRecord(client, { id: 'validation', date: today(), visit: 'treatment', sym: [], assess: {}, training: {} });
    ids.add(id); folders.add(folder.toLocaleLowerCase());
    return { client, folder };
  });
}
function readRecordCSV(text) {
  const rows = parseCSV(text), header = rows.shift();
  if (header?.join(',') !== 'schema_version,section,field,type,value') throw new Error(ui('這不是 EzEMR 的 CSV 紀錄'));
  const record = {}, seen = new Set();
  for (const row of rows) {
    if (row.length === 1 && row[0] === '') continue;
    const [version, section, path, type, raw] = row;
    if (row.length !== 5 || version !== '1' || !['client', 'session'].includes(section)) throw new Error(ui('CSV 版本或欄位格式錯誤'));
    const key = section + ':' + path;
    if (seen.has(key)) throw new Error(ui('CSV 含有重複欄位'));
    seen.add(key);
    let value;
    if (type === 'object') value = {};
    else if (type === 'array') value = [];
    else if (type === 'null') value = null;
    else if (type === 'boolean' && /^(true|false)$/.test(raw)) value = raw === 'true';
    else if (type === 'number' && raw.trim() !== '' && Number.isFinite(Number(raw))) value = Number(raw);
    else if (type === 'string') value = raw.startsWith("'") ? raw.slice(1) : raw;
    else throw new Error(ui('CSV 資料型別錯誤'));
    if (path === '') { if (type !== 'object') throw new Error(ui('CSV 根節點必須為物件')); record[section] = value; continue; }
    if (!path.startsWith('/')) throw new Error(ui('CSV 欄位路徑錯誤'));
    const parts = path.slice(1).split('/').map(p => p.replace(/~1/g, '/').replace(/~0/g, '~'));
    let parent = record[section];
    for (const part of parts.slice(0, -1)) {
      if (!parent || !Object.hasOwn(parent, part)) throw new Error(ui('CSV 缺少上層欄位'));
      parent = parent[part];
    }
    if (!parent || typeof parent !== 'object') throw new Error(ui('CSV 上層欄位格式錯誤'));
    const last = parts[parts.length - 1];
    if (Array.isArray(parent) && (!/^(0|[1-9]\d*)$/.test(last) || Number(last) > 100000)) throw new Error(ui('CSV 陣列索引錯誤'));
    Object.defineProperty(parent, last, { value, enumerable: true, writable: true, configurable: true });
  }
  validateRecord(record.client, record.session);
  return record;
}
function validateItems(items, kind) {
  const id = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,120}$/.test(value) && !['__proto__', 'constructor', 'prototype'].includes(value);
  const used = new Set();
  if (!Array.isArray(items)) throw new Error(ui('項目模板必須為清單'));
  for (const item of items) {
    if (!item || typeof item !== 'object') throw new Error(ui('項目模板格式錯誤'));
    const key = itemKey(item, kind), name = kind === 'assessment' ? item.name : item.label;
    if (!id(key) || used.has(key) || typeof name !== 'string' || !name.trim() || item.templateId !== undefined && !id(item.templateId)) throw new Error(ui('項目名稱或識別碼格式錯誤'));
    used.add(key);
    if (kind === 'assessment' && (!Object.hasOwn(TIMING, item.timing || 'assessment') || (item.copm && key !== 'copm'))) throw new Error(ui('評估時機或 COPM 模板格式錯誤'));
    if (kind === 'assessment' && item.category !== undefined && !['visual', 'functional'].includes(item.category)) throw new Error(ui('評估分類必須為視覺功能或功能表現。'));
    if (kind === 'assessment' && (item.functionCategory !== undefined && !ASSESSMENT_FUNCTIONS.includes(item.functionCategory) || item.outcomePeriod !== undefined && !['short', 'long'].includes(item.outcomePeriod))) throw new Error(ui('功能分類或指標期程格式錯誤。'));
    if (kind === 'training' && (item.acts != null && (!Array.isArray(item.acts) || item.acts.some(a => typeof a !== 'string')))) throw new Error(ui('復健活動清單格式錯誤'));
    if (item.fields != null && !Array.isArray(item.fields)) throw new Error(ui('結果欄位格式錯誤'));
    const fieldIds = new Set();
    for (const field of item.fields || []) {
      if (typeof field === 'string') { if (fieldIds.has(field)) throw new Error(ui('結果欄位重複')); fieldIds.add(field); continue; }
      if (!field || typeof field.id !== 'string' || !field.id.trim() || field.id.length > 240 || fieldIds.has(field.id) || typeof field.label !== 'string' || !field.label.trim() || !Object.hasOwn(FIELD_TYPES, field.type) || (field.unit != null && typeof field.unit !== 'string')) throw new Error(ui('結果欄位名稱或類型格式錯誤'));
      fieldIds.add(field.id);
      if (field.type === 'number' && (['min', 'max', 'step'].some(prop => field[prop] != null && (typeof field[prop] !== 'number' || !Number.isFinite(field[prop]))) || (field.min != null && field.max != null && field.min > field.max) || (field.step != null && field.step <= 0))) throw new Error(ui('請確認數值範圍：最小值不可大於最大值，間隔須大於 0。'));
      if (field.type === 'select' && (!Array.isArray(field.options) || !field.options.length || field.options.some(option => typeof option !== 'string' || !option.trim()))) throw new Error(ui('選單至少需要一個非空白選項。'));
    }
  }
}
// Strategy labels use the same bilingual LABELS catalog as the built-in training items.
const INTERVENTIONS = {
  inperson: {
    adaptation: { workstation_setup: 'Workstation setup', environment_mod: 'Environmental modification', task_setup: 'Task setup adjustment' },
    compensation: { scanning: 'Scanning strategies', head_turning: 'Head-turning strategies', pacing_rest: 'Pacing and rest breaks' }
  },
  telerehab: {
    adaptation: { env_consult: 'Home/work environment consultation', remote_task: 'Remote task modification', digital_tools: 'Digital support tools' },
    compensation: { self_management: 'Self-management strategies', pacing_fatigue: 'Pacing and fatigue management', stepwise: 'Stepwise task strategies' }
  }
};
function serviceModeLabel(mode) { return mode === 'inperson' ? ui('面對面') : mode === 'telerehab' ? ui('遠距復健') : ui('未指定'); }
function approachLabel(approach) { return approach === 'adaptation' ? ui('調適') : ui('代償'); }
function strategyLabel(approach, id, s) {
  for (const catalog of Object.values(INTERVENTIONS)) if (Object.hasOwn(catalog[approach], id)) return labelText(catalog[approach][id]);
  return s?.interventions?.[approach]?.custom?.find(item => item.id === id)?.name || id;
}
function validateRecord(c, s) {
  const id = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,120}$/.test(value) && !['__proto__', 'constructor', 'prototype'].includes(value);
  const object = value => value && typeof value === 'object' && !Array.isArray(value);
  const optionalText = value => value == null || typeof value === 'string';
  if (!object(c) || !id(c.id) || typeof c.name !== 'string' || !optionalText(c.ref) || !Array.isArray(c.plan)) throw new Error(ui('個案基本資料或評估計畫格式錯誤'));
  if (PROFILE_FIELDS.some(field => !optionalText(c[field.key]))) throw new Error(ui('個案基本資料欄位格式錯誤'));
  validateItems(c.plan, 'assessment');
  if (c.trainingPlan != null) validateItems(c.trainingPlan, 'training');
  if (c.legacyTemplates != null) { validateItems(c.legacyTemplates.assessment, 'assessment'); validateItems(c.legacyTemplates.training, 'training'); }
  const textRecord = SOAP_FIELDS.every(f => typeof s?.[f.key] === 'string');
  const visit = canonicalVisit(s?.visit);
  if (!object(s) || !id(s.id) || typeof s.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s.date) ||
    !VISITS.some(v => v.k === visit) || (!(textRecord && s.sym === undefined) && !Array.isArray(s.sym)) || (!(textRecord && s.assess === undefined) && !object(s.assess)) || (!(textRecord && s.training === undefined) && !object(s.training))) throw new Error(ui('復健紀錄缺少有效的日期、類型或評估資料'));
  s.visit = visit;
  if (s.contextSource !== undefined && (!object(s.contextSource) || !id(s.contextSource.sessionId) || typeof s.contextSource.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s.contextSource.date) ||
    !Array.isArray(s.contextSource.parts) || s.contextSource.parts.some(part => typeof part !== 'string' || !part.trim()))) throw new Error(ui('沿用內容來源格式錯誤'));
  if ([...Object.keys(s.assess || {}), ...Object.keys(s.training || {})].some(key => !id(key))) throw new Error(ui('評估或復健項目識別碼格式錯誤'));
  if (s.mode != null && !['inperson', 'telerehab'].includes(s.mode)) throw new Error(ui('服務型態格式錯誤'));
  if (s.peo != null && (!object(s.peo) || ['person', 'environment', 'occupation'].some(key => s.peo[key] !== undefined && typeof s.peo[key] !== 'string'))) throw new Error(ui('PEO 架構欄位格式錯誤'));
  if (s.interventions != null) {
    if (!object(s.interventions)) throw new Error(ui('介入策略欄位格式錯誤'));
    for (const key of ['adaptation', 'compensation']) {
      const d = s.interventions[key];
      if (d != null && (!object(d) || !Array.isArray(d.picks) || d.picks.some(pick => !id(pick)) || (d.notes !== undefined && typeof d.notes !== 'string'))) throw new Error(ui('介入策略欄位格式錯誤'));
      if (d?.custom != null && (!Array.isArray(d.custom) || d.custom.length > 100 || d.custom.some(item => !object(item) || !id(item.id) || typeof item.name !== 'string' || !item.name.trim() || item.name.length > 200) || new Set(d.custom.map(item => item.id)).size !== d.custom.length)) throw new Error(ui('自訂介入方案格式錯誤'));
    }
  }
  if (s.clinicalLinks !== undefined) {
    const used = new Set();
    if (!Array.isArray(s.clinicalLinks) || s.clinicalLinks.length > 100) throw new Error(ui('臨床連結欄位格式錯誤'));
    for (const link of s.clinicalLinks) {
      if (!object(link) || !id(link.id) || used.has(link.id) || !['visual', 'functional'].includes(link.category) ||
        (link.subjectiveRef !== undefined && typeof link.subjectiveRef !== 'boolean') ||
        ['symptom', 'reasoning', 'evidenceNotes', 'interventionNotes'].some(key => typeof link[key] !== 'string') || (s.visit !== 'absent' && !link.symptom.trim()) ||
        !Array.isArray(link.peo) || link.peo.some(key => !['person', 'environment', 'occupation'].includes(key)) ||
        ['evidence', 'interventions'].some(key => !Array.isArray(link[key]) || link[key].some(value => !id(value) && !(key === 'interventions' && typeof value === 'string' && /^rehab:[A-Za-z0-9_-]{1,120}$/.test(value))))) throw new Error(ui('臨床連結欄位格式錯誤'));
      used.add(link.id);
    }
  }
  if (s.assessmentPlan != null) validateItems(s.assessmentPlan, 'assessment');
  if (s.trainingPlan != null) validateItems(s.trainingPlan, 'training');
  for (const key of ['subjective', 'objective', 'feedback', 'otherTx', 'assessment', 'plan', 'clinician', 'nextDate']) if (!optionalText(s[key])) throw new Error(ui('病歷文字欄位格式錯誤'));
  if (typeof s.tolerance === 'string') {
    const tolerance = s.tolerance.trim();
    if (!tolerance) s.tolerance = null;
    else if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(tolerance)) s.tolerance = Number(tolerance);
  }
  if (s.tolerance != null && (typeof s.tolerance !== 'number' || !Number.isFinite(s.tolerance) || s.tolerance < 0 || s.tolerance > 10)) throw new Error(ui('耐受度須為 0 至 10 的數字'));
  for (const [key, message] of [['duration', ui('復健時間須為 0 以上的數字')], ['num', ui('復健次數須為 0 以上的數字')]]) {
    if (typeof s[key] === 'string') {
      const value = s[key].trim();
      if (!value) s[key] = null;
      else if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) s[key] = Number(value);
    }
    if (s[key] != null && (typeof s[key] !== 'number' || !Number.isFinite(s[key]) || s[key] < 0)) throw new Error(message);
  }
  for (const row of s.sym || []) {
    if (!object(row) || !id(row.id) || typeof row.kind !== 'string' || !object(row.scores) ||
      Object.values(row.scores).some(v => v != null && (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 10)) ||
      (row.recMin != null && (typeof row.recMin !== 'number' || !Number.isFinite(row.recMin) || row.recMin < 0))) throw new Error(ui('症狀評分格式錯誤'));
  }
  for (const a of Object.values(s.assess || {})) if (!object(a) || (a.copm != null && (!Array.isArray(a.copm) || a.copm.some(r => !object(r) || !optionalText(r.occ) ||
    [r.perf, r.sat].some(v => v != null && (typeof v !== 'number' || !Number.isFinite(v) || v < 1 || v > 10)))))) throw new Error(ui('評估結果格式錯誤'));
  for (const t of trainingItems(c, s)) {
    const d = s.training?.[t.k]; if (!d) continue;
    if (!object(d) || ['dur', 'diff'].some(key => d[key] != null && (typeof d[key] !== 'number' || !Number.isFinite(d[key]) || d[key] < 0 || (key === 'diff' && d[key] > 10))) ||
      (d.acts != null && (!Array.isArray(d.acts) || d.acts.some(a => typeof a !== 'string'))) ||
      (d.actScores != null && (!object(d.actScores) || Object.values(d.actScores).some(v => typeof v !== 'string' && !(typeof v === 'number' && Number.isFinite(v))))) ||
      (d.eyedot != null && (!Array.isArray(d.eyedot) || d.eyedot.some(r => !object(r) || !id(r.id) ||
        (r.count != null && (typeof r.count !== 'number' || !Number.isFinite(r.count) || r.count < 0))))) ||
      (d.runs != null && (!Array.isArray(d.runs) || d.runs.some(r => !object(r) || !id(r.id) || !id(r.item) || !optionalText(r.time) || !optionalText(r.file) ||
        !object(r.values) || Object.values(r.values).some(v => typeof v !== 'string' && !(typeof v === 'number' && Number.isFinite(v))))))) throw new Error(ui('訓練紀錄格式錯誤'));
  }
  for (const item of [...assessmentItems(c, s), ...trainingItems(c, s)]) {
    const values = (item.id ? s.assess?.[item.id] : s.training?.[item.k])?.values;
    if (values == null) continue;
    if (!object(values) || Object.values(values).some(value => value != null && typeof value !== 'string' && !(typeof value === 'number' && Number.isFinite(value)))) throw new Error(ui('自訂結果欄位格式錯誤'));
  }
  validateMeasurementReferences(c, s);
}
async function sessionPDF(c, s, list = sessions) {
  const width = 1190, height = 1684, margin = 80, lineHeight = language === 'en' ? 36 : 40;
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error(ui('無法建立 PDF，瀏覽器不支援 Canvas'));
  const font = getComputedStyle(document.body).fontFamily;
  // Noto Sans TC is optional; when it cannot load, the canvas uses the fallback fonts instead of failing the save.
  await document.fonts.load('24px "Noto Sans TC"').catch(() => {});
  ctx.font = `24px ${font}`;
  const lines = [];
  for (const source of noteText(c, s, list).split(/\r\n|\n|\r/)) {
    if (!source) { lines.push(''); continue; }
    let line = '';
    for (const char of source) {
      if (line && ctx.measureText(line + char).width > width - margin * 2) {
        const space = line.lastIndexOf(' ');
        if (space > line.length / 2) { lines.push(line.slice(0, space)); line = line.slice(space + 1); }
        else { lines.push(line); line = ''; }
      }
      line += char === '\t' ? '    ' : char;
    }
    lines.push(line);
  }
  const perPage = Math.floor((height - 230) / lineHeight), pageCount = Math.max(1, Math.ceil(lines.length / perPage)), images = [];
  for (let page = 0; page < pageCount; page++) {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#176b65'; ctx.font = `bold 34px ${font}`; ctx.fillText(ui('EzEMR · 復健紀錄'), margin, 66);
    ctx.strokeStyle = '#245f93'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(margin, 91); ctx.lineTo(width - margin, 91); ctx.stroke();
    ctx.fillStyle = '#16232b'; ctx.font = `24px ${font}`;
    const chunk = lines.slice(page * perPage, (page + 1) * perPage);
    chunk.forEach((line, i) => ctx.fillText(line, margin, 133 + i * lineHeight));
    ctx.fillStyle = '#5a6b76'; ctx.font = `20px ${font}`;
    ctx.fillText(`${s.date} · ${c.ref || c.name}`, margin, height - 52, width - margin * 2 - 170);
    ctx.textAlign = 'right'; ctx.fillText(`${page + 1} / ${pageCount}`, width - margin, height - 52); ctx.textAlign = 'left';
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .94));
    if (!blob) throw new Error(ui('PDF 頁面建立失敗'));
    images.push(new Uint8Array(await blob.arrayBuffer()));
  }
  // Raster pages preserve Chinese glyphs on PDF readers without the font installed.
  const encode = text => new TextEncoder().encode(text), chunks = [], offsets = [0]; let length = 0;
  const push = part => { const bytes = typeof part === 'string' ? encode(part) : part; chunks.push(bytes); length += bytes.length; };
  const object = (id, parts) => { offsets[id] = length; push(`${id} 0 obj\n`); for (const part of parts) push(part); push('\nendobj\n'); };
  push('%PDF-1.4\n');
  object(1, ['<< /Type /Catalog /Pages 2 0 R >>']);
  object(2, [`<< /Type /Pages /Count ${images.length} /Kids [${images.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] >>`]);
  images.forEach((bytes, i) => {
    const id = 3 + i * 3, content = 'q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ';
    object(id, [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${id + 1} 0 R >> >> /Contents ${id + 2} 0 R >>`]);
    object(id + 1, [`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>\nstream\n`, bytes, '\nendstream']);
    object(id + 2, [`<< /Length ${encode(content).length} >>\nstream\n${content}\nendstream`]);
  });
  const xref = length;
  push(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (const offset of offsets.slice(1)) push(`${String(offset).padStart(10, '0')} 00000 n \n`);
  push(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks, { type: 'application/pdf' });
}
async function sessionZIP(c, s, list = sessions) {
  const base = sessionBaseName(s), prefix = safeName(c.ref || c.name || c.id) + '/', encoder = new TextEncoder();
  const files = [[prefix + base + '.csv', new Blob([sessionCSV(c, s)])], [prefix + base + '.pdf', await sessionPDF(c, s, list)]];
  const chunks = [], central = []; let offset = 0, centralSize = 0;
  const crc32 = bytes => { let crc = -1; for (const byte of bytes) { crc ^= byte; for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1)); } return (crc ^ -1) >>> 0; };
  for (const [filename, blob] of files) {
    const member = filename.slice(prefix.length);
    if (!filename.startsWith(prefix) || !member || /[/\\\x00-\x1f\x7f-\x9f]/.test(member) || ['.', '..'].includes(member)) throw new Error(ui('ZIP 檔案名稱不合法'));
    const name = encoder.encode(filename), bytes = new Uint8Array(await blob.arrayBuffer()), crc = crc32(bytes);
    const local = new Uint8Array(30), lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x800, true); lv.setUint16(12, 33, true);
    lv.setUint32(14, crc, true); lv.setUint32(18, bytes.length, true); lv.setUint32(22, bytes.length, true); lv.setUint16(26, name.length, true);
    chunks.push(local, name, bytes);
    const entry = new Uint8Array(46), cv = new DataView(entry.buffer);
    cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true); cv.setUint16(8, 0x800, true); cv.setUint16(14, 33, true);
    cv.setUint32(16, crc, true); cv.setUint32(20, bytes.length, true); cv.setUint32(24, bytes.length, true); cv.setUint16(28, name.length, true); cv.setUint32(42, offset, true);
    central.push(entry, name); centralSize += entry.length + name.length; offset += local.length + name.length + bytes.length;
  }
  const end = new Uint8Array(22), ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true); ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true);
  return new Blob([...chunks, ...central, end], { type: 'application/zip' });
}
function sessionNumberName(value) {
  const numeric = typeof value === 'number' || (typeof value === 'string' && value === value.trim() && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value));
  return numeric && Number.isFinite(Number(value)) && Number(value) >= 0 ? String(value).padStart(2, '0') : '00';
}
function sessionBaseName(s) { return `${s.date || 'undated'}_S${sessionNumberName(s.num)}_${safeName(visitLabel(s.visit)).replace(/\s+/g, '-')}`; }
async function removeQuiet(dir, name) { try { await dir.removeEntry(name); } catch (e) {} }
async function fileNames(dir) { const out = []; for await (const [n, h] of dir.entries()) if (h.kind === 'file') out.push(n); return out; }
// In the copy folder, remove only the files this app wrote; the folder itself goes only if nothing else is left in it.
async function removeOwnFiles(r, dirName, names) {
  let d; try { d = await r.getDirectoryHandle(dirName); } catch (e) { return; }
  for (const n of names) await removeQuiet(d, n);
  try { await r.removeEntry(dirName); } catch (e) {}
}
async function copyDir(src, dst) { for await (const [n, h] of src.entries()) if (h.kind === 'file') await writeFile(dst, n, await h.getFile()); }
/* Every write, rename and delete in the main folder is repeated in the selected local copy folder. */
let copyRoot = null, pendingCopy = null, copyLastError = '';
async function mirror(fn) {
  copyLastError = '';
  if (!copyRoot) return;
  try { await fn(copyRoot); }
  catch (e) { copyLastError = ui('副本資料夾未更新'); showFailure(e, copyLastError, { copy: true }); }
}
function folderStore(root) {
  const clientDir = {};   // client id -> folder name
  const sessFile = {};    // client id -> { session id -> file base name }
  const sessCache = {};   // client id -> { session id -> record }, so notes compare with that client's own sessions
  const legacyFiles = {};
  const known = {};       // client id -> latest client record, for the .txt notes
  const dirOf = cid => root.getDirectoryHandle(clientDir[cid]);
  const readRoster = async () => {
    let file;
    try { file = await root.getFileHandle('clients.csv'); }
    catch (e) { if (e.name === 'NotFoundError') return null; throw e; }
    return readClientsCSV(await (await file.getFile()).text());
  };
  const writeRoster = async rows => {
    const csv = clientsCSV(rows);
    await writeFile(root, 'clients.csv', csv);
    await mirror(r => writeFile(r, 'clients.csv', csv));
  };
  return {
    kind: 'folder', root,
    async getSettings() { const raw = await readJSON(root, 'settings.json'); return validateAppSettings(raw === null ? DEFAULT_APP_SETTINGS : raw); },
    async saveSettings(settings) {
      const text = JSON.stringify(validateAppSettings(settings), null, 2) + '\n';
      await writeFile(root, 'settings.json', text);
      await mirror(r => writeFile(r, 'settings.json', text));
    },
    async listClients() {
      for (const id of Object.keys(known)) { delete known[id]; delete clientDir[id]; }
      const roster = await readRoster();
      if (roster) {
        for (const { client: c, folder } of roster) { clientDir[c.id] = folder; known[c.id] = c; }
        return roster.map(row => row.client);
      }
      const out = [];
      for await (const [name, h] of root.entries()) {
        if (h.kind !== 'directory') continue;
        const c = await readJSON(h, 'client.json');
        if (c && c.id) {
          c.plan = normalizePlan(c.plan);
          try { validateRecord(c, { id: 'validation', date: today(), visit: 'treatment', sym: [], assess: {}, training: {} }); }
          catch (e) { throw new Error(ui`無法讀取 ${name + '/client.json'}: ${e.message}`); }
          clientDir[c.id] = name; known[c.id] = c; out.push(c);
        }
      }
      return out;
    },
    async saveClient(c) {
      validateRecord(c, { id: 'validation', date: today(), visit: 'treatment', sym: [], assess: {}, training: {} });
      await this.listClients();
      const roster = await readRoster() || Object.values(known).map(client => ({ client, folder: clientDir[client.id] }));
      // An existing client keeps its folder (named by case number); only a new client gets one from its 病歷號.
      const had = clientDir[c.id], want = had || safeName(c.ref || c.id);
      if (roster.some(row => row.client.id !== c.id && row.folder.toLocaleLowerCase() === want.toLocaleLowerCase())) throw new Error(ui('病歷號已被其他個案使用。'));
      if (!had) {
        let exists = null; try { exists = await root.getDirectoryHandle(want); } catch (e) {}
        if (exists) {
          const other = await readJSON(exists, 'client.json');
          let occupied = false; for await (const entry of exists.entries()) { occupied = true; break; }
          if (occupied && (!other || other.id !== c.id)) throw new Error(ui`資料夾「${want}」已存在，請使用不同的病歷號，以免混入其他人的資料。`);
        }
        await root.getDirectoryHandle(want, { create: true });
      }
      await writeRoster([...roster.filter(row => row.client.id !== c.id), { client: c, folder: want }]);
      clientDir[c.id] = want;
      known[c.id] = clone(c);
      await mirror(r => r.getDirectoryHandle(want, { create: true }));
    },
    async deleteClient(cid) {
      const name = clientDir[cid];
      const roster = await readRoster() || Object.values(known).map(client => ({ client, folder: clientDir[client.id] }));
      await writeRoster(roster.filter(row => row.client.id !== cid));
      if (name) {
        let own;
        try {
          own = await fileNames(await root.getDirectoryHandle(name));
          await root.removeEntry(name, { recursive: true });
        } catch (error) { await writeRoster(roster); throw error; }
        await mirror(r => removeOwnFiles(r, name, own));
      }
      delete clientDir[cid]; delete sessFile[cid]; delete sessCache[cid]; delete known[cid];
    },
    async listSessions(cid) {
      if (!clientDir[cid]) return [];
      const d = await dirOf(cid), map = {}, cache = {}, legacy = {}, csvRecords = [];
      for await (const [n, h] of d.entries()) {
        if (h.kind !== 'file') continue;
        if (n.endsWith('.csv')) {
          const text = await (await h.getFile()).text();
          if (!text.replace(/^\ufeff/, '').startsWith('schema_version,section,field,type,value')) continue;
          try {
            const record = readRecordCSV(text);
            if (record.client.id !== cid) throw new Error(ui('CSV 的個案與所在資料夾不一致'));
            csvRecords.push({ name: n, session: record.session });
          } catch (e) { throw new Error(ui`無法讀取 ${n}: ${e.message}`); }
          continue;
        }
        if (!n.endsWith('.json') || n === 'client.json') continue;
        const data = await readJSON(d, n);
        if (!data || !data.id) continue;
        const s = importedSession(data);
        try { validateRecord(known[cid], s); }
        catch (e) { throw new Error(ui`無法讀取 ${n}: ${e.message}`); }
        (legacy[s.id] ||= []).push(n.slice(0, -5));
        // a leftover copy of a renamed session can share its id (e.g. after syncing): keep the most recently saved one
        if (cache[s.id] && String(cache[s.id].updated || '') > String(s.updated || '')) continue;
        map[s.id] = n.slice(0, -5); cache[s.id] = s;
      }
      const csvSeen = new Set();
      for (const { name, session: s } of csvRecords) {
        if (csvSeen.has(s.id)) throw new Error(ui`重複的復健紀錄：${name}`);
        csvSeen.add(s.id);
        map[s.id] = name.slice(0, -4); cache[s.id] = s;
      }
      sessFile[cid] = map; sessCache[cid] = cache; legacyFiles[cid] = legacy;
      return Object.values(cache);
    },
    async saveSession(cid, s) {
      if (!sessCache[cid]) await this.listSessions(cid);
      const d = await dirOf(cid), map = sessFile[cid] = sessFile[cid] || {}, cache = sessCache[cid] = sessCache[cid] || {};
      const c = known[cid] || clients.find(x => x.id === cid);
      const list = [...Object.values(cache).filter(x => x.id !== s.id), s];
      const base = map[s.id] || sessionBaseName(s);
      const taken = new Set(Object.entries(map).filter(([id]) => id !== s.id).map(([, b]) => b));
      for (const name of await fileNames(d)) if (/\.(csv|pdf|txt)$/.test(name) && name.slice(0, -4) !== map[s.id]) taken.add(name.slice(0, -4));
      let b = base, i = 2; while (taken.has(b)) b = base + '_' + (i++);
      const old = map[s.id];
      // The .txt beside each CSV/PDF is the same note as plain text; rewrite it so it never goes stale.
      const csv = sessionCSV(c, s), pdf = await sessionPDF(c, s, list), txt = noteText(c, s, list);
      await writeSessionPair(d, b, csv, pdf, txt);
      const stale = old && old !== b ? [old + '.csv', old + '.pdf', old + '.txt'] : [];
      for (const n of stale) await removeQuiet(d, n);
      map[s.id] = b; cache[s.id] = clone(s);
      const dirName = clientDir[cid];
      await mirror(async r => {
        const md = await r.getDirectoryHandle(dirName, { create: true });
        await writeSessionPair(md, b, csv, pdf, txt);
        for (const n of stale) await removeQuiet(md, n);
      });
    },
    sessionBase(cid, sid) { return (sessFile[cid] || {})[sid]; },
    folderOf(cid) { return clientDir[cid]; },
    async writeExport(cid, name, blob) {
      const d = cid ? await dirOf(cid) : root;
      await writeFile(d, name, blob);
      const dirName = cid ? clientDir[cid] : null;
      await mirror(async r => writeFile(dirName ? await r.getDirectoryHandle(dirName, { create: true }) : r, name, blob));
      return cid ? clientDir[cid] : root.name;
    },
    async deleteSession(cid, sid) {
      const d = await dirOf(cid), b = (sessFile[cid] || {})[sid];
      if (b) {
        const bases = new Set([b, ...(legacyFiles[cid]?.[sid] || [])]);
        const names = [...bases].flatMap(base => ['.csv', '.pdf', '.json', '.txt', '.xlsx'].map(ext => base + ext));
        for (const n of names) { try { await d.removeEntry(n); } catch (e) { if (e.name !== 'NotFoundError') throw e; } }
        const dirName = clientDir[cid];
        await mirror(async r => { let md; try { md = await r.getDirectoryHandle(dirName); } catch (e) { return; } for (const n of names) await removeQuiet(md, n); });
        delete sessFile[cid][sid]; if (sessCache[cid]) delete sessCache[cid][sid];
      }
    },
    // copy every client folder into the copy folder (used when the copy folder is first connected)
    async syncCopy() {
      if (!copyRoot) return 0;
      let n = 0;
      for (const c of await this.listClients()) {
        const name = clientDir[c.id], h = await root.getDirectoryHandle(name);
        await copyDir(h, await copyRoot.getDirectoryHandle(name, { create: true })); n++;
      }
      await writeFile(copyRoot, 'clients.csv', clientsCSV(Object.values(known).map(client => ({ client, folder: clientDir[client.id] }))));
      await writeFile(copyRoot, 'settings.json', JSON.stringify(await this.getSettings(), null, 2) + '\n');
      return n;
    }
  };
}
async function loadCopyHandle() {
  copyRoot = null; pendingCopy = null;
  if (store.root.deferred) return;
  const h = await idbGet('copy');
  if (!h) return;
  // the main folder can never also be its own copy folder (e.g. after switching the main folder to the old copy)
  try { if (await h.isSameEntry(store.root)) { await idbSet('copy', null); return; } } catch (e) {}
  try { if (await h.queryPermission({ mode: 'readwrite' }) === 'granted') { copyRoot = h; pendingCopy = null; } else pendingCopy = h; }
  catch (e) { pendingCopy = h; }
}
function renderCopyBtn() {
  const b = $('#copyBtn'); if (!b) return;
  b.hidden = store?.kind !== 'folder' || store.root.deferred;
  if (copyRoot) b.textContent = ui('同步副本：') + copyRoot.name;
  else if (pendingCopy) b.textContent = ui('重新連接同步副本資料夾');
  else b.textContent = ui('設定同步副本資料夾');
  b.removeAttribute('title');
  commandHelp(b, ui('副本會跟著主資料夾更新，包含刪除，不能用來保留過去版本；請另做備份。'));
}
async function syncCopyNow() {
  try { const n = await store.syncCopy(); toast(ui('已將 {0} 位個案的資料夾複製到「{1}」。', n, copyRoot.name)); }
  catch (e) { showFailure(e, ui('無法複製資料夾'), { copy: true }); }
}
async function pickCopyFolder() {
  let h;
  try {
    h = await window.showDirectoryPicker({ id: 'progress-copy', mode: 'readwrite', startIn: 'documents' });
    if (await h.isSameEntry(store.root)) { toast(ui('副本資料夾必須與主要病歷資料夾不同。')); return; }
    if (await h.requestPermission({ mode: 'readwrite' }) !== 'granted') { showFailure(new DOMException(ui('請允許編輯副本資料夾。'), 'NotAllowedError'), ui('無法開啟資料夾'), { copy: true }); return; }
  } catch (e) { if (e.name !== 'AbortError') showFailure(e, ui('無法開啟資料夾'), { copy: true }); return; }
  copyRoot = h; pendingCopy = null; await idbSet('copy', h); renderCopyBtn(); closeModal();
  await syncCopyNow();
}
async function copyFolderClick() {
  if (!copyRoot && pendingCopy) {
    let permissionError;
    try { if (await pendingCopy.requestPermission({ mode: 'readwrite' }) === 'granted') { copyRoot = pendingCopy; pendingCopy = null; renderCopyBtn(); await syncCopyNow(); return; } }
    catch (e) { permissionError = e; }
    showFailure(permissionError || new DOMException(ui('尚未取得權限，請重新選擇副本資料夾。'), 'NotAllowedError'), ui('無法開啟資料夾'), { copy: true });
  }
  if (!copyRoot) { modalCopyIntro(); return; }
  const m = modal(ui`<h3>同步副本資料夾</h3>
    <p style="margin:0">${ui('儲存在 {0} 的個案資料夾與病歷，也會以相同結構複製到 {1}。編輯、重新命名及刪除也會套用至副本。', `<b>${esc(store.root.name)}</b>`, `<b>${esc(copyRoot.name)}</b>`)}</p>
    <p class="note">副本會跟著主資料夾更新，包含刪除，不能用來保留過去版本；請另做備份。</p>
    <div class="row"><button class="btn app-primary" id="cpSync">立即複製全部資料</button><button class="btn" id="cpPick">選擇其他資料夾</button><button class="btn danger" id="cpStop">停止更新副本</button></div>
    <div class="row" style="justify-content:flex-end"><button class="btn" id="cpClose">關閉</button></div>`);
  m.querySelector('#cpClose').onclick = closeModal;
  m.querySelector('#cpSync').onclick = async () => { closeModal(); await syncCopyNow(); };
  m.querySelector('#cpPick').onclick = () => pickCopyFolder();
  m.querySelector('#cpStop').onclick = async () => { copyRoot = null; pendingCopy = null; await idbSet('copy', null); renderCopyBtn(); closeModal(); toast(ui('已停止更新副本，既有副本檔案仍保留。')); };
}
function modalCopyIntro() {
  const m = modal(ui`<h3>設定同步副本資料夾</h3>
    <p style="margin:0">選擇另一個本機資料夾保存副本。現有個案資料會立即複製，之後每次儲存也會更新副本。</p>
    <p class="note">副本會跟著主資料夾更新，包含刪除，不能用來保留過去版本；請另做備份。</p>
    <p class="note" style="margin:0">瀏覽器出現權限提示時，請允許編輯檔案。</p>
    <div class="row" style="justify-content:flex-end"><button class="btn" id="ciCancel">取消</button><button class="btn app-primary" id="ciPick">選擇同步副本資料夾</button></div>`);
  m.querySelector('#ciCancel').onclick = closeModal;
  m.querySelector('#ciPick').onclick = () => pickCopyFolder();
}
let pendingHandle = null;
// Chrome/Edge always save into the record folder. Browser storage is only for browsers without folder access.
async function initStore() {
  if ($('#integratedRecords[data-demo]') || !window.showDirectoryPicker) return localStore();
  const h = await idbGet('root');
  if (h) {
    let granted = false;
    try { granted = await h.queryPermission({ mode: 'readwrite' }) === 'granted'; } catch (e) {}
    if (granted) return folderStore(h);
    pendingHandle = h;
  }
  return null;
}
const BROWSER_KEY = 'vision-rehab-notes-v1';
// The 2026-11-02 build copied its bundled records into browser storage; sessions saved after that copy exist only in the browser.
const BUNDLED_COPY_AT = '2026-11-02T06:28:51Z';
const stamp = v => Date.parse(v || '') || 0;
// Sessions saved in browser mode (older builds) that may still be missing from the record folder.
function browserOnlyRecords() {
  let mem = null;
  try { mem = JSON.parse(localStorage.getItem(BROWSER_KEY) || 'null'); } catch (_) {}
  if (!mem?.clients) return [];
  const since = mem.initialRecordsLoaded ? stamp(BUNDLED_COPY_AT) : 0;
  return Object.entries(mem.clients).map(([cid, client]) => ({ client, sessions: Object.values(mem.sessions?.[cid] || {}).filter(s => stamp(s.updated) > since) }))
    .filter(r => r.sessions.length);
}
// Write browser-only sessions into each client's folder. A folder copy saved later is kept.
async function moveBrowserRecords() {
  const pending = browserOnlyRecords();
  if (!pending.length) return;
  const inFolder = new Set((await store.listClients()).map(c => c.id));
  if (!inFolder.size) { toast(ui('這個資料夾沒有個案總表 clients.csv，瀏覽器中的紀錄尚未存入。請連接存放病歷的資料夾。')); return; }
  const moved = [], skipped = [], failed = [];
  for (const { client, sessions } of pending) {
    if (!inFolder.has(client.id)) { skipped.push(client.name); continue; }
    try {
      const current = new Map((await store.listSessions(client.id)).map(s => [s.id, s]));
      for (const s of byDate(sessions)) {
        if (stamp(s.updated) <= stamp(current.get(s.id)?.updated)) continue;
        await store.saveSession(client.id, s);
        moved.push(`${client.name} · ${s.date} · ${visitLabel(s.visit)} → ${store.folderOf(client.id)} / ${store.sessionBase(client.id, s.id)}`);
      }
    } catch (e) { failed.push(clientLabel(client)); showFailure(e, ui('無法匯出資料')); }
  }
  if (!failed.length) {
    try { localStorage.setItem(BROWSER_KEY + '-moved-' + today(), localStorage.getItem(BROWSER_KEY)); } catch (_) {}
    try { localStorage.removeItem(BROWSER_KEY); } catch (_) {}
  }
  if (!moved.length && !failed.length && !skipped.length) return;
  const list = items => `<ul style="margin:0;padding-left:1.2em">${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const m = modal(`<h3>${moved.length ? ui('瀏覽器中的紀錄已存入病歷資料夾') : ui('瀏覽器中的紀錄尚未存入病歷資料夾')}</h3>
    ${moved.length ? list(moved) : ''}
    ${skipped.length ? `<p class="note" style="margin:0">${ui('這些個案不在此資料夾，紀錄未存入（已保留在瀏覽器備份）：')}</p>` + list(skipped) : ''}
    ${failed.length ? ui`<p class="note" style="margin:0">以下個案的紀錄未能存入，仍保留在此瀏覽器，下次連接資料夾時會再試一次：</p>` + list(failed) : ''}
    <div class="row" style="justify-content:flex-end"><button class="btn app-primary" id="movedOk">${ui('關閉')}</button></div>`);
  m.querySelector('#movedOk').onclick = closeModal;
}
// Picking the folder that holds EzEMR.html opens the one record folder (with clients.csv) inside it.
async function recordFolder(h) {
  const hasRoster = async d => { try { await d.getFileHandle('clients.csv'); return true; } catch (e) { return false; } };
  if (await hasRoster(h)) return h;
  const found = [];
  for await (const [, child] of h.entries()) if (child.kind === 'directory' && await hasRoster(child)) found.push(child);
  return found.length === 1 ? found[0] : h;
}
function renderConnect() {
  renderCommands();
  const st = $('#storeStatus'); st.textContent = ui('尚未設定儲存位置'); st.className = 'status local';
  $('#clientSearch').value = ''; $('#clientList').innerHTML = '';
  closeClientSearch();
  const pending = browserOnlyRecords().length;
  $('#main').innerHTML = ui`<section class="panel storage-connect">
    <div class="connect-intro">
      <h2>開始記錄病歷</h2>
      <p>病歷保存在這台電腦的資料夾中，不會透過網路傳送。</p>
      <ol class="connect-steps"><li>選擇要存放病歷的資料夾。</li><li>瀏覽器詢問時，允許編輯資料夾。</li><li>新增個案，開始填寫紀錄。</li></ol>
      ${pending ? `<p><b>${ui('此瀏覽器有先前在瀏覽器模式儲存的紀錄。連接病歷資料夾後會自動存入對應個案的資料夾；資料夾中較新的版本不會被覆蓋。')}</b></p>` : ''}
    </div>
    <div class="connect-options">
      <h3>選擇適合您的儲存方式</h3>
      ${pendingHandle ? ui`<button class="btn app-primary" data-action="reconnect">重新連接「${esc(pendingHandle.name)}」</button>` : ''}
      <div class="connect-choice-grid">
        <div><button class="btn connect-choice" data-action="pick-folder" aria-describedby="existingFolderHint">我已經有病歷資料夾</button><p class="note" id="existingFolderHint">選擇原有資料夾，繼續使用裡面的個案與紀錄。</p></div>
        <div><button class="btn connect-choice" data-action="use-default" aria-describedby="newFolderHint">第一次使用，幫我建立</button><p class="note" id="newFolderHint">新增個案並儲存時，再選擇要建立病歷資料夾的位置。</p></div>
      </div>
      ${window.showDirectoryPicker ? '' : ui`<p class="note"><span id="browserChoiceHint">${ui('瀏覽器模式：儲存後會下載 ZIP，內含個案資料夾與本次 CSV、PDF。若要直接寫入固定資料夾，請使用支援資料夾存取的 Chrome／Edge。')}</span> <button aria-describedby="browserChoiceHint" class="btn link" data-action="use-browser">暫用瀏覽器與 ZIP 下載</button>。原有 JSON 病歷仍可讀取。</p>`}
    </div>
    <div class="connect-notes">
      <p>每次開啟都要先連接病歷資料夾，才能讀取和儲存病歷。</p>
      <p class="note">換電腦時，先備份全部資料，將備份與程式複製到另一台電腦，再匯入還原。</p>
    </div>
    <details class="connect-advanced">
      <summary>檔案存在哪裡（進階）</summary>
      <p>將 EzEMR.html 放在電腦的本機資料夾，直接用 Chrome 或 Edge 開啟。選擇病歷儲存位置後，個案總表會儲存為 clients.csv，每次紀錄會以 CSV、PDF 與 TXT 存入該個案的資料夾。</p>
      <p>${pendingHandle ? ui('每次開啟 EzEMR 都要先連接「{0}」。連接後，按「儲存」就會直接寫入該個案的資料夾，不會下載檔案。', esc(pendingHandle.name)) : ui('每次開啟 EzEMR 都要先連接病歷資料夾。連接後，按「儲存」就會直接寫入該個案的資料夾，不會下載檔案。')}</p>
      <p>首次使用 Data 時，儲存前請選擇 HTML 所在的本機資料夾，程式會在其中建立 Data。已有病歷時，請選擇包含 clients.csv 的資料夾；也可指定其他本機位置。</p>
      <aside class="storage-preview" aria-label="本機資料夾結構">
      <h3>本機資料夾結構</h3>
      <pre class="storage-path">EzEMR /
  EzEMR.html
  Data /
    clients.csv
    個案資料夾 / 每次紀錄的 CSV、PDF 與 TXT</pre>
      <p class="note">資料夾中的檔案可直接開啟、複製與備份。</p>
      </aside>
      <p class="note">瀏覽器需要你選擇一次資料夾並允許編輯。需要換電腦時，先匯出完整 JSON 備份，再將備份與 HTML 複製到另一台電腦還原。</p>
    </details></section>`;
}
function defaultFolderStore() {
  const key = 'ezrehab-default-profile-settings';
  const pending = () => {
    let text; try { text = localStorage.getItem(key); } catch (_) { return null; }
    if (text === null) return null;
    let raw; try { raw = JSON.parse(text); } catch (_) { throw new Error(ui('基本資料欄位設定格式錯誤')); }
    return validateAppSettings(raw);
  };
  return {
    kind: 'folder', root: { name: ui('Data（首次儲存時建立）'), deferred: true },
    async getSettings() { return pending() || validateAppSettings(DEFAULT_APP_SETTINGS); },
    async saveSettings(settings) { localStorage.setItem(key, JSON.stringify(validateAppSettings(settings))); },
    async listClients() { return []; },
    async listSessions() { return []; },
    async saveClient(c) {
      if (!window.showDirectoryPicker) throw new Error(ui('此瀏覽器無法直接建立資料夾，請使用 Chrome 或 Edge。'));
      const parent = await window.showDirectoryPicker({ id: 'progress-default', mode: 'readwrite', startIn: 'documents' });
      const root = await parent.getDirectoryHandle('Data', { create: true });
      const next = folderStore(root), existing = await next.listClients();
      await next.saveClient(c);
      const settings = pending();
      if (settings) await next.saveSettings(settings);
      store = next; clients = existing; copyRoot = null; pendingCopy = null;
      if (settings) { try { localStorage.removeItem(key); } catch (_) {} }
      await idbSet('root', root); renderStorageStatus();
    }
  };
}
function storageSettings() {
  const m = modal(ui`<h3>儲存位置</h3><p style="margin:0">目前：${esc(storageName())}</p>
    <p class="note" style="margin:0">病歷會直接儲存在選定的本機資料夾。請選取包含 clients.csv 的病歷資料夾，或在 HTML 旁使用 Data。</p>
    <p class="note" style="margin:0">切換位置後，從新位置讀取個案。原位置的檔案會保留；需要搬移時，請先備份，再於新位置還原。</p>
    <div class="row"><button class="btn" data-action="pick-folder">選擇病歷資料夾</button><button class="btn" data-action="use-default">使用 HTML 旁的 Data</button></div>
    <div><button class="btn" id="storageClose">關閉</button></div>`);
  m.querySelector('#storageClose').onclick = closeModal;
}
function globalSettings() {
  if (view === 'edit' && editing) editing = collectSession();
  const position = scrollY;
  const m = modal(ui`<h3>基本資料欄位</h3><form id="appSettingsForm">
    <p class="note">${store.kind === 'folder' ? ui('套用於目前病歷資料夾的所有病人。') : ui('套用於此瀏覽器的所有病人。')}</p>
    <p class="note">勾選的欄位為所有病人的必填資料；其他欄位可在個案表單選填，既有內容會保留。</p>
    <fieldset class="profile-fields"><legend>必填欄位</legend>${PROFILE_FIELDS.map(field => `<label class="pick"><input type="checkbox" name="requiredField" value="${field.key}" ${appSettings.requiredFields.includes(field.key) ? 'checked' : ''}>${esc(field.label())}</label>`).join('')}</fieldset>
    <p id="settingsError" class="clinical-missing" role="alert" hidden></p>
    <div class="row"><button type="button" class="btn" id="settingsCancel">取消設定</button><button type="submit" class="btn app-primary" id="settingsSave">儲存設定</button></div>
  </form>`);
  m.querySelector('#settingsCancel').onclick = closeModal;
  m.addEventListener('keydown', e => { if (savingItems && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); } });
  m.querySelector('#appSettingsForm').onsubmit = async e => {
    e.preventDefault();
    if (savingItems) return;
    const next = validateAppSettings({ ...appSettings, requiredFields: [...m.querySelectorAll('[name="requiredField"]:checked')].map(input => input.value) });
    savingItems = true; renderCommands();
    const controls = [...m.querySelectorAll('button, input')]; controls.forEach(control => control.disabled = true);
    m.querySelector('#settingsError').hidden = true;
    try {
      await store.saveSettings(next);
      appSettings = next;
      savingItems = false; closeModal(); renderMain(); scrollTo(0, position);
      toast(ui('基本資料設定已儲存'));
    } catch (error) {
      const message = m.querySelector('#settingsError');
      message.textContent = ui('無法儲存設定') + ' ' + errorGuidance(error).text; message.hidden = false;
      showFailure(error, ui('無法儲存設定'));
    } finally { savingItems = false; controls.forEach(control => control.disabled = false); renderCommands(); }
  };
}
async function connectFolder(h, preserveEditor = false) {
  if (!window.showDirectoryPicker) { toast(ui('此瀏覽器無法直接選擇資料夾，請使用 Chrome 或 Edge。')); return; }
  const draft = preserveEditor && view === 'edit' && editing ? { session: collectSession(), storage: deviceStorage(), clientId: curId, dirty } : null;
  if (draft) keepDraftNow();
  try {
    if (!h) h = await window.showDirectoryPicker({ id: 'progress-notes', mode: 'readwrite', startIn: 'documents' });
    if (await h.requestPermission({ mode: 'readwrite' }) !== 'granted') { showFailure(new DOMException(ui('儲存病歷需要資料夾編輯權限。'), 'NotAllowedError'), ui('無法開啟資料夾')); return; }
    h = await recordFolder(h);
  } catch (e) { if (e.name !== 'AbortError') showFailure(e, ui('無法開啟資料夾')); return; }
  await idbSet('root', h); pendingHandle = null;
  closeModal(); store = folderStore(h); await finishBoot({ offerRecovery: !draft });
  if (draft && sameDeviceStorage(draft.storage, deviceStorage()) && clients.some(client => client.id === draft.clientId)) {
    curId = draft.clientId; await loadSessions(); editing = draft.session; dirty = draft.dirty; view = 'edit';
    renderClients(); renderMain();
  }
}
async function safe(fn, failMsg, options = {}) {
  try { return await fn(); }
  catch (e) {
    if (e && e.code === 'unavailable') { await new Promise(r => setTimeout(r, 600 + Math.random() * 600)); try { return await fn(); } catch (e2) { e = e2; } }
    showFailure(e, failMsg, options);
    e.reported = true;
    throw e;
  }
}

let store, clients = [], curId = null, sessions = [], view = 'dashboard', editing = null;
let sessionFilter = { visit: '', from: '', to: '' }, savingSession = false, savingItems = false, dirty = false, patientReady = true;
const cur = () => clients.find(c => c.id === curId);
const storageName = () => store?.root?.deferred ? ui('Data（首次儲存時建立）') : store?.root?.name || ui('尚未指定');
const byDate = list => [...list].sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.num || 0) - (b.num || 0));

const DRAFT_KEY = 'ezrehab-draft-v1', RECENT_CLIENTS_KEY = 'ezrehab-recent-clients-v1';
const deviceStorage = () => store?.kind === 'local' ? { kind: 'local' } : store?.kind === 'folder' && !store.root.deferred ? { kind: 'folder', name: store.root.name } : null;
const sameDeviceStorage = (a, b) => !!a && !!b && a.kind === b.kind && a.name === b.name;
const deviceStorageKey = (storage = deviceStorage()) => JSON.stringify(storage);
let draftTimer = 0, draftBaseUpdated = null, draftRecordId = null, draftKeptAt = null, draftUnavailable = false, draftWarned = false, draftLastJSON = null;
function beginDraftSession(record, copy = null) {
  clearTimeout(draftTimer);
  draftBaseUpdated = copy ? copy.baseUpdated : record?.updated || null;
  draftRecordId = copy ? copy.recordId : record?.id || null;
  draftKeptAt = copy?.copiedAt || null; draftUnavailable = false; draftWarned = false; draftLastJSON = null;
}
function draftStatus() {
  return [dirty ? ui('未儲存變更') : ui('尚未修改'), dirty && draftKeptAt ? ui('已自動暫存 {0}', new Date(draftKeptAt).toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit', hour12: false })) : '', draftUnavailable ? ui('無法自動暫存，請定期儲存。') : ''].filter(Boolean).join(' · ');
}
function refreshDraftStatus() {
  const node = $('#draftStatus'), text = draftStatus();
  if (node && node.textContent !== text) node.textContent = text;
}
function validDraftCopy(copy) {
  const object = value => value && typeof value === 'object' && !Array.isArray(value);
  const id = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,120}$/.test(value) && !['__proto__', 'constructor', 'prototype'].includes(value);
  const original = copy?.session;
  const s = original && SOAP_FIELDS.every(f => typeof original[f.key] === 'string') ? { sym: [], assess: {}, training: {}, ...original } : original;
  const valid = object(copy) && object(copy.storage) && ['folder', 'local'].includes(copy.storage.kind) &&
    (copy.storage.kind !== 'folder' || typeof copy.storage.name === 'string') && id(copy.clientId) &&
    (copy.recordId === null || id(copy.recordId)) && (copy.baseUpdated === null || typeof copy.baseUpdated === 'string') &&
    typeof copy.copiedAt === 'string' && Number.isFinite(Date.parse(copy.copiedAt)) && object(s) &&
    (s.id === null || id(s.id)) &&
    typeof s.date === 'string' && VISITS.some(visit => visit.k === canonicalVisit(s.visit)) && copy.date === s.date && copy.visit === s.visit &&
    (!copy.recordId || copy.recordId === s.id) && Array.isArray(s.sym) && object(s.assess) && object(s.training) &&
    s.sym.every(row => object(row) && id(row.id) && typeof row.kind === 'string' && object(row.scores)) &&
    [...Object.keys(s.assess), ...Object.keys(s.training)].every(id) &&
    Object.values(s.assess).every(a => object(a) && (a.values == null || object(a.values)) && (a.copm == null || Array.isArray(a.copm) && a.copm.every(object))) &&
    Object.values(s.training).every(t => object(t) && (t.acts == null || Array.isArray(t.acts)) && (t.runs == null || Array.isArray(t.runs) && t.runs.every(object)) && (t.eyedot == null || Array.isArray(t.eyedot) && t.eyedot.every(object))) &&
    ['subjective', 'objective', 'feedback', 'otherTx', 'assessment', 'plan', 'clinician', 'nextDate'].every(key => s[key] == null || typeof s[key] === 'string') &&
    (s.peo == null || object(s.peo) && Object.values(s.peo).every(value => typeof value === 'string')) &&
    (s.absence == null || object(s.absence) && Object.values(s.absence).every(value => typeof value === 'string')) &&
    (s.clinicalLinks === undefined || Array.isArray(s.clinicalLinks) && s.clinicalLinks.every(link => object(link) && id(link.id) && ['visual', 'functional'].includes(link.category) && ['symptom', 'reasoning', 'evidenceNotes', 'interventionNotes'].every(key => typeof link[key] === 'string') && ['peo', 'evidence', 'interventions'].every(key => Array.isArray(link[key])))) &&
    (s.assessmentPlan === undefined || Array.isArray(s.assessmentPlan)) && (s.trainingPlan === undefined || Array.isArray(s.trainingPlan));
  if (!valid) return false;
  try {
    if (s.assessmentPlan) validateItems(s.assessmentPlan, 'assessment');
    if (s.trainingPlan) validateItems(s.trainingPlan, 'training');
    return true;
  } catch (_) { return false; }
}
function writeDraftCopies(copies) {
  if (copies.length) localStorage.setItem(DRAFT_KEY, JSON.stringify({ version: 1, copies }));
  else localStorage.removeItem(DRAFT_KEY);
}
function readDraftCopies() {
  const raw = localStorage.getItem(DRAFT_KEY);
  if (raw === null) return [];
  let data;
  try { data = JSON.parse(raw); } catch (_) { localStorage.removeItem(DRAFT_KEY); return []; }
  if (data?.version !== 1 || !Array.isArray(data.copies)) { localStorage.removeItem(DRAFT_KEY); return []; }
  const copies = data.copies.filter(validDraftCopy);
  if (copies.length !== data.copies.length) writeDraftCopies(copies);
  return copies.map(copy => {
    const visit = canonicalVisit(copy.visit);
    return visit === copy.visit ? copy : { ...copy, visit, session: { ...copy.session, visit } };
  });
}
function keepDraftNow() {
  clearTimeout(draftTimer);
  if (!dirty || view !== 'edit' || !editing || !$('#soapForm') || !deviceStorage()) return;
  try {
    const session = collectSession(), storage = deviceStorage();
    const json = JSON.stringify({ storage, clientId: curId, session });
    if (json === draftLastJSON) return;
    const copiedAt = new Date().toISOString();
    const copy = { storage, clientId: curId, recordId: draftRecordId, date: session.date, visit: session.visit, copiedAt, baseUpdated: draftBaseUpdated, session };
    const copies = readDraftCopies().filter(entry => !sameDeviceStorage(entry.storage, storage) || entry.clientId !== curId || entry.recordId !== draftRecordId);
    writeDraftCopies([...copies, copy]);
    draftLastJSON = json; draftKeptAt = copiedAt; draftUnavailable = false; refreshDraftStatus();
  } catch (_) {
    draftUnavailable = true; refreshDraftStatus();
    if (!draftWarned) { draftWarned = true; toast(ui('無法自動暫存，請定期儲存。')); }
  }
}
function queueDraftCopy() {
  clearTimeout(draftTimer);
  refreshDraftStatus();
  if (dirty && view === 'edit' && editing) draftTimer = setTimeout(keepDraftNow, 1500);
}
function removeCurrentDraft() {
  clearTimeout(draftTimer);
  try { writeDraftCopies(readDraftCopies().filter(copy => !sameDeviceStorage(copy.storage, deviceStorage()) || copy.clientId !== curId || copy.recordId !== draftRecordId)); } catch (_) {}
  draftKeptAt = null; draftLastJSON = null;
}
async function offerDraftRecovery() {
  let copy;
  try { copy = readDraftCopies().sort((a, b) => stamp(b.copiedAt) - stamp(a.copiedAt)).find(entry => sameDeviceStorage(entry.storage, deviceStorage()) && clients.some(client => client.id === entry.clientId)); } catch (_) { return; }
  if (!copy) return;
  const client = clients.find(entry => entry.id === copy.clientId), source = store;
  const records = copy.clientId === curId ? sessions : await safe(() => source.listSessions(copy.clientId), ui('無法載入復健紀錄'));
  if (store !== source) return;
  const saved = records.find(record => record.id === copy.recordId);
  const newer = saved && stamp(saved.updated) > stamp(copy.baseUpdated);
  const m = modal(`${patientStripHTML(client)}<h3>${ui('找到上次沒有儲存的紀錄')}</h3>
    <p>${esc(clientLabel(client))} · ${esc(copy.date)} · ${esc(visitLabel(copy.visit))}</p>
    <p>${esc(ui('自動暫存時間：{0}', new Date(copy.copiedAt).toLocaleString(language)))}</p>
    <p class="note">${ui('這份暫存只在此裝置的瀏覽器中，尚未儲存為病歷。')}</p>
    ${newer ? `<p class="note">${ui('原本的病歷後來有更新。繼續填寫會開啟這份暫存，請先核對內容，再決定是否儲存。')}</p>` : ''}
    <div class="row"><button type="button" class="btn app-primary" id="draftResume">${ui('繼續填寫')}</button><button type="button" class="btn" id="draftDiscard">${ui('不需要，捨棄')}</button></div>`);
  m.querySelector('#draftDiscard').onclick = () => {
    try { writeDraftCopies(readDraftCopies().filter(entry => !(sameDeviceStorage(entry.storage, copy.storage) && entry.clientId === copy.clientId && entry.copiedAt === copy.copiedAt))); } catch (_) {}
    closeModal();
  };
  m.querySelector('#draftResume').onclick = () => {
    closeModal(); curId = copy.clientId; sessions = records; patientReady = true;
    editing = editableSession(copy.session); beginDraftSession(editing, copy); dirty = true; view = 'edit';
    rememberClient(curId); renderClients(); renderMain(); window.scrollTo(0, 0);
  };
}
function recentClientIds() {
  if (!deviceStorage()) return [];
  try {
    const data = JSON.parse(localStorage.getItem(RECENT_CLIENTS_KEY) || '{}'), key = deviceStorageKey();
    const prior = Array.isArray(data[key]) ? data[key] : [];
    const ids = [...new Set(prior.filter(id => typeof id === 'string' && clients.some(client => client.id === id)))].slice(0, 8);
    if (JSON.stringify(ids) !== JSON.stringify(prior)) { data[key] = ids; try { localStorage.setItem(RECENT_CLIENTS_KEY, JSON.stringify(data)); } catch (_) {} }
    return ids;
  } catch (_) { return []; }
}
function rememberClient(id) {
  if (!deviceStorage() || !clients.some(client => client.id === id)) return;
  const ids = [id, ...recentClientIds().filter(prior => prior !== id)].slice(0, 8);
  try {
    let data = JSON.parse(localStorage.getItem(RECENT_CLIENTS_KEY) || '{}');
    if (!data || typeof data !== 'object' || Array.isArray(data)) data = {};
    data[deviceStorageKey()] = ids; localStorage.setItem(RECENT_CLIENTS_KEY, JSON.stringify(data));
  } catch (_) {}
}

const BACKUP_STATUS_KEY = 'ezrehab-backup-status-v1', BACKUP_DAY = 86400000;
function deviceBackupStatus(storage = deviceStorage()) {
  if (!storage && !store) return {};
  try {
    const data = JSON.parse(localStorage.getItem(BACKUP_STATUS_KEY) || '{}');
    const entry = data?.[deviceStorageKey(storage)];
    return { startedAt: stamp(entry?.startedAt) ? entry.startedAt : null, dismissedAt: stamp(entry?.dismissedAt) ? entry.dismissedAt : null };
  } catch (_) { return {}; }
}
function updateDeviceBackupStatus(patch, storage = deviceStorage()) {
  if (!storage && !store) return;
  try {
    let data = JSON.parse(localStorage.getItem(BACKUP_STATUS_KEY) || '{}');
    if (!data || typeof data !== 'object' || Array.isArray(data)) data = {};
    data[deviceStorageKey(storage)] = { ...deviceBackupStatus(storage), ...patch };
    localStorage.setItem(BACKUP_STATUS_KEY, JSON.stringify(data));
  } catch (_) {}
}
function renderBackupStatus() {
  const status = deviceBackupStatus(), node = $('#lastBackupStatus');
  if (!status.startedAt) { node.textContent = ui('尚未備份'); return; }
  const days = Math.max(0, Math.floor((Date.now() - stamp(status.startedAt)) / BACKUP_DAY)), date = new Date(status.startedAt).toLocaleDateString(language);
  node.textContent = days === 1 ? ui('上次備份：1 天前（{0}）', date) : ui('上次備份：{0} 天前（{1}）', days, date);
}
function backupReminderDue() {
  const status = deviceBackupStatus(), now = Date.now();
  return (!status.startedAt || now - stamp(status.startedAt) > 14 * BACKUP_DAY) && (!status.dismissedAt || now - stamp(status.dismissedAt) >= 7 * BACKUP_DAY);
}
async function renderBackupReminder() {
  const slot = $('#backupReminderSlot'), source = store, clientId = curId;
  if (!slot || !deviceStorage() || !backupReminderDue()) return;
  let saved = sessions.length > 0;
  if (!saved) {
    try {
      for (const client of clients.filter(client => client.id !== clientId)) {
        if ((await source.listSessions(client.id)).length) { saved = true; break; }
      }
    } catch (_) { return; }
  }
  if (!saved || !slot.isConnected || source !== store || curId !== clientId || view !== 'dashboard' || !backupReminderDue()) return;
  const backedUp = deviceBackupStatus().startedAt;
  let message;
  if (store.kind === 'folder') {
    message = backedUp
      ? ui('病歷已存在「{0}」資料夾。上次完整備份已超過 14 天，可再下載一份備份檔。', esc(storageName()))
      : ui('病歷已存在「{0}」資料夾。尚未另存完整備份，可下載一份備份檔。', esc(storageName()));
  } else {
    message = backedUp
      ? ui('病歷暫存在此瀏覽器，清除瀏覽器資料會一併刪除。上次完整備份已超過 14 天，請再下載一份備份檔。')
      : ui('病歷暫存在此瀏覽器，清除瀏覽器資料會一併刪除。尚未另存完整備份，請下載一份備份檔。');
  }
  slot.innerHTML = `<div class="backup-reminder" id="backupReminder"><p>${message}</p><div class="row"><button type="button" class="btn small" data-action="backup-options">${ui('備份全部資料')}</button><button type="button" class="btn small" data-action="dismiss-backup-reminder">${ui('7 天後再提醒')}</button></div></div>`;
}
function rememberBackupDownload(storage) {
  updateDeviceBackupStatus({ startedAt: new Date().toISOString() }, storage);
  if (deviceStorageKey(storage) === deviceStorageKey()) { renderBackupStatus(); $('#backupReminder')?.remove(); }
}

const staticUI = [];
const staticWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (staticWalker.nextNode()) {
  const node = staticWalker.currentNode;
  if (!node.parentElement.closest('script, style, [data-language-names]')) staticUI.push({ node, text: node.nodeValue });
}
const staticAttributes = [...document.body.querySelectorAll('[title], [aria-label], [placeholder]')].flatMap(node =>
  ['title', 'aria-label', 'placeholder'].filter(name => node.hasAttribute(name)).map(name => ({ node, name, text: node.getAttribute(name) })));
function renderLanguage() {
  document.documentElement.lang = language === 'en' ? 'en' : 'zh-Hant';
  document.title = ui('EzEMR | 復健病歷');
  for (const { node, text } of staticUI) if (node.isConnected) node.nodeValue = ui(text);
  for (const { node, name, text } of staticAttributes) if (node.isConnected) node.setAttribute(name, ui(text));
  $('#languageSelect').value = language;
  renderTheme();
}
$('#languageSelect').addEventListener('change', () => {
  if (savingSession || savingItems || $('#layer').firstChild) { $('#languageSelect').value = language; return; }
  if (view === 'edit' && editing) editing = collectSession();
  const position = window.scrollY;
  closeCommandMenu();
  language = $('#languageSelect').value === 'en' ? 'en' : 'zh-TW';
  renderLanguage();
  renderFailures();
  if (store) { renderStorageStatus(); renderCopyBtn(); renderClients(); renderMain(); }
  else renderConnect();
  window.scrollTo(0, position);
  try { localStorage.setItem('ezrehab-language', language); } catch (error) { showFailure(error, ui('語言已切換，但此瀏覽器無法記住設定。')); }
});
renderLanguage();

let commandTrigger = null, menuScroll = null, menuLast = false;
const menuItems = menu => [...menu.querySelectorAll('[role^="menuitem"]')].filter(b => !b.disabled && !b.hidden);
function closeCommandMenu(restoreFocus = false) {
  if (!commandTrigger) return;
  hideHelp();
  const trigger = commandTrigger;
  Metro.getPlugin('#' + trigger.getAttribute('aria-controls'), 'dropdown').close(true);
  if (restoreFocus) trigger.focus();
}
function positionCommandMenu(trigger, menu) {
  menu.classList.remove('drop-up', 'drop-as-dialog', 'place-right');
  const rect = trigger.getBoundingClientRect();
  menu.style.left = Math.max(8, Math.min(rect.left, innerWidth - menu.offsetWidth - 8)) + 'px';
  menu.style.top = rect.bottom + 4 + 'px';
  menu.style.maxHeight = Math.max(44, innerHeight - rect.bottom - 12) + 'px';
}
function openCommandMenu(trigger, last = false) {
  closeCommandMenu(); menuLast = last;
  const menu = $('#' + trigger.getAttribute('aria-controls'));
  menu.hidden = false;
  Metro.getPlugin(menu, 'dropdown').open(true);
}
function initMetroUI() {
  Metro.makePlugin('#applicationBar', 'app-bar', { expand: true, duration: 0 });
  Metro.makePlugin('#clientSearch', 'input', { clearButton: false, revealButton: false, history: false, autocomplete: null });
  const styleButtons = node => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches('button')) node.classList.add('button');
    node.querySelectorAll('button').forEach(button => button.classList.add('button'));
  };
  styleButtons(document.body);
  // Dynamic forms need Metro styling without activating unrelated widget features.
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(styleButtons))).observe(document.body, { childList: true, subtree: true });
  document.querySelectorAll('.tool-button').forEach(button => button.classList.add('text-button'));
  return Promise.all([...document.querySelectorAll('.menu-trigger')].map(trigger => new Promise(resolve => {
    if (trigger.closest('.menubar')) trigger.classList.add('no-dropdown-caret');
    const menu = $('#' + trigger.getAttribute('aria-controls'));
    Metro.makePlugin(menu, 'dropdown', {
      toggleElement: trigger,
      onDropdownCreate: resolve,
      onDrop() {
        if (commandTrigger && commandTrigger !== trigger) closeCommandMenu();
        renderBackupStatus();
        commandTrigger = trigger; menuScroll = { x: scrollX, y: scrollY };
        menu.hidden = false; trigger.setAttribute('aria-expanded', 'true');
        positionCommandMenu(trigger, menu);
        const items = menuItems(menu); (menuLast ? items.at(-1) : items[0])?.focus();
        menuLast = false;
      },
      onUp() {
        hideHelp();
        menu.hidden = true; trigger.setAttribute('aria-expanded', 'false');
        if (commandTrigger === trigger) commandTrigger = null;
      }
    });
  })));
}
function renderCommands() {
  $('#languageSelect').disabled = savingSession || savingItems || !!$('#layer').firstChild;
  $('#toolbarSave').title = saveRecordHint() + ' ' + ui('快速鍵：Ctrl+S／⌘S');
  $('#fileMenu [data-action="save-session"]').title = saveRecordHint();
  commandHelp($('#fileMenu [data-action="storage-settings"]'), ui('查看或更換病歷存放的資料夾。'));
  commandHelp($('#reloadStorage'), ui('重新載入資料夾內的個案與病歷，讀取你在程式外做的修改。'));
  renderBackupStatus();
  if (!savingSession) {
    $('#toolbarSave [data-label]').textContent = ui('儲存');
    $('#fileMenu [data-action="save-session"] [data-label]').textContent = ui('儲存紀錄');
  }
  const c = cur(), draft = !!c && view === 'edit' && !!editing;
  $('#saveTools').hidden = !draft;
  for (const b of document.querySelectorAll('[data-needs]')) {
    b.disabled = savingSession || savingItems || !(b.dataset.needs === 'client' ? c && patientReady : b.dataset.needs === 'draft' ? draft && patientReady : store);
  }
  $('#draftTools').hidden = !draft;
  const tools = [...document.querySelectorAll('.command-toolbar button')].filter(b => !b.disabled && b.getClientRects().length);
  const tabStop = tools.find(b => b === document.activeElement) || tools.find(b => b.tabIndex === 0) || tools[0];
  for (const b of tools) b.tabIndex = b === tabStop ? 0 : -1;
}
function saveRecordHint() {
  return store?.kind === 'folder' ? ui('將這筆紀錄與可列印的副本儲存至個案資料夾（CSV、PDF、TXT）。') : ui('將這筆紀錄留在此瀏覽器，並下載一份含可列印副本的檔案，請自行保存（ZIP，內含 CSV、PDF）。');
}
function helpDialog(shortcuts = false) {
  const contents = shortcuts ? ui`<ul class="help-steps">
    <li>Ctrl／⌘+S：儲存正在填寫的紀錄。</li>
    <li>Ctrl／⌘+O：選擇並開啟病歷資料夾。</li>
    <li>搜尋個案時，用上下方向鍵選取，Enter 開啟，Escape 關閉搜尋結果。</li>
    <li>Escape 可關閉對話框；若正在查看 ? 說明，會先隱藏說明。</li>
  </ul>` : ui`<ol class="help-steps">
    <li>從「檔案」連接病歷資料夾，並在瀏覽器詢問時允許編輯。</li>
    <li>按「新增個案」，填寫姓名與病歷號，再儲存個案。</li>
    <li>在個案畫面按「新增紀錄」，填寫日期與本次情況。</li>
    <li>在各欄日期下方填寫 SOAP，或從「片語」插入常用文字。</li>
    <li>按「儲存」保存這筆病歷；若瀏覽器下載檔案，請確認並保存。</li>
    <li>下次在上方搜尋姓名或病歷號；點入空白搜尋可選「最近開啟」的個案。</li>
    <li>先儲存病歷，再從「匯出」選「備份全部資料」，並保存下載的備份。</li>
  </ol>`;
  const m = modal(`<h3>${shortcuts ? ui('鍵盤快速鍵') : ui('快速上手')}</h3>${contents}<div class="row"><button type="button" class="btn" id="helpClose">${ui('關閉')}</button></div>`);
  m.querySelector('#helpClose').onclick = closeModal;
}
new ResizeObserver(([entry]) => {
  document.documentElement.style.setProperty('--chrome-height', entry.target.getBoundingClientRect().height + 'px');
}).observe($('#applicationBar'));
for (const key of document.querySelectorAll('[data-shortcut]')) {
  key.textContent = (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl+') + key.dataset.shortcut;
}
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('.command-menu, .menu-trigger')) closeCommandMenu();
});
document.addEventListener('focusin', e => {
  if (commandTrigger && e.target !== commandTrigger && !e.target.closest('.command-menu')) closeCommandMenu();
});
window.addEventListener('resize', () => closeCommandMenu());
// Focusing the sticky toolbar can fire a late scroll event without moving the page; close only on real scrolling.
window.addEventListener('scroll', () => { if (menuScroll && (scrollX !== menuScroll.x || scrollY !== menuScroll.y)) closeCommandMenu(); }, { passive: true });
document.addEventListener('keydown', e => {
  // Metro owns dropdown state; this adapter supplies keyboard navigation.
  const tab = e.target.closest('[role="tab"]');
  if (tab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
    e.preventDefault();
    const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')], i = tabs.indexOf(tab);
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    const id = tabs[next].id;
    tabs[next].click();
    document.getElementById(id)?.focus();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && ['s', 'o'].includes(e.key.toLowerCase())) {
    e.preventDefault();
    if ($('#layer .modal')) return;
    closeCommandMenu();
    (e.key.toLowerCase() === 's' ? $('#toolbarSave') : $('#changeFolder')).click();
    return;
  }
  const trigger = e.target.closest('.menu-trigger'), menu = e.target.closest('.command-menu');
  if (e.key === 'Escape' && commandTrigger) { e.preventDefault(); closeCommandMenu(true); return; }
  const toolbar = e.target.closest('.command-toolbar');
  if (toolbar && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
    e.preventDefault();
    const tools = [...toolbar.querySelectorAll('button')].filter(b => !b.disabled && b.getClientRects().length), i = tools.indexOf(document.activeElement);
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? tools.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tools.length) % tools.length;
    tools.forEach((b, index) => b.tabIndex = index === next ? 0 : -1); tools[next]?.focus();
  }
  if (trigger && ['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); openCommandMenu(trigger, e.key === 'ArrowUp'); }
  if (menu && commandTrigger) {
    const items = menuItems(menu), i = items.indexOf(document.activeElement);
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items[next]?.focus();
    }
    if (e.key === 'Tab') closeCommandMenu(true);
  }
  const menuTrigger = trigger || (menu ? commandTrigger : null);
  if (menuTrigger?.closest('.menubar') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    const triggers = [...document.querySelectorAll('.menubar .menu-trigger')], i = triggers.indexOf(menuTrigger);
    const next = triggers[(i + (e.key === 'ArrowRight' ? 1 : -1) + triggers.length) % triggers.length];
    if (commandTrigger) openCommandMenu(next); else next.focus();
  }
});

const metroReady = initMetroUI();
const newClientPlan = () => clone(DEFAULT_PLAN).map(item => ({ ...item, initial: false }));
function normalizePlan(plan) {
  if (!Array.isArray(plan)) return clone(DEFAULT_PLAN);
  if (plan.every(p => typeof p === 'string')) {
    // Preserve the pre-grouping battery when converting an old name-only default template.
    if (OLD_DEFAULT_NAMES.some(n => plan.includes(n))) return clone([...DEFAULT_PLAN.filter(p => p.copm || p.id === 'npc' || deviceItem(p.id)), LEGACY_FUNCTIONAL_ITEM]).map(({ category, ...p }) => p);
    return plan.map(p => ({ id: uid('p'), domain: '', name: p, timing: 'assessment', fields: ['Result'] }));
  }
  return plan.map(p => typeof p === 'string' ? { id: uid('p'), domain: '', name: p, timing: 'assessment', fields: ['Result'] } : p.copm ? { ...p, timing: 'bp' } : p);
}
const FIELD_TYPES = { text: '文字', number: '數值', textarea: '長文字', select: '選單' };
const trainingPlan = c => Array.isArray(c.trainingPlan) ? c.trainingPlan : TRAIN;
const itemKey = (item, kind) => kind === 'assessment' ? item.id : item.k;
const assessmentCategory = item => isUFOVAssessment(item) || item.copm || item.id === 'copm' ? 'functional'
  : item.category || (['func', 'self_report', 'ot_assessment', 'daily_task', 'participation'].includes(item.id) ? 'functional' : 'visual');
const assessmentCategoryLabel = category => category === 'functional' ? ui('功能表現') : ui('視覺功能');
// Keep the original two-category values readable in older CSVs and snapshots.
const ASSESSMENT_FUNCTIONS = ['visual', 'functional', 'motor', 'daily', 'cognitive'];
const assessmentFunctionLabel = category => ({ visual: ui('視覺功能'), functional: ui('功能性視覺'), motor: ui('動作功能'), daily: ui('日常生活功能'), cognitive: ui('認知功能') })[category];
function assessmentFunction(item) {
  if (isUFOVAssessment(item)) return 'functional';
  if (item.functionCategory) return item.functionCategory;
  if (item.copm || ['copm', 'self_report', 'ot_assessment', 'daily_task', 'participation', 'ot_record'].includes(item.id)) return 'daily';
  if (['st_tug', 'st_10mwt', 'st_bbt', 'st_9hpt', 'st_cop'].includes(item.id)) return 'motor';
  if (item.id === 'st_neglect') return 'cognitive';
  if (['func', 'reading_speed', 'search_time', 'coordination_time', 'st_search', 'st_reading', 'st_coordination'].includes(item.id)) return 'functional';
  return assessmentCategory(item);
}
const assessmentPeriod = item => item.outcomePeriod || (fieldsFor(item).some(field => field.phase) ? 'short' : 'long');
const sourceNameMatches = (name, source) => typeof name === 'string' && typeof source === 'string' && (name === source || name === LABELS[source] || !!LABELS[source] && name === UI_EN[LABELS[source]]);
const isRetiredCombinedActivity = text => sourceNameMatches(text, 'Saccadic fixation');
const trainingActivityKey = text => ['Gaze stabilisation (VOR)', 'Gaze stabilisation (VOR ×1)'].some(source => sourceNameMatches(text, source)) ? 'Gaze stabilisation (VOR)' : text;
const activityLabel = text => labelText(trainingActivityKey(text));
function assessmentSourceId(item) {
  const savedId = item.templateId || item.id;
  const key = Object.hasOwn(LEGACY_ASSESSMENT_IDS, savedId) ? LEGACY_ASSESSMENT_IDS[savedId] : savedId;
  const seeds = [...DEFAULT_PLAN, ...SOURCE_ASSESSMENTS, LEGACY_FUNCTIONAL_ITEM];
  const direct = seeds.find(seed => seed.id === key && sourceNameMatches(item.name, seed.name));
  if (direct) return direct.id;
  if (Object.hasOwn(LEGACY_ASSESSMENTS, key) && sourceNameMatches(item.name, LEGACY_ASSESSMENTS[key])) return key;
  if (key === 'func' && sourceNameMatches(item.name, 'Reading, search and eye–hand tasks')) return 'func';
  const ids = (item.fields || []).map(field => typeof field === 'string' ? field : field.id);
  const matched = seeds.find(seed => sourceNameMatches(item.name, seed.name) &&
    (sourceNameMatches(item.domain, seed.domain) || (seed.fields || []).some(field => ids.includes(typeof field === 'string' ? field : field.id))));
  if (matched) return matched.id;
  return [...SOURCE_ASSESSMENTS, LEGACY_FUNCTIONAL_ITEM].find(seed => sourceNameMatches(item.name, seed.name))?.id ||
    Object.entries(LEGACY_ASSESSMENTS).find(([, name]) => sourceNameMatches(item.name, name))?.[0] || null;
}
const isBuiltInAssessment = item => !!assessmentSourceId(item);
const isUFOVAssessment = item => ['ufov', 'src_ufov', 'ufov_speed', 'ufov_divided', 'ufov_selective'].includes(assessmentSourceId(item));
const assessmentIdentity = item => isBuiltInAssessment(item) ? ({ src_va: 'va', src_near: 'near_va', src_vf: 'vf', src_cs: 'cs', src_color: 'color', src_stereo: 'stereo', src_ufov: 'ufov' })[assessmentSourceId(item)] || assessmentSourceId(item) : item.id;
const assessmentTemplateLabel = item => {
  return labelText(ASSESSMENT_TITLES[assessmentSourceId(item)] || item.name);
};
const assessmentGroupKey = item => [assessmentPeriod(item), assessmentFunction(item), assessmentIdentity(item)].join('/');
const hasAssessmentData = a => !!(a && (a.done || a.notes || a.resultRef || a.copm?.length || Object.keys(a.values || {}).length));
const hasTrainingData = d => !!(d && (d.on || d.acts?.length || d.eyedot?.length || d.program || d.dur != null || d.level || d.perf || d.diff != null || d.notes || Object.keys(d.values || {}).length || Object.keys(d.actScores || {}).length || Object.keys(d.actScoreRefs || {}).length || d.runs?.length));
// Items without an explicit choice stay in the initial assessment, as before this setting existed.
// Baseline lists the initial items; later assessment visits list the initial items that are due by timing.
// One score per activity, e.g. "Saccadic fixation: 74%".
const actSummary = d => (d.acts || []).map(a => { const v = d.actScores?.[a], run = d.actScoreRefs?.[a], index = d.runs?.findIndex(r => r.id === run) ?? -1;
  return labelText(a) + (v != null && v !== '' ? ui('：') + v : '') + (run ? ' (' + (index >= 0 ? ui('引用測驗紀錄 {0}', index + 1) : ui('來源已移除或本次未施測')) + ')' : ''); }).join(ui('、'));
const VF_FIELDS = ['OD', 'OS', 'OU'].flatMap(eye => ['superior', 'inferior', ...(eye === 'OU' ? ['left', 'right'] : ['nasal', 'temporal'])]
  .map(direction => ({ id: eye.toLowerCase() + '_' + direction, label: eye + ' ' + direction, type: 'text' })));
const isVisualField = item => (item.id === 'vf' && item.name === 'Visual field') || (item.id === 'src_vf' && item.name === 'Visual field (source workbook)');
function fieldsFor(item) {
  const fields = (item.fields || []).map(f => typeof f === 'string' ? { id: f, label: f, type: 'text' } : f);
  return item.id === 'vf' && isVisualField(item) ? [...fields, ...VF_FIELDS.filter(f => !fields.some(existing => existing.id === f.id))] : fields;
}
const phaseLabel = phase => labelText(SHORT_PHASES[phase] || phase);
const fieldLabel = f => (f.phase ? ui('{0}：{1}', phaseLabel(f.phase), labelText(f.label)) : labelText(f.label)) + (f.unit ? `（${f.unit}）` : '');
function resultEntries(item, values) {
  const fields = fieldsFor(item);
  // Canonical select values such as "Evaluation" are shown in the interface language.
  return Object.entries(values || {}).filter(([, value]) => hasValue(value)).map(([key, value]) => { const f = fields.find(f => f.id === key); return [f ? fieldLabel(f) : labelText(key), f?.type === 'select' ? labelText(value) : value]; });
}
function itemsFor(c, s, kind) {
  const items = kind === 'assessment' ? c.plan : trainingPlan(c);
  const data = (kind === 'assessment' ? s?.assess : s?.training) || {};
  const legacy = s?.id ? (c.legacyTemplates?.[kind] || []).filter(item => (kind === 'assessment' ? hasAssessmentData : hasTrainingData)(data[itemKey(item, kind)])) : [];
  const snapshot = (kind === 'assessment' ? s?.assessmentPlan : s?.trainingPlan) || legacy;
  const result = new Map(items.map(item => [itemKey(item, kind), item]));
  // Session definitions keep historical labels and fields intact when templates change.
  for (const item of snapshot) result.set(itemKey(item, kind), item);
  for (const [key, value] of Object.entries(data)) {
    if (result.has(key)) continue;
    result.set(key, kind === 'assessment'
      ? { id: key, name: ui('歷史評估項目（') + key + '）', timing: 'assessment', fields: Object.keys(value.values || {}) }
      : { k: key, label: ui('歷史復健項目（') + key + '）', acts: [], fields: Object.keys(value.values || {}) });
  }
  return [...result.values()];
}
function assessmentItems(c, s) {
  const items = itemsFor(c, s, 'assessment');
  if (items.some(item => assessmentSourceId(item) === 'func')) for (const seed of FUNCTIONAL_ASSESSMENTS) {
    if (!items.some(item => assessmentSourceId(item) === seed.id)) items.push({ ...clone(seed), initial: false });
  }
  return items;
}
const trainingItems = (c, s) => itemsFor(c, s, 'training');
const hasValue = value => value != null && value !== '';
const shownValue = (f, value) => !hasValue(value) ? '-' : f.type === 'select' ? labelText(value) : value;
// Result boxes come first; test settings (field.group === 'setting') fold into one section below them.
// Settings of one result as a short line, e.g. "Evaluation · White dot · 60 arcmin".
const settingSummary = (item, values = {}) => fieldsFor(item).filter(f => f.group === 'setting' && hasValue(values?.[f.id]))
  .map(f => f.type === 'select' ? labelText(values[f.id]) : fieldLabel(f) + ui('：') + values[f.id]).join(' · ');
const MEASUREMENT_REFERENCES = {
  npc: { source: 'st_npc', fields: [['NPC break (cm)', 'Mean NPC break (cm)'], ['NPC recovery (cm)', 'Mean NPC recovery (cm)']] },
  reading_speed: { source: 'st_reading', fields: [['Reading speed (characters/min)', 'Reading speed (characters/min or words/min)']] },
  search_time: { source: 'st_search', fields: [['Completion time (s)', 'Completion time (s)']] },
  coordination_time: { source: 'st_coordination', fields: [['Reaction time (ms)', 'Reaction time (ms)']] }
};
function measurementReferenceFields(target, source, phase) {
  const mapping = MEASUREMENT_REFERENCES[assessmentSourceId(target)];
  if (!mapping || assessmentSourceId(source) !== mapping.source || !Object.hasOwn(SHORT_PHASES, phase)) return [];
  return mapping.fields.map(([to, from]) => [fieldsFor(target).find(f => !f.phase && sourceNameMatches(f.label, to)),
    fieldsFor(source).find(f => f.phase === phase && sourceNameMatches(f.label, from))]).filter(([to, from]) => to && from);
}
function measurementReferenceText(c, s, item) {
  const ref = s.assess?.[item.id]?.resultRef;
  if (!ref) return '';
  const source = assessmentItems(c, s).find(p => p.id === ref.item);
  const contextField = source && fieldsFor(source).find(f => f.phase === ref.phase && sourceNameMatches(f.label, 'Measurement time / equivalent form'));
  const context = contextField && s.assess[source.id]?.values?.[contextField.id];
  return source ? ui('引用：{0}／{1}', assessmentTemplateLabel(source), phaseLabel(ref.phase)) + (context ? ' · ' + context : '') : ui('來源已移除或本次未施測');
}
function validateMeasurementReferences(c, s) {
  const id = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,120}$/.test(value);
  const items = assessmentItems(c, s);
  for (const target of items) {
    const data = s.assess?.[target.id], ref = data?.resultRef;
    if (ref === undefined) continue;
    if (!ref || typeof ref !== 'object' || Array.isArray(ref) || !id(ref.item) || !Object.hasOwn(SHORT_PHASES, ref.phase) || ref.unit !== undefined && ref.unit !== 'characters/min') throw new Error(ui('量測引用格式錯誤'));
    if (s.visit !== 'absent' && data.done && assessmentSourceId(target) === 'reading_speed' && ref.unit !== 'characters/min') throw new Error(ui('引用閱讀速度前，請確認來源使用字／分；words/min 請使用相同單位的自訂指標。'));
    const source = items.find(p => p.id === ref.item);
    if (!source || !measurementReferenceFields(target, source, ref.phase).length || (s.visit !== 'absent' && data.done && !s.assess[source.id]?.done)) throw new Error(ui('引用的量測來源無法使用，請重新選擇來源或改為自行填寫。'));
    if (measurementReferenceFields(target, source, ref.phase).some(([to, from]) => to.type === 'number' && hasValue(s.assess[source.id]?.values?.[from.id]) && !Number.isFinite(Number(s.assess[source.id].values[from.id])))) throw new Error(ui('量測引用格式錯誤'));
  }
  for (const data of Object.values(s.training || {})) {
    if (data.actScoreRefs === undefined) continue;
    if (!data.actScoreRefs || typeof data.actScoreRefs !== 'object' || Array.isArray(data.actScoreRefs) || Object.entries(data.actScoreRefs).some(([act, runId]) => !act.trim() || !id(runId))) throw new Error(ui('量測引用格式錯誤'));
    for (const [act, runId] of Object.entries(data.actScoreRefs)) {
      const run = data.runs?.find(r => r.id === runId);
      const value = run?.values?.[run.item.startsWith('ufov_') ? 'final_threshold_rt_ms' : 'accuracy_rate'];
      if (hasValue(value) && (!Number.isFinite(Number(value)) || Number(value) < 0 || (!run.item.startsWith('ufov_') && Number(value) > 100))) throw new Error(ui('量測引用格式錯誤'));
      if (s.visit !== 'absent' && data.on && data.acts?.includes(act) && (!run || !sourceNameMatches(act, RUN_ACTS[run.item]))) throw new Error(ui('此活動的來源測驗已移除，請重新選擇或改為自行填寫。'));
    }
  }
}

const rowTotal = r => { let t = 0, h = false; for (const k of SK) { const v = r?.scores?.[k]; if (v != null) { t += v; h = true; } } return h ? t : null; };
const symRatedCount = r => SK.filter(k => r?.scores?.[k] != null).length;
const sameSymptomSet = (a, b) => symRatedCount(a) > 0 && SK.every(k => (a?.scores?.[k] != null) === (b?.scores?.[k] != null));
const symptomChange = (a, b) => sameSymptomSet(a, b) ? rowTotal(b) - rowTotal(a) : null;
function copmAvg(rows) {
  const p = (rows || []).map(r => r.perf).filter(v => v != null), s = (rows || []).map(r => r.sat).filter(v => v != null);
  const a = arr => arr.length ? Math.round(arr.reduce((x, y) => x + y, 0) / arr.length * 10) / 10 : null;
  return { perf: a(p), sat: a(s) };
}
// COPM in a Discharge Note is compared with COPM in the latest earlier Initial Note.
function copmBaseline(excludeId, date, visit, list = sessions) {
  if (visit !== 'post') return null;
  let found = null;
  for (const s of byDate(list || [])) {
    if (s.id === excludeId || s.visit !== 'baseline') continue;
    if (date && s.date && s.date > date) break;
    const c = s.assess?.copm; if (c?.done) { const a = copmAvg(c.copm); if (a.perf != null || a.sat != null) found = { ...a, date: s.date, rows: c.copm || [] }; }
  }
  return found;
}
function copmComparison(rows, baseline) {
  const current = (rows || []).filter(r => r.occ?.trim() || r.perf != null || r.sat != null), prior = (baseline?.rows || []).filter(r => r.occ?.trim() || r.perf != null || r.sat != null);
  const counts = items => ({ perf: items.filter(r => r.perf != null).length, sat: items.filter(r => r.sat != null).length });
  const signature = (items, metric) => items.map(r => JSON.stringify([r.occ?.trim() || '', metric ? r[metric] != null : true])).sort().join('|');
  const activitiesMatch = !!baseline && current.length > 0 && current.every(r => r.occ?.trim()) && signature(current) === signature(prior);
  const average = copmAvg(current), rated = counts(current), baseRated = counts(prior);
  const compatible = activitiesMatch && ['perf', 'sat'].every(metric => signature(current, metric) === signature(prior, metric));
  const delta = metric => compatible && rated[metric] > 0
    ? Math.round((average[metric] - baseline[metric]) * 10) / 10 : null;
  const perf = delta('perf'), sat = delta('sat');
  const warning = baseline && !compatible ? ui('活動或評分項目不一致，未計算基準差異。') : '';
  return { perf, sat, warning, rated, baseRated };
}

const LEGACY_REMEDIATION_LABELS = {
  inperson: { ocular_sol: 'Oculomotor training (Sol)', visual_perception: 'Visual perception', paper_exercises: 'Paper-based visual exercises' },
  telerehab: { ocular_remote: 'Oculomotor training (Tobii / webcam)', visual_processing: 'Visual processing training', home_modules: 'Home-based practice modules' }
};
const peoLabel = key => ({ person: ui('個人'), environment: ui('環境'), occupation: ui('作業') })[key] || key;
function clinicalInterventionLabel(id, s, c) {
  for (const [mode, approaches] of Object.entries(INTERVENTIONS)) for (const [approach, items] of Object.entries({ remediation: LEGACY_REMEDIATION_LABELS[mode], ...approaches })) {
    if (Object.hasOwn(items, id)) return [serviceModeLabel(mode), approach === 'remediation' ? ui('復能') : approachLabel(approach), labelText(items[id])].join(' / ');
  }
  if (id === 'eyedot_trainer') return ui('復能') + ' / EyeDot Trainer';
  if (id.startsWith('rehab:')) {
    const key = id.slice(6), item = (s?.trainingPlan || []).find(t => t.k === key) || trainingItems(c, s).find(t => t.k === key);
    return ui('復能') + ' / ' + labelText(item?.label || key);
  }
  const approach = ['adaptation', 'compensation'].find(key => s?.interventions?.[key]?.custom?.some(item => item.id === id));
  return approach ? approachLabel(approach) + ' / ' + strategyLabel(approach, id, s) : id;
}
function clinicalEvidenceText(c, s, ids, compact = false) {
  const items = assessmentItems(c, s);
  return ids.map(id => {
    const item = items.find(item => item.id === id), data = s.assess?.[id];
    if (!item) return id + ui('：') + ui('本次紀錄找不到此評估');
    const name = assessmentTemplateLabel(item);
    if (!data?.done) return name + ui('：') + ui('本次未勾選施測');
    let results = item.copm ? (data.copm || []).map(row => [row.occ, ui('表現') + ' ' + (row.perf ?? '-'), ui('滿意度') + ' ' + (row.sat ?? '-')].join(' / '))
      : resultEntries(item, data.values).map(([label, value]) => label + ui('：') + value);
    const fields = fieldsFor(item);
    if (compact && fields.some(f => f.phase)) {
      const measures = fields.filter(f => f.phase && f.group !== 'setting' && f.label !== 'Measurement time / equivalent form' && f.label !== LABELS['Measurement time / equivalent form'] && hasValue(data.values?.[f.id]));
      results = [...new Set(measures.map(f => f.phase))].map(phase => phaseLabel(phase) + ui('：') + measures.filter(f => f.phase === phase)
        .map(f => fieldLabel({ ...f, phase: undefined }) + ui('：') + shownValue(f, data.values[f.id])).join(ui('、')));
      const extra = Object.fromEntries(Object.entries(data.values || {}).filter(([id]) => !fields.some(f => f.id === id && (f.phase || f.group === 'setting'))));
      results.push(...resultEntries({ fields: fields.filter(f => !f.phase && f.group !== 'setting') }, extra).map(([label, value]) => label + ui('：') + value));
    }
    const reference = measurementReferenceText(c, s, item);
    if (reference) results.push(reference);
    const notes = clinicalAssessmentNotes(data, s);
    if (notes) results.push(ui('備註') + ui('：') + notes);
    return name + ui('：') + (results.length ? results.join(ui('；')) : ui('尚未填寫結果'));
  });
}
function clinicalLinkLines(c, s) {
  return (s.clinicalLinks || []).flatMap((link, index) => [
    ui('症狀連結 {0}', index + 1) + ' / ' + assessmentCategoryLabel(link.category),
    ui('主要症狀／功能困難') + ui('：') + link.symptom,
    ...(link.peo.length ? [ui('推理面向') + ui('：') + link.peo.map(peoLabel).join(ui('、'))] : []),
    ...(link.reasoning ? [ui('臨床推理與依據') + ui('：') + link.reasoning] : []),
    ...clinicalEvidenceText(c, s, link.evidence),
    ...(link.evidenceNotes ? [ui('其他依據與觀察') + ui('：') + link.evidenceNotes] : []),
    ...(link.interventions.length ? [ui('介入處置') + ui('：') + link.interventions.map(id => clinicalInterventionLabel(id, s, c)).join(ui('；'))] : []),
    ...(link.interventionNotes ? [link.interventionNotes] : []), ''
  ]);
}
function renderDashboard() {
  const latest = byDate(sessions).at(-1);
  const counts = attendance(sessions);
  $('#tabBody').innerHTML = `<section class="panel" id="patientDashboard"><p>${ui('出席')} ${counts.attended} · ${ui('缺席')} ${counts.absent}</p>${latest ? ownSoapHTML(cur(), latest) : ui('<p class="panel empty">尚無復健紀錄</p>')}</section>`;
}

let clientSearchIndex = -1;
function closeClientSearch() {
  $('#clientSearchPopup').hidden = true;
  $('#clientSearch').setAttribute('aria-expanded', 'false');
  $('#clientSearch').removeAttribute('aria-activedescendant');
  clientSearchIndex = -1;
}
function renderClients() {
  const list = $('#clientList');
  const query = $('#clientSearch').value.trim().toLocaleLowerCase();
  clientSearchIndex = -1;
  $('#clientSearch').removeAttribute('aria-activedescendant');
  const recent = !query && document.activeElement === $('#clientSearch') ? recentClientIds().slice(0, 5).map(id => clients.find(client => client.id === id)) : [];
  if (!query && !recent.length) { list.innerHTML = ''; $('#clientSearchStatus').textContent = ''; closeClientSearch(); return; }
  const shown = query ? clients.filter(c => {
    const dob = String(c.dob || '');
    return [clientLabel(c), c.id, c.ref, c.nationalId, ...(c.refAliases || []), c.dx, c.phone,
      dob, dob.replaceAll('-', '/'), dob.replaceAll('-', ''), dob.replace(/-0?/g, '/'), dob && fmtDate(dob)]
      .join(' ').toLocaleLowerCase().includes(query);
  }) : recent;
  $('#clientSearchStatus').textContent = !query ? ui('最近開啟') : shown.length > 8 ? ui('顯示前 {0} 筆，共 {1} 筆；請縮小搜尋範圍。', 8, shown.length) : ui('找到 {0} 位個案', shown.length);
  list.innerHTML = !shown.length ? ui('<span class="muted">沒有符合條件的個案，請修改搜尋文字。</span>') : shown.slice(0, 8).map((c, index) => `
    <button class="client-btn" id="client-result-${index}" role="option" tabindex="-1" data-action="pick" data-id="${esc(c.id)}" aria-selected="false" aria-current="${c.id === curId}">
      <span class="nm" translate="no">${esc(clientLabel(c))}</span>
      <span class="meta">${patientRefDOBHTML(c)}</span>
    </button>`).join('');
  const open = $('#patientSearch').contains(document.activeElement);
  $('#clientSearchPopup').hidden = !open;
  $('#clientSearch').setAttribute('aria-expanded', String(open));
}

function renderMain() {
  renderCommands();
  const main = $('#main');
  const c = cur();
  if (!c) {
    main.innerHTML = ui`<section class="panel welcome">
      <h2>從這裡開始記錄復健歷程。</h2>
      <p>新增個案後，即可填寫 SOAP 病歷，並依日期查看復健歷程。</p>
      ${store?.kind === 'local' ? ui`<p class="browser-save-guidance">${ui('瀏覽器模式：儲存後會下載 ZIP，內含個案資料夾與本次 CSV、PDF。若要直接寫入固定資料夾，請使用支援資料夾存取的 Chrome／Edge。')}</p>` : ''}
      <div class="row">
        <button class="btn app-primary" data-action="new-client">${ADD_ICON}新增個案</button>
        <button class="btn" data-action="example">載入範例個案（示範資料）</button>
      </div>
      <div class="welcome-content">
        <div><h3>個案資料與病歷</h3><p>建立個案、填寫 SOAP，將每次評估與訓練留在同一份歷程。</p></div>
        <div><h3>症狀與進度</h3><p>依日期與關鍵字查看 SOAP 紀錄。</p></div>
      </div></section>`;
    return;
  }
  if (view === 'edit' && editing) { renderEditor(); return; }
  const facts = [
    c.doi && ui`<span>受傷／發病日期 <b>${fmtDate(c.doi)}</b></span>`,
    sessions.length && (() => { const a = attendance(sessions); return ui`<span>出席 <b>${a.attended}</b> · 缺席 <b class="${a.absent ? 'bad' : ''}">${a.absent}</b>${a.rate != null ? ` (${a.rate}%)` : ''}</span>`; })()
  ].filter(Boolean).join('');
  const latest = byDate(sessions).at(-1);
  main.innerHTML = ui`
    <section class="panel client-summary ${view === 'dashboard' ? 'dashboard-summary' : ''}">
      <div class="client-head">
        <div class="client-heading patient-banner"><div class="client-identity client-title"><h2 translate="no">${esc(clientLabel(c))}</h2>${c.ref ? `<span class="client-ref" translate="no">${esc(c.ref)}</span>` : ''}</div>${profileDetailsHTML(c, true)}${c.dx ? `<p class="client-diagnosis" title="${esc(c.dx)}"><span class="eyebrow">${ui('診斷')}</span>${esc(c.dx)}</p>` : ''}</div>
        <div class="patient-actions"><button class="btn small" data-action="edit-client" data-needs="client">編輯資料</button><button class="btn app-primary" data-action="new-session" data-needs="client">${ADD_ICON}新增紀錄</button></div>
      </div>
      <div class="patient-meta"><dl class="client-stats">
        <div><dt>最近紀錄</dt><dd>${latest ? fmtDate(latest.date) : ui('尚無紀錄')}</dd></div>
        <div><dt>下次復健</dt><dd>${latest?.nextDate ? fmtDate(latest.nextDate) : ui('尚未指定')}</dd></div>
      </dl>
      <div class="patient-details">${facts || profileDetailsHTML(c) ? ui`<details class="patient-background"><summary>病史與基本資料</summary>${profileDetailsHTML(c)}<div class="facts">${facts}</div></details>` : ''}${medicalHistoryHTML(c)}</div></div>
    </section>
    ${profileIncompleteHTML(c)}
    ${view === 'dashboard' ? '<div id="backupReminderSlot"></div>' : ''}
    <div class="tabs" role="tablist" aria-label="個案工作區">
      <button class="tab" id="tab-dashboard" role="tab" aria-controls="tabBody" tabindex="${view === 'dashboard' ? 0 : -1}" aria-selected="${view === 'dashboard'}" data-action="tab" data-tab="dashboard">病人總覽</button>
      <button class="tab" id="tab-sessions" role="tab" aria-controls="tabBody" tabindex="${view === 'sessions' ? 0 : -1}" aria-selected="${view === 'sessions'}" data-action="tab" data-tab="sessions">復健紀錄 (${sessions.length})</button>
      <button class="tab" id="tab-outcomes" role="tab" aria-controls="tabBody" tabindex="${view === 'outcomes' ? 0 : -1}" aria-selected="${view === 'outcomes'}" data-action="tab" data-tab="outcomes">進度追蹤</button>
    </div>
    ${view === 'dashboard' ? '' : sessionFiltersHTML()}
    <div id="tabBody" role="tabpanel" aria-labelledby="tab-${view}"></div>`;
  for (const key of ['visit', 'from', 'to', 'text']) {
    const el = $('#filter-' + key); if (!el) continue;
    el.addEventListener(key === 'text' ? 'input' : 'change', () => {
      const from = $('#filter-from'), to = $('#filter-to');
      to.setCustomValidity(from.value && to.value && from.value > to.value ? ui('結束日期不可早於起始日期') : '');
      if (!to.reportValidity()) return;
      sessionFilter = { visit: $('#filter-visit').value, from: from.value, to: to.value, text: $('#filter-text').value };
      $('#filterCount').textContent = ui`顯示 ${filteredSessions().length} / ${sessions.length} 筆`;
      if (view === 'outcomes') renderOutcomes(); else renderSessions();
    });
  }
  if (view === 'dashboard') renderDashboard(); else if (view === 'outcomes') renderOutcomes(); else renderSessions();
  if (view === 'dashboard') renderBackupReminder();
}
function filteredSessions() {
  const query = (sessionFilter.text || '').normalize('NFKC').toLocaleLowerCase().trim();
  return sessions.filter(s => (!sessionFilter.visit || s.visit === sessionFilter.visit) &&
    (!sessionFilter.from || s.date >= sessionFilter.from) && (!sessionFilter.to || s.date <= sessionFilter.to) &&
    (!query || noteText(cur(), s).normalize('NFKC').toLocaleLowerCase().includes(query)));
}
function sessionFiltersHTML() {
  return ui`<section class="panel filters" aria-label="篩選復健紀錄">
    <label class="f record-search" for="filter-text">搜尋病歷文字<input type="search" id="filter-text" value="${val(sessionFilter.text)}" placeholder="主訴、評估、介入或計畫" autocomplete="off"></label>
    <label class="f" for="filter-visit" ${view === 'outcomes' ? 'hidden' : ''}>紀錄類型<select id="filter-visit"><option value="">全部類型</option>${VISITS.map(v => `<option value="${v.k}" ${sessionFilter.visit === v.k ? 'selected' : ''}>${ui(v.label)}</option>`).join('')}</select></label>
    <label class="f" for="filter-from">起始日期<input type="date" id="filter-from" value="${val(sessionFilter.from)}"></label>
    <label class="f" for="filter-to">結束日期<input type="date" id="filter-to" value="${val(sessionFilter.to)}"></label>
    <div><button class="btn" data-action="clear-filters">清除篩選</button><div class="note" id="filterCount" role="status">顯示 ${filteredSessions().length} / ${sessions.length} 筆</div></div>
  </section>`;
}

function renderSessions() {
  const body = $('#tabBody');
  if (!sessions.length) {
    body.innerHTML = ui`<section class="panel empty"><h3>尚無復健紀錄</h3><p>新增第一筆 SOAP 病歷。</p><button class="btn app-primary" data-action="new-session">${ADD_ICON}新增復健紀錄</button></section>`;
    return;
  }
  const asc = byDate(filteredSessions());
  if (!asc.length) { body.innerHTML = ui('<section class="panel empty"><h3>沒有符合條件的復健紀錄</h3><p>請調整搜尋文字、類型或日期，或清除篩選以查看所有紀錄。</p><button class="btn" data-action="clear-filters">清除篩選</button></section>'); return; }
  body.innerHTML = '<section class="sess-list">' + asc.reverse().map(s => `<article class="sess"><details><summary>${sessionHeading(s)}</summary>${ownSoapHTML(cur(), s)}</details>${sessionActions(s)}</article>`).join('') + '</section>';
}

function attendance(list) {
  const absent = list.filter(s => s.visit === 'absent').length, attended = list.length - absent;
  return { attended, absent, rate: list.length ? Math.round(attended / list.length * 100) : null };
}
function sessionHeading(s) {
  return ui`<header class="session-meta"><h4 class="when">${fmtDate(s.date)}${s.num ? ' · ' + ui('第 {0} 次', esc(s.num)) : ''}</h4><span class="session-kind ${s.visit === 'absent' ? 'absent' : ''}">${visitLabel(s.visit)}</span>${s.clinician ? `<span class="muted">${esc(s.clinician)}</span>` : ''}</header>`;
}
function sessionActions(s) {
  return ui`<div class="session-actions">
    <button class="btn small" data-action="open-session" data-id="${esc(s.id)}">開啟紀錄</button>
    <button class="btn small" data-action="copy-session" data-id="${esc(s.id)}">複製病歷</button>
    <button class="btn small" data-action="export-session" data-id="${esc(s.id)}" title="${esc(store.kind === 'folder' ? ui('CSV、PDF 與 TXT') : ui('CSV 與 PDF'))}">匯出檔案</button>
    <button class="btn small danger" data-action="del-session" data-id="${esc(s.id)}">刪除紀錄</button>
  </div>`;
}
function trainingDetailLines(t, d) {
  return [
    ...(d.acts?.length ? [ui`活動：${actSummary(d)}`] : []),
    ...(d.eyedot || []).map((r, i) => `EyeDot Trainer ${i + 1}：${edSummary(r)}${r.notes ? '，' + r.notes : ''}`),
    ...(d.runs || []).map(r => ui('測驗紀錄：') + runLine(r)),
    ...(d.program ? [ui`程式／設備：${d.program}`] : []),
    ...(d.level ? [ui`級別／設定：${d.level}`] : []),
    ...(d.perf ? [ui`表現：${d.perf}`] : []),
    ...(d.diff != null ? [ui`個案自評難度：${d.diff}/10`] : []),
    ...resultEntries(t, d.values).map(([label, value]) => `${label}：${value}`),
    ...(d.notes ? [ui`觀察：${d.notes}`] : [])
  ];
}
const trainingHeadingText = (t, d) => labelText(t.label) + (d.dur != null ? '：' + d.dur + ui(' 分鐘') : '');
const SOAP_FIELDS = [
  { key: 'subjective', id: 's-subj', letter: 'S', label: () => ui('主觀') },
  { key: 'objective', id: 's-obj', letter: 'O', label: () => ui('客觀') },
  { key: 'assessment', id: 's-ass', letter: 'A', label: () => ui('評估') },
  { key: 'plan', id: 's-plan', letter: 'P', label: () => ui('計畫') }
];
const dateHeader = date => '【' + date.replaceAll('-', '') + '】';
const hasDateHeader = text => /^【\d{8}】[^\S\n]*$/m.test(text || '');

function parseSoapSection(text, ownDate) {
  const entries = [];
  let date = ownDate, lines = [], dated = false;
  const flush = () => entries.push({ date, text: lines.join('\n').replace(/^\n+|\n+$/g, '') });
  for (const line of String(text ?? '').split(/\r\n?|\n/)) {
    const header = /^【(\d{4})(\d{2})(\d{2})】\s*$/.exec(line);
    if (!header) { lines.push(line); continue; }
    if (dated || lines.some(line => line.trim())) flush();
    date = header.slice(1).join('-'); lines = []; dated = true;
  }
  flush();
  return entries;
}
function importedSession(data) {
  const defaults = SOAP_FIELDS.every(f => typeof data?.[f.key] === 'string') ? {} : { sym: [], assess: {}, training: {} };
  return { visit: 'treatment', ...defaults, ...data };
}
function isLegacySoap(s) {
  return !SOAP_FIELDS.every(f => typeof s[f.key] === 'string') ||
    ['sym', 'assess', 'training', 'absence', 'feedback', 'peo', 'mode', 'otherTx', 'clinicalLinks', 'interventions', 'tolerance'].some(key => s[key] != null);
}
function soapSections(c, s, list) {
  if (!isLegacySoap(s))
    return Object.fromEntries(SOAP_FIELDS.map(({ key }) => [key, s[key] || '']));
  const legacy = SOAP_FIELDS.every(({ key }) => hasDateHeader(s[key])) ? {} : legacySections(c, s, list);
  return Object.fromEntries(SOAP_FIELDS.map(({ key }) => [key, hasDateHeader(s[key]) ? s[key] : legacy[key] || '']));
}
function soapTimeline(c, list) {
  const dates = new Map();
  for (const record of byDate(list).reverse()) {
    if (!dates.has(record.date)) dates.set(record.date, { date: record.date, own: new Set() });
    const sections = soapSections(c, record, list);
    for (const { key } of SOAP_FIELDS) {
      for (const { date, text } of parseSoapSection(sections[key], record.date)) {
        if (!dates.has(date)) dates.set(date, { date, own: new Set() });
        const row = dates.get(date), own = date === record.date;
        if (!(key in row) || own && !row.own.has(key)) row[key] = text;
        if (own) row.own.add(key);
      }
    }
  }
  return [...dates.values()].sort((a, b) => b.date.localeCompare(a.date)).map(({ own, ...row }) => row);
}
function editableSession(record) {
  const copy = clone(record);
  if (isLegacySoap(record)) {
    const sections = soapSections(cur(), record, sessions);
    for (const { key } of SOAP_FIELDS) {
      if (!hasDateHeader(record[key])) copy[key] = dateHeader(record.date) + '\n' + sections[key];
    }
  }
  return copy;
}
function blankSession() {
  const list = byDate(sessions).reverse(), last = list[0], date = today();
  const s = { id: null, date, num: 1 + Math.max(0, ...list.map(r => Number(r.num) || 0)),
    visit: list.some(r => r.visit !== 'absent') ? 'treatment' : 'baseline', clinician: last?.clinician || '', duration: null, nextDate: '' };
  const history = new Map();
  for (const { key } of SOAP_FIELDS) {
    const blocks = [];
    for (const record of list) {
      if (hasDateHeader(record[key])) { blocks.push(record[key]); break; }
      if (!history.has(record)) history.set(record, soapSections(cur(), record, list));
      blocks.push(dateHeader(record.date) + '\n' + history.get(record)[key]);
    }
    s[key] = dateHeader(date) + '\n\n' + (blocks.length ? '\n' + blocks.join('\n\n') : '');
  }
  return s;
}
function ownSoapHTML(c, record) {
  const sections = soapSections(c, record, sessions);
  return '<div class="soap-grid">' + SOAP_FIELDS.map(({ key, letter, label }) => {
    const entry = parseSoapSection(sections[key], record.date).find(entry => entry.date === record.date);
    return `<section class="soap-cell"><h3>${letter} ${esc(label())}</h3><p>${esc(entry?.text || '—')}</p></section>`;
  }).join('') + '</div>';
}
function renderOutcomes() {
  const timeline = soapTimeline(cur(), sessions);
  const query = (sessionFilter.text || '').normalize('NFKC').toLowerCase().trim();
  const rows = timeline.filter(r => (!sessionFilter.from || r.date >= sessionFilter.from) && (!sessionFilter.to || r.date <= sessionFilter.to) &&
    SOAP_FIELDS.some(({ key }) => (r[key] || '').normalize('NFKC').toLowerCase().includes(query)));
  $('#filterCount').textContent = ui`顯示 ${rows.length} / ${timeline.length} 筆`;
  $('#tabBody').innerHTML = rows.length ? `<div class="scroll" tabindex="0" role="region" aria-label="${ui('進度追蹤')}"><table class="soap-timeline"><thead><tr><th>${ui('日期')}</th>${SOAP_FIELDS.map(f => '<th>' + f.letter + ' ' + f.label() + '</th>').join('')}</tr></thead><tbody>${rows.map(row => '<tr><th>' + esc(row.date) + '</th>' + SOAP_FIELDS.map(f => '<td>' + esc(row[f.key] || '—') + '</td>').join('') + '</tr>').join('')}</tbody></table></div>` : ui('<p class="panel">沒有符合條件的復健紀錄</p>');
}
function builtInPhrases(key) {
  if (key === 'subjective') return [...ABSENCE_REASONS.map(v => ui(v)), ...SYMS.map(s => ui('{0}（0–10 分）：', language === 'en' ? s.en : s.zh))];
  if (key === 'plan') return [ui('面對面'), ui('遠距復健'), ...NOTIFIED.map(v => ui(v))];
  if (key === 'assessment') return [ui('個人'), ui('環境'), ui('作業')];
  return ASSESSMENT_FUNCTIONS.map(assessmentFunctionLabel);
}
function renderEditor() {
  const c = cur(), s = editing;
  $('#main').innerHTML = ui`
    <section class="panel patient-banner"><div class="client-title"><h2 translate="no">${esc(clientLabel(c))}</h2><span class="client-ref" translate="no">${esc(c.ref || c.id)}</span></div>
      ${profileDetailsHTML(c, true)}${c.dx ? `<p class="client-diagnosis" title="${esc(c.dx)}"><span class="eyebrow">${ui('診斷')}</span>${esc(c.dx)}</p>` : ''}</section>
    <form id="soapForm"><div class="soap-fields">${metadataHTML(s)}</div>
    <div class="soap-grid">${SOAP_FIELDS.map(({ key, id, letter, label }) => {
      const group = (title, values) => values.length ? `<div role="group" aria-label="${title}"><span class="menu-label">${title}</span>${values.map(v => `<button type="button" role="menuitem" tabindex="-1">${esc(v)}</button>`).join('')}</div>` : '';
      return `<section class="soap-cell"><header><label for="${id}">${letter} ${label()}</label>
        <button type="button" class="btn small" data-phrase="${key}" aria-label="${esc(ui('{0} 片語', letter))}" aria-haspopup="menu" aria-expanded="false" aria-controls="${id}-phrases">${ui('片語')} <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor"/></svg></button>
        <div popover="auto" id="${id}-phrases" class="command-menu phrase-menu" role="menu" aria-label="${esc(ui('{0} 片語', letter))}">${group(ui('內建片語'), builtInPhrases(key))}${group(ui('我的片語'), appSettings.phrases?.[key] || [])}<button type="button" tabindex="-1" role="menuitem" data-manage>${ui('管理片語')}</button></div></header><textarea id="${id}">${esc(s[key] || '')}</textarea></section>`;
    }).join('')}</div></form>`;
  const form = $('#soapForm');
  form.onsubmit = e => e.preventDefault();
  form.oninput = e => { if (!e.target.matches('[data-phrase]')) dirty = true; };
  let previousDate = s.date;
  $('#s-date').onchange = e => {
    const next = e.target.value;
    if (!next) return;
    for (const { id } of SOAP_FIELDS) {
      const field = $('#' + id), header = dateHeader(previousDate);
      if (field.value.startsWith(header) && !parseSoapSection(field.value, previousDate)[0].text.trim()) {
        const { selectionStart, selectionEnd } = field;
        field.value = dateHeader(next) + field.value.slice(header.length);
        field.setSelectionRange(selectionStart, selectionEnd);
      }
    }
    previousDate = next; dirty = true;
  };
  for (const trigger of form.querySelectorAll('[data-phrase]')) {
    const menu = trigger.nextElementSibling, field = trigger.closest('section').querySelector('textarea');
    const items = menuItems(menu);
    const open = last => {
      menu.showPopover();
      positionCommandMenu(trigger, menu);
      const rect = trigger.getBoundingClientRect();
      if (rect.top > innerHeight - rect.bottom && menu.scrollHeight > menu.clientHeight) {
        menu.style.maxHeight = Math.max(44, rect.top - 12) + 'px';
        menu.style.top = rect.top - menu.offsetHeight - 4 + 'px';
      }
      (last ? items.at(-1) : items[0]).focus();
    };
    menu.ontoggle = () => trigger.setAttribute('aria-expanded', String(menu.matches(':popover-open')));
    trigger.onclick = () => {
      if (menu.matches(':popover-open')) { menu.hidePopover(); field.focus(); } else open(false);
    };
    trigger.onkeydown = e => {
      if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault(); open(e.key === 'ArrowUp');
    };
    menu.onkeydown = e => {
      if (e.key === 'Escape') { e.preventDefault(); menu.hidePopover(); field.focus(); return; }
      if (e.key === 'Tab') { menu.hidePopover(); field.focus(); return; }
      if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const i = items.indexOf(document.activeElement);
      items[e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
    };
    menu.onclick = e => {
      const choice = e.target.closest('[role="menuitem"]');
      if (!choice) return;
      menu.hidePopover(); field.focus();
      if (choice.hasAttribute('data-manage')) {
        const { id, selectionStart, selectionEnd } = field;
        phraseManager(() => queueMicrotask(() => {
          const current = document.getElementById(id);
          current?.focus(); current?.setSelectionRange(selectionStart, selectionEnd);
        }));
        return;
      }
      field.setRangeText(choice.textContent, field.selectionStart, field.selectionEnd, 'end');
      field.dispatchEvent(new Event('input', { bubbles: true }));
    };
  }
  queueDraftCopy();
}
function collectSession() {
  if (!$('#soapForm')) return editing;
  const s = { ...editing, date: $('#s-date').value, num: $('#s-num').valueAsNumber, visit: $('#s-visit').value,
    clinician: $('#s-clin').value, duration: $('#s-dur').valueAsNumber, nextDate: $('#s-next').value };
  if (!Number.isFinite(s.num)) s.num = null;
  if (!Number.isFinite(s.duration)) s.duration = null;
  for (const { id, key } of SOAP_FIELDS) s[key] = $('#' + id).value;
  return s;
}
function phraseManager(onDismiss = null) {
  if (view === 'edit') editing = collectSession();
  const m = modal(ui`<h3>管理片語</h3><form id="phraseManager">${SOAP_FIELDS.map(f => `<fieldset data-key="${f.key}"><legend>${f.letter} ${f.label()}</legend><button type="button" class="btn" data-add>${ui('新增片語')}</button></fieldset>`).join('')}<p role="alert"></p><div class="row"><button type="button" class="btn" data-cancel>取消</button><button class="btn app-primary">儲存設定</button></div></form>`, onDismiss);
  const form = m.querySelector('form');
  for (const group of form.querySelectorAll('fieldset')) {
    const add = group.querySelector('[data-add]');
    const append = value => {
      const row = document.createElement('div'); row.className = 'phrase-row';
      row.innerHTML = ui`<textarea aria-label="片語" required></textarea><button type="button" class="btn danger">刪除</button>`;
      const input = row.querySelector('textarea'); input.value = value;
      row.querySelector('button').onclick = () => { row.remove(); add.focus(); };
      group.insertBefore(row, add); return input;
    };
    for (const value of appSettings.phrases?.[group.dataset.key] || []) append(value);
    add.onclick = () => append('').focus();
  }
  form.querySelector('[data-cancel]').onclick = closeModal;
  form.onsubmit = async e => {
    e.preventDefault();
    if (savingItems) return;
    const phrases = Object.fromEntries([...form.querySelectorAll('fieldset')].map(group => [group.dataset.key, [...group.querySelectorAll('textarea')].map(input => input.value)]));
    savingItems = true; form.inert = true; renderCommands();
    try {
      const next = validateAppSettings({ ...appSettings, phrases });
      await store.saveSettings(next); appSettings = next; closeModal(); renderMain();
    } catch (error) { form.querySelector('[role="alert"]').textContent = errorGuidance(error).text; }
    finally { savingItems = false; form.inert = false; renderCommands(); }
  };
}

function metadataHTML(s) {
  return ui`<label class="f" for="s-date">復健日期<input type="date" id="s-date" value="${val(s.date)}" required></label>
        <label class="f" for="s-num">復健次數<input type="number" min="1" id="s-num" value="${val(s.num)}"></label>
        <label class="f" for="s-visit">紀錄類型<select id="s-visit">${VISITS.map(v => `<option value="${v.k}" ${s.visit === v.k ? 'selected' : ''}>${ui(v.label)}</option>`).join('')}</select></label>
        <label class="f" for="s-clin">治療師<input type="text" id="s-clin" value="${val(s.clinician)}"></label>
        <label class="f" for="s-dur">復健時間（分鐘）<input type="number" min="0" step="any" id="s-dur" value="${val(s.duration)}"></label>
        <label class="f" for="s-next">下次復健<input type="date" id="s-next" value="${val(s.nextDate)}"></label>`;
}
function resultLines(item, values) {
  const fields = fieldsFor(item), settings = new Set(fields.filter(f => f.group === 'setting').map(f => f.id));
  const order = new Map(fields.map((f, i) => [f.id, i])), rank = key => order.get(key) ?? fields.length;
  const results = resultEntries(item, Object.fromEntries(Object.entries(values || {}).filter(([key]) => !settings.has(key)).sort(([a], [b]) => rank(a) - rank(b))));
  const summary = settingSummary(item, values);
  return [...results, ...(summary ? [[ui('測驗設定'), summary]] : [])];
}
const runLine = r => { const item = deviceItem(r.item) || { fields: [] }; return `${labelText(item.name || r.item)}${r.time ? ' ' + r.time : ''}：${resultLines(item, r.values).map(([label, value]) => label + ui('：') + value).join(ui('；'))}`; };
// EyeDot mode and setting names match eyedottrainer.com.
const ED_MODES = ['Circle', 'Figure 8', 'Saccade', 'Smooth Pursuit', 'Random Path'];
const ED_DUR = ['30 seconds', '1 minute', '2 minutes', '3 minutes', 'Continuous'];
const ED_DOT = ['Small · 8px', 'Medium · 12px', 'Large · 18px'];
const edSpeedLabel = (mode, sp) => mode === 'Saccade'
  ? { Slow: ui('慢 · 1.8 秒'), Medium: ui('中 · 1.2 秒'), Fast: ui('快 · 0.8 秒') }[sp]
  : { Slow: ui('慢 · 10 秒'), Medium: ui('中 · 7 秒'), Fast: ui('快 · 4 秒') }[sp];
const edCountLabel = mode => mode === 'Saccade' ? ui('目標') : mode === 'Random Path' ? ui('路徑') : ui('圈');
function edSummary(r) {
  return [labelText(r.mode), edSpeedLabel(r.mode, r.speed), labelText(r.dur), labelText(r.dir), r.trail ? ui('軌跡') + ui('：') + labelText(r.trail) : null, labelText(r.dot),
    r.full === 'Yes' ? ui('全螢幕') : null, r.count != null ? r.count + ' ' + edCountLabel(r.mode) : null, r.best ? ui('最佳表現 ') + r.best : null].filter(Boolean).join(ui('、'));
}

function legacySections(c, s, list) {
  const sections = { subjective: [], objective: [], assessment: [], plan: [] };
  let L = sections.subjective;
  if (s.subjective) L.push(s.subjective);
  if (s.mode) L.push(serviceModeLabel(s.mode));
  if (s.visit === 'absent') {
    return { subjective: [absenceLabel(s.absence?.reason, ABSENCE_REASONS), absenceLabel(s.absence?.notified, NOTIFIED)].filter(Boolean).join('\n'),
      objective: '', assessment: '', plan: s.absence?.contact || '' };
  }
  if (s.feedback) L.push(ui('個案回饋：') + s.feedback);
  L = sections.objective;
  if (s.objective) L.push(s.objective);
  const rows = (s.sym || []).filter(r => symRatedCount(r));
  if (rows.length) {
    const base = firstRated(rows), bt = rowTotal(base);
    L.push(ui('症狀自評（0 至 10）：') + SYMS.map(x => language === 'en' ? x.en : x.zh).join(' / '));
    for (const r of rows) {
      const name = tpName(r, false);
      const t = rowTotal(r);
      const change = symptomChange(base, r);
      L.push(ui`  ${name}：${SK.map(k => r.scores?.[k] ?? '-').join(' / ')}，總分 ${t ?? '-'}${base && r.id !== base.id && change != null ? ui('（與首次差異 ') + signed(change) + '）' : ''}${r.kind === 'rec' && r.recMin != null ? ui('，恢復時間 ') + r.recMin + ui(' 分鐘') : ''}` + ' · ' + ui('已評 {0}/5', symRatedCount(r)));
      if (base && r.id !== base.id && t != null && bt != null && change == null) L.push('  ' + ui('評分項目不同，未計算合計差異。'));
    }
  }
  for (const row of s.sym || []) {
    if (row.kind === 'rec' && row.recMin != null && !symRatedCount(row)) L.push(ui('恢復時間') + ui('：') + row.recMin + ui(' 分鐘'));
  }
  const done = assessmentItems(c, s).filter(p => s.assess?.[p.id]?.done);
  for (const category of ['visual', 'functional']) {
    const items = done.filter(p => assessmentCategory(p) === category);
    if (!items.length) continue;
    L.push('', assessmentCategoryLabel(category) + ui('：'));
    for (const p of items) {
      const a = s.assess[p.id];
      L.push(`  [x] ${labelText(p.name)}${p.domain ? '：' + labelText(p.domain) : ''}`);
      const reference = measurementReferenceText(c, s, p); if (reference) L.push('      ' + reference);
      if (p.copm && a.copm?.some(r => r.occ || r.perf != null || r.sat != null)) {
        a.copm.filter(r => r.occ || r.perf != null || r.sat != null).forEach(r => L.push(ui`      ${r.occ || ui('（職能活動）')}：表現 ${r.perf ?? '-'}，滿意度 ${r.sat ?? '-'}`));
        const av = copmAvg(a.copm), b = copmBaseline(s.id, s.date, s.visit, list), comparison = copmComparison(a.copm, b);
        if (av.perf != null || av.sat != null) L.push(ui`      平均：表現 ${av.perf ?? '-'}${comparison.perf != null ? '（' + signed(comparison.perf) + ui('，相較 ') + b.date + '）' : ''}，滿意度 ${av.sat ?? '-'}${comparison.sat != null ? '（' + signed(comparison.sat) + ui('，相較 ') + b.date + '）' : ''}`);
        if (comparison.warning) L.push('      ' + comparison.warning);
      } else {
        resultLines(p, a.values).forEach(([label, value]) => L.push(`      ${label}${ui("：")}${value}`));
      }
      const notes = clinicalAssessmentNotes(a, s);
      if (notes) L.push(ui`      備註：${notes}`);
    }
  }
  if (s.tolerance != null) L.push('', ui('本次反應'), ui`個案自評整體耐受度：${s.tolerance}/10`);
  L = sections.assessment;
  for (const [key, label] of [['person', ui('個人')], ['environment', ui('環境')], ['occupation', ui('作業')]]) if (s.peo?.[key]) L.push(label + ui('：') + s.peo[key]);
  if (s.assessment) L.push(s.assessment);
  L.push(...clinicalLinkLines(c, s));
  L = sections.plan;
  const tx = trainingItems(c, s).filter(t => s.training?.[t.k]?.on);
  if (tx.length || s.otherTx) {
    L.push('', ui('復能'));
    tx.forEach(t => {
      const d = s.training[t.k];
      L.push('  • ' + trainingHeadingText(t, d));
      trainingDetailLines(t, d).forEach(line => L.push('      ' + line));
    });
    if (s.otherTx) L.push(ui('  其他治療／居家計畫：') + s.otherTx);
  }
  for (const approach of ['adaptation', 'compensation']) {
    const d = s.interventions?.[approach];
    if (d?.picks?.length || d?.notes) {
      L.push('', approachLabel(approach));
      (d.picks || []).forEach(id => L.push('  [x] ' + strategyLabel(approach, id, s)));
      if (d.notes) L.push(ui('備註') + ui('：') + d.notes);
    }
  }
  if (s.plan) L.push(s.plan);
  return Object.fromEntries(Object.entries(sections).map(([key, lines]) => [key, lines.filter(line => line.trim()).join('\n')]));
}
function noteText(c, s, list = sessions) {
  const L = [];
  L.push(ui`復健病歷：${c.name || c.ref || c.id}${c.name && c.ref ? '（' + c.ref + '）' : ''}`);
  L.push(ui`日期：${s.date || '-'}   次數：${s.num ?? '-'}   類型：${visitLabel(s.visit)}   治療師：${s.clinician || '-'}${s.duration != null ? ui('   時間：') + s.duration + ui(' 分鐘') : ''}`);
  if (s.nextDate) L.push(ui('下次復健：') + s.nextDate);
  const sections = soapSections(c, s, list);
  for (const f of SOAP_FIELDS) L.push('', f.letter + ' ' + f.label(), sections[f.key]);
  return L.join('\n');
}
async function copyText(c, text) {
  try { await navigator.clipboard.writeText(text); toast(ui('病歷已複製')); }
  catch (e) {
    const m = modal(ui`${patientStripHTML(c)}<h3 aria-label="複製病歷">複製病歷${helpHTML(ui('複製病歷'), ui('請全選並按 Ctrl+C／⌘C 複製。'))}</h3><textarea id="copyBox" aria-label="病歷內容" style="min-height:300px">${esc(text)}</textarea><div class="row" style="justify-content:flex-end"><button class="btn" id="cClose">關閉</button></div>`);
    const b = m.querySelector('#copyBox'); b.focus(); b.select(); m.querySelector('#cClose').onclick = closeModal;
  }
}
async function saveFile(filename, data) {
  const blob = data instanceof Blob ? data : new Blob([data], { type: filename.endsWith('.csv') ? 'text/csv;charset=utf-8' : 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
async function exportSessionPair(s) {
  if (store.kind === 'folder') {
    await safe(() => store.saveSession(curId, s), ui('CSV／PDF 匯出失敗'));
    toast(copyLastError || ui('已將病歷與可列印副本存入「{0}」（CSV、PDF、TXT）。', `${storageName()} / ${store.folderOf(curId)}`));
  } else {
    await saveFile(`${safeName(cur().ref || cur().name || cur().id)}_${sessionBaseName(s)}.zip`, await sessionZIP(cur(), s));
    toast(ui('已開始下載病歷與可列印副本，請在下載位置確認並保存（ZIP，內含 CSV、PDF）。'));
  }
}

const EYES = [['OD', '右眼（OD）'], ['OS', '左眼（OS）'], ['OU', '雙眼（OU）']];
const EYE_PROCS = ['Cataract surgery (phaco + IOL)', 'LASIK', 'PRK / LASEK', 'SMILE', 'ICL (implantable contact lens)', 'Strabismus surgery',
  'Retinal detachment repair', 'Vitrectomy', 'Intravitreal injection(s)', 'Retinal laser (PRP / focal)', 'Glaucoma surgery (trabeculectomy / tube / MIGS)',
  'SLT / YAG laser', 'Corneal transplant (PK / DSAEK / DMEK)', 'Corneal cross-linking', 'Pterygium excision', 'Orbital fracture repair',
  'Eyelid / ptosis surgery', 'Open globe repair', 'Lacrimal surgery (DCR)'];
function eyeSurgerySummary(c, sep = '; ') {
  const e = c.eyeSurgery;
  if (!e) return '';
  if (e.none) return ui('無眼科手術史');
  return (e.list || []).map(r => [r.eye, labelText(r.proc), r.date ? `(${r.date})` : '', r.notes ? '：' + r.notes : ''].filter(Boolean).join(' ')).join(sep);
}
function clientForm(c) {
  if (view === 'edit' && editing) editing = collectSession();
  const isNew = !c; c = c || { name: '', ref: '', dob: '', doi: '', dx: '' };
  const m = modal(ui`${patientStripHTML(isNew ? null : c)}<h3>${isNew ? ui('新增個案') : ui('編輯個案')}</h3>
    <form id="cForm" novalidate style="display:flex;flex-direction:column;gap:12px">
      <div class="grid">${requiredProfileFields().map(field => profileFieldHTML(field, c)).join('')}</div>
      ${PROFILE_FIELDS.some(field => !appSettings.requiredFields.includes(field.key)) ? `<details ${PROFILE_FIELDS.some(field => !appSettings.requiredFields.includes(field.key) && String(c[field.key] ?? '').trim()) ? 'open' : ''}><summary>${ui('其他基本資料（選填）')}</summary><div class="grid">${PROFILE_FIELDS.filter(field => !appSettings.requiredFields.includes(field.key)).map(field => profileFieldHTML(field, c)).join('')}</div></details>` : ''}
      <div class="grid">
        <label class="f" for="cf-doi">受傷／發病日期<input type="date" id="cf-doi" value="${val(c.doi)}"></label>
      </div>
      <label class="f" for="cf-dx">診斷<textarea id="cf-dx" style="min-height:90px">${val(c.dx)}</textarea></label>
      <label class="f" for="cf-history">醫療史<textarea id="cf-history" style="min-height:120px">${val(c.medicalHistory)}</textarea></label>
      <label class="f" for="cf-referral">轉介原因／目前困難<textarea id="cf-referral" style="min-height:70px" placeholder="工作與日常生活中的功能問題">${val(c.referral)}</textarea></label>
      <fieldset class="es">
        <legend>眼科手術史</legend>
        <label class="row" style="font-size:.9rem;cursor:pointer"><input type="checkbox" id="es-none" ${c.eyeSurgery?.none ? 'checked' : ''}>無眼科手術史</label>
        <div id="esRows" style="display:flex;flex-direction:column;gap:6px"></div>
        <datalist id="esProcList">${EYE_PROCS.map(p => `<option value="${esc(labelText(p))}"></option>`).join('')}</datalist>
        <div><button type="button" class="btn small" id="esAdd">${ADD_ICON}新增手術紀錄</button></div>
      </fieldset>
      <div class="spread">${isNew ? '<span></span>' : ui('<button type="button" class="btn danger" id="cDel">刪除個案</button>')}
        <div class="row"><button type="button" class="btn" id="cCancel">取消</button><button type="submit" class="btn app-primary">${isNew ? ui('建立個案') : ui('儲存')}</button></div></div>
    </form>`);
  m.style.width = 'min(680px, 100%)';
  let esRows = clone(c.eyeSurgery?.list || []);
  const readEs = () => esRows.map((r, i) => ({ eye: $('#es-eye-' + i).value, proc: $('#es-proc-' + i).value.trim(), date: $('#es-date-' + i).value.trim(), notes: $('#es-notes-' + i).value.trim() }));
  const drawEs = () => {
    const none = $('#es-none').checked;
    $('#esRows').innerHTML = none ? '' : esRows.map((r, i) => ui`<div class="es-row">
      <select id="es-eye-${i}" aria-label="手術眼別">${EYES.map(([k, l]) => `<option value="${k}" ${r.eye === k ? 'selected' : ''}>${ui(l)}</option>`).join('')}</select>
      <input type="text" id="es-proc-${i}" list="esProcList" value="${val(r.proc)}" placeholder="手術名稱" aria-label="手術名稱">
      <input type="text" id="es-date-${i}" value="${val(r.date)}" placeholder="年份或年月" aria-label="手術日期">
      <input type="text" id="es-notes-${i}" value="${val(r.notes)}" placeholder="備註、併發症" aria-label="手術備註">
      <button type="button" class="btn x" data-es-del="${i}" aria-label="移除此手術紀錄">×</button></div>`).join('');
    $('#esAdd').hidden = none;
  };
  drawEs();
  $('#es-none').onchange = () => { if (!$('#es-none').checked && !esRows.length) esRows = [{ eye: 'OD', proc: '', date: '', notes: '' }]; else if ($('#es-none').checked) esRows = readEs(); drawEs(); };
  $('#esAdd').onclick = () => { esRows = readEs(); esRows.push({ eye: 'OD', proc: '', date: '', notes: '' }); drawEs(); $('#es-proc-' + (esRows.length - 1)).focus(); };
  $('#esRows').onclick = e => { const b = e.target.closest('[data-es-del]'); if (!b) return; esRows = readEs(); esRows.splice(+b.dataset.esDel, 1); drawEs(); };
  m.querySelector('#cCancel').onclick = closeModal;
  if (!isNew) m.querySelector('#cDel').onclick = async () => {
    const name = clientLabel(c); closeModal();
    if (!(await ask(ui`確定刪除 ${name} 與全部 ${sessions.length} 筆復健紀錄嗎？刪除後無法復原。`))) return;
    await safe(() => store.deleteClient(c.id), ui('無法刪除個案'));
    keepDraftNow();
    clients = clients.filter(x => x.id !== c.id); curId = recentClientIds()[0] || clients[0]?.id || null; view = 'sessions'; await loadSessions(); rememberClient(curId); renderClients(); renderMain(); toast(ui('個案已刪除'));
  };
  const duplicateRef = ref => ref && clients.some(other => other.id !== c.id && safeName(other.ref || other.id).toLocaleLowerCase() === safeName(ref).toLocaleLowerCase());
  const refInput = m.querySelector('#cf-ref');
  refInput.setAttribute('aria-describedby', 'cf-ref-status');
  refInput.addEventListener('input', () => {
    m.querySelector('#cf-ref-status').textContent = duplicateRef(refInput.value.trim()) ? ui('此病歷號已被使用，請輸入不同的病歷號。') : '';
  });
  m.querySelector('#cForm').onsubmit = async e => {
    e.preventDefault();
    const profile = Object.fromEntries(PROFILE_FIELDS.map(field => [field.key, $('#cf-' + field.key).value.trim()]));
    const missing = requiredProfileFields().find(field => !profile[field.key]);
    if (missing) { const control = $('#cf-' + missing.key); control.setCustomValidity(ui('請填寫{0}', missing.label())); control.reportValidity(); control.oninput = () => control.setCustomValidity(''); return; }
    if (!$('#es-none').checked) {
      esRows.forEach((row, index) => $('#es-proc-' + index).setCustomValidity(''));
      const incomplete = readEs().findIndex(row => !row.proc && (row.date || row.notes));
      if (incomplete >= 0) { const control = $('#es-proc-' + incomplete); control.setCustomValidity(ui('此列已有日期或備註，請填寫手術名稱，或移除此列。')); control.reportValidity(); control.oninput = () => control.setCustomValidity(''); return; }
    }
    if (!m.querySelector('#cForm').reportValidity()) return;
    const ref = profile.ref ?? c.ref ?? '';
    if (duplicateRef(ref)) { toast(ui('此病歷號已被使用，請輸入不同的病歷號。')); $('#cf-ref')?.focus(); return; }
    const obj = isNew ? { id: uid('c'), plan: [], trainingPlan: [], created: today() } : clone(c);
    Object.assign(obj, { name: c.name || '', ref: c.ref || '', dob: c.dob || '', ...profile, doi: $('#cf-doi').value, dx: $('#cf-dx').value.trim(), medicalHistory: $('#cf-history').value.trim(), referral: $('#cf-referral').value.trim(),
      eyeSurgery: $('#es-none').checked ? { none: true, list: [] } : { none: false, list: readEs().filter(r => r.proc) } });
    const submit = $('#cForm button[type="submit"]'); submit.disabled = true;
    try { await safe(() => store.saveClient(obj), ui('無法儲存個案')); }
    catch (_) { submit.disabled = false; return; }
    if (isNew) clients.push(obj); else clients[clients.findIndex(x => x.id === obj.id)] = obj;
    clients.sort((a, b) => a.name.localeCompare(b.name));
    closeModal();
    if (isNew) { curId = obj.id; view = 'dashboard'; await loadSessions(); rememberClient(curId); }
    renderClients(); renderMain(); toast(isNew ? ui('個案已建立') : ui('個案資料已儲存'));
  };
}

async function loadExample() {
  const c = { id: uid('c'), name: 'Example client (sample data)', ref: 'DEMO-001', dob: '1984-04-12', doi: '2026-07-20', dx: 'Post-concussion visual symptoms; return-to-work', eyeSurgery: { none: false, list: [{ eye: 'OU', proc: 'LASIK', date: '2015', notes: 'No complications' }] }, plan: clone(DEFAULT_PLAN), created: today() };
  const row = (kind, arr, extra) => Object.assign({ id: uid('r'), kind, scores: Object.fromEntries(SK.map((k, i) => [k, arr[i]])) }, extra || {});
  const occ = ['Computer work > 1 h', 'Reading reports', 'Driving to work', 'Grocery shopping', 'Reading to children'];
  const copm = (p, s) => occ.map((o, i) => ({ occ: o, perf: p[i], sat: s[i] }));
  const base = { clinician: 'A. Clinician', mode: 'inperson', duration: 60, otherTx: '', nextDate: '',
    peo: { person: 'Visual fatigue with sustained screen use', environment: 'Office screen and desk lighting', occupation: 'Reading reports and returning to computer work' },
    interventions: { adaptation: { picks: ['workstation_setup', 'environment_mod'], notes: 'Adjust screen height and reduce glare.' }, compensation: { picks: ['pacing_rest'], notes: 'Schedule short breaks during screen work.' } } };
  const s1 = Object.assign({ id: uid('s'), num: 1, date: '2026-09-01', visit: 'baseline', ...base,
    subjective: 'Eye strain and headache after 30 min of screen work. Avoids driving on highways. Off work part-time.', feedback: 'Saccade task made eyes tired; peripheral task was hard to keep fixation.',
    sym: [row('pre', [4, 2, 1, 3, 0]), row('sub', [4, 2, 1, 3, 0], { test: 'pursuit' }), row('sub', [5, 3, 2, 4, 1], { test: 'fixation' }), row('sub', [7, 4, 3, 5, 2], { test: 'saccade' }), row('end', [6, 3, 2, 5, 1]), row('rec', [4, 2, 1, 3, 0], { recMin: 20 })],
    assess: { copm: { done: true, notes: '', copm: copm([3, 4, 3, 6, 4], [2, 3, 2, 5, 3]) },
      pursuit: { done: true, values: { accuracy_rate: 71.2, completed_targets: 16, mode: 'Evaluation', stimulusType: 'White dot', ballArcmin: 60, speedArcminSec: 300, eye_tracker: 'Tobii', viewingDistanceCm: 60 }, notes: 'Catch-up saccades on the return path' },
      fixation: { done: true, values: { accuracy_rate: 64.5, completed_targets: 16, mode: 'Evaluation', stimulusType: 'White dot', ballArcmin: 60, speedArcminSec: 300, holdSec: 2, eye_tracker: 'Tobii', viewingDistanceCm: 60 }, notes: '' },
      saccade: { done: true, values: { accuracy_rate: 68.4, tff_mean_ms: 312, tff_detected_targets: 20, tff_total_targets: 24, completed_targets: 24, mode: 'Evaluation', stimulusType: 'White dot', ballArcmin: 60, dwellMs: 500, eye_tracker: 'Tobii', viewingDistanceCm: 60 }, notes: 'Hypometric saccades to the right' },
      ufov_divided: { done: true, values: { final_threshold_rt_ms: 180, accuracy_rate_percent: 72, central_accuracy_percent: 90, peripheral_accuracy_percent: 72, mean_response_time_ms: 640, stop_condition: 'Adaptive 80%', contrast_percent: 100, target_visual_angle_deg: 10, vehicle_visual_angle_deg: 2, viewing_distance_cm: 60 }, notes: '' },
      npc: { done: true, values: { 'NPC break (cm)': '12', 'NPC recovery (cm)': '15', 'Positive fusional vergence (Δ)': 'x/12/6' }, notes: '' } },
    training: {}, tolerance: 5, assessment: 'Reduced saccadic accuracy, peripheral detection and convergence, with symptom provocation during visual tasks limiting computer work.', plan: 'Weekly sessions: computer-based oculomotor and peripheral awareness training. Re-assess in 4 weeks.' });
  const s2 = Object.assign({ id: uid('s'), num: 2, date: '2026-09-08', visit: 'treatment', ...base, duration: 45,
    subjective: 'Headaches a little less. Still tired eyes by midday.', feedback: 'Found vergence work tiring; peripheral board was okay.',
    sym: [row('pre', [3, 2, 1, 2, 0]), row('end', [4, 2, 2, 3, 0])],
    assess: {}, training: { ocular: { on: true, acts: ['Smooth pursuit tracking', 'Fixation', 'Vergence (convergence / divergence)'], actScores: { 'Smooth pursuit tracking': '74%', 'Fixation': '66%', 'Vergence (convergence / divergence)': '8 reps' }, program: 'OcuTrain, EyeDot Trainer', dur: 15, level: '', perf: '', diff: 7, notes: 'Two rest breaks.',
        runs: [{ id: uid('r'), item: 'pursuit', time: '10:12', values: { accuracy_rate: 74, actual_duration_sec: 45, mode: 'Random', stimulusType: 'White dot', ballArcmin: 60, speedArcminSec: 240, eye_tracker: 'Tobii' } },
          { id: uid('r'), item: 'fixation', time: '10:20', values: { accuracy_rate: 66, actual_duration_sec: 60, mode: 'Predictable', stimulusType: 'Red in White', ballArcmin: 45, speedArcminSec: 300, holdSec: 3, eye_tracker: 'Tobii' } }],
        eyedot: [{ id: uid('e'), mode: 'Smooth Pursuit', speed: 'Slow', dur: '1 minute', dir: null, trail: 'On', dot: 'Large · 18px', full: 'No', count: 6, best: '', notes: 'Catch-up saccades at turns' },
          { id: uid('e'), mode: 'Saccade', speed: 'Slow', dur: '1 minute', dir: null, trail: null, dot: 'Large · 18px', full: 'No', count: 33, best: '', notes: 'Undershoots to the right' }] },
      periph: { on: true, acts: ['Peripheral light board'], actScores: { 'Peripheral light board': '38 hits / 60 s' }, program: 'Light board', dur: 10, level: '60 s trials, static', perf: '', diff: 5, notes: '' } },
    tolerance: 6, assessment: 'Tolerating graded training; symptom rise settles by session end.', plan: 'Progress oculomotor level when difficulty ≤ 5.' });
  const s3 = Object.assign({ id: uid('s'), num: 3, date: '2026-09-22', visit: 'treatment', ...base, duration: 45,
    mode: 'telerehab', peo: { person: 'Mild fatigue late in the day', environment: 'Home workstation with video consultation', occupation: 'Working six hours with planned breaks' },
    interventions: { adaptation: { picks: ['env_consult', 'digital_tools'], notes: 'Review home lighting and display settings remotely.' }, compensation: { picks: ['self_management', 'pacing_fatigue', 'stepwise'], notes: 'Split reports into shorter tasks and monitor fatigue.' } },
    subjective: 'Working 6 h with breaks. Mild headache late afternoon.', feedback: 'Search tasks were easy; attention with distractors was harder.',
    sym: [row('pre', [2, 1, 0, 1, 0]), row('end', [2, 1, 1, 2, 0])],
    assess: {}, training: { attn: { on: true, acts: ['Selective attention', 'Divided attention'], actScores: { 'Selective attention': 'RT 540 ms', 'Divided attention': 'RT 610 ms' }, program: 'Attention tasks', dur: 12, level: 'Moderate distractors', perf: '', diff: 6, notes: '' },
      search: { on: true, acts: ['Letter / number cancellation', 'Search with distractors'], actScores: { 'Letter / number cancellation': '96%, 74 s', 'Search with distractors': '88%' }, program: 'Cancellation tasks', dur: 10, level: 'Dense array', perf: '', diff: 3, notes: '' } },
    tolerance: 8, assessment: 'Minimal symptom provocation. Ready for re-assessment.', plan: 'Assessment visit next session.' });
  const s4 = Object.assign({ id: uid('s'), num: 4, date: '2026-10-06', visit: 'post', ...base,
    subjective: 'Back at work full days. Driving on highways again.', feedback: 'Tasks felt manageable today.',
    sym: [row('pre', [1, 1, 0, 1, 0]), row('sub', [1, 1, 0, 1, 0], { test: 'pursuit' }), row('sub', [1, 1, 0, 1, 0], { test: 'fixation' }), row('sub', [2, 1, 1, 1, 0], { test: 'saccade' }), row('end', [2, 1, 1, 1, 0])],
    assess: { copm: { done: true, notes: '', copm: copm([7, 7, 6, 8, 7], [7, 6, 6, 8, 8]) },
      pursuit: { done: true, values: { accuracy_rate: 86.9, completed_targets: 16, mode: 'Evaluation', stimulusType: 'White dot', ballArcmin: 60, speedArcminSec: 300, eye_tracker: 'Tobii', viewingDistanceCm: 60 }, notes: '' },
      fixation: { done: true, values: { accuracy_rate: 82.3, completed_targets: 16, mode: 'Evaluation', stimulusType: 'White dot', ballArcmin: 60, speedArcminSec: 300, holdSec: 2, eye_tracker: 'Tobii', viewingDistanceCm: 60 }, notes: '' },
      saccade: { done: true, values: { accuracy_rate: 88.1, tff_mean_ms: 241, tff_detected_targets: 23, tff_total_targets: 24, completed_targets: 24, mode: 'Evaluation', stimulusType: 'White dot', ballArcmin: 60, dwellMs: 500, eye_tracker: 'Tobii', viewingDistanceCm: 60 }, notes: '' },
      ufov_divided: { done: true, values: { final_threshold_rt_ms: 90, accuracy_rate_percent: 88, central_accuracy_percent: 96, peripheral_accuracy_percent: 88, mean_response_time_ms: 515, stop_condition: 'Adaptive 80%', contrast_percent: 100, target_visual_angle_deg: 10, vehicle_visual_angle_deg: 2, viewing_distance_cm: 60 }, notes: '' },
      npc: { done: true, values: { 'NPC break (cm)': '6', 'NPC recovery (cm)': '8', 'Positive fusional vergence (Δ)': 'x/20/12' }, notes: '' } },
    training: {}, tolerance: 9, assessment: 'Clinically meaningful COPM gains; improved saccadic accuracy, peripheral detection and NPC.', plan: 'Discharge with home program. Follow-up in 3 months.' });
  c.plan.forEach(item => { item.initial = s1.assess[item.id]?.done === true; });
  await safe(() => store.saveClient(c), ui('無法建立範例個案'));
  for (const s of [s1, s2, s3, s4]) await safe(() => store.saveSession(c.id, s), ui('無法建立範例紀錄'));
  clients.push(c); clients.sort((a, b) => a.name.localeCompare(b.name)); curId = c.id; view = 'dashboard';
  await loadSessions(); renderClients(); renderMain(); toast(ui('已新增範例個案（示範資料），可在「編輯個案」中刪除。'));
}

function excelCellValue(value) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'boolean' || (typeof value === 'number' && Number.isFinite(value))) return value;
  if (Array.isArray(value) || (typeof value === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(value)))) {
    try { return JSON.stringify(value) ?? String(value); } catch (_) {}
  }
  return String(value);
}
function buildWorkbook(list) {
  const wb = XLSX.utils.book_new();
  const clients = [['Client ID', 'Client name', 'Date of birth', 'Date of injury / onset', 'Diagnosis', 'Medical history', 'Referral', 'Eye surgery history', 'Sessions', 'Attended', 'Absent', 'Attendance rate %', 'First session', 'Last session']];
  const timeline = [['Client', 'Record number', 'Date', 'S', 'O', 'A', 'P']];
  for (const { c, ss } of list) {
    const counts = attendance(ss);
    const ordered = byDate(ss);
    clients.push([c.ref || c.id, c.name, c.dob || '', c.doi || '', c.dx || '', c.medicalHistory || '', c.referral || '', eyeSurgerySummary(c) || 'Not recorded',
      ss.length, counts.attended, counts.absent, counts.rate ?? '', ordered[0]?.date || '', ordered.at(-1)?.date || '']);
    for (const row of soapTimeline(c, ss)) timeline.push([c.name, c.ref || c.id, row.date, ...SOAP_FIELDS.map(f => row[f.key] || '')]);
  }
  for (const [name, rows] of [['Clients', clients], ['SOAP timeline', timeline]]) {
    const sheet = XLSX.utils.aoa_to_sheet(rows.map(row => row.map(excelCellValue)));
    sheet['!cols'] = rows[0].map(label => ({ wch: ['S', 'O', 'A', 'P'].includes(label) ? 60 : Math.max(16, label.length + 2) }));
    sheet['!autofilter'] = { ref: sheet['!ref'] };
    for (const [address, cell] of Object.entries(sheet)) {
      if (address.startsWith('!')) continue;
      const header = XLSX.utils.decode_cell(address).r === 0;
      cell.s = { font: { name: 'Noto Sans TC', sz: 12, bold: header }, alignment: { vertical: 'top', wrapText: true },
        ...(header ? { fill: { fgColor: { rgb: 'E3EDF6' } } } : {}) };
    }
    XLSX.utils.book_append_sheet(wb, sheet, name);
  }
  return wb;
}
async function ensureExcel() {
  if (!window.XLSX) throw new Error(ui('Excel 匯出元件無法使用，請重新開啟完整的 EzEMR.html。'));
}
async function exportExcel(all) {
  await ensureExcel();
  const c = cur();
  if (!all && !c) return;
  if (all && !clients.length) { toast(ui('尚無可匯出的個案。')); return; }
  let list;
  try { list = all ? await Promise.all(clients.map(async x => ({ c: x, ss: x.id === curId ? sessions : await store.listSessions(x.id) }))) : [{ c, ss: sessions }]; }
  catch (e) { showFailure(e, ui('無法讀取病歷')); return; }
  const data = XLSX.write(buildWorkbook(list), { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const fname = all ? `All clients_records_${today()}.xlsx` : `${safeName(c.ref || c.name || c.id)}_records_${today()}.xlsx`;
  if (store.kind === 'folder') {
    try { const where = await store.writeExport(all ? null : c.id, fname, blob); toast(ui('已將 Excel 儲存至「{0}」：{1}', where, fname)); }
    catch (e) { showFailure(e, ui('無法儲存 Excel')); }
    return;
  }
  await saveFile(fname, blob);
  toast(ui('已開始下載 Excel，請在下載位置確認並保存。'));
}

function sourceLabel(source, display = true) {
  const format = display ? ui : (text, ...values) => text.replace(/\{(\d+)\}/g, (match, i) => values[i]);
  const pages = source.pages?.join(display ? ui('、') : '、');
  return [source.file, source.sheet, source.row != null ? format(SOURCE_WORKBOOK.row, source.row) : '', pages ? format(SOURCE_WORKBOOK.pages, pages) : ''].filter(Boolean).join(' · ');
}
function clinicalAssessmentNotes(data, s) {
  const notes = data?.notes || '';
  // Older Excel imports put the file, sheet and row label into the clinical notes field.
  return (s.sourceRecords || []).some(source => notes === sourceLabel(source, false)) ? '' : notes;
}
function medicalHistoryHTML(c) {
  const sections = [[ui('轉介原因'), c.referral], [ui('眼科手術史'), eyeSurgerySummary(c)], [ui('醫療史'), c.medicalHistory]].filter(([, text]) => text);
  if (!sections.length) return '';
  return ui`<details class="script medical-history"><summary>醫療史</summary><div class="body">${sections.map(([label, text]) => `<p style="white-space:pre-wrap;overflow-wrap:anywhere"><b>${esc(label)}</b><br>${esc(text)}</p>`).join('')}</div></details>`;
}
function workbookDate(value, date1904 = false) {
  if (value == null || value === '') return '';
  // Excel serials represent calendar dates; converting through UTC shifts Taiwan dates back a day.
  if (typeof value === 'number') {
    const d = XLSXReader.SSF.parse_date_code(value, { date1904 });
    if (d) return `${String(d.y).padStart(4, '0')}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
  }
  const match = String(value).trim().match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (match) return `${match[1]}-${match[2].padStart(2, '0')}-${match[3].padStart(2, '0')}`;
  throw new Error(ui('無法辨識 Excel 日期：{0}', value));
}
// Sheet names, column headers and note markers of the source workbook are data identifiers, not interface text.
const SOURCE_WORKBOOK = {
  sheets: ['評估及復能收案名單', '評估紀錄', '復能紀錄'],
  roster: { ref: '復能編號', name: '姓名', dob: '生日', intake: '收案日期', injury: '職災日期', dx: '眼科診斷', referral: '視覺主訴', age: '年齡' },
  therapy: { ref: '個案編號', name: '姓名', date: '看診日期', num: '看診次數' },
  clinician: '治療師',
  rightBlock: '右側無標題資料區',
  row: '第 {0} 列', pages: '第 {0} 頁',
  supplement: '補充來源', importedData: '匯入資料'
};
// LABELS supplies the Chinese names of these assessments.
const SOURCE_ASSESSMENTS = [
  ['src_va', 'Distance visual acuity', [['va_ou', 'OU'], ['va_od', 'OD'], ['va_os', 'OS'], ['va_type', 'Acuity type (as recorded)']]],
  ['src_near', 'Near visual acuity', [['near_ou', 'OU'], ['near_distance', 'Test distance / original entry']]],
  ['src_vf', 'Visual field', [['vf_ou_up', 'OU superior'], ['vf_ou_bottom', 'OU inferior'], ['vf_ou_left', 'OU left'], ['vf_ou_right', 'OU right'], ['vf_od_up', 'OD superior'], ['vf_od_bottom', 'OD inferior'], ['vf_od_nasal', 'OD nasal'], ['vf_od_temperal', 'OD temporal'], ['vf_os_up', 'OS superior'], ['vf_os_bottom', 'OS inferior'], ['vf_os_temporal', 'OS temporal'], ['vf_os_nasal', 'OS nasal']]],
  ['src_cs', 'Contrast sensitivity', [['logcs_ou', 'OU'], ['logcs_od', 'OD'], ['logcs_os', 'OS'], ['logcs_type', 'Test type (as recorded)']]],
  ['src_color', 'Color vision', [['color_ou', 'OU'], ['color_od', 'OD'], ['color_os', 'OS'], ['color_type', 'Test type (as recorded)']]],
  ['src_stereo', 'Stereopsis', [['stereo', 'Result (as recorded)'], ['stereo_type', 'Test type (as recorded)']]],
  ['src_ufov', 'UFOV', [['ufov_ps', 'UFOV processing speed'], ['ufov_da', 'UFOV divided attention'], ['ufov_sa', 'UFOV selective attention']]],
  ['src_other', 'Other assessment results', [['other_assessment', 'Original entry']]]
].map(([id, name, fields]) => ({ id, name: name + ' (source workbook)', domain: 'Source visual function assessment', timing: 'assessment', fields: fields.map(([id, label]) => ({ id, label, type: id === 'other_assessment' ? 'textarea' : 'text' })) }));
async function readAssessmentWorkbook(file) {
  if (typeof XLSXReader === 'undefined' || !XLSXReader?.read) throw new Error(ui('Excel 匯入元件無法使用，請重新開啟完整的 EzEMR.html。'));
  const wb = XLSXReader.read(await file.arrayBuffer(), { type: 'array', cellDates: false });
  const date1904 = !!wb.Workbook?.WBProps?.date1904;
  const names = SOURCE_WORKBOOK.sheets, R = SOURCE_WORKBOOK.roster, T = SOURCE_WORKBOOK.therapy;
  if (names.some(name => !wb.Sheets[name])) throw new Error(ui('需要包含「評估及復能收案名單、評估紀錄、復能紀錄」的資料表；舊版 SOAP 請使用「匯入舊版 SOAP 資料夾」。'));
  const bundles = [], warnings = [];
  const rowsOf = sheet => {
    const ws = wb.Sheets[sheet], start = XLSXReader.utils.decode_range(ws['!ref']).s.r;
    return XLSXReader.utils.sheet_to_json(ws, { header: 1, defval: null, raw: true }).map((values, i) => ({ values, row: start + i + 1 }));
  };
  const present = v => v != null && String(v).trim() !== '';
  const text = v => v == null ? '' : String(v);
  const source = (sheet, row, fields) => ({ file: file.name, sheet, row, fields });
  const getClient = (ref, name) => {
    let b = bundles.find(b => b.client.ref === ref);
    if (b && b.client.name !== name) throw new Error(ui('個案編號 {0} 對應不同姓名，已停止匯入。', ref));
    if (!b) {
      if (!/^[A-Za-z0-9_-]+$/.test(ref) || !name.trim()) throw new Error(ui('個案編號或姓名無效：{0}', ref));
      b = { client: { id: 'c_import_' + ref, ref, name, dob: '', doi: '', dx: '', referral: '', plan: newClientPlan(), created: today() }, sessions: [] };
      bundles.push(b);
    }
    return b;
  };
  const rosterRows = rowsOf(names[0]), rosterHeader = rosterRows.find(r => r.values.includes(R.ref) && r.values.includes(R.name));
  if (!rosterHeader) throw new Error(ui('找不到收案名單欄位。'));
  for (const { values, row } of rosterRows.filter(r => r.row > rosterHeader.row)) {
    const raw = Object.fromEntries(rosterHeader.values.map((key, i) => [key, values[i]]).filter(([key]) => key));
    if (!present(raw[R.name]) && !present(raw[R.ref])) continue;
    const c = getClient(text(raw[R.ref]).trim(), text(raw[R.name]).trim()).client;
    const fields = { ...raw };
    for (const key of [R.dob, R.intake, R.injury]) fields[key] = workbookDate(fields[key], date1904);
    Object.assign(c, { dob: fields[R.dob], doi: fields[R.injury], dx: text(raw[R.dx]), referral: text(raw[R.referral]), sourceRoster: [source(names[0], row, fields)] });
    if (raw[R.age] === 126 || (raw[R.age] === 0 && !fields[R.dob])) warnings.push(ui('{0}：年齡原值 {1}，未代為修正。', c.name, raw[R.age]));
  }
  const visit = (b, date, num, kind) => {
    if (!date) throw new Error(ui('{0} 缺少看診日期。', b.client.name));
    let s = b.sessions.find(s => s.date === date && s.num === num);
    if (!s) {
      s = { id: `s_import_${b.client.ref}_${date.replace(/-/g, '')}_${num ?? 0}`, date, num, visit: kind, sym: [], assess: {}, training: {}, subjective: '', objective: '', assessment: '', plan: '', clinician: '', sourceRecords: [] };
      b.sessions.push(s);
    }
    return s;
  };
  const assessmentRows = rowsOf(names[1]), assessmentHeader = assessmentRows.find(r => r.values.includes('patient_no') && r.values.includes('visit_date'));
  if (!assessmentHeader) throw new Error(ui('找不到評估紀錄欄位。'));
  const offset = assessmentHeader.values.indexOf('patient_no'), width = assessmentHeader.values.indexOf(SOURCE_WORKBOOK.clinician, offset) - offset + 1;
  const headers = assessmentHeader.values.slice(offset, offset + width).map(key => text(key).trim());
  for (const { values, row } of assessmentRows.filter(r => r.row > assessmentHeader.row)) {
    // One legacy sheet places a second, headerless patient block to the right of the table.
    const starts = [offset];
    for (let i = offset + width; i < values.length; i++) if (/^(RH\d+|WI\d+)$/.test(text(values[i])) && present(values[i + 1]) && present(values[i + 2]) && typeof values[i + 3] === 'number') starts.push(i);
    for (const start of starts) {
      if (!present(values[start])) continue;
      const raw = Object.fromEntries(headers.map((key, i) => [key, values[start + i] ?? null]));
      const b = getClient(text(raw.patient_no).trim(), text(raw.name).trim());
      const s = visit(b, workbookDate(raw.visit_date, date1904), raw.visit_time ?? null, raw.visit_time > 1 ? 'assessment' : 'baseline');
      s.clinician = text(raw[SOURCE_WORKBOOK.clinician]);
      const record = source(names[1], row, { ...raw, visit_date: s.date });
      if (start !== offset) { record.block = SOURCE_WORKBOOK.rightBlock; warnings.push(ui('{0} {1}：已讀取評估頁右側無標題資料區；收案資料未記載。', b.client.ref, b.client.name)); }
      s.sourceRecords.push(record);
      for (const item of SOURCE_ASSESSMENTS) {
        const values = Object.fromEntries(item.fields.filter(f => present(raw[f.id])).map(f => [f.id, raw[f.id]]));
        if (!Object.keys(values).length) continue;
        if (!b.client.plan.some(p => p.id === item.id)) b.client.plan.push({ ...clone(item), initial: false });
        s.assess[item.id] = { done: true, notes: '', values };
      }
    }
  }
  const therapyRows = rowsOf(names[2]), therapyHeader = therapyRows.find(r => r.values.includes(T.ref) && r.values.includes(T.date));
  if (!therapyHeader) throw new Error(ui('找不到復能紀錄欄位。'));
  for (const { values, row } of therapyRows.filter(r => r.row > therapyHeader.row)) {
    const raw = Object.fromEntries(therapyHeader.values.map((key, i) => [key, values[i]]).filter(([key]) => key));
    if (!present(raw[T.ref])) continue;
    const b = getClient(text(raw[T.ref]).trim(), text(raw[T.name]).trim());
    const s = visit(b, workbookDate(raw[T.date], date1904), raw[T.num] ?? null, 'treatment');
    for (const [to, from] of [['subjective', 'subject'], ['objective', 'objective'], ['assessment', 'assessment'], ['plan', 'plan'], ['clinician', SOURCE_WORKBOOK.clinician]]) s[to] = text(raw[from]) || s[to] || '';
    s.sourceRecords.push(source(names[2], row, { ...raw, [T.date]: s.date }));
  }
  for (const b of bundles) for (const s of b.sessions) validateRecord(b.client, s);
  return { bundles, warnings };
}
async function readSOAPFolder(files) {
  const groups = new Map(), warnings = [];
  for (const file of files) {
    const path = (file.webkitRelativePath || file.name).replace(/\\/g, '/'), parts = path.split('/');
    if (parts.includes('_archive') || !file.name.toLowerCase().endsWith('.json')) continue;
    const parent = parts.slice(0, -1).join('/');
    let data; try { data = JSON.parse((await file.text()).replace(/^\ufeff/, '')); } catch (_) { throw new Error(ui('JSON 格式錯誤：{0}', path)); }
    if (!groups.has(parent)) groups.set(parent, { client: null, sessions: [] });
    const group = groups.get(parent);
    if (file.name === 'client.json') { group.client = data; data.plan = normalizePlan(data.plan); }
    else if (data?.id && data?.date) group.sessions.push({ sym: [], assess: {}, training: {}, visit: 'treatment', ...data, sourceRecords: [...(data.sourceRecords || []), { file: path, updated: data.updated || '' }] });
    else throw new Error(ui('無法辨識舊版 SOAP JSON：{0}', path));
  }
  const bundles = [...groups.values()];
  if (!bundles.length) throw new Error(ui('找不到舊版 SOAP JSON，請選擇包含個案子資料夾及 client.json 的資料夾。'));
  for (const b of bundles) {
    if (!b.client) throw new Error(ui('SOAP 復健紀錄缺少同資料夾的 client.json，無法核對個案。'));
    const unique = new Map();
    for (const s of b.sessions) {
      validateRecord(b.client, s);
      if (!unique.has(s.id) || String(s.updated || '') > String(unique.get(s.id).updated || '')) unique.set(s.id, s);
    }
    b.sessions = [...unique.values()];
    validateRecord(b.client, b.sessions[0] || { id: 'validation', date: today(), visit: 'treatment', sym: [], assess: {}, training: {} });
  }
  if (files.some(f => (f.webkitRelativePath || '').split('/').includes('_archive'))) warnings.push(ui('已略過 _archive 封存版本，未計為目前就診紀錄。'));
  return { bundles, warnings };
}
function mergeImportBundles(incoming, existing = []) {
  const bundles = clone(existing), warnings = [], affected = new Set();
  const union = (a = [], b = []) => [...new Map([...a, ...b].map(v => [JSON.stringify(v), v])).values()];
  const ref = c => (c.ref || '').trim().toLocaleLowerCase();
  for (const raw of incoming) {
    const c = clone(raw.client), name = c.name.replace(/\s/g, '');
    const sameId = bundles.filter(b => b.client.id === c.id);
    const matches = sameId.length ? sameId : bundles.filter(b => name && b.client.name.replace(/\s/g, '') === name && (!ref(b.client) || !ref(c) || ref(b.client) === ref(c)));
    if (matches.length > 1) throw new Error(ui('{0} 對應多位個案，無法自動合併。', c.name));
    let target = matches[0];
    if (target && ref(target.client) && ref(c) && ref(target.client) !== ref(c)) throw new Error(ui('{0} 的病歷號與既有個案不一致，已停止匯入。', c.name));
    if (target && ((target.client.dob && c.dob && target.client.dob !== c.dob) || target.client.name.replace(/\s/g, '') !== name)) throw new Error(ui('{0} 的姓名或出生日期與既有個案不一致，已停止匯入。', c.name));
    if (!target) { target = { client: c, sessions: [] }; bundles.push(target); }
    const tc = target.client;
    if (bundles.some(b => b !== target && safeName(b.client.ref || b.client.id).toLowerCase() === safeName(tc.ref || tc.id).toLowerCase())) throw new Error(ui('病歷號重複：{0}', tc.ref));
    if (!ref(tc) && ref(c)) tc.ref = c.ref;
    for (const key of ['dob', 'doi', 'dx', 'referral', 'eyeSurgery']) if (!tc[key] && c[key]) tc[key] = c[key];
    tc.sourceRoster = union(tc.sourceRoster, c.sourceRoster);
    tc.plan = [...new Map([...c.plan, ...tc.plan].map(item => [item.id, item])).values()];
    affected.add(tc.id);
    for (const input of raw.sessions || []) {
      const s = clone(input);
      let prior = target.sessions.find(p => p.id === s.id);
      if (!prior) {
        const sameDay = target.sessions.filter(p => p.date === s.date);
        prior = sameDay.find(p => p.num === s.num) || (sameDay.length === 1 && (sameDay[0].num == null || s.num == null) ? sameDay[0] : null);
      }
      if (!prior) { target.sessions.push(s); continue; }
      if (prior.date !== s.date) throw new Error(ui('相同病歷識別碼的日期不同：{0} {1}', tc.name, s.id));
      if (s.clinicalLinks !== undefined) {
        validateRecord(c, s);
        const links = new Map((prior.clinicalLinks || []).map(link => [link.id, link]));
        for (const link of s.clinicalLinks) {
          if (links.has(link.id) && JSON.stringify(links.get(link.id)) !== JSON.stringify(link)) throw new Error(ui('{0} {1} 的 {2} 有不同結果，已停止匯入。', tc.name, s.date, 'clinicalLinks/' + link.id));
          links.set(link.id, link);
        }
        if (links.size > 100) throw new Error(ui('臨床連結欄位格式錯誤'));
        prior.clinicalLinks = [...links.values()];
      }
      if (s.sourceRecords?.length && s.sourceRecords.every(r => prior.sourceRecords?.some(p => JSON.stringify(p) === JSON.stringify(r)))) continue;
      const label = (s.sourceRecords || []).map(r => sourceLabel(r, false)).join('；') || SOURCE_WORKBOOK.importedData;
      for (const key of ['subjective', 'objective', 'feedback', 'assessment', 'plan', 'otherTx']) {
        if (!s[key] || prior[key] === s[key]) continue;
        if (prior[key]) { prior[key] += `\n\n[${SOURCE_WORKBOOK.supplement}：${label}]\n${s[key]}`; warnings.push(ui('{0} {1} {2}：兩份記載已並列保留。', tc.name, s.date, key)); }
        else prior[key] = s[key];
      }
      if (!prior.clinician) prior.clinician = s.clinician || '';
      for (const key of ['duration', 'tolerance', 'nextDate']) if (prior[key] == null || prior[key] === '') prior[key] = s[key] ?? prior[key];
      if (!prior.sym?.length) prior.sym = s.sym;
      for (const key of ['assess', 'training']) for (const [id, value] of Object.entries(s[key] || {})) {
        prior[key] ||= {};
        if (prior[key][id] && JSON.stringify(prior[key][id]) !== JSON.stringify(value)) throw new Error(ui('{0} {1} 的 {2} 有不同結果，已停止匯入。', tc.name, s.date, `${key}/${id}`));
        prior[key][id] = value;
      }
      prior.sourceRecords = union(prior.sourceRecords, s.sourceRecords);
      if (s.assessmentPlan) prior.assessmentPlan = [...new Map([...(prior.assessmentPlan || []), ...s.assessmentPlan].map(item => [item.id, item])).values()];
      if (s.trainingPlan) prior.trainingPlan = [...new Map([...(prior.trainingPlan || []), ...s.trainingPlan].map(item => [item.k, item])).values()];
    }
  }
  for (const b of bundles) {
    validateRecord(b.client, b.sessions[0] || { id: 'validation', date: today(), visit: 'treatment', sym: [], assess: {}, training: {} });
    for (const s of b.sessions) validateRecord(b.client, s);
  }
  return { bundles, warnings, affected: [...affected] };
}
async function importSourceBundles(incoming, warnings = []) {
  if (savingSession || savingItems) throw new Error(ui('正在儲存資料，請等候完成後再匯入。'));
  savingSession = true; renderCommands();
  try {
  const existing = [];
  for (const c of clients) existing.push({ client: c, sessions: await store.listSessions(c.id) });
  const merged = mergeImportBundles(incoming, existing);
  warnings = [...warnings, ...merged.warnings];
  toast(ui('正在整合 {0} 位個案，產生 CSV 與 PDF…', merged.affected.length));
  for (const b of merged.bundles.filter(b => merged.affected.includes(b.client.id))) {
    await safe(() => store.saveClient(b.client), ui('匯入個案失敗'));
    for (const s of b.sessions) await safe(() => store.saveSession(b.client.id, s), ui('匯入紀錄失敗'));
  }
  await loadClients(); curId = merged.affected[0] || curId; view = 'sessions'; sessionFilter = { visit: '', from: '', to: '' };
  await loadSessions(); renderClients(); renderMain();
  const summary = ui('已整合 {0} 位個案。', merged.affected.length);
  if (warnings.length) modal(ui`<h3>${esc(summary)}</h3><ul>${warnings.map(w => `<li>${esc(w)}</li>`).join('')}</ul><button class="btn app-primary" id="importReportClose">關閉</button>`).querySelector('#importReportClose').onclick = closeModal;
  else toast(summary);
  return merged;
  } finally { savingSession = false; renderCommands(); }
}

async function backupData(target = store) {
  const out = { app: 'vision-rehab-notes', version: 2, exported: new Date().toISOString(), settings: await target.getSettings(), clients: [] };
  for (const c of await target.listClients()) out.clients.push({ ...c, sessions: await target.listSessions(c.id) });
  return out;
}
async function exportAll() {
  const storage = deviceStorage(), out = await backupData();
  await saveFile(`EzEMR-backup-${today()}.json`, JSON.stringify(out, null, 2));
  rememberBackupDownload(storage);
  toast(ui('已開始下載完整備份，請在下載位置確認並保存（JSON）。'));
}
const BACKUP_CRYPTO = { app: 'EzEMR-encrypted-backup', version: 1, cipher: 'AES-GCM', kdf: 'PBKDF2-SHA-256', iterations: 600000 };
function requireBackupCrypto() {
  if (!globalThis.crypto?.subtle) throw new Error(ui('此瀏覽器無法加密或解鎖備份，請使用新版桌面 Chrome 或 Edge。'));
}
function backupBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(binary);
}
function backupBytes(text) {
  if (typeof text !== 'string' || text.length % 4 || !/^[A-Za-z0-9+/]*={0,2}$/.test(text)) throw new Error(ui('加密備份格式或版本不受支援。'));
  return Uint8Array.from(atob(text), char => char.charCodeAt(0));
}
function encryptedBackupParts(data) {
  if (!data || Object.entries(BACKUP_CRYPTO).some(([key, value]) => data[key] !== value) ||
    typeof data.salt !== 'string' || data.salt.length !== 24 || typeof data.iv !== 'string' || data.iv.length !== 16 ||
    typeof data.data !== 'string' || data.data.length < 24) throw new Error(ui('加密備份格式或版本不受支援。'));
  const salt = backupBytes(data.salt), iv = backupBytes(data.iv), bytes = backupBytes(data.data);
  if (salt.length !== 16 || iv.length !== 12 || bytes.length < 16) throw new Error(ui('加密備份格式或版本不受支援。'));
  return { salt, iv, bytes };
}
async function backupKey(password, salt, usage) {
  requireBackupCrypto();
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: BACKUP_CRYPTO.iterations }, material,
    { name: 'AES-GCM', length: 256 }, false, [usage]);
}
const backupCipher = iv => ({ name: 'AES-GCM', iv, tagLength: 128, additionalData: new TextEncoder().encode('EzEMR-encrypted-backup:1') });
async function encryptBackup(data, password) {
  requireBackupCrypto();
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await backupKey(password, salt, 'encrypt');
  const encrypted = await crypto.subtle.encrypt(backupCipher(iv), key, new TextEncoder().encode(JSON.stringify(data)));
  return { ...BACKUP_CRYPTO, salt: backupBase64(salt), iv: backupBase64(iv), data: backupBase64(new Uint8Array(encrypted)) };
}
async function decryptBackup(data, password) {
  requireBackupCrypto();
  const { salt, iv, bytes } = encryptedBackupParts(data);
  const key = await backupKey(password, salt, 'decrypt');
  try {
    const decrypted = await crypto.subtle.decrypt(backupCipher(iv), key, bytes);
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(decrypted));
  } catch (_) { throw new Error(ui('密碼不正確或備份已損壞，請檢查後重試。')); }
}
function backupPasswordDialog(create, encrypted = null) {
  requireBackupCrypto();
  return new Promise(resolve => {
    const m = modal(ui`<form id="backupPasswordForm" class="backup-form" novalidate>
      <h3>${create ? ui('設定備份密碼') : ui('解鎖備份')}</h3>
      ${create ? `<p class="note" id="backupPasswordHint">${ui('請使用至少 12 個字元的密碼，並另行妥善保存。密碼遺失後無法還原這份備份。')}</p>` : ''}
      <div class="f"><div class="field-label"><label for="backupPassword">備份密碼</label>${create ? '' : `<span id="backupPasswordHint">${helpHTML(ui('備份密碼'), ui('請輸入建立這份備份時的密碼。'))}</span>`}</div><input id="backupPassword" type="password" autocomplete="off" spellcheck="false" aria-describedby="backupPasswordHint backupPasswordError"></div>
      ${create ? ui`<label class="f" for="backupPasswordConfirm">再次輸入密碼<input id="backupPasswordConfirm" type="password" autocomplete="off" spellcheck="false" aria-describedby="backupPasswordError"></label>
      <p class="note">密碼只用於這份備份，程式不會保存密碼。本機 CSV、PDF、TXT 與一般 JSON 備份仍是未加密檔案。</p>` : ''}
      <p id="backupPasswordError" role="alert" hidden></p><p class="note" id="backupPasswordProgress" role="status" hidden></p>
      <div class="row"><button type="button" class="btn" id="backupPasswordCancel">取消</button><button type="submit" class="btn app-primary">${create ? ui('加密並下載') : ui('解鎖並核對')}</button></div>
    </form>`, resolve);
    const form = m.querySelector('form'), input = m.querySelector('#backupPassword'), error = m.querySelector('#backupPasswordError');
    m.querySelector('#backupPasswordCancel').onclick = () => closeModal(false);
    form.onsubmit = async event => {
      event.preventDefault();
      if (form.getAttribute('aria-busy') === 'true') return;
      const password = input.value;
      const message = !password ? ui('請輸入備份密碼。') : create && Array.from(password).length < 12 ? ui('密碼至少需要 12 個字元。') :
        create && password !== m.querySelector('#backupPasswordConfirm').value ? ui('兩次輸入的密碼不同。') : '';
      error.hidden = !message; error.textContent = message;
      input.setAttribute('aria-invalid', String(!!message));
      if (message) { input.focus(); return; }
      if (create) { closeModal(password); return; }
      form.setAttribute('aria-busy', 'true');
      input.disabled = true; form.querySelector('[type="submit"]').disabled = true;
      const progress = m.querySelector('#backupPasswordProgress'); progress.hidden = false; progress.textContent = ui('正在解鎖備份…');
      try {
        const data = await decryptBackup(encrypted, password);
        if (m.isConnected) closeModal(data);
      } catch (err) {
        if (m.isConnected) { error.textContent = ui('無法解鎖備份') + ' ' + errorGuidance(err).text; error.hidden = false; input.setAttribute('aria-invalid', 'true'); showFailure(err, ui('無法解鎖備份')); }
      } finally {
        if (m.isConnected) {
          form.removeAttribute('aria-busy'); input.disabled = false; form.querySelector('[type="submit"]').disabled = false;
          progress.hidden = true; input.focus(); input.select();
        }
      }
    };
  });
}
async function exportEncryptedBackup() {
  if (savingSession || savingItems) throw new Error(ui('目前有資料正在處理，請稍後再試。'));
  savingSession = true; renderCommands();
  try {
    const password = await backupPasswordDialog(true);
    if (password === false) return;
    toast(ui('正在加密備份…'));
    const storage = deviceStorage(), encrypted = await encryptBackup(await backupData(), password);
    await saveFile(`EzEMR-backup-${today()}.encrypted.json`, JSON.stringify(encrypted));
    rememberBackupDownload(storage);
    toast(ui('已開始下載密碼保護的完整備份，請在下載位置確認並保存（加密 JSON）。'));
  } finally { savingSession = false; renderCommands(); }
}
function validateBackup(data) {
  if (!data || !Array.isArray(data.clients) || data.app !== undefined && data.app !== 'vision-rehab-notes') throw new Error(ui('這不是 EzEMR 的備份檔。'));
  if (data.version !== undefined && ![1, 2].includes(data.version)) throw new Error(ui('備份版本不受支援。'));
  const settings = data.settings === undefined ? null : validateAppSettings(data.settings);
  const clientIds = new Set();
  const records = data.clients.map(raw => {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error(ui('這不是 EzEMR 的備份檔。'));
    const { sessions: ss = [], ...c } = raw; c.plan = normalizePlan(c.plan);
    if (!Array.isArray(ss)) throw new Error(ui('備份中的復健紀錄格式錯誤'));
    const normalized = ss.map(importedSession);
    const sessionIds = new Set();
    for (const s of normalized) {
      validateRecord(c, s);
      if (sessionIds.has(s.id)) throw new Error(ui('備份含有重複的紀錄識別碼：{0}', s.id));
      sessionIds.add(s.id);
    }
    if (!normalized.length) validateRecord(c, { id: 'validation', date: today(), visit: 'treatment', sym: [], assess: {}, training: {} });
    if (clientIds.has(c.id)) throw new Error(ui('備份含有重複的個案識別碼：{0}', c.id));
    clientIds.add(c.id);
    return { c, ss: normalized };
  });
  return { records, settings };
}
async function inspectBackupRestore(records, target) {
  const existing = await target.listClients(), refs = new Map();
  const refKey = c => safeName(c.ref || c.id).toLocaleLowerCase();
  let existingClients = 0, existingSessions = 0;
  for (const { c, ss } of records) {
    const ref = refKey(c);
    if (refs.has(ref) || existing.some(other => other.id !== c.id && refKey(other) === ref)) throw new Error(ui('病歷號重複：{0}', c.ref || c.id));
    refs.set(ref, c.id);
    const prior = existing.find(other => other.id === c.id);
    if (!prior) continue;
    if (refKey(prior) !== ref) throw new Error(ui('備份個案識別碼與現有病歷號不符：{0}', c.ref || c.id));
    existingClients++;
    const ids = new Set((await target.listSessions(c.id)).map(s => s.id));
    existingSessions += ss.filter(s => ids.has(s.id)).length;
  }
  return { clients: records.length, sessions: records.reduce((n, r) => n + r.ss.length, 0), existingClients, existingSessions };
}
function confirmBackupRestore(filename, counts, settings) {
  return new Promise(resolve => {
    const conflicts = counts.existingClients > 0 || counts.existingSessions > 0;
    const m = modal(ui`<form id="restoreBackupForm" class="backup-form">
      <h3>還原前核對</h3><p class="note">備份檔案: ${esc(filename || '')}</p>
      <p id="restoreBackupCounts">${ui('備份內有 {0} 位個案、{1} 筆紀錄。', counts.clients, counts.sessions)}</p>
      ${!counts.clients ? ui('<p class="note">此備份沒有個案或紀錄。</p>') : ''}
      ${conflicts ? `<p id="restoreBackupConflicts">${ui('將覆寫 {0} 位現有個案的基本資料及 {1} 筆同識別碼紀錄。', counts.existingClients, counts.existingSessions)}</p>` : ''}
      <p class="note">備份以外的現有紀錄仍會保留。</p>
      ${settings ? ui('<p class="note">這份備份也會還原基本資料欄位設定。</p>') : ''}
      ${conflicts ? ui('<label class="pick" for="restoreBackupOverwrite"><input id="restoreBackupOverwrite" type="checkbox">我已核對並同意覆寫上述資料</label>') : ''}
      <div class="row"><button type="button" class="btn" id="restoreBackupCancel">取消</button><button type="submit" class="btn app-primary" id="restoreBackupConfirm" ${conflicts || !counts.clients && !settings ? 'disabled' : ''}>確認還原</button></div>
    </form>`, resolve);
    m.querySelector('#restoreBackupCancel').onclick = () => closeModal(false);
    const checkbox = m.querySelector('#restoreBackupOverwrite');
    if (checkbox) checkbox.onchange = () => { m.querySelector('#restoreBackupConfirm').disabled = !checkbox.checked; };
    m.querySelector('form').onsubmit = event => {
      event.preventDefault();
      if (!m.querySelector('#restoreBackupConfirm').disabled) closeModal(true);
    };
  });
}
async function importAll(file, preview = false) {
  if (savingSession || savingItems) throw new Error(ui('目前有資料正在處理，請稍後再試。'));
  if (preview && dirty) throw new Error(ui('請先儲存或取消目前的病歷編輯，再還原備份。'));
  const target = store;
  savingSession = true; renderCommands();
  try {
    let data;
    try { data = JSON.parse((await file.text()).replace(/^\ufeff/, '')); } catch (_) { throw new Error(ui('這不是有效的 JSON 備份。')); }
    if (data?.app === BACKUP_CRYPTO.app) {
      encryptedBackupParts(data);
      data = await backupPasswordDialog(false, data);
      if (data === false) return;
    }
    const { records, settings } = validateBackup(data);
    const counts = await inspectBackupRestore(records, target);
    if (preview && !await confirmBackupRestore(file.name, counts, settings)) return;
    if (store !== target || JSON.stringify(await inspectBackupRestore(records, target)) !== JSON.stringify(counts)) throw new Error(ui('資料已變更，請重新匯入備份並核對。'));
    toast(ui('正在還原備份…'));
    for (const { c, ss } of records) {
      await safe(() => target.saveClient(c), ui('還原已停止'));
      for (const s of ss) await safe(() => target.saveSession(c.id, s), ui('還原已停止'));
    }
    if (settings) { await safe(() => target.saveSettings(settings), ui('還原已停止')); appSettings = clone(settings); }
    await loadClients();
    if (!clients.some(c => c.id === curId)) curId = clients[0]?.id || null;
    editing = null; dirty = false; view = 'sessions'; sessionFilter = { visit: '', from: '', to: '' };
    await loadSessions(); renderClients(); renderMain(); toast(ui`已還原 ${counts.clients} 位個案。`);
  } finally { savingSession = false; renderCommands(); }
}
async function importRecords(files) {
  if (files.some(f => /\.(xlsb|xlsx)$/i.test(f.name))) {
    if (files.some(f => !/\.(xlsb|xlsx)$/i.test(f.name))) throw new Error(ui('請分別匯入 Excel、CSV 或 JSON 備份。'));
    const bundles = [], warnings = [];
    for (const file of files) { const parsed = await readAssessmentWorkbook(file); bundles.push(...parsed.bundles); warnings.push(...parsed.warnings); }
    await importSourceBundles(bundles, warnings); return;
  }
  if (files.length === 1 && files[0].name.toLowerCase().endsWith('.json')) { await importAll(files[0], true); return; }
  if (files.some(f => !f.name.toLowerCase().endsWith('.csv'))) throw new Error(ui('請選擇多份 CSV，或單一 JSON 備份。'));
  const records = [];
  for (const file of files) {
    try {
      const text = await file.text();
      if (text.replace(/^\ufeff/, '').startsWith(CLIENT_COLUMNS.join(','))) records.push(...readClientsCSV(text).map(row => ({ client: row.client })));
      else records.push(readRecordCSV(text));
    }
    catch (e) { throw new Error(`${file.name}: ${e.message}`); }
  }
  const updated = new Map(clients.map(c => [c.id, c]));
  for (const record of records) {
    const c = record.client;
    if ([...updated.values()].some(other => other.id !== c.id && safeName(other.ref || other.name).toLocaleLowerCase() === safeName(c.ref || c.name).toLocaleLowerCase())) throw new Error(ui`病歷號「${c.ref || c.name}」已屬於其他個案，未匯入。`);
    if (!updated.has(c.id)) updated.set(c.id, c);
  }
  const imported = new Set();
  for (const { client: c, session: s } of records) {
    if (!imported.has(c.id)) { await safe(() => store.saveClient(updated.get(c.id)), ui('匯入個案失敗')); imported.add(c.id); }
    if (s) await safe(() => store.saveSession(c.id, s), ui('匯入紀錄失敗'));
  }
  await loadClients(); curId = records[0]?.client.id || curId;
  sessionFilter = { visit: '', from: '', to: '' }; view = 'sessions';
  await loadSessions(); renderClients(); renderMain(); toast(ui`已匯入 ${records.length} 筆 CSV，${imported.size} 位個案。`);
}
function renderLoadError(error) {
  patientReady = false; renderCommands();
  $('#main').innerHTML = ui`<section class="panel empty" role="alert"><h2>無法讀取病歷</h2><p>請確認資料夾權限或檔案內容後重新讀取。現有檔案未被修改。</p><button class="btn app-primary" data-action="retry-load">重新讀取資料夾</button></section>`;
  if (!error.reported) showFailure(error, ui('無法讀取病歷'));
}

async function loadClients() {
  clients = (await store.listClients()).map(c => ({ ...c, plan: normalizePlan(c.plan) })).sort((a, b) => a.name.localeCompare(b.name));
}
let sessionLoadVersion = 0;
async function loadSessions() {
  const request = ++sessionLoadVersion, clientId = curId, source = store;
  patientReady = false;
  const loaded = clientId ? await safe(async () => {
    try { return await source.listSessions(clientId); }
    catch (error) {
      if (request !== sessionLoadVersion || clientId !== curId || source !== store) return null;
      throw error;
    }
  }, ui('無法載入復健紀錄')) : [];
  if (request !== sessionLoadVersion || clientId !== curId || source !== store) return false;
  sessions = loaded;
  patientReady = true;
  rememberClient(clientId);
  return true;
}

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-action]'); if (!b) return;
  if (b.disabled) return;
  closeCommandMenu(true);
  const a = b.dataset.action, c = cur();
  try {
  if (savingSession || savingItems) return;
  if (a === 'toggle-theme') {
    const theme = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = theme; renderTheme();
    try { localStorage.setItem('ezrehab-theme', theme); } catch (error) { showFailure(error, ui('外觀已切換，但此瀏覽器無法記住設定。')); }
    return;
  }
  if (a === 'help-start' || a === 'help-shortcuts') { $('#helpMenuButton').focus(); helpDialog(a === 'help-shortcuts'); return; }
  if (a === 'backup-options') {
    openCommandMenu($('#exportMenuButton'));
    $('#exportMenu [data-action="export-all"]').focus(); return;
  }
  if (a === 'dismiss-backup-reminder') {
    updateDeviceBackupStatus({ dismissedAt: new Date().toISOString() });
    $('#backupReminder')?.remove(); return;
  }
  if (dirty && ['pick-folder', 'change-folder', 'reconnect', 'use-default', 'use-browser', 'reload-storage', 'retry-load', 'pick', 'new-session', 'new-client', 'example', 'cancel-edit', 'import-records', 'import-soap-folder'].includes(a)) {
    if (!(await ask(ui('目前的病歷尚未儲存，確定放棄修改嗎？'), ui('放棄修改')))) return;
    removeCurrentDraft(); dirty = false;
  }
  if (a === 'pick-folder' || a === 'change-folder') { await connectFolder(null); return; }
  if (a === 'reconnect') { await connectFolder(pendingHandle); return; }
  if (a === 'storage-settings') { storageSettings(); return; }
  if (a === 'phrase-manager') { phraseManager(); return; }
  if (a === 'global-settings') {
    if (!store) { store = window.showDirectoryPicker ? defaultFolderStore() : localStore(); await finishBoot(); }
    globalSettings(); return;
  }
  if (a === 'use-default') {
    if (!window.showDirectoryPicker) { toast(ui('此瀏覽器無法直接建立資料夾，請使用 Chrome 或 Edge。')); return; }
    closeModal(); copyRoot = null; store = defaultFolderStore(); await finishBoot(); return;
  }
  if (a === 'use-browser') { closeModal(); copyRoot = null; store = localStore(); await finishBoot(); return; }
  if (!store && ['new-client', 'example', 'import-records', 'import-soap-folder'].includes(a) && window.showDirectoryPicker) {
    if (pendingHandle) { await connectFolder(pendingHandle); if (!store) return; }
    else { store = defaultFolderStore(); await finishBoot(); }
  }
  if (!store) { renderConnect(); toast(ui('請先選擇病歷資料夾，或使用瀏覽器模式。')); return; }
  if (a === 'retry-load' || a === 'reload-storage') { await finishBoot(); return; }
  if (a === 'copy-folder') { await copyFolderClick(); return; }
  if (a === 'import-records') { $('#importFile').click(); return; }
  if (a === 'import-soap-folder') { $('#importSOAPFolder').click(); return; }
  if (a === 'new-client') clientForm(null);
  else if (a === 'edit-client') clientForm(c);
  else if (a === 'example') await loadExample();
  else if (a === 'pick') {
    curId = b.dataset.id; view = 'dashboard'; editing = null; sessionFilter = { visit: '', from: '', to: '' };
    sessions = []; patientReady = false; renderCommands();
    $('#clientSearch').value = ''; closeClientSearch();
    $('#main').innerHTML = ui('<section class="panel loading-state" role="status">正在讀取個案總表與病歷…</section>');
    const clientId = curId, source = store;
    try { if (!await loadSessions()) return; }
    catch (err) { if (curId === clientId && store === source) renderLoadError(err); return; }
    rememberClient(curId); renderClients(); closeClientSearch(); renderMain();
  }
  else if (a === 'clear-filters') { sessionFilter = { visit: '', from: '', to: '' }; renderMain(); }
  else if (a === 'tab') { view = b.dataset.tab; renderMain(); }
  else if (a === 'new-session') {
    if (missingProfileFields(c).length) { clientForm(c); toast(ui('請先補齊必填基本資料。')); return; }
    dirty = false; editing = blankSession(); beginDraftSession(editing); view = 'edit'; renderMain(); window.scrollTo(0, 0);
    const caret = dateHeader(editing.date).length + 1;
    for (const { id } of SOAP_FIELDS) $('#' + id).setSelectionRange(caret, caret);
    $('#s-subj').focus({ preventScroll: true });
  }
  else if (a === 'open-session') {
    editing = editableSession(sessions.find(s => s.id === b.dataset.id));
    editing.visit = editing.visit || 'treatment';
    beginDraftSession(editing); dirty = false; view = 'edit'; renderMain(); window.scrollTo(0, 0);
  }
  else if (a === 'cancel-edit') { removeCurrentDraft(); dirty = false; editing = null; view = 'sessions'; renderMain(); }
  else if (a === 'save-session') {
    if (missingProfileFields(c).length) { clientForm(c); toast(ui('請先補齊必填基本資料。')); return; }
    if (!$('#soapForm').reportValidity()) return;
    keepDraftNow();
    const s = collectSession(); if (!s.id) s.id = uid('s'); s.updated = new Date().toISOString();
    editing.id = s.id;
    const buttons = [...document.querySelectorAll('[data-action="save-session"]')].map(button => ({ button, label: button.querySelector('[data-label]') || button }));
    buttons.forEach(entry => { entry.text = entry.label.textContent; entry.button.disabled = true; entry.label.textContent = ui('正在儲存…'); });
    savingSession = true; renderCommands();
    try {
      const zip = store.kind === 'folder' ? null : await sessionZIP(c, s, [...sessions.filter(x => x.id !== s.id), s]);
      await safe(() => store.saveSession(curId, s), ui('病歷儲存失敗'), { recordSave: true });
      if (zip) await saveFile(`${safeName(c.ref || c.name || c.id)}_${sessionBaseName(s)}.zip`, zip);
    } finally { savingSession = false; buttons.forEach(entry => { entry.button.disabled = false; entry.label.textContent = entry.text; }); renderCommands(); }
    const i = sessions.findIndex(x => x.id === s.id); if (i >= 0) sessions[i] = s; else sessions.push(s);
    removeCurrentDraft(); dirty = false; editing = null; view = 'sessions'; sessionFilter = { visit: '', from: '', to: '' }; renderMain();
    toast(ui('已儲存：{0}', [clientLabel(c), fmtDate(s.date), visitLabel(s.visit)].join(' · ')) + ' ' + (store.kind === 'folder' ? copyLastError || ui('已將病歷與可列印副本存入「{0}」（CSV、PDF、TXT）。', `${storageName()} / ${store.folderOf(curId)}`) : ui('已開始下載病歷與可列印副本，請在下載位置確認並保存（ZIP，內含 CSV、PDF）。')));
  }
  else if (a === 'copy-editing') copyText(c, noteText(c, collectSession()));
  else if (a === 'copy-session') copyText(c, noteText(c, sessions.find(s => s.id === b.dataset.id)));
  else if (a === 'export-session') { await exportSessionPair(sessions.find(x => x.id === b.dataset.id)); }
  else if (a === 'del-session') {
    const s = sessions.find(x => x.id === b.dataset.id);
    if (!(await ask(ui`確定刪除 ${fmtDate(s.date)} 的復健紀錄嗎？刪除後無法復原。`))) return;
    await safe(() => store.deleteSession(curId, s.id), ui('無法刪除復健紀錄'));
    sessions = sessions.filter(x => x.id !== s.id); renderMain(); toast(ui('復健紀錄已刪除'));
  }
  else if (a === 'export-all') await exportAll();
  else if (a === 'export-encrypted') await exportEncryptedBackup();
  else if (a === 'export-roster') {
    const list = await store.listClients();
    const csv = clientsCSV(list.map(client => ({ client, folder: (store.kind === 'folder' && store.folderOf(client.id)) || safeName(client.ref || client.name || client.id) })));
    await saveFile('clients.csv', csv);
    toast(ui('已開始下載個案名單，請在下載位置確認並保存（CSV）。'));
  }
  else if (a === 'xlsx-client') await exportExcel(false);
  else if (a === 'xlsx-all') await exportExcel(true);
  } catch (error) {
    if (!error.reported) showFailure(error, a === 'save-session' ? ui('病歷儲存失敗') : a === 'export-all' || a === 'export-encrypted' ? ui('無法建立備份') : a.startsWith('xlsx-') || a.startsWith('export-') ? ui('無法匯出資料') : ui('操作未完成'), { recordSave: a === 'save-session' });
  } finally { queueDraftCopy(); }
});
$('#clientSearch').addEventListener('input', renderClients);
$('#clientSearch').addEventListener('focus', renderClients);
$('#clientSearch').addEventListener('keydown', e => {
  if (e.key === 'Escape' || e.key === 'Tab') { if (e.key === 'Escape') e.preventDefault(); closeClientSearch(); return; }
  if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) return;
  if ($('#clientSearchPopup').hidden) {
    if (e.key === 'Enter') return;
    renderClients();
  }
  const options = [...$('#clientList').querySelectorAll('.client-btn')];
  if (!options.length) return;
  e.preventDefault();
  if (e.key === 'Enter') {
    const singleMatch = options.length === 1 && $('#clientSearch').value.trim();
    options[clientSearchIndex < 0 && singleMatch ? 0 : clientSearchIndex]?.click();
    return;
  }
  clientSearchIndex = e.key === 'ArrowDown' ? (clientSearchIndex + 1) % options.length : (clientSearchIndex < 0 ? options.length - 1 : (clientSearchIndex - 1 + options.length) % options.length);
  options.forEach((option, index) => option.setAttribute('aria-selected', String(index === clientSearchIndex)));
  $('#clientSearch').setAttribute('aria-activedescendant', options[clientSearchIndex].id);
  options[clientSearchIndex].scrollIntoView({ block: 'nearest' });
});
document.addEventListener('pointerdown', e => { if (!$('#patientSearch').contains(e.target)) closeClientSearch(); });
document.addEventListener('focusin', e => { if (!$('#patientSearch').contains(e.target)) closeClientSearch(); });
$('#importFile').addEventListener('change', async e => {
  const files = [...e.target.files]; e.target.value = ''; if (!files.length) return;
  try { await importRecords(files); } catch (error) { if (!error.reported) showFailure(error, ui('匯入失敗')); }
});
$('#importSOAPFolder').addEventListener('change', async e => {
  const files = [...e.target.files]; e.target.value = ''; if (!files.length) return;
  try { const parsed = await readSOAPFolder(files); await importSourceBundles(parsed.bundles, parsed.warnings); }
  catch (error) { if (!error.reported) showFailure(error, ui('匯入失敗')); }
});
document.addEventListener('input', queueDraftCopy);
document.addEventListener('change', queueDraftCopy);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') keepDraftNow(); });
window.addEventListener('pagehide', keepDraftNow);
window.addEventListener('beforeunload', e => { if (dirty || savingSession || savingItems) { e.preventDefault(); e.returnValue = ''; } });

function renderStorageStatus() {
  const st = $('#storeStatus');
  const demo = !!$('#integratedRecords[data-demo]');
  $('#demoNotice').hidden = !demo;
  if (demo) {
    $('#demoNotice span').textContent = ui('示範網站使用虛構個案。資料保留在這個瀏覽器中，請勿輸入真實病人資料。');
    const link = $('#demoNotice a');
    link.href = 'https://github.com/ian030590/EzEMR#readme';
    link.textContent = ui('下載 EzEMR.html 的說明');
  }
  $('#integratedDataNotice').hidden = demo || store.kind !== 'local' || !$('#integratedRecords');
  $('#integratedDataConnect').hidden = !window.showDirectoryPicker;
  $('#changeFolder').hidden = !window.showDirectoryPicker;
  $('#reloadStorage').hidden = store.kind !== 'folder' || store.root.deferred;
  $('#copyBtn').hidden = store.kind !== 'folder' || store.root.deferred;
  if (store.kind === 'folder') {
    st.textContent = ui('病歷資料夾 · ') + storageName();
    st.className = 'status cloud'; st.title = ui('clients.csv 個案總表；每位個案的復健紀錄以 CSV、PDF 與 TXT 儲存。');
  } else {
    st.textContent = $('#integratedRecords') ? ui('病歷副本 · 尚未連接資料夾') : ui('瀏覽器暫存 · 儲存時下載 ZIP'); st.className = 'status local'; st.title = ui('清除瀏覽器資料會移除暫存紀錄，請保留下載檔。');
  }
}
async function finishBoot({ offerRecovery = true } = {}) {
  closeCommandMenu();
  renderStorageStatus();
  if (store.kind === 'folder') { await loadCopyHandle(); renderCopyBtn(); }
  clearTimeout(draftTimer);
  dirty = false; editing = null; view = 'dashboard';
  clients = []; sessions = []; curId = null;
  closeClientSearch();
  renderCommands();
  $('#main').innerHTML = ui('<section class="panel loading-state" role="status">正在讀取個案總表與病歷…</section>');
  $('#clientList').textContent = ui('正在讀取個案…');
  try {
  appSettings = clone(DEFAULT_APP_SETTINGS);
  appSettings = await store.getSettings();
  if (store.kind === 'folder' && !store.root.deferred) await moveBrowserRecords();
  await loadClients();
  curId = recentClientIds()[0] || clients[0]?.id || null; view = 'dashboard'; editing = null;
  await loadSessions();
  rememberClient(curId); renderClients(); renderMain();
  if (offerRecovery) await offerDraftRecovery();
  } catch (error) { renderLoadError(error); }
  document.documentElement.dataset.ready = 'true';
}
(async function boot() {
  $('#main').innerHTML = ui('<section class="panel loading-state" role="status">正在載入病歷…</section>');
  try {
    await metroReady;
    store = await initStore();
    if (!store) { renderConnect(); document.documentElement.dataset.ready = 'true'; return; }
    await finishBoot();
  } catch (error) { renderLoadError(error); document.documentElement.dataset.ready = 'true'; }
})();
