import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { ChatMessage } from '../src/components/ChatMessage';
import { parseAnswer } from '../src/components/chatFormatting';

function renderAnswer(text: string, abstained = false) {
  return render(
    <ChatMessage message={{ id: 'm1', role: 'assistant', text, abstained }} showFeedback />,
  );
}

const EMPLOYERS = [
  'Abhishek has worked at four organizations: [C1]',
  '- **CNA Insurance:** Senior Data Scientist | AI/ML Engineering [C1]',
  '- **Stanley Black & Decker:** Machine Learning Intern [C2]',
  '- **Eternal Robotics:** Machine Learning Engineer [C3]',
  '- **Production Modeling Corporation:** Data Scientist [C4]',
].join('\n');

const EDUCATION = [
  'He holds two degrees:',
  '- **M.S. Operations Research (Data Science)**',
  '  Texas A&M University, Dec 2020 [C1]',
  '- **B.Tech, Mechanical Engineering**',
  '  Birla Institute of Technology and Science, Pilani, May 2016 [C1]',
].join('\n');

describe('assistant answer formatting', () => {
  it('renders employer history as a real list with bold employer labels', () => {
    const { container } = renderAnswer(EMPLOYERS);

    const list = screen.getByRole('list');
    const items = within(list).getAllByRole('listitem');
    expect(items.map((item) => item.querySelector('strong')?.textContent)).toEqual([
      'CNA Insurance:',
      'Stanley Black & Decker:',
      'Eternal Robotics:',
      'Production Modeling Corporation:',
    ]);
    expect(items[0]).toHaveTextContent('CNA Insurance: Senior Data Scientist | AI/ML Engineering');
    expect(screen.getByText('Abhishek has worked at four organizations:').tagName).toBe('P');
    expect(container.textContent).not.toMatch(/\*\*|\[\s*C\d/);
  });

  it('keeps an indented continuation line in the same education list item', () => {
    renderAnswer(EDUCATION);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]?.querySelector('strong')).toHaveTextContent(
      'M.S. Operations Research (Data Science)',
    );
    expect(items[0]?.querySelector('br')).not.toBeNull();
    expect(items[0]).toHaveTextContent('Texas A&M University, Dec 2020');
    expect(items[1]).toHaveTextContent(
      'Birla Institute of Technology and Science, Pilani, May 2016',
    );
  });

  it('renders ordered lists and headings without adding page headings', () => {
    const { container } = renderAnswer('## Highlights\n3. Third\n4. Fourth');

    expect(screen.getByText('Highlights')).toHaveClass('chat-message__heading');
    expect(screen.queryByRole('heading')).toBeNull();
    expect(container.querySelector('ol')).toHaveAttribute('start', '3');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('never turns plain prose with dashes or asterisks into lists or bold', () => {
    const text = 'He worked at CNA Insurance, Mar 2021 - Present - leading 5 data scientists.';
    const { container } = renderAnswer(`${text}\nA lone ** stays literal.`);

    expect(container.querySelector('ul, ol, strong')).toBeNull();
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByText('A lone ** stays literal.')).toBeInTheDocument();
  });

  it('keeps short answers as a single paragraph and still offers feedback', () => {
    const { container } = renderAnswer('He has 8+ years of experience building ML systems [C1].');

    expect(container.querySelectorAll('.chat-message__bubble > p')).toHaveLength(1);
    expect(screen.getByText('He has 8+ years of experience building ML systems.')).toBeVisible();
    expect(screen.getByRole('button', { name: /as helpful/i })).toBeInTheDocument();
  });

  it('renders HTML-looking bold and list text inertly', () => {
    const { container } = renderAnswer('- **<img src=x onerror="alert(1)">**');

    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('strong')).toHaveTextContent('<img src=x onerror="alert(1)">');
  });
});

describe('parseAnswer', () => {
  it('continues a list across a blank line but ends it at a following paragraph', () => {
    expect(parseAnswer('- A\n\n- B\nAfter\n  indented prose')).toEqual([
      { kind: 'list', ordered: false, start: 1, items: [['A'], ['B']] },
      { kind: 'paragraph', text: 'After' },
      { kind: 'paragraph', text: 'indented prose' },
    ]);
  });
});
