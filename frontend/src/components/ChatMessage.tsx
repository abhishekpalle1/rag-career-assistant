import { Fragment } from 'react';
import { FeedbackControls } from './FeedbackControls';
import { parseAnswer, parseInline } from './chatFormatting';
import type { AnswerBlock } from './chatFormatting';
import type { ChatMessage as ChatMessageModel } from '../types/chat';

// Citations stay internal to the backend; markers such as [C1] or [C1, C3] are never shown.
const CITATION_MARKER = /[ \t]*\[\s*C\d+(?:\s*,\s*C\d+)*\s*\]/g;

interface ChatMessageProps {
  message: ChatMessageModel;
  showFeedback: boolean;
}

function InlineText({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((segment, index) =>
        segment.bold ? (
          <strong key={index}>{segment.text}</strong>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </>
  );
}

function Block({ block }: { block: AnswerBlock }) {
  if (block.kind === 'heading') {
    return (
      <p className="chat-message__block chat-message__heading">
        <InlineText text={block.text} />
      </p>
    );
  }
  if (block.kind === 'paragraph') {
    return (
      <p className="chat-message__block chat-message__line">
        <InlineText text={block.text} />
      </p>
    );
  }
  const items = block.items.map((lines, index) => (
    <li key={index} className="chat-message__bullet">
      {lines.map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 ? <br /> : null}
          <InlineText text={line} />
        </Fragment>
      ))}
    </li>
  ));
  return block.ordered ? (
    <ol
      className="chat-message__block chat-message__list chat-message__list--ordered"
      start={block.start === 1 ? undefined : block.start}
    >
      {items}
    </ol>
  ) : (
    <ul className="chat-message__block chat-message__list">{items}</ul>
  );
}

export function ChatMessage({ message, showFeedback }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const roleLabel = isUser ? 'You asked' : 'Assistant answered';
  const text = isUser ? message.text : message.text.replace(CITATION_MARKER, '');

  return (
    <div className={`chat-message chat-message--${message.role}`}>
      <span className="visually-hidden">{roleLabel}:</span>
      {!isUser ? (
        <span className="chat-message__badge" aria-hidden="true">
          AI
        </span>
      ) : null}
      <div className="chat-message__bubble">
        {/* Safe Markdown subset as React elements; model output is never injected as HTML. */}
        {parseAnswer(text).map((block, index) => (
          <Block key={index} block={block} />
        ))}

        {message.abstained ? (
          <p className="chat-message__notice">
            Not enough approved evidence was available to answer this question.
          </p>
        ) : null}

        {showFeedback ? <FeedbackControls messageId={message.id} /> : null}
      </div>
    </div>
  );
}
