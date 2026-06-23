import type { TaskFormErrors, TaskFormValues } from '../types/task';
import { strings } from '../constants/strings';

const TITLE_MIN = 3;
const TITLE_MAX = 80;
const DESCRIPTION_MAX = 300;

export function validateTaskForm(values: TaskFormValues): TaskFormErrors {
  const errors: TaskFormErrors = {};
  const title = values.title.trim();
  const description = values.description.trim();

  if (!title) {
    errors.title = strings.validation.titleRequired;
  } else if (title.length < TITLE_MIN) {
    errors.title = strings.validation.titleMin(TITLE_MIN);
  } else if (title.length > TITLE_MAX) {
    errors.title = strings.validation.titleMax(TITLE_MAX);
  }

  if (description.length > DESCRIPTION_MAX) {
    errors.description = strings.validation.descriptionMax(DESCRIPTION_MAX);
  }

  return errors;
}

export function hasValidationErrors(errors: TaskFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
