export function formToQuery(form) {
  const formData = new FormData(form);
  const query = {};
  for (const [key, value] of formData.entries()) {
    if (String(value).trim()) query[key] = value;
  }
  return query;
}
