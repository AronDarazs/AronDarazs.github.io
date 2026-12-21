import React, { useState } from 'react';
import { quizQuestions, pillarResults, approachRecommendations } from '../../data/quizData';
import { usePreferences } from '../../context/PreferencesContext';

export function Compass({ onSelectService }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedPillars, setSelectedPillars] = useState([]);
  const [result, setResult] = useState(null);
  const { setPreferences } = usePreferences();

  const handleOptionSelect = (option) => {
    const newPillars = [...selectedPillars];

    if (option.pillar) {
      newPillars.push(option.pillar);
      setSelectedPillars(newPillars);
    }

    if (option.preference) {
      setPreferences(option.preference);
    }

    if (currentStepIndex < quizQuestions.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      // Calculate dominant pillar using robust majority vote:
      // Each vote gives 10 base points.
      // Q1 (current challenge) gives +3 bonus, Q2 gives +2 bonus, Q3 gives +1 bonus.
      const scores = { 1: 0, 2: 0, 3: 0, 4: 0 };
      newPillars.forEach((p, index) => {
        const bonus = 3 - index; // Q1 = 3, Q2 = 2, Q3 = 1
        scores[p] = (scores[p] || 0) + 10 + bonus;
      });

      let maxScore = -1;
      let dominant = 1;
      for (const [p, score] of Object.entries(scores)) {
        if (score > maxScore) {
          maxScore = score;
          dominant = parseInt(p, 10);
        }
      }

      const approachId = option.approachId || 'individual';
      const pillarData = pillarResults[dominant] || pillarResults[1];
      const approachData = approachRecommendations[approachId] || approachRecommendations.individual;

      setResult({
        pillar: pillarData,
        approach: approachData,
        dominantPillar: dominant
      });
    }
  };

  const handleRestart = () => {
    setSelectedPillars([]);
    setCurrentStepIndex(0);
    setResult(null);
  };

  const handleConsultClick = (e) => {
    if (e) e.preventDefault();
    if (result && result.approach && onSelectService) {
      onSelectService(result.approach.serviceName);
    }
  };

  const currentQuestion = quizQuestions[currentStepIndex];

  return (
    <section className="section compass-section" id="utkereso">
      <div className="container">
        <div className="compass-card-outer">
          <div className="compass-intro">
            <span className="section-tag">Önismereti Fókusz</span>
            <h2 className="section-title">Önismereti Iránytű</h2>
            <p className="section-lead">
              Négy célzott kérdés segítségével átláthatod, hogy a testi egyensúly, a mentális tisztánlátás,
              a belső érzelmi munka vagy a tágabb életcélok területén érdemes most leginkább elindulnod.
            </p>
          </div>

          <div className="compass-flow" id="compassFlow">
            {!result ? (
              <div className="compass-step active">
                <div className="step-progress-bar">
                  <span className="step-counter">{currentQuestion.counter}</span>
                  <div className="progress-dots">
                    {quizQuestions.map((_, i) => (
                      <span key={i} className={`dot ${i <= currentStepIndex ? 'active' : ''}`} />
                    ))}
                  </div>
                </div>

                <h3 className="c-question">{currentQuestion.question}</h3>
                <div className="c-options">
                  {currentQuestion.options.map((opt, idx) => (
                    <button
                      key={idx}
                      className="c-opt"
                      onClick={() => handleOptionSelect(opt)}
                    >
                      <span className="opt-marker">{['A', 'B', 'C', 'D'][idx] || '✦'}</span>
                      <span className="opt-text">
                        <strong>{opt.title}</strong> {opt.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="compass-result active" id="cResult">
                <div className="result-badge">A te személyes fókuszod</div>
                <h3 className="result-title">{result.pillar.focusName}</h3>
                <p className="result-desc">{result.pillar.coreInsight}</p>

                <div className="result-recommendation">
                  <h4>Ajánlott lépések a mindennapokban:</h4>
                  <ul className="result-practice-list">
                    {result.pillar.practices.map((practice, pIdx) => (
                      <li key={pIdx}>
                        <span className="check-bullet">✦</span>
                        <span>{practice}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="result-service-match">
                  <div className="match-tag">{result.approach.badge}</div>
                  <h4 className="match-title">Ajánlott együttműködés: <strong>{result.approach.name}</strong></h4>
                  <p className="match-desc">{result.approach.desc}</p>
                </div>

                <div className="result-actions">
                  <a
                    href="#/kapcsolat"
                    className="btn btn-primary"
                    onClick={handleConsultClick}
                  >
                    <span>{result.approach.actionText}</span>
                    <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </a>
                  <button className="btn btn-secondary" onClick={handleRestart}>
                    Újrakitöltés
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

