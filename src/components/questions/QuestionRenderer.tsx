import React from 'react';
import { QuestionProps } from '../../types/question';
import FillInBlanksQuestion from './FillInBlanksQuestion';
import MultipleChoiceQuestion from './MultipleChoiceQuestion';
import SentenceOrderingQuestion from './SentenceOrderingQuestion';

const QuestionRenderer: React.FC<QuestionProps> = (props) => {
  const { question } = props;

  switch (question.type) {
    case 'multiple_choice':
    case 'context_clues':
    case 'synonyms_antonyms':
    case 'odd_one_out':
      return <MultipleChoiceQuestion {...props} />;
    case 'fill_in_blanks':
      return <FillInBlanksQuestion {...props} />;
    case 'sentence_ordering':
      return <SentenceOrderingQuestion {...props} />;
    default:
      return (
        <div>
          <p>Unknown question type: {question.type}</p>
        </div>
      );
  }
};

export default QuestionRenderer;
