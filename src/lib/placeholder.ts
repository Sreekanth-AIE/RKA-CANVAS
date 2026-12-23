/** Values in [square brackets] stand in for information the firm still has to send. */
export const isPlaceholder = (value: string) => value.startsWith('[');

export const withoutBrackets = (value: string) => value.replace(/^\[|\]$/g, '');
