# Next.jsのハイドレーションエラー解決ガイド

このドキュメントは、Next.jsアプリケーションでよく発生する「ハイドレーションエラー」について、特に初心者の方にも分かりやすく解説し、その解決策を提示するものです。

## 1. 「ハイドレーションエラー」とは？

Next.jsでは、ページの表示速度を上げるために、サーバー側でHTMLを事前に作成（サーバーサイドレンダリング/SSR）し、それをブラウザ（クライアント）に送ります。

ブラウザは受け取ったHTMLをまず表示し、その後、JavaScriptを読み込んでページをインタラクティブ（ボタンが押せるなど）にします。この「静的なHTMLにJavaScriptで命を吹き込むプロセス」を**ハイドレーション**と呼びます。

ハイドレーションエラーは、**「サーバーが作ったHTML」と「ブラウザがJavaScriptを使って描画しようとしたHTML」に違いがある**場合に発生します。「HTMLの見た目が違うよ！」とReactが警告している状態です。

```
Warning: An error occurred during hydration. The server HTML was ...
```

## 2. なぜエラーが起きたのか？ (今回のケース)

今回のエラーの主な原因は、**テーマ（ライトモード/ダークモード）の切り替え機能**にありました。

`search-bar.tsx`コンポーネント内で、`useTheme()`というフックを使って現在のテーマを取得し、背景色を変更していました。

```tsx
// 修正前のコード
const { theme } = useTheme();
const bgColor = theme == "dark" ? "bg-transparent" : "bg-white";
```

ここに問題があります。

-   **サーバー側**：「ユーザーが今ライトモードかダークモードか、なんて知らないよ...」
    -   サーバーは、ページをリクエストしたユーザーのテーマ設定を知ることができません。そのため、デフォルトのHTMLを生成します。
-   **クライアント（ブラウザ）側**：「ユーザーはダークモードを使っているぞ！」
    -   ブラウザにページが表示された後、JavaScriptが実行され、`useTheme()`が正確なテーマ（例: "dark"）を取得します。

この結果、サーバーが生成したHTML（例: `class="bg-white"`）と、クライアントが生成しようとしたHTML（例: `class="bg-transparent"`）に食い違いが生まれ、ハイドレーションエラーが発生していました。

## 3. どうやって解決したか？

この問題を解決するために、**「テーマに依存する部分のレンダリングを、ブラウザ（クライアント）でのみ行う」**ように修正しました。

具体的には、`useState`と`useEffect`というReactの機能を使います。

```tsx
// 修正後のsearch-bar.tsx

import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes";
import { IoSearch } from "react-icons/io5";
import { useEffect, useState } from "react"; // useStateとuseEffectをインポート

export default function SearchBar() {
    const { theme } = useTheme();
    // コンポーネントがブラウザに表示されたか（マウントされたか）を管理する状態
    const [mounted, setMounted] = useState(false);

    // このコンポーネントが初めてブラウザに表示された時に一度だけ実行される
    useEffect(() => {
        setMounted(true); // 表示されたので、mountedをtrueにする
    }, []);

    // まだブラウザに表示されていない場合（サーバー側や、表示直後）は何も表示しない
    if (!mounted) {
        return null;
    }

    // これ以降の処理は、必ずブラウザ上で実行される
    const bgColor = theme == "dark" ? "bg-transparent" : "bg-white";
    return (
        <div className="relative">
            <IoSearch className="absolute text-2xl left-3 top-2 text-gray-400" />
            <Input
                className={`${bgColor} rounded-3xl h-10 pl-11 shadow-none`}
                placeholder="検索..."
            />
        </div>
    );
}
```

### 修正のポイント

1.  `useState`を使って、コンポーネントがブラウザにマウントされた（表示された）かどうかを追跡する`mounted`という状態を作ります。初期値は`false`です。
2.  `useEffect`は、ブラウザ上でコンポーネントがマウントされた後に実行される処理です。この中で`setMounted(true)`を呼び出すことで、「マウントが完了した」ことを示します。
3.  `if (!mounted)`の条件分岐で、マウントが完了するまでは`null`（何も表示しない）を返すようにします。これにより、サーバー側ではこのコンポーネントはレンダリングされず、HTMLの不一致が起こらなくなります。
4.  マウントが完了すれば、`useTheme()`は確実に正しいテーマを返すため、安全に背景色を決定できます。

## 4. まとめ

Next.jsでハイドレーションエラーに遭遇した場合、**「サーバーとクライアントで結果が異なる可能性のある処理」**を疑ってみましょう。

-   `window`や`localStorage`など、ブラウザにしか存在しないオブジェクトの利用
-   `Math.random()`や`new Date()`など、実行するたびに結果が変わる関数
-   今回のケースのような、ユーザーの環境（テーマ、言語設定など）に依存する処理

これらの処理は、`useEffect`を使ってクライアントサイドでのみ実行するように制御することで、多くのハイドレーションエラーを解決できます。
