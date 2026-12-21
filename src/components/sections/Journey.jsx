import React from 'react';
import { journeyData } from '../../data/journeyData';
import { BookIcon } from '../common/Icons';

export function Journey() {
  return (
    <section className="section journey-section" id="ut">
      <div className="container">
        <div className="section-head text-center">
          <span className="section-tag">Személyes Történet</span>
          <h2 className="section-title">Az Út a Rendszerfejlesztéstől a Gyökerekig</h2>
          <p className="section-lead">
            Hogyan vezettek a dániai egyetemi évek, a mítoszok világa és a moldvai táncház a saját gyökereimhez, 
            valamint a magyar néphagyományok és az integrál pszichológia szintéziséhez.
          </p>
        </div>

        <div className="timeline-container">
          {journeyData.map((item, index) => (
            <div className="timeline-card" data-step={item.step} key={item.step || index}>
              <div className="timeline-node">
                <span className="node-num">{item.step}</span>
              </div>
              <div className="timeline-body">
                <div className="timeline-badge">{item.badge}</div>
                <h3 className="timeline-title">{item.title}</h3>

                {item.paragraphs.map((p, pIdx) => (
                  <p className="timeline-desc" key={pIdx}>{p}</p>
                ))}

                {item.quote && (
                  <div className="timeline-quote">{item.quote}</div>
                )}

                {item.points && (
                  <ul className="timeline-points">
                    {item.points.map((point, ptIdx) => (
                      <li key={ptIdx}>
                        <span>✦</span> {point}
                      </li>
                    ))}
                  </ul>
                )}

                {item.thesisHighlight && (
                  <div className="thesis-highlight-tag">
                    <BookIcon width={15} height={15} />
                    <span>{item.thesisHighlight}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
