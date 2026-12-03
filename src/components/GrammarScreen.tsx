import { useEffect } from 'react';
import type { Lesson } from '../data/lessons';
import { speakKorean, stopSpeaking } from '../utils/speak';

interface GrammarScreenProps {
  lesson: Lesson;
  onBack: () => void;
  onStart: () => void;
}

const GRAMMAR_EXAMPLE_MARKUP: Record<string, string> = {
  // 1과
  '저는 베트남 사람이에요.': '저는 베트남 사람[[이에요]].',
  '저는 지훈이에요.': '저는 지훈[[이에요]].',
  '저는 선생님이에요.': '저는 선생님[[이에요]].',
  '쯔엉은 학생이에요.': '쯔엉[[은]] 학생이에요.',
  '리사 씨는 학생이에요?': '리사 씨[[는]] 학생이에요?',
  '지훈 씨는 어느 나라 사람이에요?': '지훈 씨[[는]] 어느 나라 사람이에요?',
  // 2과
  '동생이 학생이에요.': '동생[[이]] 학생이에요.',
  '이름이 뭐예요?': '이름[[이]] 뭐예요?',
  '어머니가 회사원이에요.': '어머니[[가]] 회사원이에요.',
  '저는 한국 사람이 아니에요. 미국 사람이에요.':
    '저는 한국 사람[[이 아니에요]]. 미국 사람이에요.',
  '저는 학생이 아니에요.': '저는 학생[[이 아니에요]].',
  '언니가 아니에요.': '언니[[가 아니에요]].',
  // 3과
  '노래가 좋습니까? 노래가 좋습니다.':
    '노래가 좋[[습니까]]? 노래가 좋[[습니다]].',
  '지금 무엇을 합니까?': '지금 무엇을 [[합니까]]?',
  '한국 노래를 듣습니다.': '한국 노래를 듣[[습니다]].',
  '저는 밥을 먹습니다.': '저는 밥[[을]] 먹습니다.',
  '한국 음식을 좋아합니다.': '한국 음식[[을]] 좋아합니다.',
  '드라마를 봅니다.': '드라마[[를]] 봅니다.',
  '한국 노래를 좋아합니다. 한국 음식도 좋아합니다.':
    '한국 노래를 좋아합니다. 한국 음식[[도]] 좋아합니다.',
  '저는 과자도 먹습니다.': '저는 과자[[도]] 먹습니다.',
  '수미 씨도 한국 사람이에요.': '수미 씨[[도]] 한국 사람이에요.',
  // 4과
  '지훈 씨는 형과 누나가 있습니다.': '지훈 씨는 형[[과]] 누나가 있습니다.',
  '지훈 씨는 형하고 누나가 있습니다.': '지훈 씨는 형[[하고]] 누나가 있습니다.',
  '한국어와 영어를 공부합니다.': '한국어[[와]] 영어를 공부합니다.',
  '도서관하고 식당이 있습니다.': '도서관[[하고]] 식당이 있습니다.',
  '선생님의 개가 귀엽습니다.': '선생님[[의]] 개가 귀엽습니다.',
  '오빠의 직업은 가수입니다.': '오빠[[의]] 직업은 가수입니다.',
  '수미 씨의 직업이 뭐예요?': '수미 씨[[의]] 직업이 뭐예요?',
  // 5과
  '날씨가 좋아요.': '날씨가 좋[[아요]].',
  '사과가 있어요.': '사과가 있[[어요]].',
  '한국어를 공부해요.': '한국어를 공부[[해요]].',
  '날씨가 좋지 않아요.': '날씨가 좋[[지 않아요]].',
  '날씨가 안 좋아요.': '날씨가 [[안]] 좋아요.',
  '비가 안 와요.': '비가 [[안]] 와요.',
  '여름을 좋아하지 않아요.': '여름을 좋아하[[지 않아요]].',
  // 6과
  '동생에게 책을 줘요.': '동생[[에게]] 책을 줘요.',
  '동생한테 책을 줘요.': '동생[[한테]] 책을 줘요.',
  '지훈 씨가 지연 씨한테 선물을 줘요.':
    '지훈 씨가 지연 씨[[한테]] 선물을 줘요.',
  '나타샤 씨는 친구에게 편지를 써요.':
    '나타샤 씨는 친구[[에게]] 편지를 써요.',
  '저와 언니는 회사원이에요. 동생만 학생이에요.':
    '저와 언니는 회사원이에요. 동생[[만]] 학생이에요.',
  '리사 씨는 노래만 좋아해요.': '리사 씨는 노래[[만]] 좋아해요.',
  '편지만 보내요.': '편지[[만]] 보내요.',
  // 7과
  '휴대 전화가 책상 위에 있어요.': '휴대 전화가 책상 위[[에]] 있어요.',
  '은행이 회사 앞에 있어요.': '은행이 회사 앞[[에]] 있어요.',
  '동생은 집에 없어요.': '동생은 집[[에]] 없어요.',
  '방에서 쉬어요.': '방[[에서]] 쉬어요.',
  '제임스 씨는 회사에서 일해요.': '제임스 씨는 회사[[에서]] 일해요.',
  '저는 집에서 공부해요.': '저는 집[[에서]] 공부해요.',
};

