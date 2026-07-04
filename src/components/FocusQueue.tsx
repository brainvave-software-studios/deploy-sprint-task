import { Clock3, ListChecks, Target } from 'lucide-react';
import type { Course } from '../data/courses';

type FocusQueueProps = {
  courses: Course[];
};

export function FocusQueue({ courses }: FocusQueueProps) {
  if (courses.length === 0) {
    return null;
  }

  const focusCourse = courses.reduce((lowest, course) =>
    course.progress < lowest.progress ? course : lowest,
  );

  return (
    <section className="focusQueue" aria-label="Focus queue">
      <div className="focusQueueHeader">
        <div>
          <p className="eyebrow">Focus queue</p>
          <h2>{focusCourse.title}</h2>
        </div>
        <Target size={24} />
      </div>

      <p>{focusCourse.nextAction}</p>

      <div className="focusQueueMeta">
        <span>
          <ListChecks size={16} />
          {focusCourse.progress}% complete
        </span>
        <span>
          <Clock3 size={16} />
          {focusCourse.deadline}
        </span>
      </div>

      <div className="progressWrap" aria-label={`${focusCourse.progress}% complete`}>
        <span style={{ width: `${focusCourse.progress}%` }} />
      </div>
    </section>
  );
}
