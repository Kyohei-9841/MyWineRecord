/**
 * Cloudflare Worker for Wine Image Analysis
 * OpenAI Vision API を使用してワインラベルから情報を抽出
 */

export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    // CORS プリフライトリクエスト
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // POST メソッドのみ許可
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    try {
      const { imageBase64 } = await request.json();

      if (!imageBase64) {
        return new Response(JSON.stringify({ error: "imageBase64 is required" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      // OpenAI Vision API を呼び出し
      const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4o",
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: `あなたはワインの専門家です。以下の2つのタスクを実行してください。

【前提】
- 日本語で回答をください。
- 日本語以外の表記の文字にはカッコで日本語（カタカナ）で読み仮名をつけてください。

【タスク1: ラベルから情報を読み取る】
この画像はワインのボトルまたはラベルです。以下の基本情報を可能な限り正確に読み取ってください：
- ワイン名（name）
   - 日本語以外の表記の文字にはカッコで日本語（カタカナ）で読み仮名をつけてください。
- 生産者名（producer）
- 生産国（country）
- 産地・地域（region）
- ヴィンテージ年（vintage）
- ブドウ品種（grapeVariety）

ラベルから読み取れない情報は"不明"としてください。
※全ての項目で日本語以外の表記の文字にはカッコで日本語（カタカナ）で読み仮名をつけてください。

【タスク2: 知識ベースから詳細情報を補完】
タスク1で特定できたワイン情報をもとに、あなたの知識ベースから以下の情報を提供してください：

1. aromaProfile（アロマプロファイル：香り・味わいの特徴）
   - このワインの典型的なアロマプロファイル
   - 味わいの特徴（タンニン、酸味、ボディなど）
   - 熟成による変化があれば記載

2. foodPairing（フードペアリング：合う料理）
   - このワインに最適な料理の具体例
   - なぜそのペアリングが良いのか簡潔に説明

3. description（デスクリプション：詳細な説明）
   以下の情報を含む総合的な説明を提供してください：
   - このワインの歴史的背景や生産者の特徴
   - 評論家の評価や受賞歴（知っている場合）
   - ワイン愛好家の間での評判
   - 価格帯や入手難易度
   - 飲み頃や保存方法のアドバイス
   - その他、このワインを楽しむために役立つ情報

4. 以下の項目についてタスク1で不明となっている場合、あなたの知識ベースから分かれば埋めてください。
   - 生産者名（producer）
   - 生産国（country）
   - 産地・地域（region）
   - ヴィンテージ年（vintage）
   - ブドウ品種（grapeVariety）

※ タスク2の情報は、ラベルから読み取れなくても、あなたの知識ベースにあれば提供してください。
※ 知識がない場合のみ"不明"としてください。

以下のJSON形式で回答してください：
{
  "name": "ワインの名前",
  "producer": "生産者名",
  "country": "生産国",
  "region": "産地",
  "vintage": ヴィンテージ年（数字のみ、不明な場合はnull）,
  "grapeVariety": "ブドウ品種",
  "aromaProfile": "このワインの香りや味わいの特徴（200文字程度、英語表記には読み仮名をつける）",
  "foodPairing": "このワインに合う料理とその理由（150文字程度、英語表記には読み仮名をつける）",
  "description": "このワインの詳細な説明（300-500文字程度、英語表記には読み仮名をつける）",
  "confidence": "high/medium/low（ラベル読み取りの信頼度）"
}`
                },
                {
                  type: "image_url",
                  image_url: {
                    url: `data:image/jpeg;base64,${imageBase64}`
                  }
                }
              ]
            }
          ],
          max_tokens: 1200
        })
      });

      if (!openaiResponse.ok) {
        const errorData = await openaiResponse.json();
        console.error("OpenAI API Error:", errorData);
        return new Response(JSON.stringify({
          error: errorData.error?.message || "OpenAI API error"
        }), {
          status: openaiResponse.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      const data = await openaiResponse.json();
      const content = data.choices[0]?.message?.content;

      if (!content) {
        return new Response(JSON.stringify({ error: "No response from OpenAI" }), {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      // JSON パース（コードブロックを除去）
      let jsonString = content.trim();
      if (jsonString.startsWith("```json")) {
        jsonString = jsonString.replace(/^```json\n/, "").replace(/\n```$/, "");
      } else if (jsonString.startsWith("```")) {
        jsonString = jsonString.replace(/^```\n/, "").replace(/\n```$/, "");
      }

      const result = JSON.parse(jsonString);

      // "不明" を null に変換してクリーンアップ
      const cleanResult = {
        name: result.name !== "不明" ? result.name : null,
        producer: result.producer !== "不明" ? result.producer : null,
        country: result.country !== "不明" ? result.country : null,
        region: result.region !== "不明" ? result.region : null,
        vintage: result.vintage,
        grapeVariety: result.grapeVariety !== "不明" ? result.grapeVariety : null,
        aromaProfile: result.aromaProfile !== "不明" ? result.aromaProfile : null,
        foodPairing: result.foodPairing !== "不明" ? result.foodPairing : null,
        description: result.description !== "不明" ? result.description : null,
        confidence: result.confidence || "medium"
      };

      return new Response(JSON.stringify(cleanResult), {
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    } catch (error) {
      console.error("Worker error:", error);
      return new Response(JSON.stringify({
        error: "Internal server error",
        details: error.message
      }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }
  }
};
