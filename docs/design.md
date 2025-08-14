### 實作方案（MVP）

- **Goal**: 讓使用者貼上成分文字，按下分析或用鍵盤觸發後，能高亮顯示疑似過敏原，符合文件的解析與呈現規則。

### Files

- 新增
  - `src/features/analyzer/constants/allergens.ts`
  - `src/features/analyzer/lib/parse-ingredients.ts`
  - `src/features/analyzer/lib/highlight-allergens.tsx`
  - `src/features/analyzer/components/allergen-analyzer.tsx`
  - `src/stories/allergen-analyzer.stories.tsx`
  - `src/features/analyzer/lib/parse-ingredients.test.ts`
  - `src/features/analyzer/lib/highlight-allergens.test.tsx`
- 修改
  - `src/app/page.tsx`（掛入 `AllergenAnalyzer`）

### 核心邏輯

- **過敏原清單**
  - `defaultAllergens: string[] = ['花生','大豆','麩質','小麥']`
  - 置於 `src/features/analyzer/constants/allergens.ts`，可擴充。

- **解析（split 與清理）**
  - `parseIngredients(input: string): string[]`
  - 規則：用單一正則將所有分隔符與空白合併為「一個分隔」並移除前後空白，過濾空字串，保序。
  - 建議正則（含全形與控制空白）：
    ```ts
    const DELIMS = /[,\uFF0C、;；/／|｜:：\u00B7\u30FB\u2027\s\u3000]+/u;
    ```
  - 單元測試覆蓋文件範例與邊界（連續分隔、全形空白、空輸入）。

- **比對與標示**
  - `highlightAllergens(tokens: string[], allergens: string[]): ReactNode[]`
  - 規則：token 文字包含任一過敏原即命中；命中以 `<span class="allergen">…</span>` 包裹，否則輸出純文字 `span`。
  - 大小寫：中文為主，維持原樣。若後續加入英文，將以 `toLowerCase()` 處理。

### UI 與互動

- **`AllergenAnalyzer`（Client Component）**
  - 介面：`textarea`、`分析`按鈕、結果 `div`（保留 `id="result"` 或 `role="region"`）
  - 鍵盤：`Cmd/Ctrl+Enter` 觸發分析（避免與換行衝突）。可另支援 `Alt+Enter` 作為備援。
  - 空輸入或無有效成分：顯示友善提示（使用 MUI `Alert` 或 `Typography`）。
  - 呈現：以 `Stack` 或 `Box` 依序渲染 tokens；分隔視覺上以小圓點或空白；不改變原順序。
  - 將 `.allergen` 高亮樣式附加在容器 `sx`：
    ```tsx
    <Box sx={{ '& .allergen': { color: 'error.main', fontWeight: 600 } }}>
    ```
  - 將元件掛入 `src/app/page.tsx`。

### 無障礙與可用性

- `aria-live="polite"` 讓結果更新時由螢幕報讀。
- 結果區前方加上 `Typography` 說明目前「分析結果」。
- 按鈕 `aria-label="分析成分"`；`textarea` 有 `label` 與 `placeholder`。

### 測試（Vitest）

- `parse-ingredients.test.ts`
  - 覆蓋：多種分隔、連續分隔、全形/半形空白、保序、空輸入。
- `highlight-allergens.test.tsx`
  - 覆蓋：命中/未命中、包含關係（如「花生粉」命中「花生」）、輸出 `<span class="allergen">`。

### Storybook

- `src/stories/allergen-analyzer.stories.tsx`
  - 基本場景：預設空值、貼上範例輸入、自動展示結果。
  - 用最小 args 帶入 `defaultAllergens`。

### 驗收對照

- **輸入與操作**：`textarea` + `分析`，支援 `Cmd/Ctrl+Enter`。
- **解析**：單一正則處理所有列出分隔符與空白，過濾空 token，保序。
- **過敏原資料**：內建四項（可擴充）。
- **比對與標示**：子字串包含即命中；命中用 `<span class="allergen">…</span>`；未命中純文字。
- **結果呈現**：固定結果區 `div`，每次分析覆蓋上次；空或無效顯示提示。
- **驗收範例**：以測試與 Storybook 範例覆蓋文件提供的字串與期望。

### 後續可選強化（非 MVP）

- 英文與多語詞庫、別名/同義字映射（如「小麥麩質」→「麩質」）。
- 正規化（全半形、大小寫、去音標）與停用詞過濾。
- 批次匯入與持久化使用者自訂過敏原名單。

- 已提供一份具體的檔案結構、函式介面、正則與 UI 行為；下一步我可以直接建立上述檔案並完成元件、測試與 Storybook。
