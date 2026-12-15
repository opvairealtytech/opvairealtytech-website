import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatMarkdownMessageProps {
  content: string;
  className?: string;
}

/**
 * Renders Markdown-formatted chatbot messages safely
 * Supports: headings, paragraphs, bold, lists, links
 * Prevents: unsafe HTML, script injection
 */
export default function ChatMarkdownMessage({
  content,
  className = "",
}: ChatMarkdownMessageProps) {
  return (
    <div className={`prose prose-sm max-w-none ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Headings
          h1: ({ children }) => (
            <h2 className="mt-4 mb-2 text-sm font-extrabold text-[#263C50] first:mt-0">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h3 className="mt-4 mb-2 text-sm font-extrabold text-[#263C50] first:mt-0">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="mt-3 mb-2 text-sm font-bold text-[#263C50] first:mt-0">
              {children}
            </h4>
          ),

          // Paragraphs
          p: ({ children }) => (
            <p className="mb-3 text-[13px] leading-6 text-[#526577] last:mb-0">
              {children}
            </p>
          ),

          // Bold text
          strong: ({ children }) => (
            <strong className="font-semibold text-[#263C50]">{children}</strong>
          ),

          // Lists
          ul: ({ children }) => (
            <ul className="my-3 space-y-1.5 pl-5 first:mt-0 last:mb-0">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-3 space-y-1.5 pl-5 first:mt-0 last:mb-0">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-[13px] leading-6 text-[#526577] marker:text-[#075B3B]">
              {children}
            </li>
          ),

          // Links - open external links in new tab safely
          a: ({ href, children }) => {
            const isExternal =
              href?.startsWith("http") || href?.startsWith("https");

            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="font-medium text-[#075B3B] underline decoration-[#075B3B]/30 underline-offset-2 transition hover:decoration-[#075B3B]"
              >
                {children}
              </a>
            );
          },

          // Code (inline)
          code: ({ children }) => (
            <code className="rounded bg-[#F8F6F0] px-1.5 py-0.5 text-[12px] text-[#263C50]">
              {children}
            </code>
          ),

          // Blockquote
          blockquote: ({ children }) => (
            <blockquote className="my-3 border-l-4 border-[#C6A052] bg-[#F8F6F0] py-2 px-4 italic text-[#526577] first:mt-0 last:mb-0">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
