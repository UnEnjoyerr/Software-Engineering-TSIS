import { useState } from 'react';
import type { CourseCategory } from '../content/translations/types';

interface CourseworkListProps {
  title: string;
  meta: string;
  expandLabel: string;
  collapseLabel: string;
  categories: CourseCategory[];
}

export function CourseworkList({
  title,
  meta,
  expandLabel,
  collapseLabel,
  categories,
}: CourseworkListProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="coursework-wrapper">
      <div className="coursework-header">
        <div>
          <h3 className="coursework-title">{title}</h3>
          <p className="coursework-meta">{meta}</p>
        </div>

        <button
          type="button"
          className="coursework-toggle"
          aria-expanded={isExpanded}
          aria-controls="coursework-grid"
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? collapseLabel : expandLabel}
        </button>
      </div>

      {isExpanded && (
        <div id="coursework-grid" className="coursework-categories">
          {categories.map((category) => (
            <div key={category.id} className="course-category">
              <h4 className="course-category-title">{category.title}</h4>
              <ul className="course-list">
                {category.courses.map((course) => (
                  <li key={course.code} className="course-item">
                    <span className="course-code">{course.code}</span>
                    <span className="course-name">{course.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