function renderHighlightedExample(example: string) {
  const marked = GRAMMAR_EXAMPLE_MARKUP[example];
  if (!marked) return example;

  const parts = marked.split(/(\[\[.*?\]\])/g);
  return parts.map((part, index) => {
    if (part.startsWith('[[') && part.endsWith(']]')) {
      return (
        <span key={index} className="grammar-highlight">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

export function GrammarScreen({ lesson, onBack, onStart }: GrammarScreenProps) {
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  return (
    <main className="screen grammar-screen">
      <div className="grammar-header-card card">
        <div className="badge-pill">
          {lesson.label} · {lesson.title}
        </div>
        <h1 className="grammar-screen-title">복습할 문법</h1>
      </div>

      <div className="grammar-cards-list">
        {lesson.grammarPoints.map((grammar) => (
          <section
            key={grammar.name}
            className="card grammar-detail-card"
            aria-label={grammar.name}
          >
            <h2 className="grammar-point-name">{grammar.name}</h2>

            <div className="grammar-detail-row">
              <span className="grammar-detail-label">의미</span>
              <p className="grammar-detail-text">{grammar.meaning}</p>
            </div>

            <div className="grammar-detail-row">
              <span className="grammar-detail-label">형태</span>
              <table className="grammar-form-table">
                <tbody>
                  {grammar.forms.map((form) => (
                    <tr key={`${form.condition}-${form.example}`}>
                      <th>{form.condition}</th>
                      <td>{form.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grammar-detail-row">
              <span className="grammar-detail-label">본문 예문</span>
              <ul className="grammar-example-list">
                {grammar.mainExamples.map((example) => (
                  <li key={example} className="grammar-example-item is-main">
                    <span className="grammar-example-text">
                      {renderHighlightedExample(example)}
                    </span>
                    <button
                      type="button"
                      className="btn-example-listen"
                      aria-label={`${example} 듣기`}
                      onClick={() => speakKorean(example)}
                    >
                      🔊
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grammar-detail-row">
              <span className="grammar-detail-label">추가 예문</span>
              <ul className="grammar-example-list">
                {grammar.extraExamples.map((example) => (
                  <li key={example} className="grammar-example-item">
                    <span className="grammar-example-text">
                      {renderHighlightedExample(example)}
                    </span>
                    <button
                      type="button"
                      className="btn-example-listen"
                      aria-label={`${example} 듣기`}
                      onClick={() => speakKorean(example)}
                    >
                      🔊
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <div className="guide-actions">
        <button
          type="button"
          className="btn btn-secondary btn-large"
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
        >
          ← 과 다시 고르기
        </button>
        <button
          type="button"
          className="btn btn-primary btn-large start-button"
          onClick={() => {
            stopSpeaking();
            onStart();
          }}
        >
          문제 풀기 →
        </button>
      </div>

      <footer className="attribution">
        출처: 세종학당재단 『바로 배워 바로 쓰는 세종학당 한국어 1』 (공공누리
        제4유형)
      </footer>
    </main>
  );
}
