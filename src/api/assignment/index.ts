import { config } from './config';
import { getAssignmentDetails } from './details';
import { generate } from './generate';
import { getAssignments } from './list';

export const assignment = {
  config,
  generate,
  getAssignments,
  getAssignmentDetails,
};
