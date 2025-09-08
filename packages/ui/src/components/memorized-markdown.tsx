import { memo, useCallback, useMemo, useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { marked } from "marked";
import { useTheme } from "next-themes";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  gruvboxLight,
  materialDark,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

import { Button } from "./button";

function parseMarkdownIntoBlocks(markdown: string): string[] {
  const tokens = marked.lexer(markdown);
  return tokens.map((token) => token.raw);
}

const MemoizedMarkdownBlock = memo(
  ({ content }: { content: string }) => {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          code: (props) => <CodeBlock {...props} />,
          a: (props) => <a {...props} target="_blank" rel="noreferrer" />,
        }}
      >
        {content}
      </ReactMarkdown>
    );
  },
  (prevProps, nextProps) => {
    if (prevProps.content !== nextProps.content) return false;
    return true;
  },
);

MemoizedMarkdownBlock.displayName = "MemoizedMarkdownBlock";

export const Markdown = ({ content, id }: { content: string; id: string }) => {
  const blocks = useMemo(() => parseMarkdownIntoBlocks(content), [content]);

  return blocks.map((block, index) => (
    <MemoizedMarkdownBlock content={block} key={`${id}-block_${index}`} />
  ));
};

export const MemoizedMarkdown = memo(Markdown);

MemoizedMarkdown.displayName = "MemoizedMarkdown";

// eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
function CodeBlock({ node, inline, className, children, ...props }: any) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [copied, setCopied] = useState(false);

  const match = /language-(\w+)/.exec(String(className) || "");

  const handleCopy = useCallback(async () => {
    if (copied) {
      return;
    }
    const code = String(children).replace(/\n$/, "");

    try {
      if (window.parent === window) {
        await window.navigator.clipboard.writeText(code);
      } else {
        window.parent.postMessage({ type: "copy", text: code }, "*");
      }

      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 1000);
    } catch (error) {
      console.error(error);
    }
  }, [children, copied]);

  return !inline && match ? (
    <div className="relative">
      <div className="flex items-center justify-between p-1.5 pl-4">
        <p className="my-0! text-muted-foreground!">{match[1]}</p>
        <Button
          onClick={handleCopy}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:bg-transparent hover:text-foreground dark:hover:bg-transparent"
          disabled={copied}
        >
          {copied ? (
            <>
              <CheckIcon />
              Copied
            </>
          ) : (
            <>
              <CopyIcon />
              Copy
            </>
          )}
        </Button>
      </div>
      <SyntaxHighlighter
        style={isDark ? materialDark : gruvboxLight}
        PreTag="div"
        language={match[1]}
        {...props}
        customStyle={{
          marginTop: 0,
          marginBottom: 0,
          backgroundColor: "transparent",
          padding: "1rem",
          paddingTop: 0,
          fontSize: "1em",
        }}
        codeTagProps={{
          style: {
            backgroundColor: "transparent",
          },
        }}
      >
        {String(children).replace(/\n$/, "")}
      </SyntaxHighlighter>
    </div>
  ) : (
    <code className={String(className)} {...props}>
      {children}
    </code>
  );
}
