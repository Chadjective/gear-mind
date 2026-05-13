export function validateDeviceName(name) {
  if (!name || !name.trim()) {
    return 'Device name is required';
  }
  if (name.trim().length > 100) {
    return 'Device name must be under 100 characters';
  }
  return null;
}

export function validatePdfFile(file) {
  if (!file) {
    return 'Please select a file';
  }
  if (!file.name.toLowerCase().endsWith('.pdf')) {
    return 'Please upload a PDF file';
  }
  if (file.size > 50 * 1024 * 1024) {
    return 'File size must be under 50MB';
  }
  return null;
}

export function validateApiKey(key) {
  if (!key || !key.trim()) {
    return 'API key is required';
  }
  if (!key.startsWith('sk-ant-')) {
    return 'API key should start with sk-ant-';
  }
  return null;
}
