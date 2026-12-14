// Small display helpers shared by Home and Listen, derived from the interview data.

function interviewSeconds(item) {
  const stream = typeof webAudioSources === 'undefined' ? null : webAudioSources[item.audio];
  return stream?.durationSeconds || item.durationSeconds || 0;
}

function interviewLanguage(item) {
  return item.language || item.source?.interview?.language || '';
}

function interviewStoryTitle(item) {
  return item.readingEdition?.story?.title || item.source?.subtitle || item.name || '';
}

function minutesLabel(seconds) {
  return seconds ? `${Math.max(1, Math.round(seconds / 60))} min` : '';
}

// Display order only: YUFENG LIN's interview and credit come first. The data files keep
// their recording order, which scripts/check_interview.py checks.
function leadFirst(list, isLead) {
  const index = list.findIndex(isLead);
  if (index > 0) list.unshift(...list.splice(index, 1));
}

leadFirst(interviews, item => item.interviewer === 'YUFENG LIN');
if (typeof contributors !== 'undefined') leadFirst(contributors, person => person.name === 'YUFENG LIN');
